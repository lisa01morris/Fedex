import { ShipmentStatus, TrackingUpdate } from '../types';

export interface StateInfo {
  code: string;
  name: string;
  defaultFacility: string;
  facilityType: 'Mega Distribution Hub' | 'Sorting Center' | 'Regional Hub' | 'Final Facility' | 'Air Cargo Gateway';
  lat: number;
  lon: number;
  neighbors: string[];
}

export interface InternationalHubInfo {
  code: string;
  name: string;
  country: string;
  defaultFacility: string;
  lat: number;
  lon: number;
  usGatewayPreference: 'LAX' | 'JFK' | 'ORD' | 'MIA';
}

// Complete 50 US States + DC with coordinates and geographical neighbor adjacencies
export const US_STATE_FACILITIES: Record<string, StateInfo> = {
  'AL': { code: 'AL', name: 'Alabama', defaultFacility: 'Birmingham Express Terminal', facilityType: 'Sorting Center', lat: 32.8, lon: -86.8, neighbors: ['MS', 'TN', 'GA', 'FL'] },
  'AK': { code: 'AK', name: 'Alaska', defaultFacility: 'Anchorage Air Cargo Gateway', facilityType: 'Air Cargo Gateway', lat: 61.2, lon: -149.9, neighbors: ['WA'] },
  'AZ': { code: 'AZ', name: 'Arizona', defaultFacility: 'Phoenix Cargo Terminal', facilityType: 'Regional Hub', lat: 33.4, lon: -112.0, neighbors: ['CA', 'NV', 'UT', 'NM'] },
  'AR': { code: 'AR', name: 'Arkansas', defaultFacility: 'Little Rock Freight Depot', facilityType: 'Sorting Center', lat: 34.7, lon: -92.3, neighbors: ['MO', 'TN', 'MS', 'LA', 'TX', 'OK'] },
  'CA': { code: 'CA', name: 'California', defaultFacility: 'Los Angeles International Cargo', facilityType: 'Air Cargo Gateway', lat: 36.1, lon: -119.7, neighbors: ['OR', 'NV', 'AZ'] },
  'CO': { code: 'CO', name: 'Colorado', defaultFacility: 'Denver Logistics Terminal', facilityType: 'Regional Hub', lat: 39.5, lon: -105.8, neighbors: ['WY', 'NE', 'KS', 'OK', 'NM', 'UT'] },
  'CT': { code: 'CT', name: 'Connecticut', defaultFacility: 'Connecticut Regional Hub', facilityType: 'Regional Hub', lat: 41.6, lon: -72.7, neighbors: ['NY', 'MA', 'RI'] },
  'DE': { code: 'DE', name: 'Delaware', defaultFacility: 'Wilmington Distribution Depot', facilityType: 'Sorting Center', lat: 39.0, lon: -75.5, neighbors: ['MD', 'PA', 'NJ'] },
  'DC': { code: 'DC', name: 'District of Columbia', defaultFacility: 'Washington Capital Hub', facilityType: 'Regional Hub', lat: 38.9, lon: -77.0, neighbors: ['MD', 'VA'] },
  'FL': { code: 'FL', name: 'Florida', defaultFacility: 'Miami International Hub', facilityType: 'Air Cargo Gateway', lat: 27.8, lon: -81.7, neighbors: ['AL', 'GA'] },
  'GA': { code: 'GA', name: 'Georgia', defaultFacility: 'Atlanta Distribution Gateway', facilityType: 'Mega Distribution Hub', lat: 32.9, lon: -83.6, neighbors: ['TN', 'NC', 'SC', 'FL', 'AL'] },
  'HI': { code: 'HI', name: 'Hawaii', defaultFacility: 'Honolulu Air Cargo Depot', facilityType: 'Air Cargo Gateway', lat: 21.3, lon: -157.8, neighbors: ['CA'] },
  'ID': { code: 'ID', name: 'Idaho', defaultFacility: 'Boise Intermodal Gateway', facilityType: 'Regional Hub', lat: 44.2, lon: -114.5, neighbors: ['WA', 'OR', 'NV', 'UT', 'WY', 'MT'] },
  'IL': { code: 'IL', name: 'Illinois', defaultFacility: 'Chicago Freight Terminal', facilityType: 'Mega Distribution Hub', lat: 40.3, lon: -88.9, neighbors: ['WI', 'IA', 'MO', 'KY', 'IN'] },
  'IN': { code: 'IN', name: 'Indiana', defaultFacility: 'Indianapolis Sorting Hub', facilityType: 'Mega Distribution Hub', lat: 39.8, lon: -86.2, neighbors: ['MI', 'IL', 'KY', 'OH'] },
  'IA': { code: 'IA', name: 'Iowa', defaultFacility: 'Des Moines Regional Depot', facilityType: 'Sorting Center', lat: 42.0, lon: -93.2, neighbors: ['MN', 'WI', 'IL', 'MO', 'NE', 'SD'] },
  'KS': { code: 'KS', name: 'Kansas', defaultFacility: 'Kansas City Express Nexus', facilityType: 'Regional Hub', lat: 38.5, lon: -96.7, neighbors: ['NE', 'MO', 'OK', 'CO'] },
  'KY': { code: 'KY', name: 'Kentucky', defaultFacility: 'Louisville Air Cargo Nexus', facilityType: 'Mega Distribution Hub', lat: 37.7, lon: -84.7, neighbors: ['IL', 'IN', 'OH', 'WV', 'VA', 'TN', 'MO'] },
  'LA': { code: 'LA', name: 'Louisiana', defaultFacility: 'New Orleans Freight Terminal', facilityType: 'Sorting Center', lat: 31.2, lon: -91.9, neighbors: ['AR', 'MS', 'TX'] },
  'ME': { code: 'ME', name: 'Maine', defaultFacility: 'Portland Northern Terminal', facilityType: 'Regional Hub', lat: 45.3, lon: -69.4, neighbors: ['NH'] },
  'MD': { code: 'MD', name: 'Maryland', defaultFacility: 'Baltimore Distribution Depot', facilityType: 'Sorting Center', lat: 39.0, lon: -76.6, neighbors: ['PA', 'DE', 'VA', 'WV', 'DC'] },
  'MA': { code: 'MA', name: 'Massachusetts', defaultFacility: 'Boston Express Terminal', facilityType: 'Regional Hub', lat: 42.4, lon: -71.4, neighbors: ['NY', 'VT', 'NH', 'RI', 'CT'] },
  'MI': { code: 'MI', name: 'Michigan', defaultFacility: 'Detroit Freight Terminal', facilityType: 'Sorting Center', lat: 44.3, lon: -85.6, neighbors: ['WI', 'IN', 'OH'] },
  'MN': { code: 'MN', name: 'Minnesota', defaultFacility: 'Minneapolis Twin Cities Hub', facilityType: 'Regional Hub', lat: 46.7, lon: -94.6, neighbors: ['ND', 'SD', 'IA', 'WI'] },
  'MS': { code: 'MS', name: 'Mississippi', defaultFacility: 'Jackson Distribution Center', facilityType: 'Sorting Center', lat: 32.7, lon: -89.7, neighbors: ['TN', 'AL', 'LA', 'AR'] },
  'MO': { code: 'MO', name: 'Missouri', defaultFacility: 'St. Louis Intermodal Gateway', facilityType: 'Regional Hub', lat: 38.6, lon: -92.2, neighbors: ['IA', 'IL', 'KY', 'TN', 'AR', 'OK', 'KS', 'NE'] },
  'MT': { code: 'MT', name: 'Montana', defaultFacility: 'Billings Logistics Gateway', facilityType: 'Regional Hub', lat: 46.9, lon: -110.4, neighbors: ['ID', 'WY', 'SD', 'ND'] },
  'NE': { code: 'NE', name: 'Nebraska', defaultFacility: 'Omaha Intermodal Hub', facilityType: 'Sorting Center', lat: 41.5, lon: -99.8, neighbors: ['SD', 'IA', 'MO', 'KS', 'CO', 'WY'] },
  'NV': { code: 'NV', name: 'Nevada', defaultFacility: 'Nevada Overland Depot', facilityType: 'Regional Hub', lat: 38.8, lon: -116.4, neighbors: ['OR', 'ID', 'UT', 'AZ', 'CA'] },
  'NH': { code: 'NH', name: 'New Hampshire', defaultFacility: 'Manchester Air Terminal', facilityType: 'Sorting Center', lat: 43.2, lon: -71.5, neighbors: ['VT', 'ME', 'MA'] },
  'NJ': { code: 'NJ', name: 'New Jersey', defaultFacility: 'New Jersey Sorting Center', facilityType: 'Sorting Center', lat: 40.1, lon: -74.4, neighbors: ['NY', 'PA', 'DE'] },
  'NM': { code: 'NM', name: 'New Mexico', defaultFacility: 'Albuquerque Intermodal Terminal', facilityType: 'Regional Hub', lat: 34.5, lon: -105.9, neighbors: ['AZ', 'UT', 'CO', 'OK', 'TX'] },
  'NY': { code: 'NY', name: 'New York', defaultFacility: 'New York Mega Distribution Hub', facilityType: 'Mega Distribution Hub', lat: 42.2, lon: -74.9, neighbors: ['VT', 'MA', 'CT', 'NJ', 'PA'] },
  'NC': { code: 'NC', name: 'North Carolina', defaultFacility: 'Charlotte Express Hub', facilityType: 'Mega Distribution Hub', lat: 35.8, lon: -79.8, neighbors: ['VA', 'TN', 'GA', 'SC'] },
  'ND': { code: 'ND', name: 'North Dakota', defaultFacility: 'Fargo Air Gateway', facilityType: 'Regional Hub', lat: 47.5, lon: -100.5, neighbors: ['MT', 'SD', 'MN'] },
  'OH': { code: 'OH', name: 'Ohio', defaultFacility: 'Ohio Air Freight Gateway', facilityType: 'Regional Hub', lat: 40.4, lon: -82.9, neighbors: ['MI', 'IN', 'KY', 'WV', 'PA'] },
  'OK': { code: 'OK', name: 'Oklahoma', defaultFacility: 'Oklahoma City Freight Depot', facilityType: 'Sorting Center', lat: 35.5, lon: -97.5, neighbors: ['KS', 'MO', 'AR', 'TX', 'NM', 'CO'] },
  'OR': { code: 'OR', name: 'Oregon', defaultFacility: 'Portland Pacific Gateway', facilityType: 'Regional Hub', lat: 43.8, lon: -120.6, neighbors: ['WA', 'ID', 'NV', 'CA'] },
  'PA': { code: 'PA', name: 'Pennsylvania', defaultFacility: 'Pennsylvania Intermodal Terminal', facilityType: 'Sorting Center', lat: 41.2, lon: -77.2, neighbors: ['NY', 'NJ', 'DE', 'MD', 'WV', 'OH'] },
  'RI': { code: 'RI', name: 'Rhode Island', defaultFacility: 'Rhode Island Final Facility', facilityType: 'Final Facility', lat: 41.6, lon: -71.5, neighbors: ['CT', 'MA'] },
  'SC': { code: 'SC', name: 'South Carolina', defaultFacility: 'Columbia Cargo Hub', facilityType: 'Sorting Center', lat: 33.8, lon: -81.2, neighbors: ['NC', 'GA'] },
  'SD': { code: 'SD', name: 'South Dakota', defaultFacility: 'Sioux Falls Express Center', facilityType: 'Sorting Center', lat: 43.9, lon: -99.9, neighbors: ['ND', 'MN', 'IA', 'NE', 'WY', 'MT'] },
  'TN': { code: 'TN', name: 'Tennessee', defaultFacility: 'Memphis Global SuperHub', facilityType: 'Mega Distribution Hub', lat: 35.5, lon: -86.6, neighbors: ['KY', 'VA', 'NC', 'GA', 'AL', 'MS', 'AR', 'MO'] },
  'TX': { code: 'TX', name: 'Texas', defaultFacility: 'Dallas-Fort Worth Super Hub', facilityType: 'Mega Distribution Hub', lat: 31.9, lon: -99.9, neighbors: ['NM', 'OK', 'AR', 'LA'] },
  'UT': { code: 'UT', name: 'Utah', defaultFacility: 'Salt Lake City Freight Hub', facilityType: 'Regional Hub', lat: 39.3, lon: -111.1, neighbors: ['ID', 'WY', 'CO', 'AZ', 'NV', 'NM'] },
  'VT': { code: 'VT', name: 'Vermont', defaultFacility: 'Burlington Regional Depot', facilityType: 'Regional Hub', lat: 44.6, lon: -72.6, neighbors: ['NY', 'NH', 'MA'] },
  'VA': { code: 'VA', name: 'Virginia', defaultFacility: 'Richmond Sorting Center', facilityType: 'Sorting Center', lat: 37.4, lon: -78.7, neighbors: ['MD', 'DC', 'WV', 'KY', 'TN', 'NC'] },
  'WA': { code: 'WA', name: 'Washington', defaultFacility: 'Seattle-Tacoma Freight Gateway', facilityType: 'Regional Hub', lat: 47.7, lon: -120.7, neighbors: ['OR', 'ID'] },
  'WV': { code: 'WV', name: 'West Virginia', defaultFacility: 'Charleston Intermodal Depot', facilityType: 'Sorting Center', lat: 38.6, lon: -80.6, neighbors: ['OH', 'PA', 'MD', 'VA', 'KY'] },
  'WI': { code: 'WI', name: 'Wisconsin', defaultFacility: 'Milwaukee Express Terminal', facilityType: 'Sorting Center', lat: 43.8, lon: -89.6, neighbors: ['MN', 'IA', 'IL', 'MI'] },
  'WY': { code: 'WY', name: 'Wyoming', defaultFacility: 'Cheyenne Logistics Station', facilityType: 'Regional Hub', lat: 43.1, lon: -107.3, neighbors: ['MT', 'SD', 'NE', 'CO', 'UT', 'ID'] }
};

