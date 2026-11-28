import React, { useMemo } from 'react';
import {
  MapPin,
  Navigation,
  Compass,
  Layers,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles
} from 'lucide-react';
import { Shipment } from '../types';
import { extractShipmentWaypoints } from '../lib/geoUtils';
import { StatusBadge } from './StatusBadge';

interface TransitMapProps {
  shipment: Shipment;
  height?: string;
  darkMode?: boolean;
}

export const TransitMap: React.FC<TransitMapProps> = ({
  shipment,
  height = '420px',
  darkMode = false
}) => {
  const waypoints = useMemo(() => extractShipmentWaypoints(shipment), [shipment]);

  return (
    <div
      id={`transit-map-container-${shipment.id}`}
      className={`relative w-full rounded-2xl border shadow-md overflow-hidden flex flex-col ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
      style={{ minHeight: height }}
    >
      {/* Top Header Bar */}
      <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/75 dark:bg-slate-950/60">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#4D148C] text-[#FF6200] flex items-center justify-center font-bold shadow-xs">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                Live Transit Telemetry
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#4D148C] dark:bg-purple-950/80 dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center space-x-1">
                <Sparkles className="w-2.5 h-2.5 text-[#FF6200]" />
                <span>{waypoints.length} Geocoded Waypoints</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">
              Live corridor visualization • Tracking {shipment.tracking_number}
            </p>
          </div>
        </div>

        {/* Live Admin Verified Status Indicator */}
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Admin Status:</span>
            <StatusBadge status={shipment.current_status} size="sm" />
          </div>
        </div>
      </div>

      {/* Map Display Viewport (Fallback Grid) */}
      <div className="relative flex-1 w-full" style={{ minHeight: '360px', height: '100%' }}>
        {/* Interactive High-Precision Geospatial Canvas */}
        <div className="relative w-full h-full min-h-[360px] bg-slate-950 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          {/* Decorative Grid & Glows */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-950 via-slate-950/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
          </div>

          {/* Canvas Header / Controls overlay */}
          <div className="relative z-10 flex justify-between items-start">
            <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 px-3 py-2 rounded-xl">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Geospatial Grid Canvas</span>
              </div>
            </div>
            
            <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 shadow-xl flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>SYNCHRONIZING SECURE TUNNEL</span>
            </div>
          </div>

          {/* Connected Waypoints Line Visualization */}
          <div className="relative z-10 my-8 py-8 w-full max-w-4xl mx-auto px-4 sm:px-12">
            <div className="absolute top-1/2 left-4 right-4 sm:left-12 sm:right-12 h-1 bg-slate-800 -translate-y-1/2 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
            <div className="absolute top-1/2 left-4 sm:left-12 h-1 bg-[#4D148C] -translate-y-1/2 rounded-full shadow-[0_0_15px_rgba(77,20,140,0.8)]" style={{ width: '65%' }}></div>
            
            <div className="relative flex justify-between items-center w-full">
              {waypoints.map((wp, i) => {
                const isOrigin = i === 0;
                const isDest = i === waypoints.length - 1;
                const isCurrent = wp.isCurrent;
                const isPast = !isCurrent && i < waypoints.findIndex(w => w.isCurrent);
                
                return (
                  <div key={wp.id} className="relative flex flex-col items-center group cursor-crosshair">
                    {/* Pulsing indicator for current */}
                    {isCurrent && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#FF6200]/20 rounded-full animate-ping"></div>
                    )}
                    
                    {/* Node Dot */}
                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-4 border-slate-950 relative z-10 transition-transform group-hover:scale-125 ${
                      isCurrent 
                        ? 'bg-[#FF6200] shadow-[0_0_15px_#FF6200]' 
                        : isPast 
                          ? 'bg-[#4D148C]' 
                          : 'bg-slate-600'
                    }`}>
                      {isCurrent && <div className="absolute inset-1 bg-white rounded-full"></div>}
                    </div>

                    {/* Tooltip Card (Hover) */}
                    <div className="absolute bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 w-48 -translate-x-1/2 left-1/2">
                      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col items-center text-center">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                          {isOrigin ? 'Origin' : isDest ? 'Destination' : 'Transit Node'}
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                          {wp.name}
                        </span>
                        <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-mono bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded">
                          <Navigation className="w-3 h-3 text-[#4D148C]" />
                          <span>{wp.lat.toFixed(4)}, {wp.lng.toFixed(4)}</span>
                        </div>
                      </div>
                      <div className="w-3 h-3 bg-white dark:bg-slate-800 border-b border-r border-slate-200 dark:border-slate-700 absolute -bottom-1.5 left-1/2 -translate-x-1/2 rotate-45"></div>
                    </div>
                    
                    {/* Label Below Node */}
                    <div className="absolute top-full mt-3 flex flex-col items-center">
                      <span className={`text-[10px] sm:text-xs font-bold whitespace-nowrap ${
                        isCurrent ? 'text-white' : 'text-slate-400'
                      }`}>
                        {wp.name.split(',')[0]}
                      </span>
                      {isCurrent && (
                        <span className="text-[9px] font-mono text-[#FF6200] bg-[#FF6200]/10 px-1.5 py-0.5 rounded mt-1">
                          ACTIVE SCAN
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-end mt-12">
            <div className="bg-slate-900/60 backdrop-blur-sm px-3 py-2 rounded-lg border border-slate-800 flex items-center space-x-3">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-300">Data Synchronized</span>
              </div>
              <div className="w-px h-4 bg-slate-700"></div>
              <div className="flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-[10px] font-bold text-slate-300">Weather Nominal</span>
              </div>
              <div className="w-px h-4 bg-slate-700"></div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-bold text-slate-300">Live Telemetry</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitMap;
