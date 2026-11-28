import React, { useState } from 'react';
import { 
  Building2, 
  Plane, 
  Truck, 
  Layers, 
  MapPin, 
  Clock, 
  Phone, 
  Globe, 
  CheckCircle2, 
  Copy, 
  Check, 
  Search, 
  Navigation,
  ShieldCheck,
  Radio
} from 'lucide-react';

interface LocationsViewProps {
  onNavigateTracking: () => void;
  darkMode: boolean;
}

interface FacilityDetail {
  id: string;
  name: string;
  code: string;
  city: string;
  country: string;
  region: 'Americas' | 'Europe' | 'Asia-Pacific' | 'Middle East & Africa';
  facilityType: 'International Air Cargo Hub' | 'Intermodal Freight Terminal' | 'Regional Distribution & Sorting Center' | 'Air Cargo Gateway' | 'Logistics Terminal';
  iconType: 'airport' | 'warehouse' | 'sorting';
  address: string;
  operatingHours: string;
  contactNumber: string;
  dispatchEmail: string;
  features: string[];
  status: 'Operational' | 'Active Transit';
}

export const LocationsView: React.FC<LocationsViewProps> = ({
  onNavigateTracking,
  darkMode,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const facilities: FacilityDetail[] = [
    {
      id: 'tokyo-hub',
      name: 'Tokyo Global Hub',
      code: 'NRT-HND',
      city: 'Tokyo',
      country: 'Japan',
      region: 'Asia-Pacific',
      facilityType: 'International Air Cargo Hub',
      iconType: 'airport',
      address: '1-1 Ota-ku Haneda Cargo Terminal 3, Tokyo 144-0041, Japan',
      operatingHours: '24 Hours / 7 Days a Week / 365 Days',
      contactNumber: '+81 3-5555-FEDX (4339)',
      dispatchEmail: 'tokyo-dispatch@fedeexx.com',
      features: ['Automated High-Speed Sorting', 'Sub-Zero Cold Chain Hold', 'Direct Tarmac Cargo Escort', 'Customs Fast-Track Lane'],
      status: 'Operational'
    },
    {
      id: 'la-cargo',
      name: 'Los Angeles International Cargo',
      code: 'LAX-PAC',
      city: 'Los Angeles, CA',
      country: 'United States',
      region: 'Americas',
      facilityType: 'Air Cargo Gateway',
      iconType: 'airport',
      address: '5800 World Way West, Air Cargo Center Gate 4, Los Angeles, CA 90045, USA',
      operatingHours: '24 Hours / 7 Days a Week',
      contactNumber: '+1 (800) 333-3399',
      dispatchEmail: 'lax-cargo@fedeexx.com',
      features: ['Pacific Rim Transshipment', 'Bonded Container Yard', 'Dangerous Goods Certified', 'Direct Interstate Access'],
      status: 'Operational'
    },
    {
      id: 'chicago-freight',
      name: 'Chicago Freight Terminal',
      code: 'ORD-CHI',
      city: 'Chicago, IL',
      country: 'United States',
      region: 'Americas',
      facilityType: 'Intermodal Freight Terminal',
      iconType: 'warehouse',
      address: '10400 W Higgins Rd, Intermodal Logistics Complex, Rosemont, IL 60018, USA',
      operatingHours: 'Mon - Sat: 04:00 - 23:30 CST (Sunday Priority Only)',
      contactNumber: '+1 (800) 333-3398',
      dispatchEmail: 'chicago-freight@fedeexx.com',
      features: ['Direct Class I Rail Spur', 'Over-Dimensional Heavy Lift', '50+ Cross-Dock Bays', 'Fleet Dispatch Telemetry'],
      status: 'Operational'
    },
    {
      id: 'lagos-sorting',
      name: 'Lagos Sorting Center',
      code: 'LOS-WAF',
      city: 'Lagos',
      country: 'Nigeria',
      region: 'Middle East & Africa',
      facilityType: 'Regional Distribution & Sorting Center',
      iconType: 'sorting',
      address: 'Plot 12 Murtala Muhammed Airport Rd, Cargo Shed B, Ikeja, Lagos 100271, Nigeria',
      operatingHours: '24 Hours / 7 Days a Week',
      contactNumber: '+234 1 800-FEDEEXX',
      dispatchEmail: 'lagos-hub@fedeexx.com',
      features: ['West African Regional Hub', 'Rapid Package X-Ray Scanning', 'Biometric Cargo Vault', 'Last-Mile Fleet Depot'],
      status: 'Operational'
    },
    {
      id: 'london-heathrow',
      name: 'London Heathrow Cargo',
      code: 'LHR-EUR',
      city: 'London',
      country: 'United Kingdom',
      region: 'Europe',
      facilityType: 'International Air Cargo Hub',
      iconType: 'airport',
      address: 'Shoreham Rd East, Heathrow Airport Cargo Village, Hounslow TW6 3UA, United Kingdom',
      operatingHours: '24 Hours / 7 Days a Week / 365 Days',
      contactNumber: '+44 20 8759-FEDX',
      dispatchEmail: 'london-dispatch@fedeexx.com',
      features: ['UK Border Force Liaison', 'High-Speed Automated Induction', 'Pharma Temp-Control Vaults', 'Euro-Tunnel Linkage'],
      status: 'Operational'
    },
    {
      id: 'ny-mega-hub',
      name: 'New York Mega Distribution Hub',
      code: 'JFK-NYC',
      city: 'New York, NY',
      country: 'United States',
      region: 'Americas',
      facilityType: 'Regional Distribution & Sorting Center',
      iconType: 'sorting',
      address: '150-10 132nd Ave, JFK International Cargo Center, Jamaica, NY 11430, USA',
      operatingHours: '24 Hours / 7 Days a Week / 365 Days',
      contactNumber: '+1 (800) 333-3397',
      dispatchEmail: 'nyc-megahub@fedeexx.com',
      features: ['Tri-State Mega Sorter', '120,000 Parcels/Hour Capacity', 'Customs Entry Brokerage', 'Zero-Emission Delivery Fleet'],
      status: 'Operational'
    },
    {
      id: 'dubai-gateway',
      name: 'Dubai Air Cargo Gateway',
      code: 'DXB-DWC',
      city: 'Dubai',
      country: 'United Arab Emirates',
      region: 'Middle East & Africa',
      facilityType: 'Air Cargo Gateway',
      iconType: 'airport',
      address: 'Dubai Logistics City, DWC Aviation District, Jebel Ali, Dubai, UAE',
      operatingHours: '24 Hours / 7 Days a Week / 365 Days',
      contactNumber: '+971 4 800-FEDEEXX',
      dispatchEmail: 'dubai-gateway@fedeexx.com',
      features: ['Middle East & South Asia Hub', 'Sea-to-Air Transit Corridor', 'Ultra-Secure Valuables Vault', 'Express Ramp Handling'],
      status: 'Operational'
    },
    {
      id: 'frankfurt-logistics',
      name: 'Frankfurt Logistics Terminal',
      code: 'FRA-GER',
      city: 'Frankfurt',
      country: 'Germany',
      region: 'Europe',
      facilityType: 'Logistics Terminal',
      iconType: 'warehouse',
      address: 'CargoCity Süd, Gebäude 555, 60549 Frankfurt am Main, Germany',
      operatingHours: '24 Hours / 7 Days a Week',
      contactNumber: '+49 69 690-FEDX',
      dispatchEmail: 'frankfurt-ops@fedeexx.com',
      features: ['Central European Rail-Air Hub', 'Certified GDP Pharma Gateway', 'Autobahn Heavy Freight Access', 'Automated Pallet Racks'],
      status: 'Operational'
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredFacilities = facilities.filter(fac => {
    const matchesSearch = 
      fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || fac.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'airport':
        return Plane;
      case 'warehouse':
        return Truck;
      case 'sorting':
      default:
        return Layers;
    }
  };

  return (
    <div className={`space-y-12 pb-16 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Header Banner */}
      <div className={`relative overflow-hidden border-b ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-[#F2F2F2] border-slate-200 text-slate-900'
      }`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#4D148C]/15 via-[#FF6200]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#4D148C]/10 text-[#4D148C] dark:bg-purple-900/40 dark:text-purple-300 border border-[#4D148C]/20">
              <Radio className="w-3.5 h-3.5 text-[#FF6200] animate-pulse" />
              <span>GLOBAL CARGO NETWORK DIRECTORY</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Official <span className="text-[#4D148C] dark:text-purple-400">FedEEXX Facilities</span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Explore our 8 mission-critical international aviation cargo hubs, intermodal freight terminals, and high-velocity mega distribution centers worldwide.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Filter Bar */}
        <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facility by name, city, or code..."
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                darkMode ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>

          {/* Region Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {[
              { id: 'all', label: 'All (8)' },
              { id: 'Americas', label: 'Americas' },
              { id: 'Europe', label: 'Europe' },
              { id: 'Asia-Pacific', label: 'Asia-Pacific' },
              { id: 'Middle East & Africa', label: 'MEA' },
            ].map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedRegion === reg.id
                    ? 'bg-[#4D148C] text-white shadow-sm'
                    : darkMode
                      ? 'bg-slate-950 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFacilities.map((fac) => {
            const Icon = getIcon(fac.iconType);
            const isCopied = copiedId === fac.id;

            return (
              <div
                key={fac.id}
                className={`rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  darkMode 
                    ? 'bg-slate-900/90 border-slate-800 hover:border-purple-500/50 hover:shadow-xl' 
                    : 'bg-white border-slate-200 hover:border-[#4D148C]/40 hover:shadow-lg'
                }`}
              >
                <div className="p-6 sm:p-7 space-y-5">
                  {/* Facility Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-[#4D148C]/10 dark:bg-purple-900/40 flex items-center justify-center text-[#4D148C] dark:text-purple-400 border border-[#4D148C]/20 shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                            {fac.name}
                          </h3>
                          <span className="font-mono text-xs font-bold text-[#FF6200] bg-orange-500/10 px-1.5 py-0.5 rounded border border-[#FF6200]/20">
                            {fac.code}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {fac.city}, {fac.country} • <span className="text-[#4D148C] dark:text-purple-300 font-semibold">{fac.facilityType}</span>
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span>{fac.status}</span>
                    </span>
                  </div>

                  {/* Address Section */}
                  <div className={`p-3.5 rounded-xl border space-y-1.5 text-xs ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start space-x-2 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5" />
                        <span className="font-medium">{fac.address}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(fac.id, fac.address)}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded transition-colors shrink-0 cursor-pointer"
                        title="Copy Address"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Operating Hours & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className={`p-3 rounded-xl border flex items-center space-x-2.5 ${
                      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                    }`}>
                      <Clock className="w-4 h-4 text-[#4D148C] dark:text-purple-400 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Operating Hours</div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] truncate">{fac.operatingHours}</div>
                      </div>
                    </div>

                    <div className={`p-3 rounded-xl border flex items-center space-x-2.5 ${
                      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                    }`}>
                      <Phone className="w-4 h-4 text-[#FF6200] shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Contact Number</div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] truncate font-mono">{fac.contactNumber}</div>
                      </div>
                    </div>
                  </div>

                  {/* Facility Capabilities */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Facility Capabilities</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {fac.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredFacilities.length === 0 && (
          <div className="text-center py-12 space-y-3">
            <Building2 className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-500">No FedEEXX facilities found matching &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedRegion('all'); }}
              className="text-xs text-[#4D148C] dark:text-purple-400 font-bold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
