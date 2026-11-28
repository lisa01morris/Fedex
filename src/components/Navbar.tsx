import React, { useState } from 'react';
import { Search, Moon, Sun, Globe, HelpCircle, Menu, X, MapPin, Layers, Phone } from 'lucide-react';

export type PublicViewType = 'home' | 'tracking' | 'services' | 'locations' | 'support' | 'admin';

interface NavbarProps {
  activeView: PublicViewType;
  setActiveView: (view: PublicViewType) => void;
  selectedTrackingNumber?: string;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onScrollToSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  selectedTrackingNumber,
  darkMode,
  setDarkMode,
  onScrollToSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTrackingClick = () => {
    setActiveView('home');
    setMobileMenuOpen(false);
    if (onScrollToSearch) {
      setTimeout(onScrollToSearch, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = (view: PublicViewType) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-[#4D148C] text-white sticky top-0 z-50 shadow-md border-b border-[#3b0f6e]">
      {/* Top Utility Bar */}
      <div className="bg-[#3b0f6e] text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-purple-900/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-purple-200">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 font-medium">
              <Globe className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>FedEEXX Global Cargo & Logistics Network</span>
            </span>
            <span className="hidden sm:inline text-purple-400">|</span>
            <span className="hidden sm:inline text-purple-200 text-[11px]">Real-Time Telemetry Tracking</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <button
              onClick={() => handleNavClick('support')}
              className="text-purple-300 hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
            >
              <Phone className="w-3 h-3 text-[#FF6200]" />
              <span>Customer Support: 1-800-FEDEEXX</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* FedEEXX Wordmark Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer select-none group"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex items-baseline font-black tracking-tight">
              <span className="text-2xl sm:text-3xl text-white font-extrabold">
                Fed
              </span>
              <span className="text-2xl sm:text-3xl text-[#FF6200] font-black">
                EEXX
              </span>
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-[#FF6200] text-white px-1.5 py-0.5 rounded leading-none">
              Express
            </span>
          </div>

          {/* Navigation Links (Public only) */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Tracking */}
            <button
              onClick={handleTrackingClick}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                activeView === 'home' || activeView === 'tracking'
                  ? 'bg-white/20 text-white shadow-inner ring-1 ring-white/30 border-b-2 border-[#FF6200]'
                  : 'text-purple-100 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4 text-[#FF6200]" />
              <span>Tracking</span>
            </button>

            {/* Shipping Services */}
            <button
              onClick={() => handleNavClick('services')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                activeView === 'services'
                  ? 'bg-white/20 text-white shadow-inner ring-1 ring-white/30 border-b-2 border-[#FF6200]'
                  : 'text-purple-100 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4 text-[#FF6200]" />
              <span>Shipping Services</span>
            </button>

            {/* Locations */}
            <button
              onClick={() => handleNavClick('locations')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                activeView === 'locations'
                  ? 'bg-white/20 text-white shadow-inner ring-1 ring-white/30 border-b-2 border-[#FF6200]'
                  : 'text-purple-100 hover:bg-white/15 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4 text-[#FF6200]" />
              <span>Locations</span>
            </button>

            {/* Support */}
            <button
              id="nav-support-btn"
              onClick={() => handleNavClick('support')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                activeView === 'support'
                  ? 'bg-white/20 text-white shadow-inner ring-1 ring-white/30 border-b-2 border-[#FF6200]'
                  : 'text-purple-100 hover:bg-white/15 hover:text-white'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-[#FF6200]" />
              <span>Support</span>
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handleTrackingClick}
              className="bg-[#FF6200] hover:bg-[#e05600] text-white font-bold px-4 py-2 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track</span>
            </button>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-[#3b0f6e] hover:bg-[#2f0c58] text-purple-200 hover:text-white transition-colors cursor-pointer border border-purple-800"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#FF6200]" /> : <Moon className="w-4 h-4 text-purple-200" />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-[#3b0f6e] hover:bg-[#2f0c58] text-purple-200 hover:text-white transition-colors cursor-pointer border border-purple-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#3b0f6e] border-t border-purple-900 px-4 py-4 space-y-2 shadow-2xl">
          <button
            onClick={handleTrackingClick}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center space-x-3 cursor-pointer transition-all ${
              activeView === 'home' || activeView === 'tracking'
                ? 'bg-white/20 text-white shadow-inner border-l-4 border-[#FF6200]'
                : 'text-purple-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Search className="w-4 h-4 text-[#FF6200]" />
            <span>Tracking</span>
          </button>

          <button
            onClick={() => handleNavClick('services')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center space-x-3 cursor-pointer transition-all ${
              activeView === 'services'
                ? 'bg-white/20 text-white shadow-inner border-l-4 border-[#FF6200]'
                : 'text-purple-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 text-[#FF6200]" />
            <span>Shipping Services</span>
          </button>

          <button
            onClick={() => handleNavClick('locations')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center space-x-3 cursor-pointer transition-all ${
              activeView === 'locations'
                ? 'bg-white/20 text-white shadow-inner border-l-4 border-[#FF6200]'
                : 'text-purple-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4 text-[#FF6200]" />
            <span>Locations (8 Facilities)</span>
          </button>

          <button
            onClick={() => handleNavClick('support')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center space-x-3 cursor-pointer transition-all ${
              activeView === 'support'
                ? 'bg-white/20 text-white shadow-inner border-l-4 border-[#FF6200]'
                : 'text-purple-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-[#FF6200]" />
            <span>Customer Support</span>
          </button>
        </div>
      )}
    </header>
  );
};
