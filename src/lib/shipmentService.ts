import { supabase, isSupabaseConfigured } from './supabase';
import { Shipment, TrackingUpdate } from '../types';
import { INITIAL_SHIPMENTS } from '../data/initialData';

// Helper to convert database row to Shipment object
export function dbRowToShipment(row: any): Shipment {
  const history: TrackingUpdate[] = Array.isArray(row.history)
    ? row.history
    : Array.isArray(row.tracking_updates)
    ? row.tracking_updates
    : [];

  return {
    id: row.id || row.tracking_number,
    tracking_number: row.tracking_number || row.id,
    sender_name: row.sender_name || 'Nexus Logistics Facility',
    receiver_name: row.receiver_name || 'Valued Recipient',
    origin: row.origin || 'Global Origin',
    destination: row.destination || 'Global Destination',
    package_description: row.package_description || 'Standard Cargo Package',
    current_status: row.status || row.current_status || 'In Transit',
    current_location: row.location || row.current_location || 'Global Hub',
    estimated_delivery: row.estimated_delivery || 'Standard Transit Time',
    weight: row.weight || '5.0 lbs',
    service_type: row.service_type || 'Nexus Global Express',
    created_at: row.created_at || new Date().toISOString(),
    updated_at: row.updated_at || new Date().toISOString(),
    tracking_updates: history
  };
}

// Helper to convert Shipment object to database row
export function shipmentToDbRow(shipment: Shipment) {
  return {
    id: shipment.tracking_number, // primary key is tracking number as requested
    tracking_number: shipment.tracking_number,
    status: shipment.current_status,
    location: shipment.current_location,
    sender_name: shipment.sender_name,
    receiver_name: shipment.receiver_name,
    origin: shipment.origin,
    destination: shipment.destination,
    package_description: shipment.package_description,
    estimated_delivery: shipment.estimated_delivery,
    weight: shipment.weight,
    service_type: shipment.service_type,
    created_at: shipment.created_at,
    updated_at: shipment.updated_at,
    history: shipment.tracking_updates // jsonb array
  };
}

export async function fetchAllShipments(): Promise<Shipment[]> {
  const getLocalFallback = () => {
    try {
      const saved = localStorage.getItem('nexus_shipments_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_SHIPMENTS;
  };

  if (!isSupabaseConfigured || !supabase) {
    return getLocalFallback();
  }

  try {
    const { data, error } = await supabase
      .from('shipments')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.warn('Supabase table "shipments" not found or error occurred. Falling back to local storage/seed data.', error.message);
      return getLocalFallback();
    }

    if (!data || data.length === 0) {
      for (const initShp of INITIAL_SHIPMENTS) {
        await supabase.from('shipments').upsert(shipmentToDbRow(initShp));
      }
      return INITIAL_SHIPMENTS;
    }

    return data.map(dbRowToShipment);
  } catch (err) {
    console.warn('Supabase request failed, using local fallback:', err);
    return getLocalFallback();
  }
}

export async function fetchShipmentByTracking(trackingNumber: string): Promise<Shipment | null> {
  const all = await fetchAllShipments();
  return all.find(s => s.tracking_number.toUpperCase() === trackingNumber.toUpperCase()) || null;
}

export async function upsertShipment(shipment: Shipment): Promise<boolean> {
  // Save to local storage first for resilience
  try {
    const existing = await fetchAllShipments();
    const updatedList = existing.some(s => s.tracking_number === shipment.tracking_number)
      ? existing.map(s => s.tracking_number === shipment.tracking_number ? shipment : s)
      : [shipment, ...existing];
    localStorage.setItem('nexus_shipments_v3', JSON.stringify(updatedList));
  } catch (e) {
    console.error(e);
  }

  if (!isSupabaseConfigured || !supabase) {
    return true;
  }

  const row = shipmentToDbRow(shipment);
  const { error } = await supabase
    .from('shipments')
    .upsert(row);

  if (error) {
    console.warn('Supabase upsert warning (saved locally):', error.message);
    return false;
  }
  return true;
}

export async function deleteShipmentRow(idOrTracking: string): Promise<boolean> {
  try {
    const existing = await fetchAllShipments();
    const updatedList = existing.filter(s => s.id !== idOrTracking && s.tracking_number !== idOrTracking);
    localStorage.setItem('nexus_shipments_v3', JSON.stringify(updatedList));
  } catch (e) {
    console.error(e);
  }

  if (!isSupabaseConfigured || !supabase) {
    return true;
  }

  const { error } = await supabase
    .from('shipments')
    .delete()
    .or(`id.eq.${idOrTracking},tracking_number.eq.${idOrTracking}`);

  if (error) {
    console.warn('Supabase delete warning:', error.message);
    return false;
  }
  return true;
}
