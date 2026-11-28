// Source: Google Maps Platform Code Assist
import React, { useState } from 'react';
import { Shipment, ShipmentStatus, STATUS_OPTIONS } from '../types';
import TransitMap from './TransitMap';
import { StatusBadge } from './StatusBadge';
import { 
  MapPin, 
  Truck, 
  Navigation, 
  Eye, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Building2
} from 'lucide-react';

interface FleetMapProps {
  shipments: Shipment[];
  onUpdateShipment: (updated: Shipment) => Promise<void> | void;
  onInspectShipment?: (shipment: Shipment) => void;
  darkMode?: boolean;
}

export const FleetMap: React.FC<FleetMapProps> = ({
  shipments,
  onUpdateShipment,
  onInspectShipment,
  darkMode = false
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    shipments.length > 0 ? shipments[0].id : ''
  );
  const [statusChangeToast, setStatusChangeToast] = useState<string>('');

  const currentShipment = shipments.find(s => s.id === selectedId) || shipments[0];

  const handleStatusChange = async (shipment: Shipment, newStatus: ShipmentStatus) => {
    const updated: Shipment = {
      ...shipment,
      current_status: newStatus,
      updated_at: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    await onUpdateShipment(updated);
    setStatusChangeToast(`Admin updated ${shipment.tracking_number} status to "${newStatus}"`);
    setTimeout(() => setStatusChangeToast(''), 3500);
  };

  if (!shipments || shipments.length === 0) {
    return (
      <div className={`p-8 rounded-2xl border text-center ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
      }`}>
        <MapPin className="w-8 h-8 text-slate-400 mx-auto mb-2" />
        <p className="font-bold">No shipments available to map.</p>
        <p className="text-xs">Create a shipment in the inventory to visualize it on the map.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Toast Notification */}
      {statusChangeToast && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center space-x-2 animate-fade-in">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{statusChangeToast}</span>
        </div>
      )}

      {/* Main Grid: Sidebar Switcher + Transit Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Sidebar: Shipment Selector */}
        <div className={`lg:col-span-4 rounded-2xl border shadow-md flex flex-col max-h-[640px] overflow-hidden ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#4D148C] dark:text-purple-300 flex items-center space-x-1.5">
                <Truck className="w-4 h-4 text-[#FF6200]" />
                <span>Active Fleet Shipments</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#4D148C] dark:bg-purple-950 dark:text-purple-300">
                {shipments.length} Total
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Select a parcel to plot its dynamic corridor and waypoints.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-2 space-y-1">
            {shipments.map((shp) => {
              const isSelected = shp.id === currentShipment?.id;
              return (
                <div
                  key={shp.id}
                  onClick={() => setSelectedId(shp.id)}
                  className={`p-3 rounded-xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-purple-50/80 dark:bg-purple-950/40 border-[#4D148C] dark:border-purple-600 shadow-xs'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-[#4D148C] dark:text-purple-300">
                      {shp.tracking_number}
                    </span>
                    <StatusBadge status={shp.current_status} size="sm" />
                  </div>

                  <p className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                    {shp.receiver_name}
                  </p>

                  <div className="flex items-center space-x-1 text-[11px] text-slate-500 font-mono mt-1 truncate">
                    <span>{shp.origin.split(',')[0]}</span>
                    <ArrowRight className="w-3 h-3 text-[#FF6200] shrink-0" />
                    <span>{shp.destination.split(',')[0]}</span>
                  </div>

                  {/* Admin 1-Click Status Quick Switcher */}
                  <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">
                      Admin Authority:
                    </span>
                    <select
                      value={shp.current_status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleStatusChange(shp, e.target.value as ShipmentStatus)}
                      className="text-[10px] font-bold py-0.5 px-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 cursor-pointer focus:ring-1 focus:ring-[#4D148C]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Main Panel: Active Shipment Transit Map & Controls */}
        <div className="lg:col-span-8 space-y-4">
          {currentShipment && (
            <>
              {/* Admin Quick Status Control Strip */}
              <div className={`p-4 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                      Admin Status Authority Control
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                      Full Admin Override
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    The admin has sole authority to set shipment status. The AI will never lock, override, or auto-change this status.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(['In Transit', 'Delayed', 'Out For Delivery', 'Delivered'] as ShipmentStatus[]).map((st) => {
                    const isActive = currentShipment.current_status === st;
                    return (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(currentShipment, st)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#4D148C] text-white border-[#4D148C] shadow-xs'
                            : darkMode
                            ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}

                  {onInspectShipment && (
                    <button
                      onClick={() => onInspectShipment(currentShipment)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF6200] hover:bg-[#e05600] text-white transition-colors cursor-pointer flex items-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Overview</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Embedded Transit Map */}
              <TransitMap
                shipment={currentShipment}
                darkMode={darkMode}
                height="460px"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FleetMap;
