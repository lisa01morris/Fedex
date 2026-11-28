-- ========================================================
-- Nexus Logistics Security & Routing - Core Schema
-- ========================================================
-- Note: Requires Supabase Auth and pgcrypto extensions.

create extension if not exists "pgcrypto";

-- ========================================================
-- 1. Custom Types & Enums
-- ========================================================
create type admin_role as enum ('superadmin', 'admin', 'staff');
create type admin_action_type as enum (
    'status_override', 
    'route_regeneration', 
    'facility_creation', 
    'shipment_deletion', 
    'general_update'
);

-- ========================================================
-- 2. Tables
-- ========================================================

-- Admins Table (Maps to auth.users)
create table if not exists public.admins (
    id uuid primary key references auth.users(id) on delete cascade,
    email text unique not null,
    role admin_role not null default 'staff',
    mfa_enabled boolean default false,
    session_expiry_minutes integer default 45,
    created_at timestamp with time zone default now()
);

-- Facilities Table
create table if not exists public.facilities (
    id uuid primary key default gen_random_uuid(),
    code text unique not null,
    name text not null,
    type text not null,
    region text not null,
    created_by uuid references public.admins(id),
    created_at timestamp with time zone default now()
);

-- Routes Table
create table if not exists public.routes (
    id uuid primary key default gen_random_uuid(),
    origin_facility_id uuid references public.facilities(id),
    dest_facility_id uuid references public.facilities(id),
    status text not null default 'active',
    regenerated_by uuid references public.admins(id),
    last_regenerated timestamp with time zone default now()
);

-- Shipments Table (Preserving original structure, adding security tracking)
create table if not exists public.shipments (
    id text primary key,
    tracking_number text unique not null,
    status text not null,
    location text not null,
    sender_name text not null,
    receiver_name text not null,
    origin text not null,
    destination text not null,
    package_description text not null,
    estimated_delivery text not null,
    weight text default '5.0 lbs',
    service_type text default 'Nexus Global Express',
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now(),
    history jsonb default '[]'::jsonb
);

-- Audit Logs Table (Strictly Insert Only)
create table if not exists public.audit_logs (
    id uuid primary key default gen_random_uuid(),
    admin_id uuid not null references public.admins(id),
    action_type admin_action_type not null,
    target_table text not null,
    target_record_id text not null,
    reason text,
    signature text, -- Digital signature or hashed approval payload
    mfa_verified boolean default false,
    previous_state jsonb,
    new_state jsonb,
    timestamp timestamp with time zone default now()
);

-- ========================================================
-- 3. Row Level Security (RLS) & Role-Based Access Rules
-- ========================================================
alter table public.admins enable row level security;
alter table public.facilities enable row level security;
alter table public.routes enable row level security;
alter table public.shipments enable row level security;
alter table public.audit_logs enable row level security;

-- Admins: Only superadmins can read/write other admins
create policy "Superadmins can manage admins" on public.admins
    using ((select role from public.admins where id = auth.uid()) = 'superadmin');

create policy "Admins can read own record" on public.admins for select
    using (id = auth.uid());

-- Facilities: 
-- Public reads allowed (or authenticated). Writes: Superadmin only.
create policy "Allow public read on facilities" on public.facilities for select using (true);
create policy "Superadmins can create facilities" on public.facilities for insert
    with check ((select role from public.admins where id = auth.uid()) = 'superadmin');

-- Routes: 
-- Public reads allowed. Writes: Admin & Superadmin
create policy "Allow public read on routes" on public.routes for select using (true);
create policy "Admins can manage routes" on public.routes for all
    using ((select role from public.admins where id = auth.uid()) in ('admin', 'superadmin'));

-- Shipments:
-- Public can read. Public writes FORBIDDEN.
create policy "Allow public read on shipments" on public.shipments for select using (true);

create policy "Staff+ can insert/update shipments" on public.shipments for insert
    with check ((select role from public.admins where id = auth.uid()) in ('staff', 'admin', 'superadmin'));
create policy "Staff+ can update shipments" on public.shipments for update
    using ((select role from public.admins where id = auth.uid()) in ('staff', 'admin', 'superadmin'));

create policy "Superadmins only can delete shipments" on public.shipments for delete
    using ((select role from public.admins where id = auth.uid()) = 'superadmin');

-- Audit Logs: Insert only by authenticated users via triggers/RPCs, Superadmin read
create policy "Superadmin can read audit logs" on public.audit_logs for select
    using ((select role from public.admins where id = auth.uid()) = 'superadmin');
create policy "Nobody can update or delete audit logs" on public.audit_logs for update using (false);
create policy "Nobody can update or delete audit logs (del)" on public.audit_logs for delete using (false);

-- ========================================================
-- 4. Critical-Action Protection Rules & RPCs
-- ========================================================

-- RPC to handle Status Override with 2FA, signature, and reason
create or replace function public.override_shipment_status(
    p_shipment_id text,
    p_new_status text,
    p_reason text,
    p_signature text,
    p_mfa_verified boolean
) returns void as $$
declare
    v_role admin_role;
