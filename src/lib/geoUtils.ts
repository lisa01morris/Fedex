// Source: Google Maps Platform Code Assist
import { US_STATE_FACILITIES, INTERNATIONAL_HUBS, parseLocationDetails } from './routeGenerator';
import { Shipment, TrackingUpdate } from '../types';

export interface MapWaypoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status?: string;
  notes?: string;
  timestamp?: string;
  isOrigin?: boolean;
  isDestination?: boolean;
  isCurrent?: boolean;
}

// Additional specific city and terminal coordinates for pinpoint accuracy
const KNOWN_CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  'cambridge': { lat: 42.3736, lng: -71.1097 },
  'boston': { lat: 42.3601, lng: -71.0589 },
  'dallas': { lat: 32.7767, lng: -96.7970 },
  'fort worth': { lat: 32.7555, lng: -97.3308 },
  'dallas-fort worth': { lat: 32.8998, lng: -97.0403 },
  'seattle': { lat: 47.6062, lng: -122.3321 },
  'los angeles': { lat: 34.0522, lng: -118.2437 },
  'chicago': { lat: 41.8781, lng: -87.6298 },
  'memphis': { lat: 35.1495, lng: -90.0490 },
  'louisville': { lat: 38.2527, lng: -85.7585 },
  'atlanta': { lat: 33.7490, lng: -84.3880 },
  'new york': { lat: 40.7128, lng: -74.0060 },
  'richmond': { lat: 37.5407, lng: -77.4360 },
  'little rock': { lat: 34.7465, lng: -92.2896 },
  'charleston': { lat: 38.3498, lng: -81.6326 },
  'harrisburg': { lat: 40.2732, lng: -76.8867 },
  'pennsylvania': { lat: 40.2732, lng: -76.8867 },
  'portland': { lat: 45.5152, lng: -122.6784 },
  'miami': { lat: 25.7617, lng: -80.1918 },
  'san francisco': { lat: 37.7749, lng: -122.4194 },
  'houston': { lat: 29.7604, lng: -95.3698 },
  'austin': { lat: 30.2672, lng: -97.7431 },
  'denver': { lat: 39.7392, lng: -104.9903 },
  'detroit': { lat: 42.3314, lng: -83.0458 },
  'philadelphia': { lat: 39.9526, lng: -75.1652 },
  'phoenix': { lat: 33.4484, lng: -112.0740 },
  'tokyo': { lat: 35.6762, lng: 139.6503 },
  'london': { lat: 51.5074, lng: -0.1278 },
  'frankfurt': { lat: 50.1109, lng: 8.6821 },
  'dubai': { lat: 25.2048, lng: 55.2708 },
  'lagos': { lat: 6.5244, lng: 3.3792 },
  'sydney': { lat: -33.8688, lng: 151.2093 }
};

/**
 * Resolves latitude and longitude coordinates for any facility, city, state, or address string.
 */
export function getCoordinatesForLocation(locationStr: string): { lat: number; lng: number } {
  if (!locationStr) {
    return { lat: 39.8283, lng: -98.5795 }; // Geographic center of the contiguous US
  }

  const lower = locationStr.toLowerCase().trim();

  // 1. Direct city matches
  for (const [cityName, coords] of Object.entries(KNOWN_CITY_COORDINATES)) {
    if (lower.includes(cityName)) {
      return coords;
    }
  }

  // 2. International hub lookup
  for (const hub of Object.values(INTERNATIONAL_HUBS)) {
    if (
      lower.includes(hub.name.toLowerCase()) ||
      lower.includes(hub.country.toLowerCase()) ||
      lower.includes(hub.code.toLowerCase())
    ) {
      return { lat: hub.lat, lng: hub.lon };
    }
  }

  // 3. State facilities check
  for (const [code, info] of Object.entries(US_STATE_FACILITIES)) {
    if (
      lower.includes(info.name.toLowerCase()) ||
      lower.includes(` ${code.toLowerCase()} `) ||
      lower.endsWith(` ${code.toLowerCase()}`) ||
      lower.includes(`, ${code.toLowerCase()}`) ||
      lower.includes(info.defaultFacility.toLowerCase())
    ) {
      return { lat: info.lat, lng: info.lon };
    }
  }

  // 4. Parsed location details
  const parsed = parseLocationDetails(locationStr);
  if (parsed.stateCode && US_STATE_FACILITIES[parsed.stateCode]) {
    const st = US_STATE_FACILITIES[parsed.stateCode];
    return { lat: st.lat, lng: st.lon };
  }

  if (parsed.hubKey && INTERNATIONAL_HUBS[parsed.hubKey]) {
    const hub = INTERNATIONAL_HUBS[parsed.hubKey];
    return { lat: hub.lat, lng: hub.lon };
  }

  // Fallback: Default to US center with slight deterministic pseudo-offset
  const hash = locationStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    lat: 38.0 + ((hash % 10) - 5) * 0.8,
    lng: -95.0 + ((hash % 20) - 10) * 1.2
  };
}

