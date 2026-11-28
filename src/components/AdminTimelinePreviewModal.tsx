import React from 'react';
import { Shipment } from '../types';
import { StatusBadge } from './StatusBadge';
import { extractStateInfo, isSpecialAdminNote } from '../lib/routeGenerator';
import { 
  X, 
  MapPin, 
  Calendar, 
  Building2, 
  User, 
  Package, 
  Scale, 
  Clock, 
  Plus, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Send,
  Navigation,
  CreditCard,
  ShieldAlert,
  AlertCircle,
  Compass,
  ArrowRight
} from 'lucide-react';

interface AdminTimelinePreviewModalProps {
  shipment: Shipment | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenScanModal: (shipmentId: string) => void;
  darkMode: boolean;
}

export const AdminTimelinePreviewModal: React.FC<AdminTimelinePreviewModalProps> = ({
  shipment,
  isOpen,
  onClose,
  onOpenScanModal,
  darkMode,
}) => {
  if (!isOpen || !shipment) return null;

  const updates = shipment.tracking_updates || [];
  const reversedUpdates = [...updates].reverse();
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className={`w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Modal Top Header */}
        <div className="bg-[#4D148C] text-white p-5 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#FF6200]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-200">
                  Telemetry Timeline Preview
                </span>
                <span className="bg-[#FF6200] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Live History
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-mono font-black tracking-wider text-white">
                {shipment.tracking_number}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                onClose();
                onOpenScanModal(shipment.id);
              }}
              className="px-3.5 py-1.5 bg-[#FF6200] hover:bg-[#e05600] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Scan</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Scrollable */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* CURRENT LOCATION INDICATOR BANNER */}
          <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm ${
            darkMode
              ? 'bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border-purple-800/60 text-white'
              : 'bg-gradient-to-r from-purple-50/80 via-white to-orange-50/30 border-purple-200 text-slate-900'
          }`}>
            <div className="flex items-start sm:items-center space-x-3.5">
              <div className="relative mt-1 sm:mt-0 shrink-0">
                <div className="w-9 h-9 rounded-xl bg-[#FF6200] text-white flex items-center justify-center shadow-md">
                  <Navigation className="w-4 h-4 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF6200]"></span>
                </span>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6200] bg-orange-100 dark:bg-orange-950/60 px-2 py-0.5 rounded">
                    CURRENT LOCATION
                  </span>
                  {currentLocationMeta.stateCode && (
                    <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-300">
                      {currentLocationMeta.stateName}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">
                  {currentLocationText}
                </h3>
              </div>
            </div>

            <div className="self-start sm:self-center shrink-0">
              <StatusBadge status={latestScan ? latestScan.status : shipment.current_status} size="sm" />
            </div>
          </div>

          {/* Quick Meta Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Status */}
            <div className={`p-4 rounded-xl border space-y-1.5 ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                Current Status
              </span>
              <StatusBadge status={shipment.current_status} size="md" />
            </div>

            {/* Estimated Delivery */}
            <div className={`p-4 rounded-xl border space-y-1.5 ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                Scheduled Delivery
              </span>
              <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                {shipment.estimated_delivery}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {shipment.service_type || 'FedEEXX Priority Air'}
              </div>
            </div>

            {/* Cargo / Weight */}
            <div className={`p-4 rounded-xl border space-y-1.5 ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                Cargo & Weight
              </span>
              <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                {shipment.package_description}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Weight: {shipment.weight}
              </div>
            </div>
          </div>

          {/* State Route Corridor Strip */}
          {routeStates.length > 1 && (
            <div className={`p-3.5 rounded-xl border ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400" />
                  <span>State-by-State Travel Path</span>
                </span>
                <span className="text-[10px] font-bold text-[#FF6200]">
                  {routeStates.length} State Nodes
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-2 text-xs">
                {routeStates.map((st, i) => (
                  <React.Fragment key={st.stateCode + i}>
                    <div className={`px-2.5 py-1 rounded-md font-bold flex items-center space-x-1 border text-xs ${
                      i === routeStates.length - 1
                        ? 'bg-[#FF6200] text-white border-[#FF6200]'
                        : i === 0
                        ? 'bg-[#4D148C] text-white border-[#4D148C]'
                        : darkMode
                        ? 'bg-slate-900 border-slate-700 text-purple-300'
                        : 'bg-white border-purple-200 text-[#4D148C]'
                    }`}>
                      <span className="font-mono">{st.stateCode}</span>
                      <span className="text-[10px] opacity-80">({st.stateName})</span>
                    </div>
                    {i < routeStates.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Timeline Section */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b pb-2 border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#4D148C] dark:text-purple-400" />
                <span>Travel History Chronology ({updates.length} Scans)</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-mono">
                Last updated: {shipment.updated_at}
              </span>
            </div>

            {reversedUpdates.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No checkpoint scan records recorded.
              </div>
            ) : (
              <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-200 dark:before:bg-purple-900/60">
                {reversedUpdates.map((up, idx) => {
                  const isLatest = idx === 0;
                  const stateInfo = extractStateInfo(up.location);
                  const specialNote = isSpecialAdminNote(up.notes);

                  return (
                    <div key={up.id || idx} className="relative flex items-start space-x-3 text-xs">
                      {/* Checkpoint Dot */}
                      <div className={`absolute -left-6 mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isLatest 
                          ? 'bg-[#FF6200] border-white ring-2 ring-orange-300 dark:ring-orange-950 shadow-xs' 
                          : darkMode 
                          ? 'bg-slate-900 border-[#4D148C]' 
                          : 'bg-white border-[#4D148C]'
                      }`}>
                        {isLatest ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4D148C]" />
                        )}
                      </div>

                      {/* Event Details */}
                      <div className={`flex-1 p-3.5 rounded-xl border transition-all ${
                        isLatest
                          ? darkMode
                            ? 'bg-purple-950/20 border-purple-800/50'
                            : 'bg-purple-50/40 border-purple-200'
                          : darkMode
                          ? 'bg-slate-950 border-slate-800'
                          : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <StatusBadge status={up.status} size="sm" />
                            <span className="font-bold text-slate-900 dark:text-white">
                              {up.location}
                            </span>
                            {stateInfo.stateCode && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                {stateInfo.stateName}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">
                            {up.created_at}
                          </span>
                        </div>

                        {up.notes && (
                          <div className="mt-2">
                            {specialNote.isSpecial ? (
                              <div className={`p-2.5 rounded-lg border flex items-start space-x-2 text-[11px] ${
                                specialNote.type === 'fee' || specialNote.type === 'charges'
                                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700/60 text-amber-900 dark:text-amber-200'
                                  : specialNote.type === 'verification'
                                  ? 'bg-orange-50 dark:bg-orange-950/40 border-orange-300 dark:border-orange-700/60 text-orange-950 dark:text-orange-200'
                                  : 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-700/60 text-purple-900 dark:text-purple-200'
                              }`}>
                                <div className="shrink-0 mt-0.5">
                                  {specialNote.type === 'fee' || specialNote.type === 'charges' ? (
                                    <CreditCard className="w-3.5 h-3.5 text-amber-600" />
                                  ) : specialNote.type === 'verification' ? (
                                    <ShieldAlert className="w-3.5 h-3.5 text-[#FF6200]" />
                                  ) : (
                                    <AlertCircle className="w-3.5 h-3.5 text-[#4D148C]" />
                                  )}
                                </div>
                                <div>
                                  <span className="font-extrabold uppercase text-[9px] block mb-0.5">
                                    {specialNote.badgeLabel}
                                  </span>
                                  <p className="font-medium">{up.notes}</p>
                                </div>
                              </div>
                            ) : (
                              <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-white/70 dark:bg-slate-900/60 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800/60">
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
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Admin-only Telemetry Inspector</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
