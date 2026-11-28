import React, { useState } from 'react';
import { OFFICIAL_FACILITIES } from '../types';
import { 
  FacilityRoute, 
  getFacilityRoutes, 
  saveFacilityRoutes, 
  PRESET_FACILITY_ROUTES 
} from '../lib/facilityData';
import { FacilityBadge, FacilityIcon } from './FacilityBadge';
import { getFacilityInfo } from '../lib/facilityData';
import { 
  Compass, 
  Plus, 
  Trash2, 
  ArrowRight, 
  X, 
  Save, 
  Check, 
  ArrowUp, 
  ArrowDown, 
  RotateCcw,
  Sparkles,
  Layers,
  MapPin
} from 'lucide-react';

interface FacilityRouteManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoutesUpdated?: () => void;
  darkMode: boolean;
}

export const FacilityRouteManagerModal: React.FC<FacilityRouteManagerModalProps> = ({
  isOpen,
  onClose,
  onRoutesUpdated,
  darkMode,
}) => {
  const [routes, setRoutes] = useState<FacilityRoute[]>(getFacilityRoutes());
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [routeName, setRouteName] = useState('');
  const [corridor, setCorridor] = useState('');
  const [routeDescription, setRouteDescription] = useState('');
  const [selectedStops, setSelectedStops] = useState<string[]>([
    OFFICIAL_FACILITIES[0],
    OFFICIAL_FACILITIES[1]
  ]);
  const [nextStopToAdd, setNextStopToAdd] = useState<string>(OFFICIAL_FACILITIES[2]);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleAddStop = () => {
    if (selectedStops.includes(nextStopToAdd)) {
      alert('This facility is already included in the sequence.');
      return;
    }
    setSelectedStops(prev => [...prev, nextStopToAdd]);
  };

  const handleRemoveStop = (index: number) => {
    if (selectedStops.length <= 2) {
      alert('A valid transit corridor requires at least 2 facilities.');
      return;
    }
    setSelectedStops(prev => prev.filter((_, i) => i !== index));
  };

  const handleMoveStop = (index: number, direction: 'up' | 'down') => {
    const newStops = [...selectedStops];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newStops.length) return;
    
    const temp = newStops[index];
    newStops[index] = newStops[targetIdx];
    newStops[targetIdx] = temp;
    setSelectedStops(newStops);
  };

  const handleCreateRouteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!routeName.trim() || selectedStops.length < 2) {
      alert('Please provide a route name and at least 2 facility stops.');
      return;
    }

    const newRoute: FacilityRoute = {
      id: `route-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: routeName.trim(),
      corridor: corridor.trim() || `${selectedStops[0].split(' ')[0]} ➔ ${selectedStops[selectedStops.length - 1].split(' ')[0]}`,
      description: routeDescription.trim() || `Automated dispatch corridor connecting ${selectedStops.length} global facilities.`,
      stops: selectedStops,
      isPreset: false
    };

    const updated = [newRoute, ...routes];
    setRoutes(updated);
    saveFacilityRoutes(updated);
    if (onRoutesUpdated) onRoutesUpdated();

    setShowCreateForm(false);
    setRouteName('');
    setCorridor('');
    setRouteDescription('');
    setSelectedStops([OFFICIAL_FACILITIES[0], OFFICIAL_FACILITIES[1]]);
    setSuccessMsg(`Created new corridor: ${newRoute.name}!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteRoute = (id: string) => {
    const target = routes.find(r => r.id === id);
    if (!target) return;
    if (window.confirm(`Delete route template '${target.name}'?`)) {
      const updated = routes.filter(r => r.id !== id);
      setRoutes(updated);
      saveFacilityRoutes(updated);
      if (onRoutesUpdated) onRoutesUpdated();
      setSuccessMsg(`Deleted route template.`);
      setTimeout(() => setSuccessMsg(''), 2000);
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm('Reset all route corridors to official FedEEXX standard templates?')) {
      setRoutes(PRESET_FACILITY_ROUTES);
      saveFacilityRoutes(PRESET_FACILITY_ROUTES);
      if (onRoutesUpdated) onRoutesUpdated();
      setSuccessMsg('Reset to standard network corridors.');
      setTimeout(() => setSuccessMsg(''), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className={`w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Top Header */}
        <div className="bg-[#4D148C] text-white p-5 sm:p-6 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Compass className="w-5 h-5 text-[#FF6200]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight">Facility Route Corridors</h2>
              <p className="text-xs text-purple-200">
                Define standard transit pipelines for automated checkpoint suggestions
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {!showCreateForm && (
              <button
                onClick={() => setShowCreateForm(true)}
                className="px-3.5 py-2 bg-[#FF6200] hover:bg-[#e05600] text-white rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Create Route</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-purple-200 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Success Banner */}
        {successMsg && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center space-x-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* CREATE ROUTE FORM */}
          {showCreateForm ? (
            <form onSubmit={handleCreateRouteSubmit} className={`p-5 rounded-2xl border space-y-4 ${
              darkMode ? 'bg-slate-950 border-purple-900/60' : 'bg-purple-50/50 border-purple-200'
            }`}>
              <div className="flex items-center justify-between border-b pb-3 border-purple-200 dark:border-purple-900/60">
                <div className="flex items-center space-x-2 text-sm font-extrabold text-[#4D148C] dark:text-purple-300">
                  <Sparkles className="w-4 h-4 text-[#FF6200]" />
                  <span>Define New Facility Route Sequence</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Route Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={routeName}
                    onChange={(e) => setRouteName(e.target.value)}
                    placeholder="e.g., Tokyo ➔ Los Angeles ➔ Chicago ➔ New York"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Corridor Region
                  </label>
                  <input
                    type="text"
                    value={corridor}
                    onChange={(e) => setCorridor(e.target.value)}
                    placeholder="e.g., Trans-Pacific Air Express"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Route Description & Dispatch Instructions
                </label>
                <textarea
                  rows={2}
                  value={routeDescription}
                  onChange={(e) => setRouteDescription(e.target.value)}
                  placeholder="e.g., Primary transpacific air corridor with automated customs clearance at LAX and rail transfer at ORD."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              {/* Stop Sequence Builder */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Sequential Facility Stops ({selectedStops.length} In Pipeline)
                </label>

                {/* Stop List */}
                <div className="space-y-2">
                  {selectedStops.map((stop, idx) => {
                    const info = getFacilityInfo(stop);
                    return (
                      <div
                        key={`${stop}-${idx}`}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs font-bold ${
                          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 rounded-full bg-[#4D148C] text-white flex items-center justify-center text-[10px] font-black shrink-0">
                            {idx + 1}
                          </span>
                          <FacilityIcon type={info.type} className="w-4 h-4" />
                          <span className="text-slate-900 dark:text-white">{stop}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({info.typeLabel})</span>
                        </div>

                        <div className="flex items-center space-x-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveStop(idx, 'up')}
                            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === selectedStops.length - 1}
                            onClick={() => handleMoveStop(idx, 'down')}
                            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveStop(idx)}
                            className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                            title="Remove Stop"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add Next Stop Controls */}
                <div className="flex items-center gap-2 pt-2">
                  <select
                    value={nextStopToAdd}
                    onChange={(e) => setNextStopToAdd(e.target.value)}
                    className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900 border-slate-300'
                    }`}
                  >
                    {OFFICIAL_FACILITIES.map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddStop}
                    className="px-4 py-2 bg-[#4D148C] hover:bg-[#3b0f6e] text-white text-xs font-bold rounded-xl flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Stop</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-purple-200 dark:border-purple-900/60">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold hover:bg-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white text-xs font-extrabold flex items-center space-x-2 cursor-pointer shadow-md uppercase tracking-wider"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Route Corridor</span>
                </button>
              </div>
            </form>
          ) : null}

          {/* ACTIVE ROUTES LIST */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Registered Global Corridors ({routes.length})
              </h3>
              <button
                onClick={handleResetDefaults}
                className="text-[11px] text-slate-500 hover:text-[#4D148C] dark:hover:text-purple-300 flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="space-y-3">
              {routes.map((r) => (
                <div
                  key={r.id}
                  className={`p-5 rounded-2xl border space-y-3 transition-shadow hover:shadow-md ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-black text-slate-900 dark:text-white">
                          {r.name}
                        </span>
                        {r.isPreset ? (
                          <span className="bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-purple-200 dark:border-purple-800">
                            STANDARD
                          </span>
                        ) : (
                          <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                            CUSTOM
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {r.description}
                      </p>
                    </div>

                    {!r.isPreset && (
                      <button
                        onClick={() => handleDeleteRoute(r.id)}
                        className="px-2.5 py-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg text-xs font-bold border border-rose-200 dark:border-rose-900 flex items-center space-x-1 self-start sm:self-auto cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  {/* Visual Route Pipeline with Facility Icons */}
                  <div className="pt-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {r.stops.map((stop, idx) => {
                        const info = getFacilityInfo(stop);
                        const isLast = idx === r.stops.length - 1;

                        return (
                          <React.Fragment key={`${stop}-${idx}`}>
                            <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                              darkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-300 text-slate-800'
                            }`}>
                              <span className="text-[10px] text-slate-400 font-mono">#{idx + 1}</span>
                              <FacilityIcon type={info.type} className="w-3.5 h-3.5" />
                              <span>{stop}</span>
                            </div>
                            {!isLast && (
                              <ArrowRight className="w-4 h-4 text-[#FF6200] shrink-0" />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Suggested routes auto-assist dispatchers in Checkpoint Scan modal.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
          >
            Close Manager
          </button>
        </div>
      </div>
    </div>
  );
};