// Global International Hubs
export const INTERNATIONAL_HUBS: Record<string, InternationalHubInfo> = {
  'TYO': { code: 'TYO', name: 'Tokyo', country: 'Japan', defaultFacility: 'Tokyo Global Hub, Japan', lat: 35.55, lon: 139.78, usGatewayPreference: 'LAX' },
  'LHR': { code: 'LHR', name: 'London', country: 'United Kingdom', defaultFacility: 'London Heathrow Cargo, UK', lat: 51.47, lon: -0.45, usGatewayPreference: 'JFK' },
  'FRA': { code: 'FRA', name: 'Frankfurt', country: 'Germany', defaultFacility: 'Frankfurt Logistics Terminal, Germany', lat: 50.04, lon: 8.56, usGatewayPreference: 'JFK' },
  'DXB': { code: 'DXB', name: 'Dubai', country: 'United Arab Emirates', defaultFacility: 'Dubai Air Cargo Gateway, UAE', lat: 25.25, lon: 55.37, usGatewayPreference: 'JFK' },
  'LOS': { code: 'LOS', name: 'Lagos', country: 'Nigeria', defaultFacility: 'Lagos Sorting Center, Nigeria', lat: 6.58, lon: 3.32, usGatewayPreference: 'JFK' },
  'SYD': { code: 'SYD', name: 'Sydney', country: 'Australia', defaultFacility: 'Sydney Air Cargo Terminal, Australia', lat: -33.94, lon: 151.18, usGatewayPreference: 'LAX' },
  'HKG': { code: 'HKG', name: 'Hong Kong', country: 'Hong Kong', defaultFacility: 'Hong Kong Intermodal Gateway', lat: 22.31, lon: 113.92, usGatewayPreference: 'LAX' },
  'SIN': { code: 'SIN', name: 'Singapore', country: 'Singapore', defaultFacility: 'Singapore Changi Air Logistics', lat: 1.36, lon: 103.99, usGatewayPreference: 'LAX' },
  'YYZ': { code: 'YYZ', name: 'Toronto', country: 'Canada', defaultFacility: 'Toronto Express Gateway, Canada', lat: 43.68, lon: -79.62, usGatewayPreference: 'ORD' },
  'CDG': { code: 'CDG', name: 'Paris', country: 'France', defaultFacility: 'Paris Charles de Gaulle Cargo, France', lat: 49.01, lon: 2.55, usGatewayPreference: 'JFK' }
};