/**
 * Extracts an ordered list of geographic waypoints for a shipment.
 */
export function extractShipmentWaypoints(shipment: Shipment): MapWaypoint[] {
  const waypoints: MapWaypoint[] = [];
  const seenLocations = new Set<string>();

  // 1. Origin Waypoint
  const originCoords = getCoordinatesForLocation(shipment.origin);
  waypoints.push({
    id: `wp-origin-${shipment.id}`,
    name: shipment.origin,
    lat: originCoords.lat,
    lng: originCoords.lng,
    status: 'Origin Facility',
    notes: `Shipment originated from ${shipment.sender_name}`,
    timestamp: shipment.created_at,
    isOrigin: true
  });
  seenLocations.add(shipment.origin.toLowerCase());

  // 2. Tracking Updates / Checkpoints in sequential order
  if (Array.isArray(shipment.tracking_updates) && shipment.tracking_updates.length > 0) {
    const sorted = [...shipment.tracking_updates].sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

    sorted.forEach((up, idx) => {
      const locKey = up.location.toLowerCase();
      // Only add distinct spatial points to avoid overlapping pin clutter
      if (!seenLocations.has(locKey)) {
        seenLocations.add(locKey);
        const coords = getCoordinatesForLocation(up.location);
        const isCurrentLoc = up.location.toLowerCase() === shipment.current_location.toLowerCase();

        waypoints.push({
          id: `wp-scan-${up.id || idx}`,
          name: up.location,
          lat: coords.lat,
          lng: coords.lng,
          status: up.status,
          notes: up.notes,
          timestamp: up.created_at,
          isCurrent: isCurrentLoc
        });
      }
    });
  }

  // 3. Current Location if not yet captured
  const currentLocKey = shipment.current_location.toLowerCase();
  if (!seenLocations.has(currentLocKey)) {
    seenLocations.add(currentLocKey);
    const currCoords = getCoordinatesForLocation(shipment.current_location);
    waypoints.push({
      id: `wp-curr-${shipment.id}`,
      name: shipment.current_location,
      lat: currCoords.lat,
      lng: currCoords.lng,
      status: shipment.current_status,
      notes: `Current package location (${shipment.current_status})`,
      timestamp: shipment.updated_at,
      isCurrent: true
    });
  } else {
    // Mark the existing waypoint as current
    const match = waypoints.find(w => w.name.toLowerCase() === currentLocKey);
    if (match) {
      match.isCurrent = true;
    }
  }

  // 4. Destination Waypoint
  const destLocKey = shipment.destination.toLowerCase();
  const destCoords = getCoordinatesForLocation(shipment.destination);
  if (!seenLocations.has(destLocKey)) {
    waypoints.push({
      id: `wp-dest-${shipment.id}`,
      name: shipment.destination,
      lat: destCoords.lat,
      lng: destCoords.lng,
      status: 'Final Destination',
      notes: `Consignee: ${shipment.receiver_name}. Estimated: ${shipment.estimated_delivery}`,
      isDestination: true
    });
  } else {
    const match = waypoints.find(w => w.name.toLowerCase() === destLocKey);
    if (match) {
      match.isDestination = true;
    }
  }

  return waypoints;
}

/**
 * Calculates center coordinates and optimal zoom level for a list of waypoints.
 */
export function calculateMapBounds(waypoints: MapWaypoint[]): {
  center: { lat: number; lng: number };
  zoom: number;
} {
  if (waypoints.length === 0) {
    return { center: { lat: 39.8283, lng: -98.5795 }, zoom: 4 };
  }

  let minLat = waypoints[0].lat;
  let maxLat = waypoints[0].lat;
  let minLng = waypoints[0].lng;
  let maxLng = waypoints[0].lng;

  waypoints.forEach((wp) => {
    minLat = Math.min(minLat, wp.lat);
    maxLat = Math.max(maxLat, wp.lat);
    minLng = Math.min(minLng, wp.lng);
    maxLng = Math.max(maxLng, wp.lng);
  });

  const centerLat = (minLat + maxLat) / 2;
  const centerLng = (minLng + maxLng) / 2;

  const latDiff = maxLat - minLat;
  const lngDiff = Math.abs(maxLng - minLng);
  const maxDiff = Math.max(latDiff, lngDiff);

  let zoom = 4;
  if (maxDiff < 1) zoom = 9;
  else if (maxDiff < 3) zoom = 7;
  else if (maxDiff < 7) zoom = 6;
  else if (maxDiff < 15) zoom = 5;
  else if (maxDiff < 35) zoom = 4;
  else zoom = 3;

  return {
    center: { lat: centerLat, lng: centerLng },
    zoom
  };
}
