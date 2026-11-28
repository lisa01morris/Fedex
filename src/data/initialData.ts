import { Shipment } from '../types';

export function generateTrackingNumber(): string {
  const randomDigits = Math.floor(100000000 + Math.random() * 900000000);
  return `NXG${randomDigits}`;
}

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: 'shp-1',
    tracking_number: 'NXG982347102',
    sender_name: 'Manhattan Medical Supply Hub',
    receiver_name: 'Providence Coastal Health Network',
    origin: 'New York Mega Distribution Hub, NY',
    destination: 'Providence, RI, USA',
    package_description: 'Precision Laboratory Diagnostic Kits (Temperature Monitored)',
    current_status: 'In Transit',
    current_location: 'Connecticut Regional Hub, CT',
    estimated_delivery: 'Tomorrow by 11:30 AM',
    weight: '32.4 lbs / 14.7 kg',
    service_type: 'FedEEXX Priority Air & Ground Express',
    created_at: '2026-08-31 06:00 AM',
    updated_at: '2026-09-01 08:30 AM',
    tracking_updates: [
      {
        id: 'up-ny-1',
        shipment_id: 'shp-1',
        status: 'Shipment Created',
        location: 'New York Mega Distribution Hub, NY',
        notes: 'Shipping label created and manifests registered at New York Mega Distribution Hub.',
        created_at: '2026-08-31 06:00 AM'
      },
      {
        id: 'up-ny-2',
        shipment_id: 'shp-1',
        status: 'Package Received',
        location: 'New York Mega Distribution Hub, NY',
        notes: 'Departed New York Facility. Inducted into FedEEXX interstate ground freight corridor.',
        created_at: '2026-08-31 09:30 AM'
      },
      {
        id: 'up-ny-3',
        shipment_id: 'shp-1',
        status: 'Processing',
        location: 'New Jersey Sorting Center, NJ',
        notes: 'Arrived in New Jersey Sorting Center. Package held for verification in New Jersey.',
        created_at: '2026-08-31 01:15 PM'
      },
      {
        id: 'up-ny-4',
        shipment_id: 'shp-1',
        status: 'In Transit',
        location: 'New Jersey Sorting Center, NJ',
        notes: 'Departed New Jersey sorting center following automated laser clearance.',
        created_at: '2026-08-31 06:45 PM'
      },
      {
        id: 'up-ny-5',
        shipment_id: 'shp-1',
        status: 'Distribution Center',
        location: 'Connecticut Regional Hub, CT',
        notes: 'Arrived in Connecticut Regional Hub. Customs fee required in Connecticut ($45.00 bonded processing).',
        created_at: '2026-09-01 03:20 AM'
      },
      {
        id: 'up-ny-6',
        shipment_id: 'shp-1',
        status: 'In Transit',
        location: 'Connecticut Regional Hub, CT',
        notes: 'Departed Connecticut. In transit via I-95 North Corridor to Rhode Island Final Facility.',
        created_at: '2026-09-01 08:30 AM'
      }
    ]
  },
  {
    id: 'shp-2',
    tracking_number: 'NXG773918234',
    sender_name: 'Tokyo Global Tech Hub',
    receiver_name: 'Pacific Electronics Inc.',
    origin: 'Tokyo Global Hub, Japan',
    destination: 'Los Angeles, CA, USA',
    package_description: 'Semiconductor Wafers & Precision Optical Sensors (3 Pallets)',
    current_status: 'Distribution Center',
    current_location: 'Los Angeles International Cargo, CA',
    estimated_delivery: 'Today by 4:00 PM',
    weight: '340.5 lbs / 154.5 kg',
    service_type: 'FedEEXX Priority Air Express',
    created_at: '2026-08-29 08:30 AM',
    updated_at: '2026-09-01 06:15 AM',
    tracking_updates: [
      {
        id: 'up-tok-1',
        shipment_id: 'shp-2',
        status: 'Shipment Created',
        location: 'Tokyo Global Hub, Japan',
        notes: 'Air waybill generated and customs declaration processed at Tokyo Global Hub.',
        created_at: '2026-08-29 08:30 AM'
      },
      {
        id: 'up-tok-2',
        shipment_id: 'shp-2',
        status: 'Package Received',
        location: 'Tokyo Global Hub, Japan',
        notes: 'Departed Tokyo Global Hub aboard FedEEXX Trans-Pacific Cargo Flight FX-801.',
        created_at: '2026-08-29 02:45 PM'
      },
      {
        id: 'up-tok-3',
        shipment_id: 'shp-2',
        status: 'In Transit',
        location: 'Mid-Pacific Airway Corridor',
        notes: 'In flight over Pacific airspace. Active telemetry and pressure logs nominal.',
        created_at: '2026-08-30 08:00 AM'
      },
      {
        id: 'up-tok-4',
        shipment_id: 'shp-2',
        status: 'Distribution Center',
        location: 'Los Angeles International Cargo, CA',
        notes: 'Arrived at Los Angeles International Cargo. U.S. Customs and Border Protection clearance completed.',
        created_at: '2026-09-01 06:15 AM'
      }
    ]
  },
  {
    id: 'shp-3',
    tracking_number: 'NXG441209384',
    sender_name: 'Frankfurt Precision Engineering',
    receiver_name: 'Chicago Industrial Automation',
    origin: 'Frankfurt Logistics Terminal, Germany',
    destination: 'Chicago, IL, USA',
    package_description: 'High-Torque Industrial Servomotors & Robotics Parts',
    current_status: 'Delivered',
    current_location: 'Chicago Freight Terminal, IL',
    estimated_delivery: 'Delivered on Aug 30',
    weight: '185.0 lbs / 83.9 kg',
    service_type: 'FedEEXX Global Heavy Freight',
    created_at: '2026-08-27 10:00 AM',
    updated_at: '2026-08-30 02:40 PM',
    tracking_updates: [
      {
        id: 'up-fra-1',
        shipment_id: 'shp-3',
        status: 'Shipment Created',
        location: 'Frankfurt Logistics Terminal, Germany',
        notes: 'Heavy freight pallet registered and bonded documentation filed.',
        created_at: '2026-08-27 10:00 AM'
      },
      {
        id: 'up-fra-2',
        shipment_id: 'shp-3',
        status: 'Package Received',
        location: 'Frankfurt Logistics Terminal, Germany',
        notes: 'Departed Frankfurt Logistics Terminal via transatlantic priority air freight.',
        created_at: '2026-08-27 03:30 PM'
      },
      {
        id: 'up-fra-3',
        shipment_id: 'shp-3',
        status: 'Distribution Center',
        location: 'New York Mega Distribution Hub, NY',
        notes: 'Arrived in New York Mega Distribution Hub. Port of Entry customs inspection passed.',
        created_at: '2026-08-28 09:15 AM'
      },
      {
        id: 'up-fra-4',
        shipment_id: 'shp-3',
        status: 'In Transit',
        location: 'Pennsylvania Intermodal Terminal, PA',
        notes: 'Departed New York. Arrived in Pennsylvania Intermodal Terminal for rail interchange.',
        created_at: '2026-08-29 02:00 AM'
      },
      {
        id: 'up-fra-5',
        shipment_id: 'shp-3',
        status: 'In Transit',
        location: 'Ohio Air Freight Gateway, OH',
        notes: 'Departed Pennsylvania. Arrived in Ohio Air Freight Gateway. Departed Ohio for Illinois.',
        created_at: '2026-08-29 04:30 PM'
      },
      {
        id: 'up-fra-6',
        shipment_id: 'shp-3',
        status: 'Distribution Center',
        location: 'Chicago Freight Terminal, IL',
        notes: 'Arrived in Chicago Freight Terminal. Additional charges apply upon arrival in Illinois ($28.50 dock fee paid).',
        created_at: '2026-08-30 05:20 AM'
      },
      {
        id: 'up-fra-7',
        shipment_id: 'shp-3',
        status: 'Out For Delivery',
        location: 'Chicago, IL',
        notes: 'Out for Delivery. Dispatched on heavy transport flatbed vehicle #402.',
        created_at: '2026-08-30 08:30 AM'
      },
      {
        id: 'up-fra-8',
        shipment_id: 'shp-3',
        status: 'Delivered',
        location: 'Chicago, IL',
        notes: 'Delivered. Signed by Receiving Dock Manager (M. Peterson).',
        created_at: '2026-08-30 02:40 PM'
      }
    ]
  },
  {
    id: 'shp-4',
    tracking_number: 'NXG519402837',
    sender_name: 'Lone Star Electronics Distribution',
    receiver_name: 'Cambridge Bio-Research Institute',
    origin: 'Dallas-Fort Worth Super Hub, TX',
    destination: 'Cambridge, MA, USA',
    package_description: 'Cryogenic Cellular Incubation Modules (Refrigerated Transport)',
    current_status: 'In Transit',
    current_location: 'Pennsylvania Intermodal Terminal, PA',
    estimated_delivery: 'Tomorrow by 02:00 PM',
    weight: '48.2 lbs / 21.8 kg',
    service_type: 'FedEEXX Priority Air & Ground Express',
    created_at: '2026-09-01 07:00 AM',
    updated_at: '2026-09-02 11:15 AM',
    tracking_updates: [
      {
        id: 'up-tx-1',
        shipment_id: 'shp-4',
        status: 'Shipment Created',
        location: 'Dallas-Fort Worth Super Hub, TX',
        notes: 'Shipping label created and manifests registered at Dallas-Fort Worth Super Hub.',
        created_at: '2026-09-01 07:00 AM'
      },
      {
        id: 'up-tx-2',
        shipment_id: 'shp-4',
        status: 'Package Received',
        location: 'Dallas-Fort Worth Super Hub, TX',
        notes: 'Departed Texas Facility. Dispatched into FedEEXX Northeast priority freight corridor.',
        created_at: '2026-09-01 10:30 AM'
      },
      {
        id: 'up-tx-3',
        shipment_id: 'shp-4',
        status: 'In Transit',
        location: 'Little Rock Freight Depot, AR',
        notes: 'Arrived in Arkansas Sorting Center. Transited Arkansas waypoint toward Tennessee.',
        created_at: '2026-09-01 03:45 PM'
      },
      {
        id: 'up-tx-4',
        shipment_id: 'shp-4',
        status: 'In Transit',
        location: 'Memphis Global SuperHub, TN',
        notes: 'Arrived in Tennessee Mega Distribution Hub. Transferred to high-speed interstate express line.',
        created_at: '2026-09-01 09:15 PM'
      },
      {
        id: 'up-tx-5',
        shipment_id: 'shp-4',
        status: 'In Transit',
        location: 'Richmond Sorting Center, VA',
        notes: 'Arrived in Virginia Sorting Center. Departed Virginia along Mid-Atlantic freight corridor.',
        created_at: '2026-09-02 04:30 AM'
      },
      {
        id: 'up-tx-6',
        shipment_id: 'shp-4',
        status: 'In Transit',
        location: 'Pennsylvania Intermodal Terminal, PA',
        notes: 'Arrived in Pennsylvania Sorting Center. Transiting toward New York and Massachusetts final hubs.',
        created_at: '2026-09-02 11:15 AM'
      }
    ]
  }
];
