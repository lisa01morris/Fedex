import React, { useState } from 'react';
import { 
  Plane, 
  Truck, 
  Globe, 
  ShieldCheck, 
  Clock, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Package, 
  FileCheck, 
  Award,
  Layers,
  ThermometerSnowflake,
  Anchor,
  Compass
} from 'lucide-react';

interface ServicesViewProps {
  onNavigateTracking: () => void;
  darkMode: boolean;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigateTracking,
  darkMode,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const services = [
    {
      id: 'air-express',
      name: 'Air Express',
      tagline: 'Time-Definite Global & Domestic Aviation Cargo',
      description: 'Next-flight-out priority air freight with guaranteed 24-48 hour worldwide delivery windows, real-time altitude telemetry, and dedicated charter aircraft options for high-priority shipments.',
      category: 'express',
      icon: Plane,
      badge: 'Guaranteed Priority',
      badgeColor: 'bg-[#FF6200] text-white',
      deliveryTime: '1 - 2 Business Days',
      features: [
        'Next flight out priority boarding',
        'Real-time GPS & barometric altitude tracking',
        'Temperature-controlled container holds (CRT & Frozen)',
        'Airport-to-airport and door-to-door delivery',
        'Dedicated airport tarmac cargo escort'
      ],
      idealFor: 'Urgent documents, medical supplies, high-value tech, perishables'
    },
    {
      id: 'ground-freight',
      name: 'Ground Freight',
      tagline: 'Reliable Regional & Continental Overland Transport',
      description: 'Full Truckload (FTL) and Less-Than-Truckload (LTL) scheduled overland freight spanning our continental highway corridors, equipped with hydraulic liftgates and cross-dock scanning.',
      category: 'freight',
      icon: Truck,
      badge: 'Cost-Effective',
      badgeColor: 'bg-[#4D148C] text-white',
      deliveryTime: '2 - 5 Business Days',
      features: [
        'Dedicated FTL & flexible LTL pallet cargo',
        'Hydraulic liftgate and inside pickup/delivery',
        'Automated weight distribution and axle verification',
        'Regional cross-dock distribution center routing',
        '24/7 driver telemetry and route geofencing'
      ],
      idealFor: 'Heavy machinery, palletized commercial goods, bulk retail distribution'
    },
    {
      id: 'international-cargo',
      name: 'International Cargo',
      tagline: 'End-to-End Intermodal Global Logistics',
      description: 'Seamless cross-border freight forwarding across 220+ countries and territories. Combines air, ocean, and regional rail transit with automated multi-carrier customs handshakes.',
      category: 'global',
      icon: Globe,
      badge: '220+ Countries',
      badgeColor: 'bg-indigo-600 text-white',
      deliveryTime: '3 - 7 Business Days',
      features: [
        'Global intermodal air & ocean freight networks',
        'Multi-currency automated billing and duties pre-calc',
        'International airway bill (AWB) generation',
        'Bonded transit corridors through major global hubs',
        'Multilingual dispatch support around the clock'
      ],
      idealFor: 'Global e-commerce brands, industrial manufacturing, worldwide exporters'
    },
    {
      id: 'customs-clearance',
      name: 'Customs Clearance',
      tagline: 'Automated Brokerage & Regulatory Compliance',
      description: 'In-house licensed customs brokerage service ensuring rapid clearance at port-of-entry, duty/tax pre-classification, and proactive regulatory filings to eliminate transit delays.',
      category: 'customs',
      icon: ShieldCheck,
      badge: 'Fast-Track',
      badgeColor: 'bg-emerald-600 text-white',
      deliveryTime: 'Instant / Same-Day Entry',
      features: [
        'Automated Harmonized System (HS) code classification',
        'Electronic duty & import tax pre-clearance',
        'Bonded warehouse storage & duty-deferred transit',
        'Licensed customs brokers stationed at all 8 major hubs',
        'Full audit trail and compliance verification certificates'
      ],
      idealFor: 'Cross-border commerce, regulated goods, high-tariff shipments'
    },
    {
      id: 'same-day-delivery',
      name: 'Same-Day Delivery',
      tagline: 'Ultra-Urgent Direct Courier Dispatch',
      description: 'Direct point-to-point dedicated courier transit within metropolitan zones and regional logistics centers, with immediate vehicle dispatch and live courier GPS location tracking.',
      category: 'express',
      icon: Zap,
      badge: 'Within Hours',
      badgeColor: 'bg-rose-600 text-white',
      deliveryTime: '2 - 6 Hours',
      features: [
        'Direct vehicle dispatch with no intermediate sorting',
        'Live turn-by-turn driver courier GPS link',
        'Digital signature & photo proof of delivery',
        'Available 24/7/365 including holidays',
        'White-glove inside placement and unboxing'
      ],
      idealFor: 'Mission-critical replacement parts, legal contracts, urgent medical specimens'
    }
  ];

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <div className={`space-y-12 pb-16 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Services Header Banner */}
      <div className={`relative overflow-hidden border-b ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-[#F2F2F2] border-slate-200 text-slate-900'
      }`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#4D148C]/15 via-[#FF6200]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#4D148C]/10 text-[#4D148C] dark:bg-purple-900/40 dark:text-purple-300 border border-[#4D148C]/20">
              <Layers className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>FEDEEXX LOGISTICS SOLUTIONS</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Enterprise <span className="text-[#4D148C] dark:text-purple-400">Shipping Services</span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Explore our full suite of premium logistics solutions—engineered for speed, enterprise visibility, and global reliability.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onNavigateTracking}
                className="bg-[#FF6200] hover:bg-[#e05600] text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center space-x-2 cursor-pointer"
              >
                <span>Track an Existing Shipment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'express', label: 'Air & Express' },
            { id: 'freight', label: 'Ground Freight' },
            { id: 'global', label: 'International' },
            { id: 'customs', label: 'Customs & Compliance' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#4D148C] text-white shadow-md'
                  : darkMode
                    ? 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={`rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  darkMode 
                    ? 'bg-slate-900/90 border-slate-800 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-950/20' 
                    : 'bg-white border-slate-200 hover:border-[#4D148C]/40 hover:shadow-xl hover:shadow-purple-100/60'
                }`}
              >
                <div className="p-6 sm:p-7 space-y-5">
                  {/* Card Header with Icon and Badge */}
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#4D148C]/10 dark:bg-purple-900/40 flex items-center justify-center text-[#4D148C] dark:text-purple-400 border border-[#4D148C]/20">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${service.badgeColor}`}>
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                      {service.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#FF6200] uppercase tracking-wider">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Delivery Time Commitment Banner */}
                  <div className={`px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400" />
                      <span>Transit Window:</span>
                    </span>
                    <span className="text-[#4D148C] dark:text-purple-300 font-mono">
                      {service.deliveryTime}
                    </span>
                  </div>

                  {/* Feature Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Key Specifications</span>
                    <ul className="space-y-1.5">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer */}
                <div className={`p-6 pt-0 border-t border-transparent mt-auto`}>
                  <div className={`p-3 rounded-xl text-[11px] ${
                    darkMode ? 'bg-slate-950 text-slate-400' : 'bg-purple-50/70 text-purple-900 border border-purple-100'
                  }`}>
                    <span className="font-bold">Recommended for: </span>
                    <span>{service.idealFor}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Network Guarantee Card */}
        <div className={`rounded-2xl p-8 border ${
          darkMode 
            ? 'bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border-purple-900/40' 
            : 'bg-gradient-to-r from-purple-50 via-white to-orange-50 border-purple-200'
        }`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 text-xs font-extrabold text-[#FF6200] uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>The FedEEXX Service Level Commitment</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Every Shipment Backed by Real-Time Telemetry
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                Our 8 global mega hubs synchronize 24 hours a day to provide uncompromised route integrity, instantaneous milestone scanning, and proactive customs dispatch.
              </p>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <button
                onClick={onNavigateTracking}
                className="bg-[#4D148C] hover:bg-[#3b0f6e] text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md flex items-center space-x-2 cursor-pointer"
              >
                <span>Track Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
