import { OFFICIAL_FACILITIES } from '../types';

export type FacilityType = 'airport' | 'warehouse' | 'sorting';

export interface FacilityInfo {
  name: string;
  code: string;
  city: string;
  country: string;
  type: FacilityType;
  typeLabel: string;
  region: string;
  description: string;
}

export const FACILITY_DIRECTORY: Record<string, FacilityInfo> = {
  'Tokyo Global Hub': {
    name: 'Tokyo Global Hub',
    code: 'HND-GH',
    city: 'Tokyo',
    country: 'Japan',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'Asia-Pacific',
    description: 'Premier trans-Pacific air cargo terminal and high-speed automated sorting gateway.'
  },
  'Los Angeles International Cargo': {
    name: 'Los Angeles International Cargo',
    code: 'LAX-IC',
    city: 'Los Angeles',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America West',
    description: 'Primary west-coast intercontinental air freight interchange and customs broker hub.'
  },
  'Chicago Freight Terminal': {
    name: 'Chicago Freight Terminal',
    code: 'ORD-FT',
    city: 'Chicago',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America Central',
    description: 'Central rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Lagos Sorting Center': {
    name: 'Lagos Sorting Center',
    code: 'LOS-SC',
    city: 'Lagos',
    country: 'Nigeria',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'West Africa',
    description: 'High-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'London Heathrow Cargo': {
    name: 'London Heathrow Cargo',
    code: 'LHR-CG',
    city: 'London',
    country: 'United Kingdom',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'Europe / UK',
    description: 'European gateway hub handling priority transatlantic and intra-European air manifests.'
  },
  'New York Mega Distribution Hub': {
    name: 'New York Mega Distribution Hub',
    code: 'JFK-MD',
    city: 'New York',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America East',
    description: 'East coast automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Dubai Air Cargo Gateway': {
    name: 'Dubai Air Cargo Gateway',
    code: 'DXB-GW',
    city: 'Dubai',
    country: 'United Arab Emirates',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'Middle East',
    description: 'Global crossroads air logistics mega-terminal connecting Asia, Europe, and Africa.'
  },
  'Frankfurt Logistics Terminal': {
    name: 'Frankfurt Logistics Terminal',
    code: 'FRA-LT',
    city: 'Frankfurt',
    country: 'Germany',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'Central Europe',
    description: 'Continental European heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Birmingham Freight Terminal': {
    name: 'Birmingham Freight Terminal',
    code: 'BHM-FT',
    city: 'Birmingham',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America South',
    description: 'Central rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Anchorage International Cargo': {
    name: 'Anchorage International Cargo',
    code: 'ANC-IC',
    city: 'Anchorage',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America West',
    description: 'Primary trans-Pacific air freight interchange and customs broker hub.'
  },
  'Phoenix Mega Distribution Hub': {
    name: 'Phoenix Mega Distribution Hub',
    code: 'PHX-MD',
    city: 'Phoenix',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America West',
    description: 'Southwest automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Little Rock Sorting Center': {
    name: 'Little Rock Sorting Center',
    code: 'LIT-SC',
    city: 'Little Rock',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America South',
    description: 'High-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'San Francisco Logistics Terminal': {
    name: 'San Francisco Logistics Terminal',
    code: 'SFO-LT',
    city: 'San Francisco',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America West',
    description: 'West coast heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Denver Air Cargo Gateway': {
    name: 'Denver Air Cargo Gateway',
    code: 'DEN-GW',
    city: 'Denver',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'North America Central',
    description: 'Rocky Mountain air logistics mega-terminal connecting east and west coast networks.'
  },
  'Hartford Freight Terminal': {
    name: 'Hartford Freight Terminal',
    code: 'BDL-FT',
    city: 'Hartford',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America East',
    description: 'New England rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Wilmington Sorting Center': {
    name: 'Wilmington Sorting Center',
    code: 'ILG-SC',
    city: 'Wilmington',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America East',
    description: 'Mid-Atlantic high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Miami International Cargo': {
    name: 'Miami International Cargo',
    code: 'MIA-IC',
    city: 'Miami',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America South',
    description: 'Primary Latin American air freight interchange and customs broker hub.'
  },
  'Atlanta Global Hub': {
    name: 'Atlanta Global Hub',
    code: 'ATL-GH',
    city: 'Atlanta',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America South',
    description: 'Southeast trans-continental air cargo terminal and high-speed automated sorting gateway.'
  },
  'Honolulu Freight Terminal': {
    name: 'Honolulu Freight Terminal',
    code: 'HNL-FT',
    city: 'Honolulu',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America Pacific',
    description: 'Pacific ocean heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Boise Logistics Terminal': {
    name: 'Boise Logistics Terminal',
    code: 'BOI-LT',
    city: 'Boise',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America West',
    description: 'Northwest heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Springfield Sorting Center': {
    name: 'Springfield Sorting Center',
    code: 'SPI-SC',
    city: 'Springfield',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America Central',
    description: 'Midwest high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Indianapolis Air Hub': {
    name: 'Indianapolis Air Hub',
    code: 'IND-AH',
    city: 'Indianapolis',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America Central',
    description: 'Central trans-continental air cargo terminal and high-speed automated sorting gateway.'
  },
  'Des Moines Freight Terminal': {
    name: 'Des Moines Freight Terminal',
    code: 'DSM-FT',
    city: 'Des Moines',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America Central',
    description: 'Midwest rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Wichita Mega Distribution Hub': {
    name: 'Wichita Mega Distribution Hub',
    code: 'ICT-MD',
    city: 'Wichita',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America Central',
    description: 'Plains automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Louisville Global Hub': {
    name: 'Louisville Global Hub',
    code: 'SDF-GH',
    city: 'Louisville',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America Central',
    description: 'Primary express trans-continental air cargo terminal and high-speed automated sorting gateway.'
  },
  'New Orleans Air Cargo Gateway': {
    name: 'New Orleans Air Cargo Gateway',
    code: 'MSY-GW',
    city: 'New Orleans',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'North America South',
    description: 'Gulf Coast air logistics mega-terminal connecting domestic and international networks.'
  },
  'Portland Sorting Center': {
    name: 'Portland Sorting Center',
    code: 'PWM-SC',
    city: 'Portland',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America East',
    description: 'Northeast high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Baltimore Logistics Terminal': {
    name: 'Baltimore Logistics Terminal',
    code: 'BWI-LT',
    city: 'Baltimore',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America East',
    description: 'Mid-Atlantic heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Boston International Cargo': {
    name: 'Boston International Cargo',
    code: 'BOS-IC',
    city: 'Boston',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America East',
    description: 'New England air freight interchange and customs broker hub.'
  },
  'Detroit Freight Terminal': {
    name: 'Detroit Freight Terminal',
    code: 'DTW-FT',
    city: 'Detroit',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America Central',
    description: 'Great Lakes rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Minneapolis Mega Distribution Hub': {
    name: 'Minneapolis Mega Distribution Hub',
    code: 'MSP-MD',
    city: 'Minneapolis',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America Central',
    description: 'Northern automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Jackson Sorting Center': {
    name: 'Jackson Sorting Center',
    code: 'JAN-SC',
    city: 'Jackson',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America South',
    description: 'Deep South high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'St. Louis Logistics Terminal': {
    name: 'St. Louis Logistics Terminal',
    code: 'STL-LT',
    city: 'St. Louis',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America Central',
    description: 'Midwest heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Billings Freight Terminal': {
    name: 'Billings Freight Terminal',
    code: 'BIL-FT',
    city: 'Billings',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America West',
    description: 'Northern Rockies rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Omaha Air Cargo Gateway': {
    name: 'Omaha Air Cargo Gateway',
    code: 'OMA-GW',
    city: 'Omaha',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'North America Central',
    description: 'Plains air logistics mega-terminal connecting regional and national networks.'
  },
  'Las Vegas Sorting Center': {
    name: 'Las Vegas Sorting Center',
    code: 'LAS-SC',
    city: 'Las Vegas',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America West',
    description: 'Desert high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Manchester Logistics Terminal': {
    name: 'Manchester Logistics Terminal',
    code: 'MHT-LT',
    city: 'Manchester',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America East',
    description: 'New England heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Newark International Cargo': {
    name: 'Newark International Cargo',
    code: 'EWR-IC',
    city: 'Newark',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America East',
    description: 'Mid-Atlantic air freight interchange and customs broker hub.'
  },
  'Albuquerque Freight Terminal': {
    name: 'Albuquerque Freight Terminal',
    code: 'ABQ-FT',
    city: 'Albuquerque',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America West',
    description: 'Southwest rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Albany Sorting Center': {
    name: 'Albany Sorting Center',
    code: 'ALB-SC',
    city: 'Albany',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America East',
    description: 'Upstate NY high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Charlotte Mega Distribution Hub': {
    name: 'Charlotte Mega Distribution Hub',
    code: 'CLT-MD',
    city: 'Charlotte',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America South',
    description: 'Southeast automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Fargo Logistics Terminal': {
    name: 'Fargo Logistics Terminal',
    code: 'FAR-LT',
    city: 'Fargo',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America Central',
    description: 'Upper Midwest heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Columbus Air Cargo Gateway': {
    name: 'Columbus Air Cargo Gateway',
    code: 'CMH-GW',
    city: 'Columbus',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'North America Central',
    description: 'Ohio Valley air logistics mega-terminal connecting domestic and international networks.'
  },
  'Oklahoma City Freight Terminal': {
    name: 'Oklahoma City Freight Terminal',
    code: 'OKC-FT',
    city: 'Oklahoma City',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America South',
    description: 'Southern Plains rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Portland International Cargo': {
    name: 'Portland International Cargo',
    code: 'PDX-IC',
    city: 'Portland',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America West',
    description: 'Pacific Northwest air freight interchange and customs broker hub.'
  },
  'Philadelphia Global Hub': {
    name: 'Philadelphia Global Hub',
    code: 'PHL-GH',
    city: 'Philadelphia',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America East',
    description: 'East coast trans-continental air cargo terminal and high-speed automated sorting gateway.'
  },
  'Providence Sorting Center': {
    name: 'Providence Sorting Center',
    code: 'PVD-SC',
    city: 'Providence',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America East',
    description: 'Northeast high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Charleston Logistics Terminal': {
    name: 'Charleston Logistics Terminal',
    code: 'CHS-LT',
    city: 'Charleston',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America South',
    description: 'Southeast heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Sioux Falls Freight Terminal': {
    name: 'Sioux Falls Freight Terminal',
    code: 'FSD-FT',
    city: 'Sioux Falls',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America Central',
    description: 'Dakotas rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Memphis International Cargo': {
    name: 'Memphis International Cargo',
    code: 'MEM-IC',
    city: 'Memphis',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America South',
    description: 'Central premier air freight interchange and express customs broker hub.'
  },
  'Dallas Mega Distribution Hub': {
    name: 'Dallas Mega Distribution Hub',
    code: 'DFW-MD',
    city: 'Dallas',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America South',
    description: 'Texas automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Salt Lake City Air Cargo Gateway': {
    name: 'Salt Lake City Air Cargo Gateway',
    code: 'SLC-GW',
    city: 'Salt Lake City',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Gateway',
    region: 'North America West',
    description: 'Mountain West air logistics mega-terminal connecting regional networks.'
  },
  'Burlington Sorting Center': {
    name: 'Burlington Sorting Center',
    code: 'BTV-SC',
    city: 'Burlington',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America East',
    description: 'Northern New England high-density express regional packet sorting facility and domestic dispatch depot.'
  },
  'Richmond Logistics Terminal': {
    name: 'Richmond Logistics Terminal',
    code: 'RIC-LT',
    city: 'Richmond',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Logistics Freight Terminal',
    region: 'North America East',
    description: 'Mid-Atlantic heavy cargo bonded terminal and air-to-ground routing nexus.'
  },
  'Seattle Global Hub': {
    name: 'Seattle Global Hub',
    code: 'SEA-GH',
    city: 'Seattle',
    country: 'USA',
    type: 'airport',
    typeLabel: 'International Air Hub',
    region: 'North America West',
    description: 'Pacific Northwest trans-continental air cargo terminal and high-speed automated sorting gateway.'
  },
  'Charleston Freight Terminal': {
    name: 'Charleston Freight Terminal',
    code: 'CRW-FT',
    city: 'Charleston',
    country: 'USA',
    type: 'warehouse',
    typeLabel: 'Freight Warehouse Terminal',
    region: 'North America East',
    description: 'Appalachian rail and heavy cargo intermodal transfer depot and temperature-controlled storage.'
  },
  'Milwaukee Mega Distribution Hub': {
    name: 'Milwaukee Mega Distribution Hub',
    code: 'MKE-MD',
    city: 'Milwaukee',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Mega Distribution Center',
    region: 'North America Central',
    description: 'Upper Midwest automated high-throughput sorting center with last-mile fleet dispatch.'
  },
  'Cheyenne Sorting Center': {
    name: 'Cheyenne Sorting Center',
    code: 'CYS-SC',
    city: 'Cheyenne',
    country: 'USA',
    type: 'sorting',
    typeLabel: 'Distribution & Sorting Center',
    region: 'North America West',
    description: 'High Plains high-density express regional packet sorting facility and domestic dispatch depot.'
  }
};

export function getFacilityInfo(facilityName: string): FacilityInfo {
  if (FACILITY_DIRECTORY[facilityName]) {
    return FACILITY_DIRECTORY[facilityName];
  }
  
  const lower = facilityName.toLowerCase();
  let type: FacilityType = 'warehouse';
  let typeLabel = 'Logistics Facility';
  
  if (lower.includes('airport') || lower.includes('air') || lower.includes('cargo') || lower.includes('hub') || lower.includes('heathrow') || lower.includes('gateway')) {
    type = 'airport';
    typeLabel = 'Air Hub';
  } else if (lower.includes('sort') || lower.includes('distribution') || lower.includes('center')) {
    type = 'sorting';
    typeLabel = 'Sorting Center';
  }

  return {
    name: facilityName,
    code: facilityName.substring(0, 3).toUpperCase(),
    city: facilityName.split(' ')[0] || 'Global',
    country: 'International',
    type,
    typeLabel,
    region: 'Global Network',
    description: 'Official FedEEXX registered node.'
  };
}

export interface FacilityRoute {
  id: string;
  name: string;
  description: string;
  corridor: string;
  stops: string[]; // List of facility names in sequential order
  isPreset?: boolean;
}

export const PRESET_FACILITY_ROUTES: FacilityRoute[] = [
  {
    id: 'route-transpacific',
    name: 'Trans-Pacific Priority Air',
    description: 'Primary high-speed Asia to North America East Coast air corridor.',
    corridor: 'Asia ➔ North America',
    stops: [
      'Tokyo Global Hub',
      'Los Angeles International Cargo',
      'Chicago Freight Terminal',
      'New York Mega Distribution Hub'
    ],
    isPreset: true
  },
  {
    id: 'route-transatlantic',
    name: 'Trans-Atlantic Express',
    description: 'Central Europe and UK connecting to North America East Coast.',
    corridor: 'Europe ➔ North America',
    stops: [
      'Frankfurt Logistics Terminal',
      'London Heathrow Cargo',
      'New York Mega Distribution Hub',
      'Chicago Freight Terminal'
    ],
    isPreset: true
  },
  {
    id: 'route-mideast-africa',
    name: 'Middle East - Africa Direct',
    description: 'Strategic link between Gulf Gateway and West African distribution.',
    corridor: 'Middle East ➔ Africa',
    stops: [
      'Dubai Air Cargo Gateway',
      'Lagos Sorting Center',
      'London Heathrow Cargo'
    ],
    isPreset: true
  },
  {
    id: 'route-global-circumnavigation',
    name: 'Global Express Trunk Line',
    description: 'Flagship round-the-world hub network connecting all major continental gateways.',
    corridor: 'Global Transcontinental',
    stops: [
      'Tokyo Global Hub',
      'Dubai Air Cargo Gateway',
      'Frankfurt Logistics Terminal',
      'London Heathrow Cargo',
      'New York Mega Distribution Hub',
      'Los Angeles International Cargo'
    ],
    isPreset: true
  }
];

const ROUTES_STORAGE_KEY = 'fedeexx_facility_routes_v1';

export function getFacilityRoutes(): FacilityRoute[] {
  try {
    const saved = localStorage.getItem(ROUTES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading facility routes:', e);
  }
  return PRESET_FACILITY_ROUTES;
}

export function saveFacilityRoutes(routes: FacilityRoute[]): void {
  try {
    localStorage.setItem(ROUTES_STORAGE_KEY, JSON.stringify(routes));
  } catch (e) {
    console.error('Error saving facility routes:', e);
  }
}

export function findNextSuggestedFacility(currentFacility: string, preferredRouteId?: string): { nextFacility: string; routeName: string } | null {
  const routes = getFacilityRoutes();
  
  // If specific route chosen
  if (preferredRouteId) {
    const r = routes.find(rt => rt.id === preferredRouteId);
    if (r) {
      const idx = r.stops.indexOf(currentFacility);
      if (idx >= 0 && idx < r.stops.length - 1) {
        return { nextFacility: r.stops[idx + 1], routeName: r.name };
      }
    }
  }

  // Otherwise search any matching route
  for (const r of routes) {
    const idx = r.stops.indexOf(currentFacility);
    if (idx >= 0 && idx < r.stops.length - 1) {
      return { nextFacility: r.stops[idx + 1], routeName: r.name };
    }
  }

  return null;
}
