import React, { useState, useEffect } from 'react';
import { Shipment, ShipmentStatus, STATUS_OPTIONS } from '../types';
import { StatusBadge } from './StatusBadge';
import { FacilityBadge, FacilityIcon } from './FacilityBadge';
import { getFacilityInfo } from '../lib/facilityData';
import { extractStateInfo, isSpecialAdminNote } from '../lib/routeGenerator';
import { TransitMap } from './TransitMap';
import { 
  AdminPrivateNote, 
  AdminNoteCategory, 
  getAdminNotesForShipment, 
  addAdminNote, 
  deleteAdminNote, 
  togglePinAdminNote 
} from '../lib/adminNotesService';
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
  Copy, 
  Check, 
  ExternalLink, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Lock, 
  ShieldAlert, 
  Info, 
  MessageSquare, 
  Pin, 
  X, 
  Edit3, 
  Send,
  Plane,
  Warehouse,
  Boxes,
  ArrowRight,
  Navigation,
  CreditCard,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';

interface ShipmentOverviewModalProps {
  shipment: Shipment | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenScanModal: (shipmentId: string) => void;
  onOpenEditModal: (shipmentId: string) => void;
  onViewPublicTracking: (trackingNumber: string) => void;
  onUpdateStatus?: (shipmentId: string, newStatus: ShipmentStatus) => void;
  darkMode: boolean;
  adminEmail?: string;
}