export interface ExtractedLocation {
  isInternational: boolean;
  stateCode?: string;
  stateName?: string;
  countryCode?: string;
  countryName?: string;
  facilityName: string;
  hubKey?: string;
  city?: string;
}

/**
 * Extracts comprehensive geographic metadata from any location, address, or facility string.
 */
export function extractStateInfo(locationStr: string): { stateCode: string; stateName: string; facilityName: string } {
  const meta = parseLocationDetails(locationStr);
  return {
    stateCode: meta.stateCode || (meta.isInternational ? meta.hubKey || 'INTL' : 'US'),
    stateName: meta.stateName || meta.countryName || meta.city || 'Regional Depot',
    facilityName: meta.facilityName
  };
}

export function parseLocationDetails(locationStr: string): ExtractedLocation {
  if (!locationStr) {
    return { isInternational: false, stateCode: 'US', stateName: 'Domestic Corridor', facilityName: 'FedEEXX Logistics Node' };
  }

  const str = locationStr.trim();
  const lower = str.toLowerCase();

  // 1. Check International Hubs
  if (lower.includes('tokyo') || lower.includes('japan')) {
    return { isInternational: true, hubKey: 'TYO', countryName: 'Japan', city: 'Tokyo', facilityName: 'Tokyo Global Hub' };
  }
  if (lower.includes('london') || lower.includes('heathrow') || lower.includes('united kingdom') || lower.includes(', uk') || lower.includes('england')) {
    return { isInternational: true, hubKey: 'LHR', countryName: 'United Kingdom', city: 'London', facilityName: 'London Heathrow Cargo' };
  }
  if (lower.includes('frankfurt') || lower.includes('germany') || lower.includes('deutschland')) {
    return { isInternational: true, hubKey: 'FRA', countryName: 'Germany', city: 'Frankfurt', facilityName: 'Frankfurt Logistics Terminal' };
  }
  if (lower.includes('dubai') || lower.includes('uae') || lower.includes('emirates')) {
    return { isInternational: true, hubKey: 'DXB', countryName: 'United Arab Emirates', city: 'Dubai', facilityName: 'Dubai Air Cargo Gateway' };
  }
  if (lower.includes('lagos') || lower.includes('nigeria')) {
    return { isInternational: true, hubKey: 'LOS', countryName: 'Nigeria', city: 'Lagos', facilityName: 'Lagos Sorting Center' };
  }
  if (lower.includes('sydney') || lower.includes('australia')) {
    return { isInternational: true, hubKey: 'SYD', countryName: 'Australia', city: 'Sydney', facilityName: 'Sydney Air Cargo Terminal' };
  }
  if (lower.includes('hong kong') || lower.includes('hkg')) {
    return { isInternational: true, hubKey: 'HKG', countryName: 'Hong Kong', city: 'Hong Kong', facilityName: 'Hong Kong Intermodal Gateway' };
  }
  if (lower.includes('singapore')) {
    return { isInternational: true, hubKey: 'SIN', countryName: 'Singapore', city: 'Singapore', facilityName: 'Singapore Changi Air Logistics' };
  }
  if (lower.includes('toronto') || lower.includes('canada')) {
    return { isInternational: true, hubKey: 'YYZ', countryName: 'Canada', city: 'Toronto', facilityName: 'Toronto Express Gateway' };
  }
  if (lower.includes('paris') || lower.includes('france')) {
    return { isInternational: true, hubKey: 'CDG', countryName: 'France', city: 'Paris', facilityName: 'Paris Charles de Gaulle Cargo' };
  }

  // 2. Check US Major Hubs by Facility Name
  if (lower.includes('new york mega distribution hub') || (lower.includes('new york') && !lower.includes('new york avenue'))) {
    return { isInternational: false, stateCode: 'NY', stateName: 'New York', facilityName: 'New York Mega Distribution Hub' };
  }
  if (lower.includes('los angeles international cargo') || lower.includes('los angeles')) {
    return { isInternational: false, stateCode: 'CA', stateName: 'California', facilityName: 'Los Angeles International Cargo' };
  }
  if (lower.includes('chicago freight terminal') || lower.includes('chicago')) {
    return { isInternational: false, stateCode: 'IL', stateName: 'Illinois', facilityName: 'Chicago Freight Terminal' };
  }
  if (lower.includes('dallas-fort worth') || lower.includes('dallas') || lower.includes('fort worth') || lower.includes('houston') || lower.includes('austin')) {
    return { isInternational: false, stateCode: 'TX', stateName: 'Texas', facilityName: 'Dallas-Fort Worth Super Hub' };
  }
  if (lower.includes('atlanta distribution gateway') || lower.includes('atlanta')) {
    return { isInternational: false, stateCode: 'GA', stateName: 'Georgia', facilityName: 'Atlanta Distribution Gateway' };
  }
  if (lower.includes('miami international hub') || lower.includes('miami')) {
    return { isInternational: false, stateCode: 'FL', stateName: 'Florida', facilityName: 'Miami International Hub' };
  }
  if (lower.includes('memphis global superhub') || lower.includes('memphis')) {
    return { isInternational: false, stateCode: 'TN', stateName: 'Tennessee', facilityName: 'Memphis Global SuperHub' };
  }

  // 3. Match by State Name or 2-letter Code in comma separated segments
  // e.g. "Providence, RI, USA", "Austin, TX", "Seattle, WA 98101", "Miami, Florida"
  for (const [code, info] of Object.entries(US_STATE_FACILITIES)) {
    const codeRegex = new RegExp(`(?:,\\s*|\\b)${code}(?:\\s*,|\\s*\\d{5}|\\b)`, 'i');
    const nameRegex = new RegExp(`\\b${info.name}\\b`, 'i');
    if (codeRegex.test(str) || nameRegex.test(str)) {
      return {
        isInternational: false,
        stateCode: code,
        stateName: info.name,
        facilityName: info.defaultFacility,
        city: str.split(',')[0].trim()
      };
    }
  }

  // Regex check for 2-letter uppercase word
  const match2 = str.match(/,\s*([A-Za-z]{2})(?:\s*,\s*USA|\s+\d{5})?/);
  if (match2 && match2[1]) {
    const candidate = match2[1].toUpperCase();
    if (US_STATE_FACILITIES[candidate]) {
      return {
        isInternational: false,
        stateCode: candidate,
        stateName: US_STATE_FACILITIES[candidate].name,
        facilityName: US_STATE_FACILITIES[candidate].defaultFacility,
        city: str.split(',')[0].trim()
      };
    }
  }

  // Fallback
  const firstPart = str.split(',')[0].trim();
  return {
    isInternational: false,
    stateCode: 'US',
    stateName: firstPart || 'United States',
    facilityName: str
  };
}

