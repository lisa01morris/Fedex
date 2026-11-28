import React, { useState, useEffect } from 'react';
import { Shipment, ShipmentStatus } from '../types';
import { fetchShipmentByTracking } from '../lib/shipmentService';
import { StatusBadge } from './StatusBadge';
import { extractStateInfo, isSpecialAdminNote } from '../lib/routeGenerator';
import { TransitMap } from './TransitMap';
import { 
  Package, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Building2, 
  User, 
  Calendar, 
  Scale, 
  ArrowLeft, 
  Share2, 
  Printer,
  AlertTriangle,
  Check,
  Globe,
  Loader2,
  Copy,
  ChevronDown,
  ChevronUp,
  FileText,
  ShieldCheck,
  Send,
  Navigation,
  Compass,
  AlertCircle,
  CreditCard,
  ShieldAlert,
  Info,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface TrackingViewProps {
  shipment: Shipment | undefined;
  trackingNumber: string;
  onBackToHome: () => void;
  onSelectTracking: (t: string) => void;
  darkMode: boolean;
}

export const TrackingView: React.FC<TrackingViewProps> = ({
  shipment: initialShipment,
  trackingNumber,
  onBackToHome,
  onSelectTracking,
  darkMode,
}) => {
  const [shipment, setShipment] = useState<Shipment | null>(initialShipment || null);
  const [loading, setLoading] = useState<boolean>(!initialShipment);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'history' | 'map' | 'facts'>('history');

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      const res = await fetchShipmentByTracking(trackingNumber);
      if (isMounted) {
        setShipment(res);
        setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [trackingNumber]);

  if (loading) {
    return (
      <div className={`max-w-3xl mx-auto px-4 py-28 text-center space-y-4 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
        <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#4D148C] dark:text-purple-400" />
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          Retrieving telemetry for tracking number <code className="text-[#4D148C] dark:text-purple-300 font-mono font-bold">{trackingNumber}</code>...
        </p>
      </div>
    );
  }

  if (!shipment) {
    return (
      <div className={`max-w-2xl mx-auto px-4 py-16 text-center space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
        <div className="w-16 h-16 bg-orange-100 dark:bg-orange-950/50 text-[#FF6200] rounded-2xl flex items-center justify-center mx-auto border border-orange-200 dark:border-orange-800 shadow-sm">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Tracking Number Not Found</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md mx-auto">
            No shipment record was found matching tracking number <code className="text-[#4D148C] dark:text-purple-400 font-mono font-bold">"{trackingNumber}"</code> in the FedEEXX system. Please verify your tracking number and try again.
          </p>
        </div>

        <div className="pt-4">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 bg-[#4D148C] hover:bg-[#3d1070] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Track Another Shipment</span>
          </button>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shipment.tracking_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getStatusStepIndex = (status: ShipmentStatus): number => {
    switch (status) {
      case 'Shipment Created':
        return 1;
      case 'In Transit':
      case 'Delayed':
      case 'Processing':
      case 'Package Received':
      case 'Distribution Center':
        return 2;
      case 'Out For Delivery':
        return 3;
      case 'Delivered':
        return 4;
      default:
        return 2;
    }
  };

  const currentStep = getStatusStepIndex(shipment.current_status);
  const updates = shipment.tracking_updates || [];
  
  // Identify the most recent scan event for the Current Location indicator
  const latestScan = updates.length > 0 ? updates[updates.length - 1] : null;
  const currentLocationText = latestScan ? latestScan.location : shipment.current_location;
  const currentLocationMeta = extractStateInfo(currentLocationText);

  // Extract unique states in sequence for the travel route summary
  const routeStates: { stateCode: string; stateName: string }[] = [];
  updates.forEach(up => {
    const info = extractStateInfo(up.location);
    if (!routeStates.some(s => s.stateCode === info.stateCode)) {
      routeStates.push({ stateCode: info.stateCode, stateName: info.stateName });
    }
  });

  return (
    <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
        <button
          onClick={onBackToHome}
          className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
            darkMode 
              ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 text-[#4D148C] dark:text-purple-400" />
          <span>Back to Tracking Search</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              darkMode 
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400" />}
            <span>{copied ? 'Copied' : 'Copy Number'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              darkMode 
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
            }`}
          >
            <Printer className="w-3.5 h-3.5 text-[#FF6200]" />
            <span>Print Details</span>
          </button>
        </div>
      </div>

      {/* FedEEXX Tracking Summary Card */}
      <div className={`rounded-2xl border shadow-md overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        {/* Top Header Strip */}
        <div className="bg-[#4D148C] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center space-x-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-purple-200">
              TRACKING NUMBER:
            </span>
            <span className="font-mono font-black text-lg sm:text-xl tracking-wider text-white">
              {shipment.tracking_number}
            </span>
          </div>

          <span className="text-xs font-bold uppercase tracking-wider bg-[#FF6200] text-white px-3 py-1 rounded-full self-start sm:self-auto shadow-sm">
            {shipment.service_type || 'FedEEXX Priority Air Express'}
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Status & Estimated Delivery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left: Current Status */}
            <div className="md:col-span-6 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                  Current Status
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <StatusBadge status={shipment.current_status} size="lg" />
              </div>
              <div className="flex items-center space-x-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-[#FF6200] shrink-0" />
                <span>Last Scan: <strong className="text-slate-900 dark:text-slate-100">{currentLocationText}</strong></span>
              </div>
            </div>

            {/* Right: Scheduled Delivery Box */}
            <div className={`md:col-span-6 p-5 rounded-2xl border ${
              shipment.current_status === 'Delivered'
                ? darkMode ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : darkMode ? 'bg-purple-950/20 border-purple-900/40 text-purple-200' : 'bg-purple-50/60 border-purple-200 text-purple-950'
            }`}>
              <div className="flex items-center space-x-2 mb-1">
                <Calendar className="w-4 h-4 text-[#FF6200]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {shipment.current_status === 'Delivered' ? 'DELIVERY COMPLETED' : 'SCHEDULED DELIVERY'}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {shipment.estimated_delivery}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {shipment.package_description} • {shipment.weight}
              </p>
            </div>
          </div>

          {/* 4-Stage Horizontal Progress Tracker */}
          <div className="pt-2">
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute top-4 left-6 right-6 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full">
                <div 
                  className="h-full bg-[#4D148C] dark:bg-purple-500 rounded-full transition-all duration-700"
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                ></div>
              </div>

              {/* 4 Checkpoints */}
              <div className="relative flex justify-between">
                {[
                  { step: 1, label: 'Shipment Created', sub: shipment.origin.split(',')[0] },
                  { step: 2, label: 'In Transit', sub: 'Hub Sorting' },
                  { step: 3, label: 'Out for Delivery', sub: 'Courier Dispatch' },
                  { step: 4, label: 'Delivered', sub: shipment.destination.split(',')[0] }
                ].map((item) => {
                  const isPassed = currentStep >= item.step;
                  const isCurrent = currentStep === item.step;
                  return (
                    <div key={item.step} className="flex flex-col items-center text-center max-w-[85px] sm:max-w-[120px]">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs z-10 transition-all ${
                        isCurrent 
                          ? 'bg-[#FF6200] text-white ring-4 ring-orange-200 dark:ring-orange-950 scale-110 shadow-md'
                          : isPassed
                          ? 'bg-[#4D148C] text-white'
                          : darkMode ? 'bg-slate-800 text-slate-500 border border-slate-700' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {isPassed && !isCurrent ? <Check className="w-4 h-4" /> : item.step}
                      </div>
                      <span className={`text-[11px] sm:text-xs font-bold mt-2 leading-tight ${
                        isCurrent 
                          ? 'text-[#FF6200]' 
                          : isPassed 
                          ? 'text-slate-900 dark:text-white' 
                          : 'text-slate-400 dark:text-slate-600'
                      }`}>
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
                        {item.sub}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Route Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm">
            <div className="flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-[#4D148C] dark:text-purple-400 font-bold shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  FROM (ORIGIN)
                </span>
                <p className="font-bold text-slate-900 dark:text-white">{shipment.sender_name}</p>
                <p className="text-slate-500">{shipment.origin}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-[#FF6200] font-bold shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  TO (DESTINATION)
                </span>
                <p className="font-bold text-slate-900 dark:text-white">{shipment.receiver_name}</p>
                <p className="text-slate-500">{shipment.destination}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Travel History & Shipment Facts */}
      <div className={`rounded-2xl border shadow-md overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 px-4 sm:px-6">
          <button
            onClick={() => setActiveTab('history')}
            className={`py-4 px-4 font-bold text-xs sm:text-sm uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'history'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-purple-400 dark:text-purple-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>TRAVEL HISTORY ({updates.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`py-4 px-4 font-bold text-xs sm:text-sm uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'map'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-purple-400 dark:text-purple-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <MapPin className="w-4 h-4 text-[#FF6200]" />
            <span>LIVE MAP ROUTE</span>
          </button>

          <button
            onClick={() => setActiveTab('facts')}
            className={`py-4 px-4 font-bold text-xs sm:text-sm uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'facts'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-purple-400 dark:text-purple-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>SHIPMENT FACTS</span>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* TAB 1: TRAVEL HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              {/* CURRENT LOCATION INDICATOR BANNER */}
              <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm ${
                darkMode
                  ? 'bg-gradient-to-r from-purple-950/50 via-slate-900 to-slate-900 border-purple-800/60 text-white'
                  : 'bg-gradient-to-r from-purple-50/80 via-white to-orange-50/30 border-purple-200 text-slate-900'
              }`}>
                <div className="flex items-start sm:items-center space-x-3.5">
                  <div className="relative mt-1 sm:mt-0 shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6200] text-white flex items-center justify-center shadow-md">
                      <Navigation className="w-5 h-5 animate-pulse" />
                    </div>
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#FF6200]"></span>
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-black uppercase tracking-widest text-[#FF6200] bg-orange-100 dark:bg-orange-950/60 px-2 py-0.5 rounded-md">
                        CURRENT LOCATION
                      </span>
                      {currentLocationMeta.stateCode && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-300">
                          {currentLocationMeta.stateName}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug">
                      {currentLocationText}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Telemetry verified • Last scan: <span className="font-mono font-bold text-slate-700 dark:text-slate-200">{latestScan ? latestScan.created_at : shipment.updated_at}</span>
                    </p>
                  </div>
                </div>

                <div className="self-start sm:self-center shrink-0">
                  <StatusBadge status={shipment.current_status} size="md" />
                </div>
              </div>

              {/* State-by-State Travel Path Corridor Visualizer */}
              {routeStates.length > 1 && (
                <div className={`p-4 rounded-xl border ${
                  darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400" />
                      <span>Dynamic Geographic Transit Corridor</span>
                    </span>
                    <button
                      onClick={() => setActiveTab('map')}
                      className="text-[11px] font-bold text-[#FF6200] hover:text-[#e05600] flex items-center space-x-1 cursor-pointer bg-orange-50 dark:bg-orange-950/50 px-2 py-0.5 rounded-md border border-orange-200 dark:border-orange-800"
                    >
                      <MapPin className="w-3 h-3" />
                      <span>View On Map</span>
                    </button>
                  </div>

                  <div className="flex items-center flex-wrap gap-2 text-xs">
                    {routeStates.map((st, i) => (
                      <React.Fragment key={st.stateCode + i}>
                        <div className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1.5 border ${
                          i === routeStates.length - 1
                            ? 'bg-[#FF6200] text-white border-[#FF6200] shadow-xs'
                            : i === 0
                            ? 'bg-[#4D148C] text-white border-[#4D148C]'
                            : darkMode
                            ? 'bg-slate-900 border-slate-700 text-purple-300'
                            : 'bg-white border-purple-200 text-[#4D148C]'
                        }`}>
                          <span className="font-mono text-[11px]">{st.stateCode}</span>
                          <span className="text-[11px] font-medium opacity-90 hidden sm:inline">({st.stateName})</span>
                        </div>
                        {i < routeStates.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* Section Header */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Chronological Checkpoint Scans ({updates.length})
                </h3>
                <span className="text-xs font-semibold text-slate-400">
                  All timestamps in local facility time
                </span>
              </div>

              {updates.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">No scan events recorded yet.</p>
              ) : (
                <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-purple-200 dark:before:bg-purple-900/60">
                  {[...updates].reverse().map((up, index) => {
                    const isLatest = index === 0;
                    const stateInfo = extractStateInfo(up.location);
                    const specialNote = isSpecialAdminNote(up.notes);

                    return (
                      <div key={up.id || index} className="relative flex items-start space-x-4">
                        {/* Circular Checkpoint Node */}
                        <div className={`absolute -left-6 sm:-left-8 mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-transform ${
                          isLatest
                            ? 'bg-[#FF6200] border-white ring-4 ring-orange-200 dark:ring-orange-950 scale-110 shadow-sm'
                            : darkMode
                            ? 'bg-slate-900 border-[#4D148C]'
                            : 'bg-white border-[#4D148C]'
                        }`}>
                          {isLatest ? (
                            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-[#4D148C]"></span>
                          )}
                        </div>

                        {/* Scan Event Card */}
                        <div className={`flex-1 p-4 sm:p-5 rounded-2xl border transition-all ${
                          isLatest
                            ? darkMode
                              ? 'bg-purple-950/30 border-purple-800/60 shadow-sm'
                              : 'bg-purple-50/50 border-purple-200 shadow-sm'
                            : darkMode
                            ? 'bg-slate-950/40 border-slate-800'
                            : 'bg-slate-50/70 border-slate-200'
                        }`}>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                            <div className="space-y-1">
                              <div className="flex items-center flex-wrap gap-2">
                                <StatusBadge status={up.status} size="sm" />
                                
                                <span className="font-black text-sm text-slate-900 dark:text-white">
                                  {up.location}
                                </span>

                                {stateInfo.stateCode && (
                                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                    {stateInfo.stateName}
                                  </span>
                                )}
                              </div>
                            </div>

                            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
                              {up.created_at}
                            </span>
                          </div>

                          {/* Notes rendering: Special Admin Highlighting vs Standard Note */}
                          {up.notes && (
                            <div className="mt-3">
                              {specialNote.isSpecial ? (
                                <div className={`p-3.5 rounded-xl border flex items-start space-x-3 shadow-xs ${
                                  specialNote.type === 'override'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/60 text-emerald-950 dark:text-emerald-200'
                                    : specialNote.type === 'fee' || specialNote.type === 'charges'
                                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700/60 text-amber-950 dark:text-amber-200'
                                    : specialNote.type === 'verification'
                                    ? 'bg-orange-50 dark:bg-orange-950/40 border-orange-300 dark:border-orange-700/60 text-orange-950 dark:text-orange-200'
                                    : 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-700/60 text-purple-950 dark:text-purple-200'
                                }`}>
                                  <div className="shrink-0 mt-0.5">
                                    {specialNote.type === 'override' ? (
                                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                    ) : specialNote.type === 'fee' || specialNote.type === 'charges' ? (
                                      <CreditCard className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                    ) : specialNote.type === 'verification' ? (
                                      <ShieldAlert className="w-4 h-4 text-[#FF6200]" />
                                    ) : (
                                      <AlertCircle className="w-4 h-4 text-[#4D148C] dark:text-purple-400" />
                                    )}
                                  </div>
                                  <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                                        specialNote.type === 'override'
                                          ? 'bg-emerald-200/80 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100'
                                          : specialNote.type === 'fee' || specialNote.type === 'charges'
                                          ? 'bg-amber-200/80 dark:bg-amber-900 text-amber-900 dark:text-amber-100'
                                          : specialNote.type === 'verification'
                                          ? 'bg-orange-200/80 dark:bg-orange-900 text-orange-950 dark:text-orange-100'
                                          : 'bg-purple-200/80 dark:bg-purple-900 text-purple-950 dark:text-purple-100'
                                      }`}>
                                        {specialNote.badgeLabel}
                                      </span>
                                    </div>
                                    <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                                      {up.notes}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 leading-relaxed">
                                  {up.notes}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: LIVE TRANSIT MAP */}
          {activeTab === 'map' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#FF6200]" />
                    <span>Live Transit Route</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Waypoints and transit path from <span className="font-semibold text-slate-700 dark:text-slate-300">{shipment.origin.split(',')[0]}</span> to <span className="font-semibold text-slate-700 dark:text-slate-300">{shipment.destination.split(',')[0]}</span>.
                  </p>
                </div>
                <StatusBadge status={shipment.current_status} size="sm" />
              </div>

              <TransitMap
                shipment={shipment}
                darkMode={darkMode}
                height="500px"
              />
            </div>
          )}

          {/* TAB 3: SHIPMENT FACTS */}
          {activeTab === 'facts' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Detailed Package Manifest & Logistics Metadata
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Service Tier
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{shipment.service_type || 'FedEEXX Priority Air Express'}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Weight / Cargo Specifications
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{shipment.weight}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Package Description
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{shipment.package_description}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Origin Address
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{shipment.origin}</p>
                  <p className="text-xs text-slate-500">{shipment.sender_name}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Destination Address
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{shipment.destination}</p>
                  <p className="text-xs text-slate-500">{shipment.receiver_name}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Security & Verification
                  </span>
                  <p className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verified FedEEXX Telemetry</span>
                  </p>
                  <p className="text-xs text-slate-500">Record Created: {shipment.created_at}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
