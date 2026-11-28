import React from 'react';
import { Truck, ShieldCheck, Clock, Globe, MapPin, Mail, Layers, Phone } from 'lucide-react';
import { PublicViewType } from './Navbar';

interface FooterProps {
  onNavigate?: (view: PublicViewType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleClick = (view: PublicViewType) => {
    if (onNavigate) {
      onNavigate(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1E0836] text-purple-200 border-t border-purple-950 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div 
              className="flex items-baseline font-black tracking-tight cursor-pointer"
              onClick={() => handleClick('home')}
            >
              <span className="text-2xl sm:text-3xl text-white font-extrabold">
                Fed
              </span>
              <span className="text-2xl sm:text-3xl text-[#FF6200] font-black">
                EEXX
              </span>
              <span className="ml-1.5 text-[9px] font-extrabold uppercase tracking-widest bg-[#FF6200] text-white px-1.5 py-0.5 rounded leading-none">
                Express
              </span>
            </div>
            <p className="text-xs text-purple-300 max-w-md leading-relaxed">
              Global freight forwarding, time-critical air express, domestic cargo transport, and customs logistics engineered for enterprise supply chains.
            </p>
            <div className="flex items-center space-x-2 text-xs text-purple-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Global Telemetry Active (8 Hubs)</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>Shipping Services</span>
            </h4>
            <ul className="space-y-2 text-xs text-purple-300">
              <li>
                <button 
                  onClick={() => handleClick('services')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center space-x-2"
                >
                  <Globe className="w-3.5 h-3.5 text-[#FF6200]" />
                  <span>Air Express Priority</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('services')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center space-x-2"
                >
                  <Truck className="w-3.5 h-3.5 text-purple-400" />
                  <span>Ground Freight (FTL & LTL)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('services')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center space-x-2"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF6200]" />
                  <span>Customs Clearance Brokerage</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('services')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center space-x-2"
                >
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Same-Day Dedicated Courier</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Global Facilities */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>Global Facilities</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-purple-300">
              <li>
                <button 
                  onClick={() => handleClick('locations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Tokyo Global Hub (NRT-HND)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('locations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Los Angeles Cargo Gateway (LAX)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('locations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  London Heathrow Cargo (LHR)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleClick('locations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  New York Mega Distribution (JFK)
                </button>
              </li>
              <li className="pt-1">
                <button 
                  onClick={() => handleClick('locations')}
                  className="text-[#FF6200] hover:underline font-bold text-[11px] cursor-pointer"
                >
                  View all 8 official facilities →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>Customer Care</span>
            </h4>
            <div className="space-y-2 text-xs text-purple-300">
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#FF6200]" />
                <a href="mailto:support@fedeexx.com" className="hover:text-white font-mono font-bold">support@fedeexx.com</a>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                <span>1-800-FEDEEXX</span>
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleClick('support')}
                  className="w-full bg-[#4D148C] hover:bg-[#3b0f6e] text-white font-bold py-2 px-3 rounded-lg text-xs transition-colors border border-purple-800 cursor-pointer"
                >
                  Open Support Center
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-900/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-400 gap-4">
          <p>© 2026 FedEEXX Logistics & Express Cargo Network. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-purple-300">
            <span onClick={() => handleClick('support')} className="hover:text-white transition-colors cursor-pointer">Support</span>
            <span onClick={() => handleClick('services')} className="hover:text-white transition-colors cursor-pointer">Services</span>
            <span onClick={() => handleClick('locations')} className="hover:text-white transition-colors cursor-pointer">Facilities</span>
            <span onClick={() => handleClick('home')} className="hover:text-white transition-colors cursor-pointer">Tracking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