/**
 * Calculates Euclidean distance between two geographic coordinates.
 */
function geoDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = lat1 - lat2;
  const dLon = lon1 - lon2;
  return Math.sqrt(dLat * dLat + dLon * dLon);
}

/**
 * Finds the optimal continuous state-by-state geographic transit path using A* search on the neighbor graph.
 */
export function findGeographicStatePath(startState: string, endState: string): string[] {
  if (startState === endState) {
    return [startState];
  }

  const startNode = US_STATE_FACILITIES[startState];
  const endNode = US_STATE_FACILITIES[endState];

  if (!startNode || !endNode) {
    return [startState, endState];
  }

  // Priority queue item: [stateCode, path, costSoFar, estimatedTotalCost]
  const openSet: Array<{ state: string; path: string[]; g: number; f: number }> = [
    { state: startState, path: [startState], g: 0, f: geoDistance(startNode.lat, startNode.lon, endNode.lat, endNode.lon) }
  ];
  const closedSet = new Set<string>();

  while (openSet.length > 0) {
    // Sort by lowest f score
    openSet.sort((a, b) => a.f - b.f);
    const current = openSet.shift()!;

    if (current.state === endState) {
      return current.path;
    }

    closedSet.add(current.state);

    const currentNode = US_STATE_FACILITIES[current.state];
    if (!currentNode) continue;

    for (const neighbor of currentNode.neighbors) {
      if (closedSet.has(neighbor)) continue;

      const neighborNode = US_STATE_FACILITIES[neighbor];
      if (!neighborNode) continue;

      const stepDist = geoDistance(currentNode.lat, currentNode.lon, neighborNode.lat, neighborNode.lon);
      const h = geoDistance(neighborNode.lat, neighborNode.lon, endNode.lat, endNode.lon);
      const g = current.g + stepDist;
      const f = g + h;

      const existing = openSet.find(item => item.state === neighbor);
      if (!existing) {
        openSet.push({ state: neighbor, path: [...current.path, neighbor], g, f });
      } else if (g < existing.g) {
        existing.g = g;
        existing.f = f;
        existing.path = [...current.path, neighbor];
      }
    }
  }

  // Direct line fallback if no continuous path found
  return [startState, endState];
}

