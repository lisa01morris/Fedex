import React, { useState } from 'react';
import { Shipment, ShipmentStatus, STATUS_OPTIONS, OFFICIAL_FACILITIES } from '../types';
import { StatusBadge } from './StatusBadge';
import { FacilityBadge, FacilityIcon } from './FacilityBadge';
import { getFacilityInfo } from '../lib/facilityData';
import { 
  Activity, 
  Truck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Package, 
  Building2, 
  Eye, 
  ArrowRight, 
  Compass, 
  Layers, 
  MapPin, 
  RefreshCw,
  Search,
  Sparkles,
  Plane,
  Warehouse,
  Boxes
} from 'lucide-react';

interface LiveOperationsBoardProps {
  shipments: Shipment[];
  onInspectShipment: (shipment: Shipment) => void;
  onOpenScanModal: (shipmentId: string) => void;
  onFilterByStatus?: (status: string) => void;
  darkMode: boolean;
}

export const LiveOperationsBoard: React.FC<LiveOperationsBoardProps> = ({
  shipments,
  onInspectShipment,
  onOpenScanModal,
  onFilterByStatus,
  darkMode,
}) => {
  const [selectedFacilityTab, setSelectedFacilityTab] = useState<string>('ALL');
  const [lastRefreshed, setLastRefreshed] = useState<string>(
    new Date().toLocaleTimeString()
  );

  const handleRefresh = () => {
    setLastRefreshed(new Date().toLocaleTimeString());
  };

  // Status Metrics
  const statusCounts = STATUS_OPTIONS.reduce((acc, status) => {
    acc[status] = shipments.filter(s => s.current_status === status).length;
    return acc;
  }, {} as Record<ShipmentStatus, number>);

  const delayedShipments = shipments.filter(s => s.current_status === 'Delayed');
  const outForDeliveryShipments = shipments.filter(s => s.current_status === 'Out For Delivery');
  const inTransitShipments = shipments.filter(
    s => s.current_status === 'In Transit' || s.current_status === 'Distribution Center' || s.current_status === 'Processing'
  );
  const deliveredShipments = shipments.filter(s => s.current_status === 'Delivered');

  // Facility Cargo Mapping
  const facilityCargoMap = OFFICIAL_FACILITIES.reduce((acc, facility) => {
    acc[facility] = shipments.filter(s => s.current_location === facility);
    return acc;
  }, {} as Record<string, Shipment[]>);

  const filteredFacilities = selectedFacilityTab === 'ALL'
    ? OFFICIAL_FACILITIES
    : OFFICIAL_FACILITIES.filter(f => getFacilityInfo(f).type === selectedFacilityTab);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Live Operations Header Banner */}
      <div className={`p-6 rounded-2xl border shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#4D148C] text-white flex items-center justify-center shadow-md relative">
            <Activity className="w-6 h-6 text-[#FF6200]" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Live Operations Dispatch Board</h2>
              <span className="bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                Real-Time Telemetry
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Active corridor monitoring, airport hub throughput, delayed triage, and last-mile dispatch.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span className="text-slate-400 font-mono text-[11px]">
            Telemetry Sync: <strong className="text-slate-700 dark:text-slate-300">{lastRefreshed}</strong>
          </span>
          <button
            onClick={handleRefresh}
            className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center space-x-1.5 font-bold ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title="Refresh telemetry"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#FF6200]" />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Status Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* In Transit Card */}
        <div className={`p-5 rounded-2xl border shadow-sm space-y-2 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <span>In Transit Corridors</span>
            <Truck className="w-4 h-4 text-[#4D148C]" />
          </div>
          <div className="text-3xl font-black text-[#4D148C] dark:text-purple-300">
            {inTransitShipments.length}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-[#4D148C] h-full rounded-full"
              style={{ width: `${shipments.length > 0 ? (inTransitShipments.length / shipments.length) * 100 : 0}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400">
            {shipments.length > 0 ? Math.round((inTransitShipments.length / shipments.length) * 100) : 0}% of global active inventory
          </p>
        </div>

        {/* Out For Delivery Card */}
        <div className={`p-5 rounded-2xl border shadow-sm space-y-2 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#FF6200]">
            <span>Out for Delivery</span>
            <MapPin className="w-4 h-4 text-[#FF6200]" />
          </div>
          <div className="text-3xl font-black text-[#FF6200]">
            {outForDeliveryShipments.length}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-[#FF6200] h-full rounded-full"
              style={{ width: `${shipments.length > 0 ? (outForDeliveryShipments.length / shipments.length) * 100 : 0}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Active last-mile courier vans on route
          </p>
        </div>

        {/* Delayed Shipments Card */}
        <div className={`p-5 rounded-2xl border shadow-sm space-y-2 ${
          delayedShipments.length > 0 
            ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50' 
            : darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            <span>Delayed / Flagged</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-3xl font-black text-rose-600">
            {delayedShipments.length}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-rose-600 h-full rounded-full"
              style={{ width: `${shipments.length > 0 ? (delayedShipments.length / shipments.length) * 100 : 0}%` }}
            />
          </div>
          <p className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
            {delayedShipments.length > 0 ? 'Requires dispatcher triage' : 'Corridors operating on schedule'}
          </p>
        </div>

        {/* Delivered Card */}
        <div className={`p-5 rounded-2xl border shadow-sm space-y-2 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <span>Delivered & Closed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-600">
            {deliveredShipments.length}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-600 h-full rounded-full"
              style={{ width: `${shipments.length > 0 ? (deliveredShipments.length / shipments.length) * 100 : 0}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Confirmed proof of delivery
          </p>
        </div>
      </div>

      {/* Two Column Section: Delayed Triage & Active Out-for-Delivery Dispatch */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DELAYED SHIPMENTS TRIAGE */}
        <div className={`p-6 rounded-2xl border shadow-sm space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                Delayed Shipments Alert Board ({delayedShipments.length})
              </h3>
            </div>
            <span className="text-[11px] text-slate-400">Requires Intervention</span>
          </div>

          {delayedShipments.length === 0 ? (
            <div className="p-8 text-center rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs">
              <CheckCircle2 className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
              <p className="font-extrabold">All shipments are currently on schedule.</p>
              <p className="text-[11px] opacity-80 mt-0.5">No weather, mechanical, or customs bottlenecks flagged.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {delayedShipments.map((shp) => {
                const facilityInfo = getFacilityInfo(shp.current_location);
                return (
                  <div
                    key={shp.id}
                    className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-black text-rose-700 dark:text-rose-300 text-xs">
                          {shp.tracking_number}
                        </span>
                        <StatusBadge status={shp.current_status} size="sm" />
                      </div>
                      <button
                        onClick={() => onInspectShipment(shp)}
                        className="px-2.5 py-1 bg-[#4D148C] text-white text-xs font-bold rounded-lg hover:bg-[#3b0f6e] transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
                      <span>Recipient: <strong>{shp.receiver_name}</strong></span>
                      <span className="flex items-center space-x-1 font-semibold text-slate-800 dark:text-slate-200">
                        <FacilityIcon type={facilityInfo.type} className="w-3.5 h-3.5" />
                        <span>{shp.current_location}</span>
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 bg-white/70 dark:bg-slate-900/70 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                      Destination: <strong>{shp.destination}</strong> • Est: {shp.estimated_delivery}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ACTIVE OUT FOR DELIVERY DISPATCH */}
        <div className={`p-6 rounded-2xl border shadow-sm space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#FF6200]" />
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                Out for Delivery Courier Runs ({outForDeliveryShipments.length})
              </h3>
            </div>
            <span className="text-[11px] text-slate-400">Final Mile Courier</span>
          </div>

          {outForDeliveryShipments.length === 0 ? (
            <div className="p-8 text-center rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 text-slate-500 text-xs">
              <Truck className="w-6 h-6 mx-auto mb-2 text-slate-400" />
              <p className="font-bold">No packages currently on final delivery run.</p>
              <p className="text-[11px] opacity-80 mt-0.5">Scanned packages will appear here once loaded onto last-mile courier vans.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {outForDeliveryShipments.map((shp) => (
                <div
                  key={shp.id}
                  className="p-4 rounded-xl border border-orange-200 dark:border-orange-950 bg-orange-50/40 dark:bg-orange-950/20 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-[#4D148C] dark:text-purple-300 text-xs">
                        {shp.tracking_number}
                      </span>
                      <StatusBadge status={shp.current_status} size="sm" />
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => onOpenScanModal(shp.id)}
                        className="px-2.5 py-1 bg-[#FF6200] hover:bg-[#e05600] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1"
                        title="Mark Delivered"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Deliver</span>
                      </button>
                      <button
                        onClick={() => onInspectShipment(shp)}
                        className="px-2.5 py-1 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-lg hover:bg-slate-300 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    Deliver to: <strong className="text-slate-900 dark:text-white">{shp.receiver_name}</strong> at <span>{shp.destination}</span>
                  </div>

                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Dispatched from: <strong>{shp.current_location}</strong></span>
                    <span className="font-bold text-[#FF6200]">{shp.estimated_delivery}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Facility Breakdown Section with Facility Type Icons */}
      <div className={`p-6 rounded-2xl border shadow-md space-y-5 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4 border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-[#FF6200]" />
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Global Facility Telemetry & Cargo Volume
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live package distribution across all official FedEEXX airport hubs, freight terminals, and sorting centers.
            </p>
          </div>

          {/* Facility Type Filter Tabs */}
          <div className="flex items-center space-x-1.5 text-xs">
            {[
              { key: 'ALL', label: 'All (8)' },
              { key: 'airport', label: 'Air Hubs (4)', icon: Plane },
              { key: 'warehouse', label: 'Freight Terminals (2)', icon: Warehouse },
              { key: 'sorting', label: 'Sorting Centers (2)', icon: Boxes },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setSelectedFacilityTab(tab.key)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer flex items-center space-x-1 ${
                  selectedFacilityTab === tab.key
                    ? 'bg-[#4D148C] text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {tab.icon && <tab.icon className="w-3 h-3 text-[#FF6200]" />}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid of 8 Official Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredFacilities.map((facilityName) => {
            const info = getFacilityInfo(facilityName);
            const facilityShipments = facilityCargoMap[facilityName] || [];

            return (
              <div
                key={facilityName}
                className={`p-4 rounded-2xl border space-y-3 flex flex-col justify-between transition-all hover:shadow-md ${
                  facilityShipments.length > 0 
                    ? darkMode ? 'bg-slate-950/80 border-slate-700' : 'bg-slate-50 border-slate-300'
                    : darkMode ? 'bg-slate-950/30 border-slate-800/80 opacity-75' : 'bg-slate-50/50 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        info.type === 'airport' 
                          ? 'bg-orange-100 dark:bg-orange-950 text-[#FF6200]' 
                          : info.type === 'warehouse' 
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-600' 
                          : 'bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-400'
                      }`}>
                        <FacilityIcon type={info.type} className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-mono">
                        {info.code}
                      </span>
                    </div>

                    <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                      facilityShipments.length > 0 
                        ? 'bg-[#FF6200] text-white' 
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {facilityShipments.length} Cargo
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                      {info.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {info.city}, {info.country} • {info.typeLabel}
                    </p>
                  </div>
                </div>

                {/* List of Shipments at Facility */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                  {facilityShipments.length === 0 ? (
                    <span className="text-[11px] text-slate-400 italic block">
                      No active cargo holding
                    </span>
                  ) : (
                    <div className="space-y-1 max-h-24 overflow-y-auto">
                      {facilityShipments.map(s => (
                        <button
                          key={s.id}
                          onClick={() => onInspectShipment(s)}
                          className="w-full text-left p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] flex items-center justify-between hover:border-[#FF6200] transition-colors cursor-pointer group"
                        >
                          <span className="font-mono font-bold text-[#4D148C] dark:text-purple-400 group-hover:text-[#FF6200]">
                            {s.tracking_number}
                          </span>
                          <span className="text-[10px] text-slate-400 truncate max-w-[90px]">
                            {s.receiver_name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