export const ShipmentOverviewModal: React.FC<ShipmentOverviewModalProps> = ({
  shipment,
  isOpen,
  onClose,
  onOpenScanModal,
  onOpenEditModal,
  onViewPublicTracking,
  onUpdateStatus,
  darkMode,
  adminEmail = 'fedeex14@outlook.com',
}) => {
  const [copied, setCopied] = useState(false);
  const [notes, setNotes] = useState<AdminPrivateNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState<AdminNoteCategory>('instruction');
  const [activeTab, setActiveTab] = useState<'details' | 'map' | 'notes' | 'timeline'>('details');

  useEffect(() => {
    if (shipment) {
      setNotes(getAdminNotesForShipment(shipment.tracking_number));
    }
  }, [shipment]);

  if (!isOpen || !shipment) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(shipment.tracking_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const created = addAdminNote(
      shipment.tracking_number,
      newNoteText.trim(),
      newNoteCategory,
      adminEmail
    );
    setNotes(prev => [created, ...prev]);
    setNewNoteText('');
  };

  const handleDeleteNote = (id: string) => {
    deleteAdminNote(id);
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const handleTogglePin = (id: string) => {
    togglePinAdminNote(id);
    setNotes(prev => prev.map(n => n.id === id ? { ...n, is_pinned: !n.is_pinned } : n));
  };

  // Progress Bar calculation
  const getProgressStep = (status: ShipmentStatus): number => {
    switch (status) {
      case 'Shipment Created':
        return 1;
      case 'Package Received':
        return 1;
      case 'In Transit':
        return 2;
      case 'Processing':
        return 2;
      case 'Distribution Center':
        return 2;
      case 'Delayed':
        return 2;
      case 'Out For Delivery':
        return 3;
      case 'Delivered':
        return 4;
      default:
        return 1;
    }
  };

  const currentStep = getProgressStep(shipment.current_status);
  const originInfo = getFacilityInfo(shipment.origin);
  const locationInfo = getFacilityInfo(shipment.current_location);

  const steps = [
    { num: 1, label: 'Created & Received', icon: Package },
    { num: 2, label: 'In Transit', icon: Truck },
    { num: 3, label: 'Out for Delivery', icon: MapPin },
    { num: 4, label: 'Delivered', icon: CheckCircle2 }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className={`w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden max-h-[92vh] flex flex-col ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Modal Top Header with FedEEXX brand styling */}
        <div className="bg-[#4D148C] text-white p-5 sm:p-6 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Package className="w-5 h-5 text-[#FF6200]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg font-black tracking-tight">Shipment Overview & Telemetry</h2>
                <span className="bg-[#FF6200] text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">
                  Admin Inspector
                </span>
              </div>
              <div className="flex items-center space-x-3 mt-1 text-xs text-purple-200">
                <span className="font-mono font-bold text-white">{shipment.tracking_number}</span>
                <button
                  onClick={handleCopy}
                  className="hover:text-white flex items-center space-x-1 cursor-pointer transition-colors"
                  title="Copy Tracking Number"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onViewPublicTracking(shipment.tracking_number)}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
              title="View Public Tracking Page"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#FF6200]" />
              <span className="hidden sm:inline">Public View</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-purple-200 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Banner & Progress Bar */}
        <div className={`p-5 sm:p-6 border-b space-y-5 ${
          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center space-x-3">
              <StatusBadge status={shipment.current_status} size="lg" />
              <div className="text-xs text-slate-500">
                Current Location: <strong className="text-slate-900 dark:text-white font-bold">{shipment.current_location}</strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Admin Status Override Selector */}
              <div className="flex items-center space-x-1.5 bg-purple-50 dark:bg-purple-950/40 p-1 px-2.5 rounded-xl border border-purple-200 dark:border-purple-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#4D148C] dark:text-purple-300 shrink-0">
                  Admin Status:
                </span>
                <select
                  value={shipment.current_status}
                  onChange={(e) => onUpdateStatus && onUpdateStatus(shipment.id, e.target.value as ShipmentStatus)}
                  className="text-xs font-bold py-1 px-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white cursor-pointer focus:ring-1 focus:ring-[#4D148C]"
                  title="Admin has full authority to change shipment status at any time"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => onOpenScanModal(shipment.id)}
                className="px-3 py-1.5 bg-[#4D148C] hover:bg-[#3b0f6e] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1 shadow-sm"
              >
                <Truck className="w-3.5 h-3.5 text-[#FF6200]" />
                <span>Append Scan</span>
              </button>
              <button
                onClick={() => onOpenEditModal(shipment.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer flex items-center space-x-1 ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Info</span>
              </button>
            </div>
          </div>

          {/* FedEx-Style Visual Step Progress Bar */}
          <div className="pt-2">
            <div className="relative flex items-center justify-between">
              {/* Connecting Line Background */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full z-0" />
              {/* Active Progress Fill */}
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#FF6200] rounded-full z-0 transition-all duration-500"
                style={{
                  width: currentStep === 1 ? '0%' : currentStep === 2 ? '33%' : currentStep === 3 ? '66%' : '100%'
                }}
              />

              {steps.map((step) => {
                const isCompleted = currentStep > step.num;
                const isCurrent = currentStep === step.num;
                const IconComponent = step.icon;

                return (
                  <div key={step.num} className="relative z-10 flex flex-col items-center group">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-sm ${
                      isCompleted 
                        ? 'bg-emerald-600 text-white' 
                        : isCurrent 
                        ? 'bg-[#FF6200] text-white ring-4 ring-orange-200 dark:ring-orange-950 scale-110' 
                        : darkMode 
                        ? 'bg-slate-800 text-slate-500 border border-slate-700' 
                        : 'bg-white text-slate-400 border-2 border-slate-200'
                    }`}>
                      {isCompleted ? <Check className="w-4 h-4" /> : <IconComponent className="w-3.5 h-3.5" />}
                    </div>
                    <span className={`text-[11px] font-bold mt-1.5 text-center whitespace-nowrap ${
                      isCurrent 
                        ? 'text-[#FF6200]' 
                        : isCompleted 
                        ? 'text-emerald-700 dark:text-emerald-400' 
                        : 'text-slate-400'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Navigation in Overview Panel */}
        <div className="flex items-center px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-xs">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 font-bold border-b-2 transition-colors cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'details'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-[#FF6200] dark:text-[#FF6200]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Shipment Details</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`py-3 px-4 font-bold border-b-2 transition-colors cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'map'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-[#FF6200] dark:text-[#FF6200]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#FF6200]" />
            <span>Live Route Map</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3 px-4 font-bold border-b-2 transition-colors cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'notes'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-[#FF6200] dark:text-[#FF6200]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-[#FF6200]" />
            <span>Admin Private Notes ({notes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 px-4 font-bold border-b-2 transition-colors cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'timeline'
                ? 'border-[#4D148C] text-[#4D148C] dark:border-[#FF6200] dark:text-[#FF6200]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Checkpoint History ({shipment.tracking_updates?.length || 0})</span>
          </button>
        </div>

        {/* Modal Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: SHIPMENT DETAILS */}
          {activeTab === 'details' && (
            <div className="space-y-6">
              {/* Origin / Destination Facility Cards with Facility Icons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Origin Facility Card */}
                <div className={`p-4 rounded-xl border space-y-2 ${
                  darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-extrabold uppercase tracking-wider">
                    <span>Origin Facility</span>
                    <FacilityIcon type={originInfo.type} className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    {shipment.origin}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sender: <strong className="text-slate-700 dark:text-slate-300">{shipment.sender_name}</strong>
                  </p>
                  <div className="pt-1">
                    <FacilityBadge facilityName={shipment.origin} showTypeLabel size="sm" darkMode={darkMode} />
                  </div>
                </div>

                {/* Destination Card */}
                <div className={`p-4 rounded-xl border space-y-2 ${
                  darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-extrabold uppercase tracking-wider">
                    <span>Destination Address</span>
                    <MapPin className="w-4 h-4 text-[#FF6200]" />
                  </div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    {shipment.destination}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Recipient: <strong className="text-slate-700 dark:text-slate-300">{shipment.receiver_name}</strong>
                  </p>
                  <p className="text-xs text-[#FF6200] font-bold">
                    Est. Delivery: {shipment.estimated_delivery}
                  </p>
                </div>
              </div>

              {/* Package & Service Specifications Grid */}
              <div className={`p-4 rounded-xl border divide-y divide-slate-200 dark:divide-slate-800 ${
                darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50/70 border-slate-200'
              }`}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px]">Service Class</span>
                    <span className="font-extrabold text-[#4D148C] dark:text-purple-300">{shipment.service_type || 'FedEEXX Priority Air'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px]">Total Weight</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">{shipment.weight}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px]">Current Facility</span>
                    <span className="font-extrabold text-[#FF6200] truncate block">{shipment.current_location}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px]">Total Checkpoints</span>
                    <span className="font-extrabold text-emerald-600">{shipment.tracking_updates?.length || 0} scans</span>
                  </div>
                </div>

                <div className="pt-3 text-xs">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px] mb-1">Manifest Cargo Description</span>
                  <p className="text-slate-800 dark:text-slate-200 font-medium bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                    {shipment.package_description}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ADMIN-ONLY PRIVATE NOTES */}
          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-center space-x-2">
                <Lock className="w-4 h-4 shrink-0 text-[#FF6200]" />
                <span>
                  <strong>Admin-Only Notes:</strong> These internal instructions and warnings are strictly private and <strong>NEVER</strong> shown on public tracking.
                </span>
              </div>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="space-y-2">
                <div className="flex gap-2">
                  <select
                    value={newNoteCategory}
                    onChange={(e) => setNewNoteCategory(e.target.value as AdminNoteCategory)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    <option value="instruction">Directive / Instruction</option>
                    <option value="warning">Warning / Alert</option>
                    <option value="customs">Customs / Security</option>
                    <option value="customer">Customer Request</option>
                  </select>

                  <input
                    type="text"
                    required
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Enter dispatch instruction, warning, or coordination note..."
                    className={`flex-1 px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FF6200] hover:bg-[#e05600] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Note</span>
                  </button>
                </div>
              </form>

              {/* List of Notes */}
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notes.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs border border-dashed rounded-xl border-slate-300 dark:border-slate-800">
                    No private admin notes logged yet for this shipment.
                  </div>
                ) : (
                  notes.map((note) => {
                    const categoryStyles = {
                      warning: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200',
                      instruction: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900 text-purple-900 dark:text-purple-200',
                      customs: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 text-blue-900 dark:text-blue-200',
                      customer: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200',
                    }[note.category] || 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200';

                    return (
                      <div
                        key={note.id}
                        className={`p-3.5 rounded-xl border text-xs flex items-start justify-between gap-3 ${categoryStyles} ${
                          note.is_pinned ? 'ring-2 ring-amber-400/50' : ''
                        }`}
                      >
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-extrabold uppercase text-[10px] tracking-wider px-2 py-0.5 rounded bg-black/10 dark:bg-white/10">
                              {note.category}
                            </span>
                            {note.is_pinned && (
                              <span className="flex items-center space-x-1 text-amber-600 dark:text-amber-400 font-bold text-[10px]">
                                <Pin className="w-3 h-3 fill-current" />
                                <span>PINNED</span>
                              </span>
                            )}
                            <span className="text-[10px] opacity-75 font-mono">
                              {note.created_at} by {note.author}
                            </span>
                          </div>
                          <p className="font-semibold leading-relaxed pt-0.5">
                            {note.text}
                          </p>
                        </div>

                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            onClick={() => handleTogglePin(note.id)}
                            className="p-1 text-slate-400 hover:text-amber-500 cursor-pointer"
                            title="Pin Note"
                          >
                            <Pin className={`w-3.5 h-3.5 ${note.is_pinned ? 'text-amber-500 fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleDeleteNote(note.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                            title="Delete Note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CHECKPOINT HISTORY */}
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              {/* CURRENT LOCATION INDICATOR BANNER */}
              <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs ${
                darkMode
                  ? 'bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border-purple-800/60 text-white'
                  : 'bg-gradient-to-r from-purple-50/80 via-white to-orange-50/30 border-purple-200 text-slate-900'
              }`}>
                <div className="flex items-start sm:items-center space-x-3">
                  <div className="relative mt-1 sm:mt-0 shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-[#FF6200] text-white flex items-center justify-center shadow-xs">
                      <Navigation className="w-4 h-4 animate-pulse" />
                    </div>
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6200]"></span>
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6200] bg-orange-100 dark:bg-orange-950/60 px-1.5 py-0.5 rounded">
                        CURRENT LOCATION
                      </span>
                      {extractStateInfo(shipment.current_location).stateCode && (
                        <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-[#4D148C] dark:text-purple-300">
                          {extractStateInfo(shipment.current_location).stateName}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white leading-tight">
                      {shipment.current_location}
                    </h3>
                  </div>
                </div>

                <div className="self-start sm:self-center shrink-0">
                  <StatusBadge status={shipment.current_status} size="sm" />
                </div>
              </div>

              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#4D148C]/30 dark:before:bg-purple-800/40">
                {shipment.tracking_updates?.slice().reverse().map((update, idx) => {
                  const isLatest = idx === 0;
                  const updateInfo = getFacilityInfo(update.location);
                  const stateInfo = extractStateInfo(update.location);
                  const specialNote = isSpecialAdminNote(update.notes);

                  return (
                    <div key={update.id || idx} className="relative group">
                      {/* Node Dot with Facility Icon */}
                      <div className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full flex items-center justify-center ${
                        isLatest ? 'bg-[#FF6200] ring-4 ring-orange-200 dark:ring-orange-950' : 'bg-[#4D148C] text-white'
                      }`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>

                      <div className={`p-3.5 rounded-xl border ${
                        isLatest 
                          ? darkMode ? 'bg-purple-950/30 border-purple-800' : 'bg-purple-50 border-purple-200'
                          : darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <StatusBadge status={update.status} size="sm" />
                            {isLatest && (
                              <span className="text-[10px] font-black uppercase tracking-wider text-[#FF6200]">
                                Latest Scan
                              </span>
                            )}
                            {stateInfo.stateCode && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                {stateInfo.stateName}
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {update.created_at}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white mt-1">
                          <FacilityIcon type={updateInfo.type} className="w-3.5 h-3.5 text-[#FF6200]" />
                          <span>{update.location}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({updateInfo.typeLabel})</span>
                        </div>

                        {update.notes && (
                          <div className="mt-2">
                            {specialNote.isSpecial ? (
                              <div className={`p-2.5 rounded-lg border flex items-start space-x-2 text-xs ${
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
                                  <p className="font-medium">{update.notes}</p>
                                </div>
                              </div>
                            ) : (
                              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium bg-white/60 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                                {update.notes}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: LIVE ROUTE MAP */}
          {activeTab === 'map' && (
            <div className="space-y-4">
              <TransitMap
                shipment={shipment}
                darkMode={darkMode}
                height="460px"
              />
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-mono">
            System ID: {shipment.id}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