/**
 * Checks if a note is a special admin message that needs visual highlighting.
 */
export function isSpecialAdminNote(notes?: string): {
  isSpecial: boolean;
  type: 'fee' | 'verification' | 'charges' | 'customs' | 'instruction' | 'override' | 'normal';
  badgeLabel: string;
} {
  if (!notes) return { isSpecial: false, type: 'normal', badgeLabel: '' };

  const lower = notes.toLowerCase();

  if (lower.includes('customs fee') || lower.includes('fee required') || lower.includes('duty payment') || lower.includes('import fee')) {
    return { isSpecial: true, type: 'fee', badgeLabel: 'Customs Fee Required' };
  }
  if (lower.includes('held for verification') || lower.includes('verification hold') || lower.includes('security hold') || lower.includes('inspection hold')) {
    return { isSpecial: true, type: 'verification', badgeLabel: 'Package Held For Verification' };
  }
  if (lower.includes('additional charges') || lower.includes('charges apply') || lower.includes('surcharge') || lower.includes('payment upon arrival')) {
    return { isSpecial: true, type: 'charges', badgeLabel: 'Additional Charges Apply' };
  }
  if (lower.includes('customs clearance') || lower.includes('customs broker') || lower.includes('border protection')) {
    return { isSpecial: true, type: 'customs', badgeLabel: 'Customs Operation' };
  }
  if (lower.includes('by operations control') || lower.includes('authority override')) {
    return { isSpecial: true, type: 'override', badgeLabel: 'Admin Authority Override' };
  }
  if (lower.includes('special notice') || lower.includes('admin notice') || lower.includes('urgent') || lower.includes('attention')) {
    return { isSpecial: true, type: 'instruction', badgeLabel: 'Special Admin Notice' };
  }

  return { isSpecial: false, type: 'normal', badgeLabel: '' };
}

