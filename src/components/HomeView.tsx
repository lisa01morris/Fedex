import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Package, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Globe, 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  Plane, 
  FileCheck, 
  Award,
  Building2,
  Navigation,
  Layers,
  MapPin
} from 'lucide-react';
import { OFFICIAL_FACILITIES } from '../types';

interface HomeViewProps {
  onSelectTracking: (trackingNumber: string) => void;
  onNavigateServices?: () => void;
  onNavigateLocations?: () => void;
  darkMode: boolean;
  focusSearch?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectTracking,
  onNavigateServices,
  onNavigateLocations,
  darkMode,
  focusSearch,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [focusSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim();
    if (!query) {
      setErrorMsg('Please enter a valid tracking number.');
      return;
    }
    setErrorMsg('');
    onSelectTracking(query);
  };

  return (
    <div className={`space-y-12 pb-16 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* FedEx-Style Hero Section */}
      <div className={`relative overflow-hidden border-b ${
        darkMode 
          ? 'bg-slate-900 border-slate-800 text-white' 
          : 'bg-[#F2F2F2] border-slate-200 text-slate-900'
      }`}>
        {/* Subtle Logistics Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <pattern id="logistics-dots" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#logistics-dots)" />
          </svg>
        </div>

        {/* Diagonal Brand Accent Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#4D148C]/15 via-[#FF6200]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
          <div className="text-center space-y-4 mb-8">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#4D148C]/10 text-[#4D148C] dark:bg-purple-900/40 dark:text-purple-300 border border-[#4D148C]/20">
              <Globe className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>FEDEEXX ENTERPRISE LOGISTICS & TELEMETRY</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Real-Time Shipment Tracking & <span className="text-[#4D148C] dark:text-purple-400">Route Visibility</span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Monitor worldwide express air cargo, automated transit checkpoints, and customs clearance milestones instantly across our 8 global logistics hubs.
            </p>
          </div>

          {/* Large Centered FedEx-Style Tracking Search Card */}
          <div id="tracking-search-bar" className="max-w-2xl mx-auto scroll-mt-24">
            <div className={`p-4 sm:p-6 rounded-2xl shadow-xl border ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <form onSubmit={handleSearchSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#4D148C] dark:text-purple-400">
                      <Search className="w-5 h-5" />
                    </span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="ENTER TRACKING NUMBER"
                      className={`w-full pl-12 pr-4 py-4 rounded-xl border text-sm sm:text-base font-mono font-bold tracking-wider uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                        darkMode 
                          ? 'bg-slate-900 text-white placeholder-slate-500 border-slate-700' 
                          : 'bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-300 focus:bg-white'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#FF6200] hover:bg-[#e05600] active:bg-[#cc4e00] text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer uppercase tracking-wider shrink-0"
                  >
                    <span>TRACK</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900 text-orange-800 dark:text-orange-300 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <span className="flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400" />
                    <span>Instant Live Checkpoint Verification</span>
                  </span>
                  <span className="text-[11px] text-slate-400">Enter full FedEEXX Tracking ID</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Global Distribution Network Hubs Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Global Cargo & Distribution Gateway Hubs
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Real-time telemetry synchronized across our 8 worldwide logistics corridors
            </p>
          </div>
          {onNavigateLocations && (
            <button
              onClick={onNavigateLocations}
              className="text-xs font-bold text-[#4D148C] dark:text-purple-400 hover:text-[#FF6200] flex items-center space-x-1 cursor-pointer shrink-0"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {OFFICIAL_FACILITIES.map((facility, idx) => (
            <div 
              key={idx}
              onClick={onNavigateLocations}
              className={`p-4 rounded-2xl border transition-all cursor-pointer hover:border-[#4D148C]/40 hover:shadow-md ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center space-x-2 text-[#4D148C] dark:text-purple-400 mb-1.5">
                <Building2 className="w-4 h-4 text-[#FF6200]" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Gateway #{idx + 1}</span>
              </div>
              <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-tight">
                {facility}
              </p>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center space-x-1 mt-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Active Terminal</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* FedEx-Style Service Capabilities Bento */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Enterprise Logistics Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Engineered for precision supply chain velocity and end-to-end telemetry
            </p>
          </div>
          {onNavigateServices && (
            <button
              onClick={onNavigateServices}
              className="text-xs font-bold text-[#4D148C] dark:text-purple-400 hover:text-[#FF6200] flex items-center space-x-1 cursor-pointer shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div 
            onClick={onNavigateServices}
            className={`p-6 rounded-2xl border transition-all cursor-pointer hover:border-[#4D148C]/40 hover:shadow-md ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-[#4D148C] dark:text-purple-400 flex items-center justify-center mb-4">
              <Plane className="w-6 h-6 text-[#FF6200]" />
            </div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">
              FedEEXX Air Express
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Guaranteed next-flight-out priority cargo transit with scheduled global customs clearance and door-to-door monitoring.
            </p>
          </div>

          {/* Card 2 */}
          <div 
            onClick={onNavigateServices}
            className={`p-6 rounded-2xl border transition-all cursor-pointer hover:border-[#4D148C]/40 hover:shadow-md ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-[#4D148C] dark:text-purple-400 flex items-center justify-center mb-4">
              <Truck className="w-6 h-6 text-[#FF6200]" />
            </div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">
              Dedicated Freight Network
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Consolidated palletized and containerized overland transport with synchronized terminal handoffs and real-time alerts.
            </p>
          </div>

          {/* Card 3 */}
          <div 
            onClick={onNavigateServices}
            className={`p-6 rounded-2xl border transition-all cursor-pointer hover:border-[#4D148C]/40 hover:shadow-md ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-[#4D148C] dark:text-purple-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-[#FF6200]" />
            </div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">
              Telemetry & Chain of Custody
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Immutable scan logs, environmental metrics, and multi-checkpoint verification from dispatch to final signoff.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