begin
    -- 1. Check Role
    select role into v_role from public.admins where id = auth.uid();
    if v_role not in ('admin', 'superadmin') then
        raise exception 'Unauthorized: Status override requires admin role.';
    end if;

    -- 2. Validate Inputs & Enforce Admin Signature
    if p_reason is null or length(trim(p_reason)) = 0 then
        raise exception 'Validation Failed: Reason for change is strictly required.';
    end if;
    if p_signature is null or length(trim(p_signature)) = 0 then
        raise exception 'Validation Failed: Action signature is strictly required.';
    end if;
    if p_signature <> 'SIG-291656' then
        raise exception 'Security Violation: Invalid or unauthorized admin signature.';
    end if;
    if p_mfa_verified = false then
        raise exception 'Security Violation: 2FA verification required for status override.';
    end if;

    -- 3. Execute Update
    update public.shipments set status = p_new_status where id = p_shipment_id;

    -- 4. Log Action
    insert into public.audit_logs (
        admin_id, action_type, target_table, target_record_id, reason, signature, mfa_verified
    ) values (
        auth.uid(), 'status_override', 'shipments', p_shipment_id, p_reason, p_signature, true
    );
end;
$$ language plpgsql security definer;

-- RPC to handle Route Regeneration
create or replace function public.regenerate_route(
    p_route_id uuid,
    p_reason text,
    p_signature text
) returns void as $$
declare
    v_role admin_role;
begin
    -- 1. Check Role
    select role into v_role from public.admins where id = auth.uid();
    if v_role not in ('admin', 'superadmin') then
        raise exception 'Unauthorized: Route regeneration requires admin role.';
    end if;

    -- 2. Validate Inputs & Enforce Admin Signature
    if p_reason is null or length(trim(p_reason)) = 0 then
        raise exception 'Validation Failed: Reason for change is strictly required.';
    end if;
    if p_signature is null or length(trim(p_signature)) = 0 then
        raise exception 'Validation Failed: Action signature is strictly required.';
    end if;
    if p_signature <> 'SIG-291656' then
        raise exception 'Security Violation: Invalid or unauthorized admin signature.';
    end if;

    -- 3. Execute Update
    update public.routes set last_regenerated = now(), regenerated_by = auth.uid() where id = p_route_id;

    -- 4. Log Action
    insert into public.audit_logs (
        admin_id, action_type, target_table, target_record_id, reason, signature, mfa_verified
    ) values (
        auth.uid(), 'route_regeneration', 'routes', p_route_id::text, p_reason, p_signature, false
    );
end;
$$ language plpgsql security definer;

-- RPC to handle Facility Creation
create or replace function public.create_facility(
    p_code text,
    p_name text,
    p_type text,
    p_region text,
    p_signature text
) returns uuid as $$
declare
    v_role admin_role;
    v_facility_id uuid;
begin
    -- 1. Check Role
    select role into v_role from public.admins where id = auth.uid();
    if v_role != 'superadmin' then
        raise exception 'Unauthorized: Facility creation requires superadmin role.';
    end if;

    -- 2. Validate Enforce Admin Signature
    if p_signature is null or length(trim(p_signature)) = 0 then
        raise exception 'Validation Failed: Action signature is strictly required.';
    end if;
    if p_signature <> 'SIG-291656' then
        raise exception 'Security Violation: Invalid or unauthorized admin signature.';
    end if;

    -- 3. Execute Insert
    insert into public.facilities (code, name, type, region, created_by)
    values (p_code, p_name, p_type, p_region, auth.uid())
    returning id into v_facility_id;

    -- 4. Log Action
    insert into public.audit_logs (
        admin_id, action_type, target_table, target_record_id, reason, signature, mfa_verified
    ) values (
        auth.uid(), 'facility_creation', 'facilities', v_facility_id::text, 'New facility provisioned', p_signature, false
    );

    return v_facility_id;
end;
$$ language plpgsql security definer;

-- RPC to handle Shipment Deletion
create or replace function public.delete_shipment(
    p_shipment_id text,
    p_reason text,
    p_signature text,
    p_mfa_verified boolean
) returns void as $$
declare
    v_role admin_role;
begin
    -- 1. Check Role
    select role into v_role from public.admins where id = auth.uid();
    if v_role != 'superadmin' then
        raise exception 'Unauthorized: Shipment deletion requires superadmin role.';
    end if;

    -- 2. Validate Inputs & Enforce Admin Signature
    if p_reason is null or length(trim(p_reason)) = 0 then
        raise exception 'Validation Failed: Reason for change is strictly required.';
    end if;
    if p_signature is null or length(trim(p_signature)) = 0 then
        raise exception 'Validation Failed: Action signature is strictly required.';
    end if;
    if p_signature <> 'SIG-291656' then
        raise exception 'Security Violation: Invalid or unauthorized admin signature.';
    end if;
    if p_mfa_verified = false then
        raise exception 'Security Violation: 2FA verification required for shipment deletion.';
    end if;

    -- 3. Execute Deletion
    delete from public.shipments where id = p_shipment_id;

    -- 4. Log Action
    insert into public.audit_logs (
        admin_id, action_type, target_table, target_record_id, reason, signature, mfa_verified
    ) values (
        auth.uid(), 'shipment_deletion', 'shipments', p_shipment_id, p_reason, p_signature, true
    );
end;
$$ language plpgsql security definer;