/**
 * Generates an end-to-end dynamically ordered state/hub travel path based on the origin and destination.
 * Automatically resolves international transoceanic flights and continuous domestic state corridors.
 */
export function generateStateByStateCheckpoints(
  origin: string,
  destination: string,
  shipmentId: string,
  options?: {
    customAdminNotes?: Record<string, string>;
    targetStatus?: ShipmentStatus;
    startDate?: Date;
    serviceType?: string;
  }
): TrackingUpdate[] {
  const originMeta = parseLocationDetails(origin);
  const destMeta = parseLocationDetails(destination);

  const updates: TrackingUpdate[] = [];
  const baseTime = options?.startDate ? new Date(options.startDate) : new Date(Date.now() - 40 * 60 * 60 * 1000);
  let currentTime = new Date(baseTime);

  const formatTimestamp = (d: Date) => d.toISOString().replace('T', ' ').substring(0, 16);
  const addMinutes = (d: Date, mins: number) => {
    d.setMinutes(d.getMinutes() + mins);
    return new Date(d);
  };

  // Case 1: International to US Domestic
  if (originMeta.isInternational && !destMeta.isInternational) {
    const intlHub = originMeta.hubKey ? INTERNATIONAL_HUBS[originMeta.hubKey] : null;
    const originFacility = originMeta.facilityName || 'International Gateway Cargo';
    const originLoc = intlHub ? `${intlHub.defaultFacility}` : origin;

    // Checkpoint 1: Origin creation
    updates.push({
      id: `scan-0-origin-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'Shipment Created',
      location: originLoc,
      notes: `Air waybill and export customs declaration generated at ${originFacility}.`,
      created_at: formatTimestamp(currentTime)
    });

    currentTime = addMinutes(currentTime, 180);

    // Checkpoint 2: Depart Origin International Airport
    updates.push({
      id: `scan-1-origin-dep-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'Package Received',
      location: originLoc,
      notes: `Departed ${originMeta.countryName || 'Origin'} aboard FedEEXX Intercontinental Air Freight flight.`,
      created_at: formatTimestamp(currentTime)
    });

    currentTime = addMinutes(currentTime, 480);

    // Determine US Port of Entry
    const destState = destMeta.stateCode || 'NY';
    const destStateObj = US_STATE_FACILITIES[destState];
    let usGatewayState = 'NY';
    if (intlHub?.usGatewayPreference === 'LAX' || (destStateObj && destStateObj.lon < -100)) {
      usGatewayState = 'CA';
    } else if (destStateObj && destStateObj.lat < 33) {
      usGatewayState = 'FL';
    } else if (destStateObj && destStateObj.lon < -80 && destStateObj.lon > -95) {
      usGatewayState = 'IL';
    }

    const gatewayFacility = US_STATE_FACILITIES[usGatewayState].defaultFacility;

    // Checkpoint 3: International Airway Transit
    const flightCorridor = usGatewayState === 'CA' ? 'Trans-Pacific Air Corridor' : 'North Atlantic Air Cargo Corridor';
    updates.push({
      id: `scan-2-flight-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'In Transit',
      location: flightCorridor,
      notes: `In flight across ${flightCorridor}. High-altitude pressurized container tracking active.`,
      created_at: formatTimestamp(currentTime)
    });

    currentTime = addMinutes(currentTime, 360);

    // Checkpoint 4: US Port of Entry Clearance
    updates.push({
      id: `scan-3-port-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'Distribution Center',
      location: `${gatewayFacility}, ${usGatewayState}`,
      notes: `Arrived at Port of Entry (${gatewayFacility}). U.S. Customs and Border Protection cleared.`,
      created_at: formatTimestamp(currentTime)
    });

    // Interstate travel from US Gateway to Destination State
    const interstatePath = findGeographicStatePath(usGatewayState, destState);
    for (let i = 1; i < interstatePath.length; i++) {
      const stateCode = interstatePath[i];
      const isFinal = i === interstatePath.length - 1;
      const sMeta = US_STATE_FACILITIES[stateCode] || { name: stateCode, defaultFacility: `${stateCode} Regional Hub`, facilityType: 'Sorting Center' };

      currentTime = addMinutes(currentTime, 180 + Math.floor(Math.random() * 60));
      const customNote = options?.customAdminNotes?.[stateCode];
      let note = `Arrived in ${sMeta.name} ${isFinal ? 'Final Delivery Facility' : sMeta.facilityType}.`;
      if (customNote) note += ` [Notice: ${customNote}]`;

      updates.push({
        id: `scan-us-${i}-${stateCode}-${Date.now()}`,
        shipment_id: shipmentId,
        status: isFinal ? 'Distribution Center' : 'In Transit',
        location: `${sMeta.defaultFacility}, ${stateCode}`,
        notes: note,
        created_at: formatTimestamp(currentTime)
      });
    }
  } 
  // Case 2: US Domestic to US Domestic (or unknown regions)
  else {
    const originState = originMeta.stateCode && US_STATE_FACILITIES[originMeta.stateCode] ? originMeta.stateCode : 'NY';
    const destState = destMeta.stateCode && US_STATE_FACILITIES[destMeta.stateCode] ? destMeta.stateCode : 'CA';

    const originFacilityMeta = US_STATE_FACILITIES[originState];
    const originFacility = originMeta.facilityName || originFacilityMeta.defaultFacility;

    // Checkpoint 1: Label created at Origin
    updates.push({
      id: `scan-0-origin-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'Shipment Created',
      location: `${originFacility}, ${originState}`,
      notes: `Shipping label created and manifests registered at ${originFacility}.`,
      created_at: formatTimestamp(currentTime)
    });

    currentTime = addMinutes(currentTime, 120);

    // Checkpoint 2: Departed Origin
    updates.push({
      id: `scan-1-origin-dep-${Date.now()}`,
      shipment_id: shipmentId,
      status: 'Package Received',
      location: `${originFacility}, ${originState}`,
      notes: `Departed ${originFacilityMeta.name} Facility. Dispatched into FedEEXX interstate logistics network.`,
      created_at: formatTimestamp(currentTime)
    });

    // Compute continuous geographic path
    const statePath = findGeographicStatePath(originState, destState);

    for (let i = 1; i < statePath.length; i++) {
      const currentStateCode = statePath[i];
      const isDestinationState = i === statePath.length - 1;
      const stateMeta = US_STATE_FACILITIES[currentStateCode] || {
        name: currentStateCode,
        defaultFacility: `${currentStateCode} Regional Terminal`,
        facilityType: isDestinationState ? 'Final Facility' : 'Sorting Center'
      };

      currentTime = addMinutes(currentTime, 180 + Math.floor(Math.random() * 45));
      const customNote = options?.customAdminNotes?.[currentStateCode];

      let arrivalNote = `Arrived in ${stateMeta.name} ${isDestinationState ? 'Final Delivery Facility' : stateMeta.facilityType}.`;
      if (customNote) {
        arrivalNote = `${arrivalNote} [Notice: ${customNote}]`;
      }

      updates.push({
        id: `scan-${i}-arr-${currentStateCode}-${Date.now()}`,
        shipment_id: shipmentId,
        status: isDestinationState ? 'Distribution Center' : 'In Transit',
        location: `${stateMeta.defaultFacility}, ${currentStateCode}`,
        notes: arrivalNote,
        created_at: formatTimestamp(currentTime)
      });

      // If not final destination state, add departure from that state
      if (!isDestinationState) {
        currentTime = addMinutes(currentTime, 140 + Math.floor(Math.random() * 40));
        updates.push({
          id: `scan-${i}-dep-${currentStateCode}-${Date.now()}`,
          shipment_id: shipmentId,
          status: 'In Transit',
          location: `${stateMeta.defaultFacility}, ${currentStateCode}`,
          notes: `Departed ${stateMeta.name}. Transiting along priority freight corridor toward ${destMeta.stateName || 'destination'}.`,
          created_at: formatTimestamp(currentTime)
        });
      }
    }
  }

  // Final Step: Out For Delivery and Delivered
  const destCity = destination.split(',')[0].trim() || destMeta.city || 'Destination';
  const destStateLabel = destMeta.stateCode || 'US';

  currentTime = addMinutes(currentTime, 120);
  updates.push({
    id: `scan-final-out-${Date.now()}`,
    shipment_id: shipmentId,
    status: 'Out For Delivery',
    location: `${destCity}, ${destStateLabel}`,
    notes: `Out for Delivery. Loaded onto local FedEEXX electric courier fleet for final delivery.`,
    created_at: formatTimestamp(currentTime)
  });

  currentTime = addMinutes(currentTime, 90);
  updates.push({
    id: `scan-final-del-${Date.now()}`,
    shipment_id: shipmentId,
    status: 'Delivered',
    location: `${destCity}, ${destStateLabel}`,
    notes: `Delivered. Package signed and left at front desk / receiving dock. Thank you for choosing FedEEXX.`,
    created_at: formatTimestamp(currentTime)
  });

  return updates;
}

/**
 * Calls the backend Gemini AI dispatch endpoint to dynamically arrange
 * checkpoint sequences based on origin and destination.
 * Falls back to the local geographic path solver if the backend is unreachable.
 */
export async function fetchAiDynamicRoute(
  origin: string,
  destination: string,
  trackingNumber: string,
  options?: {
    serviceType?: string;
    packageDescription?: string;
    senderName?: string;
    receiverName?: string;
  }
): Promise<{ updates: TrackingUpdate[]; corridorName: string }> {
  try {
    const response = await fetch('/api/ai/generate-route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        origin,
        destination,
        trackingNumber,
        serviceType: options?.serviceType,
        packageDescription: options?.packageDescription,
        senderName: options?.senderName,
        receiverName: options?.receiverName
      })
    });

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data.updates) && data.updates.length > 0) {
        return {
          updates: data.updates,
          corridorName: data.corridorName || `${origin.split(',')[0]} ➔ ${destination.split(',')[0]} Transit Corridor`
        };
      }
    }
  } catch (err) {
    console.warn('AI route endpoint unavailable, applying local geographic solver:', err);
  }

  // Fallback to local continuous geographic path solver
  const updates = generateStateByStateCheckpoints(origin, destination, trackingNumber, {
    serviceType: options?.serviceType
  });
  return {
    updates,
    corridorName: `${origin.split(',')[0]} ➔ ${destination.split(',')[0]} Priority Corridor`
  };
}
