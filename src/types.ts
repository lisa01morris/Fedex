export type ShipmentStatus =
  | 'Shipment Created'
  | 'Package Received'
  | 'In Transit'
  | 'Processing'
  | 'Distribution Center'
  | 'Delayed'
  | 'Out For Delivery'
  | 'Delivered';

export interface TrackingUpdate {
  id: string;
  shipment_id: string;
  status: ShipmentStatus;
  location: string;
  notes: string;
  created_at: string;
}

export interface Shipment {
  id: string;
  tracking_number: string;
  sender_name: string;
  receiver_name: string;
  origin: string;
  destination: string;
  package_description: string;
  current_status: ShipmentStatus;
  current_location: string;
  estimated_delivery: string;
  weight: string;
  service_type: string;
  created_at: string;
  updated_at: string;
  tracking_updates: TrackingUpdate[];
}

export const STATUS_OPTIONS: ShipmentStatus[] = [
  'Shipment Created',
  'Package Received',
  'In Transit',
  'Processing',
  'Distribution Center',
  'Delayed',
  'Out For Delivery',
  'Delivered'
];

export const OFFICIAL_FACILITIES: string[] = [
  'Tokyo Global Hub',
  'Los Angeles International Cargo',
  'Chicago Freight Terminal',
  'Lagos Sorting Center',
  'London Heathrow Cargo',
  'New York Mega Distribution Hub',
  'Dubai Air Cargo Gateway',
  'Frankfurt Logistics Terminal'
];

export interface AdminAuditLog {
  id: string;
  admin_email: string;
  tracking_number: string;
  action_type: 'create' | 'update_details' | 'scan_update' | 'bulk_status' | 'bulk_location' | 'delete' | 'bulk_delete' | 'status_change';
  change_summary: string;
  timestamp: string;
}
