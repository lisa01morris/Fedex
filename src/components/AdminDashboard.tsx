import React, { useState, useEffect } from 'react';
import { 
  Shipment, 
  ShipmentStatus, 
  STATUS_OPTIONS, 
  OFFICIAL_FACILITIES, 
  TrackingUpdate, 
  AdminAuditLog 
} from '../types';
import { generateTrackingNumber } from '../data/initialData';
import { StatusBadge } from './StatusBadge';
import { FacilityBadge, FacilityIcon } from './FacilityBadge';
import { getFacilityInfo, findNextSuggestedFacility, getFacilityRoutes } from '../lib/facilityData';
import { generateStateByStateCheckpoints, extractStateInfo, US_STATE_FACILITIES, fetchAiDynamicRoute } from '../lib/routeGenerator';
import { getAdminNotesForShipment } from '../lib/adminNotesService';
import { AdminTimelinePreviewModal } from './AdminTimelinePreviewModal';
import { AdminAuditLogsView } from './AdminAuditLogsView';
import { ShipmentOverviewModal } from './ShipmentOverviewModal';
import { FacilityRouteManagerModal } from './FacilityRouteManagerModal';
import { LiveOperationsBoard } from './LiveOperationsBoard';
import { FleetMap } from './FleetMap';
import { 
  Package, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  ShieldCheck, 
  LogOut, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Clock, 
  X, 
  Save, 
  AlertCircle,
  ExternalLink,
  Copy,
  Settings,
  Globe,
  FileCheck,
  Eye,
  Download,
  CheckSquare,
  Square,
  Layers,
  History,
  Check,
  Filter,
  RefreshCw,
  Send,
  Building2,
  Calendar,
  Activity,
  Compass,
  Lock,
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react';

interface AdminDashboardProps {
  shipments: Shipment[];
  onAddShipment: (newShipment: Shipment) => Promise<void> | void;
  onUpdateShipment: (updated: Shipment) => Promise<void> | void;
  onDeleteShipment: (id: string, trackingNumber: string) => Promise<void> | void;
  onLogout: () => void;
  onViewTracking: (trackingNumber: string) => void;
  darkMode: boolean;
  adminEmail?: string;
}

const AUDIT_STORAGE_KEY = 'fedeexx_admin_audit_logs';

const INITIAL_AUDIT_LOGS: AdminAuditLog[] = [
  {
    id: 'aud-1',
    admin_email: 'fedeex14@outlook.com',
    tracking_number: 'NXG982347102',
    action_type: 'scan_update',
    change_summary: "Status updated to 'Out For Delivery' at Los Angeles International Cargo",
    timestamp: '2026-09-01 08:30:14'
  },
  {
    id: 'aud-2',
    admin_email: 'fedeex14@outlook.com',
    tracking_number: 'NXG773918234',
    action_type: 'bulk_location',
    change_summary: "Batch facility reassignment to 'Tokyo Global Hub'",
    timestamp: '2026-09-01 07:15:00'
  },
  {
    id: 'aud-3',
    admin_email: 'fedeex14@outlook.com',
    tracking_number: 'NXG441209384',
    action_type: 'create',
    change_summary: "New shipment created with origin 'London Heathrow Cargo'",
    timestamp: '2026-09-01 06:45:22'
  }
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  shipments,
  onAddShipment,
  onUpdateShipment,
  onDeleteShipment,
  onLogout,
  onViewTracking,
  darkMode,
  adminEmail = 'fedeex14@outlook.com',
}) => {
  // Main Tab Navigation: Live Operations, Inventory, Maps Fleet, Routes Tool, Audit Trail
  const [activeTab, setActiveTab] = useState<'operations' | 'inventory' | 'maps' | 'routes' | 'audit'>('operations');

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [facilityFilter, setFacilityFilter] = useState<string>('ALL');

  // Multi-Selection State for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showBulkStatusModal, setShowBulkStatusModal] = useState(false);
  const [showBulkLocationModal, setShowBulkLocationModal] = useState(false);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);
  const [showRouteManagerModal, setShowRouteManagerModal] = useState(false);
  
  // Overview Inspector Modal State
  const [overviewShipment, setOverviewShipment] = useState<Shipment | null>(null);
  const [showOverviewModal, setShowOverviewModal] = useState(false);

  // Timeline Preview Modal State
  const [previewShipment, setPreviewShipment] = useState<Shipment | null>(null);
  const [showTimelinePreview, setShowTimelinePreview] = useState(false);

  // Selected Target Shipment for Edit / Scan
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>('');
  const [isEditingShipment, setIsEditingShipment] = useState(false);

  // Notifications
  const [successMsg, setSuccessMsg] = useState('');
  const [lastGeneratedTracking, setLastGeneratedTracking] = useState('');

  // Create / Edit Shipment Form State
  const [senderName, setSenderName] = useState('Tokyo Global Tech Hub');
  const [receiverName, setReceiverName] = useState('');
  const [originFacility, setOriginFacility] = useState(OFFICIAL_FACILITIES[0]);
  const [destination, setDestination] = useState('Los Angeles, CA, USA');
  const [packageDesc, setPackageDesc] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('In 2 Days by 5:00 PM');
  const [weight, setWeight] = useState('12.5 lbs');
  const [serviceType, setServiceType] = useState('FedEEXX Priority Air Express');
  const [formStatus, setFormStatus] = useState<ShipmentStatus>('In Transit');
  const [autoGenerateRouteOnCreate, setAutoGenerateRouteOnCreate] = useState(true);
  const [isGeneratingRoute, setIsGeneratingRoute] = useState(false);

  // Checkpoint Scan Form State
  const [newStatus, setNewStatus] = useState<ShipmentStatus>('In Transit');
  const [selectedFacility, setSelectedFacility] = useState(OFFICIAL_FACILITIES[0]);
  const [customFacility, setCustomFacility] = useState('');
  const [useCustomFacility, setUseCustomFacility] = useState(false);
  const [newNotes, setNewNotes] = useState('');
  const [suggestedNextFacility, setSuggestedNextFacility] = useState<{ nextFacility: string; routeName: string } | null>(null);

  // Bulk Action Form States
  const [bulkStatus, setBulkStatus] = useState<ShipmentStatus>('In Transit');
  const [bulkStatusNotes, setBulkStatusNotes] = useState('');
  const [bulkFacility, setBulkFacility] = useState(OFFICIAL_FACILITIES[0]);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(() => {
    try {
      const saved = localStorage.getItem(AUDIT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error loading audit logs:', e);
    }
    return INITIAL_AUDIT_LOGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(auditLogs));
    } catch (e) {
      console.error('Error persisting audit logs:', e);
    }
  }, [auditLogs]);

  const addAuditLog = (
    actionType: AdminAuditLog['action_type'],
    trackingNumber: string,
    changeSummary: string
  ) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog: AdminAuditLog = {
      id: `aud-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      admin_email: adminEmail,
      tracking_number: trackingNumber,
      action_type: actionType,
      change_summary: changeSummary,
      timestamp: nowStr
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Filtered Shipments based on search term and chips
  const filteredShipments = shipments.filter((s) => {
    const matchesSearch =
      s.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.receiver_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.current_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.package_description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' ||
      s.current_status.toLowerCase() === statusFilter.toLowerCase() ||
      (statusFilter === 'IN_TRANSIT' && (s.current_status === 'In Transit' || s.current_status === 'Distribution Center')) ||
      (statusFilter === 'PROCESSING' && (s.current_status === 'Processing' || s.current_status === 'Package Received'));

    const matchesFacility =
      facilityFilter === 'ALL' ||
      s.current_location === facilityFilter;

    return matchesSearch && matchesStatus && matchesFacility;
  });

  // Multi-Selection Handlers
  const handleSelectAll = () => {
    if (selectedIds.length === filteredShipments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredShipments.map(s => s.id));
    }
  };

  const toggleSelectShipment = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Open Modals
  const openCreateModal = () => {
    setIsEditingShipment(false);
    setSenderName('Tokyo Global Tech Hub');
    setReceiverName('');
    setOriginFacility(OFFICIAL_FACILITIES[0]);
    setDestination('Los Angeles, CA, USA');
    setPackageDesc('');
    setFormStatus('In Transit');
    setEstimatedDelivery('In 2 Days by 5:00 PM');
    setWeight('12.5 lbs');
    setServiceType('FedEEXX Priority Air Express');
    setAutoGenerateRouteOnCreate(true);
    setShowCreateModal(true);
  };

  const openEditShipmentModalFor = (shipmentId: string) => {
    const shp = shipments.find(s => s.id === shipmentId);
    if (!shp) return;

    setIsEditingShipment(true);
    setSelectedShipmentId(shipmentId);
    setSenderName(shp.sender_name);
    setReceiverName(shp.receiver_name);
    setOriginFacility(OFFICIAL_FACILITIES.includes(shp.origin) ? shp.origin : OFFICIAL_FACILITIES[0]);
    setDestination(shp.destination);
    setPackageDesc(shp.package_description);
    setFormStatus(shp.current_status);
    setEstimatedDelivery(shp.estimated_delivery);
    setWeight(shp.weight);
    setServiceType(shp.service_type || 'FedEEXX Priority Air Express');
    setShowCreateModal(true);
  };

  // Direct 1-Click Status Update (Admin Full Authority)
  const handleDirectStatusUpdate = async (shipmentId: string, newStatus: ShipmentStatus) => {
    const target = shipments.find(s => s.id === shipmentId);
    if (!target) return;
    
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
    
    // Inject a public tracking scan to explain the forced status change
    const updateObj: TrackingUpdate = {
      id: `up-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      shipment_id: target.id,
      status: newStatus,
      location: target.current_location || target.origin.split(',')[0],
      notes: `Shipment status updated to ${newStatus} by Operations Control. Reason: Admin Authority Override`,
      created_at: now
    };

    const updated: Shipment = {
      ...target,
      current_status: newStatus,
      updated_at: now,
      tracking_updates: [...target.tracking_updates, updateObj]
    };
    
    await onUpdateShipment(updated);
    if (overviewShipment && overviewShipment.id === shipmentId) {
      setOverviewShipment(updated);
    }
    addAuditLog(
      'status_change',
      target.tracking_number,
      `Admin updated shipment status to '${newStatus}' (Authority override)`
    );
    setSuccessMsg(`Status updated to "${newStatus}" for ${target.tracking_number}`);
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  const openUpdateModalFor = (shipmentId: string) => {
    setSelectedShipmentId(shipmentId);
    const shp = shipments.find((s) => s.id === shipmentId);
    if (shp) {
      setNewStatus(shp.current_status);
      if (OFFICIAL_FACILITIES.includes(shp.current_location)) {
        setSelectedFacility(shp.current_location);
        setUseCustomFacility(false);
      } else {
        setSelectedFacility(OFFICIAL_FACILITIES[0]);
        setCustomFacility(shp.current_location);
        setUseCustomFacility(true);
      }

      // Check for route suggestions
      const suggestion = findNextSuggestedFacility(shp.current_location);
      setSuggestedNextFacility(suggestion);
    }
    setNewNotes('');
    setShowUpdateModal(true);
  };

  const openOverviewInspectorFor = (shipment: Shipment) => {
    setOverviewShipment(shipment);
    setShowOverviewModal(true);
  };

  const openTimelinePreviewFor = (shipment: Shipment) => {
    setPreviewShipment(shipment);
    setShowTimelinePreview(true);
  };

  // Generate Dynamic Geographic Route for an existing shipment
  const handleGenerateStateRouteForShipment = async (shipmentId: string) => {
    const target = shipments.find(s => s.id === shipmentId);
    if (!target) return;

    setIsGeneratingRoute(true);
    let generated: TrackingUpdate[] = [];
    let corridorName = '';

    try {
      const aiResult = await fetchAiDynamicRoute(
        target.origin,
        target.destination,
        target.tracking_number,
        {
          serviceType: target.service_type,
          packageDescription: target.package_description,
          senderName: target.sender_name,
          receiverName: target.receiver_name
        }
      );
      generated = aiResult.updates;
      corridorName = aiResult.corridorName;
    } catch (err) {
      console.warn('AI route fetch failed, using geographic solver:', err);
      generated = generateStateByStateCheckpoints(target.origin, target.destination, target.tracking_number);
    } finally {
      setIsGeneratingRoute(false);
    }

    if (!generated || generated.length === 0) {
      generated = generateStateByStateCheckpoints(target.origin, target.destination, target.tracking_number);
    }

    const latest = generated[generated.length - 1];
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    // Rule: The shipment status must always be editable by an admin, regardless of the route or destination.
    // The AI should never lock, override, or auto-change the status.
    const updated: Shipment = {
      ...target,
      current_status: target.current_status, // PRESERVE ADMIN'S STATUS!
      current_location: latest.location,
      updated_at: now,
      tracking_updates: generated
    };

    try {
      await onUpdateShipment(updated);
      addAuditLog(
        'scan_update',
        target.tracking_number,
        `AI dynamically mapped route (${generated.length} checkpoints along ${corridorName || 'interstate corridor'}) from '${target.origin}' to '${target.destination}'`
      );
      setSuccessMsg(`Dynamically generated ${generated.length} checkpoints from ${target.origin.split(',')[0]} toward ${target.destination}!`);
      setTimeout(() => setSuccessMsg(''), 4500);
      setShowUpdateModal(false);
    } catch (err) {
      console.error('Error updating shipment with state route:', err);
    }
  };

  // Create / Edit Submit Handler
  const handleCreateShipmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverName || !packageDesc) {
      alert('Please fill in receiver name and package description.');
      return;
    }

    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    if (isEditingShipment) {
      const targetShipment = shipments.find((s) => s.id === selectedShipmentId);
      if (!targetShipment) return;

      const trackingUpdates = [...targetShipment.tracking_updates];

      // If admin changed the status in the edit modal, inject a public timeline update
      if (formStatus !== targetShipment.current_status) {
        trackingUpdates.push({
          id: `up-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          shipment_id: targetShipment.id,
          status: formStatus,
          location: targetShipment.current_location || targetShipment.origin.split(',')[0],
          notes: `Shipment status updated to ${formStatus} by Operations Control.`,
          created_at: now
        });
      }

      const updatedShipment: Shipment = {
        ...targetShipment,
        sender_name: senderName,
        receiver_name: receiverName,
        origin: originFacility,
        destination: destination,
        package_description: packageDesc,
        current_status: formStatus, // Admin has full authority over status
        estimated_delivery: estimatedDelivery,
        weight: weight,
        service_type: serviceType,
        updated_at: now,
        tracking_updates: trackingUpdates
      };

      try {
        await onUpdateShipment(updatedShipment);
        setShowCreateModal(false);
        addAuditLog(
          'update_details',
          targetShipment.tracking_number,
          `Modified shipment metadata. Status: ${formStatus}`
        );
        setSuccessMsg(`Successfully updated details for ${targetShipment.tracking_number}!`);
      } catch (err) {
        return;
      }
      setLastGeneratedTracking('');
      setTimeout(() => setSuccessMsg(''), 4000);

    } else {
      const trackingNumber = generateTrackingNumber();

      let initialUpdates: TrackingUpdate[];
      if (autoGenerateRouteOnCreate) {
        try {
          const aiRes = await fetchAiDynamicRoute(originFacility, destination, trackingNumber, {
            serviceType,
            packageDescription: packageDesc,
            senderName,
            receiverName
          });
          initialUpdates = aiRes.updates;
        } catch {
          initialUpdates = generateStateByStateCheckpoints(originFacility, destination, trackingNumber);
        }
      } else {
        initialUpdates = [
          {
            id: `up-${Date.now()}`,
            shipment_id: trackingNumber,
            status: 'Shipment Created',
            location: originFacility,
            notes: `Shipping label created and registered at ${originFacility}.`,
            created_at: now
          }
        ];
      }

      const latestScan = initialUpdates[initialUpdates.length - 1];

      const newShipment: Shipment = {
        id: `shp-${Date.now()}`,
        tracking_number: trackingNumber,
        sender_name: senderName,
        receiver_name: receiverName,
        origin: originFacility,
        destination: destination,
        package_description: packageDesc,
        current_status: formStatus, // Admin sets status directly! AI route generation never overrides it.
        current_location: autoGenerateRouteOnCreate ? latestScan.location : originFacility,
        estimated_delivery: estimatedDelivery,
        weight: weight,
        service_type: serviceType,
        created_at: now,
        updated_at: now,
        tracking_updates: initialUpdates
      };

      try {
        await onAddShipment(newShipment);
        setShowCreateModal(false);
        addAuditLog(
          'create',
          trackingNumber,
          `Created shipment for recipient '${receiverName}' at origin facility '${originFacility}' (${initialUpdates.length} checkpoints initialized)`
        );
        setSuccessMsg(`Successfully created shipment ${trackingNumber} with state-by-state trajectory!`);
      } catch (err) {
        return;
      }
      setLastGeneratedTracking(trackingNumber);
      setTimeout(() => {
        setSuccessMsg('');
        setLastGeneratedTracking('');
      }, 5000);
    }
  };

  // Checkpoint Scan Submit Handler
  const handleUpdateTrackingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetShipment = shipments.find((s) => s.id === selectedShipmentId);
    if (!targetShipment) return;

    const locationToSave = useCustomFacility ? (customFacility.trim() || selectedFacility) : selectedFacility;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newUpdate: TrackingUpdate = {
      id: `up-${Date.now()}`,
      shipment_id: targetShipment.id,
      status: newStatus,
      location: locationToSave,
      notes: newNotes || `Arrived and scanned at ${locationToSave} facility.`,
      created_at: now
    };

    const updated: Shipment = {
      ...targetShipment,
      current_status: newStatus,
      current_location: locationToSave,
      updated_at: now,
      tracking_updates: [...targetShipment.tracking_updates, newUpdate]
    };

    try {
      await onUpdateShipment(updated);
      setShowUpdateModal(false);
      addAuditLog(
        'scan_update',
        targetShipment.tracking_number,
        `Status set to '${newStatus}' at '${locationToSave}'. Notes: ${newUpdate.notes}`
      );
      setSuccessMsg(`Appended checkpoint scan to ${targetShipment.tracking_number} timeline!`);
      setTimeout(() => setSuccessMsg(''), 4000);
      setNewNotes('');
    } catch (err) {
      return;
    }
  };

  // Bulk Update Status Handler
  const handleBulkStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targets = shipments.filter(s => selectedIds.includes(s.id));
    if (targets.length === 0) return;

    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    for (const shp of targets) {
      const updateObj: TrackingUpdate = {
        id: `up-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        shipment_id: shp.id,
        status: bulkStatus,
        location: shp.current_location,
        notes: bulkStatusNotes || `Bulk status updated to ${bulkStatus}.`,
        created_at: now
      };

      const updated: Shipment = {
        ...shp,
        current_status: bulkStatus,
        updated_at: now,
        tracking_updates: [...shp.tracking_updates, updateObj]
      };

      await onUpdateShipment(updated);
    }

    addAuditLog(
      'bulk_status',
      `${targets.length} Shipments (${targets.map(t => t.tracking_number).join(', ')})`,
      `Batch updated status to '${bulkStatus}' across ${targets.length} selected shipments.`
    );

    setShowBulkStatusModal(false);
    setSelectedIds([]);
    setSuccessMsg(`Successfully updated status for ${targets.length} shipments to ${bulkStatus}!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Bulk Update Location Handler
  const handleBulkLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targets = shipments.filter(s => selectedIds.includes(s.id));
    if (targets.length === 0) return;

    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    for (const shp of targets) {
      const updateObj: TrackingUpdate = {
        id: `up-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        shipment_id: shp.id,
        status: shp.current_status,
        location: bulkFacility,
        notes: `Shipment transferred and scanned at ${bulkFacility}.`,
        created_at: now
      };

      const updated: Shipment = {
        ...shp,
        current_location: bulkFacility,
        updated_at: now,
        tracking_updates: [...shp.tracking_updates, updateObj]
      };

      await onUpdateShipment(updated);
    }

    addAuditLog(
      'bulk_location',
      `${targets.length} Shipments`,
      `Batch relocated ${targets.length} shipments to '${bulkFacility}'`
    );

    setShowBulkLocationModal(false);
    setSelectedIds([]);
    setSuccessMsg(`Successfully transferred ${targets.length} shipments to ${bulkFacility}!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Bulk Delete Handler
  const handleBulkDelete = async () => {
    const targets = shipments.filter(s => selectedIds.includes(s.id));
    if (targets.length === 0) return;

    for (const shp of targets) {
      await onDeleteShipment(shp.id, shp.tracking_number);
    }

    addAuditLog(
      'bulk_delete',
      `${targets.length} Shipments`,
      `Deleted ${targets.length} shipments: ${targets.map(t => t.tracking_number).join(', ')}`
    );

    setShowBulkDeleteConfirm(false);
    setSelectedIds([]);
    setSuccessMsg(`Successfully deleted ${targets.length} shipments.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Export Shipments to CSV
  const handleExportShipments = () => {
    const dataToExport = selectedIds.length > 0
      ? shipments.filter(s => selectedIds.includes(s.id))
      : shipments;

    const headers = [
      'Tracking Number',
      'Status',
      'Location',
      'Sender',
      'Recipient',
      'Origin',
      'Destination',
      'Weight',
      'Service Type',
      'Estimated Delivery',
      'Created At'
    ];

    const csvRows = [
      headers.join(','),
      ...dataToExport.map(s => [
        `"${s.tracking_number}"`,
        `"${s.current_status}"`,
        `"${s.current_location}"`,
        `"${s.sender_name}"`,
        `"${s.receiver_name}"`,
        `"${s.origin}"`,
        `"${s.destination}"`,
        `"${s.weight}"`,
        `"${s.service_type || 'FedEEXX Express'}"`,
        `"${s.estimated_delivery}"`,
        `"${s.created_at}"`
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `fedeexx-shipments-${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const selectedCount = selectedIds.length;

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Top Admin Header Bar */}
      <div className={`rounded-2xl p-6 border shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4D148C] text-white flex items-center justify-center shadow-md">
            <ShieldCheck className="w-6 h-6 text-[#FF6200]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">FedEEXX Dispatch Center</h1>
              <span className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                Private Session
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
              Authenticated Dispatcher: <strong className="text-slate-700 dark:text-slate-300">{adminEmail}</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowRouteManagerModal(true)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer flex items-center space-x-1.5 ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title="Manage Facility Transit Routes"
          >
            <Compass className="w-4 h-4 text-[#FF6200]" />
            <span>Facility Routes</span>
          </button>

          <button
            onClick={openCreateModal}
            className="bg-[#FF6200] hover:bg-[#e05600] active:bg-[#cc4e00] text-white font-extrabold px-5 py-2.5 rounded-xl transition-all shadow-sm flex items-center space-x-2 cursor-pointer text-xs sm:text-sm uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            <span>Create Shipment</span>
          </button>

          <button
            onClick={onLogout}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer flex items-center space-x-1.5 ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <LogOut className="w-4 h-4 text-[#FF6200]" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation: Live Operations, Inventory, Route Corridors, Audit Trail */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('operations')}
          className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'operations'
              ? 'bg-[#4D148C] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4 text-[#FF6200]" />
          <span>Live Operations Board</span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'inventory'
              ? 'bg-[#4D148C] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Package className="w-4 h-4 text-[#FF6200]" />
          <span>Shipment Inventory & Telemetry ({shipments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('maps')}
          className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'maps'
              ? 'bg-[#4D148C] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4 text-[#FF6200]" />
          <span>Live Fleet Matrix</span>
        </button>

        <button
          onClick={() => setShowRouteManagerModal(true)}
          className="px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Compass className="w-4 h-4 text-[#FF6200]" />
          <span>Facility Route Corridors</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'audit'
              ? 'bg-[#4D148C] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <History className="w-4 h-4 text-[#FF6200]" />
          <span>Admin Audit Trail ({auditLogs.length})</span>
        </button>
      </div>

      {/* Success Notification Banner */}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-bold flex items-center justify-between shadow-sm animate-fade-in">
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
          {lastGeneratedTracking && (
            <button
              onClick={() => navigator.clipboard.writeText(lastGeneratedTracking)}
              className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy {lastGeneratedTracking}</span>
            </button>
          )}
        </div>
      )}

      {/* TAB 1: LIVE OPERATIONS BOARD */}
      {activeTab === 'operations' && (
        <LiveOperationsBoard
          shipments={shipments}
          onInspectShipment={openOverviewInspectorFor}
          onOpenScanModal={openUpdateModalFor}
          onFilterByStatus={(st) => {
            setStatusFilter(st);
            setActiveTab('inventory');
          }}
          darkMode={darkMode}
        />
      )}

      {/* TAB 2: SHIPMENT INVENTORY & TELEMETRY */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          {/* Quick Metric Stats (FedEx style) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`p-5 rounded-2xl border shadow-sm space-y-1.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Total Active Shipments</span>
              <div className="text-3xl font-black text-[#4D148C] dark:text-purple-400">{shipments.length}</div>
              <p className="text-xs text-slate-500">Live telemetry inventory</p>
            </div>

            <div className={`p-5 rounded-2xl border shadow-sm space-y-1.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">In Transit / Corridors</span>
              <div className="text-3xl font-black text-[#FF6200]">
                {shipments.filter(s => s.current_status !== 'Delivered' && s.current_status !== 'Shipment Created').length}
              </div>
              <p className="text-xs text-slate-500">Active corridor transit</p>
            </div>

            <div className={`p-5 rounded-2xl border shadow-sm space-y-1.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Delivered</span>
              <div className="text-3xl font-black text-emerald-600">
                {shipments.filter(s => s.current_status === 'Delivered').length}
              </div>
              <p className="text-xs text-slate-500">Completed & confirmed</p>
            </div>

            <div className={`p-5 rounded-2xl border shadow-sm space-y-1.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Registered Hubs</span>
              <div className="text-3xl font-black text-blue-600">
                {OFFICIAL_FACILITIES.length}
              </div>
              <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">Official Network Facilities</p>
            </div>
          </div>

          {/* Search, Filter, and Bulk Actions Section */}
          <div className={`rounded-2xl border shadow-md overflow-hidden ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            {/* Top Search Toolbar */}
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-xl">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4D148C] dark:text-purple-400">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search tracking number, recipient, facility, sender, or route..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Facility Filter & Export */}
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={facilityFilter}
                    onChange={(e) => setFacilityFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    <option value="ALL">All Facilities</option>
                    {OFFICIAL_FACILITIES.map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>

                  <button
                    onClick={handleExportShipments}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center space-x-1.5 cursor-pointer ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                    }`}
                    title="Export shipments to CSV"
                  >
                    <Download className="w-3.5 h-3.5 text-[#FF6200]" />
                    <span>Export CSV {selectedCount > 0 ? `(${selectedCount})` : ''}</span>
                  </button>
                </div>
              </div>

              {/* Status Filter Chips (FedEx Style) */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
                <span className="text-slate-400 font-extrabold uppercase tracking-wider text-[10px] shrink-0 mr-1 flex items-center space-x-1">
                  <Filter className="w-3 h-3" />
                  <span>Filter:</span>
                </span>

                {[
                  { key: 'ALL', label: `All (${shipments.length})` },
                  { key: 'In Transit', label: 'In Transit' },
                  { key: 'Out For Delivery', label: 'Out for Delivery' },
                  { key: 'Delivered', label: 'Delivered' },
                  { key: 'Delayed', label: 'Delayed' },
                  { key: 'Processing', label: 'Processing' },
                  { key: 'Shipment Created', label: 'Created' },
                ].map((chip) => {
                  const isSelected = statusFilter === chip.key;
                  return (
                    <button
                      key={chip.key}
                      onClick={() => setStatusFilter(chip.key)}
                      className={`px-3 py-1 rounded-full font-bold whitespace-nowrap transition-all border cursor-pointer ${
                        isSelected
                          ? 'bg-[#4D148C] text-white border-[#4D148C] shadow-sm'
                          : darkMode
                          ? 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sticky/Banner Bulk Actions Bar (When items are selected) */}
            {selectedCount > 0 && (
              <div className="bg-[#4D148C] text-white px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-fade-in">
                <div className="flex items-center space-x-3">
                  <span className="bg-[#FF6200] text-white text-xs font-black px-2.5 py-0.5 rounded-full">
                    {selectedCount} Selected
                  </span>
                  <span className="text-xs font-bold text-purple-100">
                    Bulk Actions for Selected Shipments:
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowBulkStatusModal(true)}
                    className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6200]" />
                    <span>Update Status</span>
                  </button>

                  <button
                    onClick={() => setShowBulkLocationModal(true)}
                    className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#FF6200]" />
                    <span>Update Facility</span>
                  </button>

                  <button
                    onClick={() => setShowBulkDeleteConfirm(true)}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete ({selectedCount})</span>
                  </button>

                  <button
                    onClick={() => setSelectedIds([])}
                    className="px-2.5 py-1.5 text-xs text-purple-200 hover:text-white underline cursor-pointer"
                  >
                    Deselect All
                  </button>
                </div>
              </div>
            )}

            {/* Main Shipments Table with Facility Icons & Private Notes Badge */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className={`border-b text-[11px] font-extrabold uppercase tracking-wider ${
                    darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}>
                    <th className="py-3.5 px-4 w-10 text-center">
                      <button
                        onClick={handleSelectAll}
                        className="cursor-pointer text-slate-400 hover:text-[#4D148C] dark:hover:text-purple-400"
                        title="Select/Deselect All"
                      >
                        {selectedCount === filteredShipments.length && filteredShipments.length > 0 ? (
                          <CheckSquare className="w-4 h-4 text-[#4D148C] dark:text-purple-400" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="py-3.5 px-5">Tracking Number</th>
                    <th className="py-3.5 px-5">Recipient / Sender</th>
                    <th className="py-3.5 px-5">Status (FedEx-style)</th>
                    <th className="py-3.5 px-5">Current Facility</th>
                    <th className="py-3.5 px-5">Transit Corridor</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                  {filteredShipments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        <div className="space-y-1">
                          <p className="font-bold">No shipments match your criteria.</p>
                          <p className="text-xs">Try clearing search filters or create a new shipment.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredShipments.map((shp) => {
                      const isSelected = selectedIds.includes(shp.id);
                      const facilityInfo = getFacilityInfo(shp.current_location);
                      const privateNotes = getAdminNotesForShipment(shp.tracking_number);

                      return (
                        <tr 
                          key={shp.id} 
                          className={`transition-colors ${
                            isSelected 
                              ? darkMode ? 'bg-purple-950/25' : 'bg-purple-50/70'
                              : darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'
                          }`}
                        >
                          {/* Checkbox */}
                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={() => toggleSelectShipment(shp.id)}
                              className="cursor-pointer text-slate-400 hover:text-[#4D148C]"
                            >
                              {isSelected ? (
                                <CheckSquare className="w-4 h-4 text-[#4D148C] dark:text-purple-400" />
                              ) : (
                                <Square className="w-4 h-4" />
                              )}
                            </button>
                          </td>

                          {/* Tracking Number with Overview Launcher */}
                          <td className="py-3.5 px-5 font-mono font-bold text-[#4D148C] dark:text-purple-400">
                            <div className="space-y-1">
                              <button
                                onClick={() => openOverviewInspectorFor(shp)}
                                className="hover:underline flex items-center space-x-1.5 cursor-pointer text-left group"
                                title="Click to View Shipment Overview & Private Notes"
                              >
                                <span className="group-hover:text-[#FF6200] transition-colors">{shp.tracking_number}</span>
                                <Eye className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF6200]" />
                              </button>

                              {privateNotes.length > 0 && (
                                <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-900">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>{privateNotes.length} Private Note{privateNotes.length > 1 ? 's' : ''}</span>
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Recipient & Sender */}
                          <td className="py-3.5 px-5">
                            <p className="font-bold text-slate-900 dark:text-white">{shp.receiver_name}</p>
                            <p className="text-[11px] text-slate-400">From: {shp.sender_name}</p>
                          </td>

                          {/* Status Badge with Admin Authority 1-Click Dropdown */}
                          <td className="py-3.5 px-5">
                            <div className="flex flex-col space-y-1.5">
                              <StatusBadge status={shp.current_status} size="sm" />
                              <select
                                value={shp.current_status}
                                onChange={(e) => handleDirectStatusUpdate(shp.id, e.target.value as ShipmentStatus)}
                                title="Admin Status Override - Admin has full authority to change status anytime"
                                className="text-[10px] font-bold py-1 px-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer focus:ring-1 focus:ring-[#4D148C] shadow-2xs hover:border-[#4D148C]"
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>

                          {/* Facility / Location with Facility Icon */}
                          <td className="py-3.5 px-5">
                            <div className="flex items-center space-x-1.5">
                              <FacilityIcon type={facilityInfo.type} className="w-4 h-4 shrink-0" />
                              <span className="font-semibold text-slate-900 dark:text-slate-200">
                                {shp.current_location}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 block font-mono pl-5">
                              {facilityInfo.typeLabel} • {shp.tracking_updates?.length || 0} scans
                            </span>
                          </td>

                          {/* Route */}
                          <td className="py-3.5 px-5 text-xs text-slate-500">
                            <div className="flex items-center space-x-1 font-mono">
                              <span>{shp.origin.split(' ')[0]}</span>
                              <ArrowRight className="w-3 h-3 text-[#FF6200]" />
                              <span>{shp.destination.split(',')[0]}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 block">{shp.service_type || 'FedEEXX Priority'}</span>
                          </td>

                          {/* Row Actions */}
                          <td className="py-3.5 px-5 text-right space-x-1.5 whitespace-nowrap">
                            {/* Overview / Inspect */}
                            <button
                              onClick={() => openOverviewInspectorFor(shp)}
                              className="px-2.5 py-1.5 bg-[#4D148C]/10 hover:bg-[#4D148C]/20 text-[#4D148C] dark:text-purple-300 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center space-x-1"
                              title="Shipment Overview & Private Notes"
                            >
                              <Info className="w-3 h-3 text-[#FF6200]" />
                              <span>Overview</span>
                            </button>

                            {/* Append Scan */}
                            <button
                              onClick={() => openUpdateModalFor(shp.id)}
                              className="px-2.5 py-1.5 bg-[#4D148C] hover:bg-[#3b0f6e] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center space-x-1 shadow-sm"
                              title="Add Facility Checkpoint Scan"
                            >
                              <MapPin className="w-3 h-3 text-[#FF6200]" />
                              <span>Scan</span>
                            </button>

                            {/* Edit Shipment */}
                            <button
                              onClick={() => openEditShipmentModalFor(shp.id)}
                              className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer inline-flex items-center space-x-1"
                              title="Edit Shipment Details"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit</span>
                            </button>

                            {/* Delete Single */}
                            <button
                              onClick={async () => {
                                if (window.confirm(`Are you sure you want to delete shipment ${shp.tracking_number}?`)) {
                                  await onDeleteShipment(shp.id, shp.tracking_number);
                                  addAuditLog(
                                    'delete',
                                    shp.tracking_number,
                                    `Deleted shipment ${shp.tracking_number} (Recipient: ${shp.receiver_name})`
                                  );
                                  setSuccessMsg(`Deleted shipment ${shp.tracking_number}`);
                                  setTimeout(() => setSuccessMsg(''), 3000);
                                }
                              }}
                              className="px-2.5 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold border border-red-200 dark:border-red-900 transition-colors cursor-pointer inline-flex items-center space-x-1"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADMIN AUDIT TRAIL LOGS */}
      {activeTab === 'audit' && (
        <AdminAuditLogsView
          logs={auditLogs}
          onClearLogs={() => setAuditLogs([])}
          darkMode={darkMode}
        />
      )}

      {/* TAB 4: LIVE FLEET MATRIX */}
      {activeTab === 'maps' && (
        <FleetMap
          shipments={shipments}
          onUpdateShipment={onUpdateShipment}
          onInspectShipment={openOverviewInspectorFor}
          darkMode={darkMode}
        />
      )}

      {/* 1. SHIPMENT OVERVIEW MODAL (INSPECTOR & PRIVATE NOTES) */}
      <ShipmentOverviewModal
        shipment={overviewShipment}
        isOpen={showOverviewModal}
        onClose={() => {
          setShowOverviewModal(false);
          setOverviewShipment(null);
        }}
        onOpenScanModal={(shipmentId) => {
          setShowOverviewModal(false);
          openUpdateModalFor(shipmentId);
        }}
        onOpenEditModal={(shipmentId) => {
          setShowOverviewModal(false);
          openEditShipmentModalFor(shipmentId);
        }}
        onViewPublicTracking={(trackingNumber) => {
          onViewTracking(trackingNumber);
        }}
        onUpdateStatus={handleDirectStatusUpdate}
        darkMode={darkMode}
        adminEmail={adminEmail}
      />

      {/* 2. TIMELINE PREVIEW MODAL */}
      <AdminTimelinePreviewModal
        shipment={previewShipment}
        isOpen={showTimelinePreview}
        onClose={() => {
          setShowTimelinePreview(false);
          setPreviewShipment(null);
        }}
        onOpenScanModal={(shipmentId) => {
          setShowTimelinePreview(false);
          openUpdateModalFor(shipmentId);
        }}
        darkMode={darkMode}
      />

      {/* 3. FACILITY ROUTE MANAGER MODAL */}
      <FacilityRouteManagerModal
        isOpen={showRouteManagerModal}
        onClose={() => setShowRouteManagerModal(false)}
        darkMode={darkMode}
      />

      {/* 4. CREATE / EDIT SHIPMENT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-xl rounded-2xl border shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                {isEditingShipment ? <Edit3 className="w-5 h-5 text-[#4D148C] dark:text-purple-400" /> : <Package className="w-5 h-5 text-[#FF6200]" />}
                <h2 className="text-lg sm:text-xl font-extrabold">{isEditingShipment ? 'Edit Shipment Details' : 'Create New Shipment'}</h2>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateShipmentSubmit} className="space-y-4">
              {!isEditingShipment && (
                <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl text-xs text-[#4D148C] dark:text-purple-300 font-semibold">
                  A unique tracking number will be generated and registered to the telemetry database.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Sender / Shipper Name
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Receiver / Consignee *
                  </label>
                  <input
                    type="text"
                    required
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    placeholder="e.g., Global Distribution Corp"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              {/* Origin Facility Dropdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Official Origin Facility
                  </label>
                  <select
                    value={originFacility}
                    onChange={(e) => setOriginFacility(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    {OFFICIAL_FACILITIES.map((facility) => (
                      <option key={facility} value={facility}>
                        {facility}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Destination Address
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Package Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={packageDesc}
                  onChange={(e) => setPackageDesc(e.target.value)}
                  placeholder="e.g., Express Electronics & Server Modules"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              {/* Shipment Status with Admin Authority Guarantee */}
              <div className="p-3 bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#4D148C] dark:text-purple-300 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Shipment Status * (Admin Authority)</span>
                  </label>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                    Sole Admin Control
                  </span>
                </div>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as ShipmentStatus)}
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-white text-slate-900 border-slate-300'
                  }`}
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  The shipment status is exclusively controlled by the admin. The AI will never lock, override, or auto-change the status.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Estimated Delivery
                  </label>
                  <input
                    type="text"
                    value={estimatedDelivery}
                    onChange={(e) => setEstimatedDelivery(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Package Weight
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Service Type
                  </label>
                  <input
                    type="text"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              {!isEditingShipment && (
                <div className="p-3 bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-extrabold text-[#4D148C] dark:text-purple-300 flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF6200]" />
                      <span>AI Dynamic Geographic Route Sequence</span>
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Reads origin facility and destination address to dynamically calculate the physical transit path and arranged facilities.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoGenerateRouteOnCreate}
                    onChange={(e) => setAutoGenerateRouteOnCreate(e.target.checked)}
                    className="w-4 h-4 text-[#4D148C] rounded border-slate-300 focus:ring-[#4D148C] cursor-pointer shrink-0"
                  />
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer flex items-center space-x-2 uppercase tracking-wider"
                >
                  <Save className="w-4 h-4" />
                  <span>{isEditingShipment ? 'Save Changes' : 'Create & Save Shipment'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. CHECKPOINT SCAN MODAL WITH ROUTE AUTO-SUGGESTION */}
      {showUpdateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-lg rounded-2xl border shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-[#FF6200]" />
                <h2 className="text-lg sm:text-xl font-extrabold">Append Checkpoint Scan</h2>
              </div>
              <button
                onClick={() => setShowUpdateModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Action: Auto-Generate Full Dynamic Geographic Route */}
            {selectedShipmentId && (
              <div className="p-3 bg-gradient-to-r from-purple-50 to-orange-50 dark:from-purple-950/40 dark:to-orange-950/20 border border-purple-200 dark:border-purple-800/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black uppercase text-[#FF6200] flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Dynamic Route Sequence Engine</span>
                  </span>
                  <span className="text-xs font-bold text-[#4D148C] dark:text-purple-300 block">
                    AI Geographic Route Arranger
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Arranges facilities, states, and hubs in strict geographic order toward destination.
                  </span>
                </div>
                <button
                  type="button"
                  disabled={isGeneratingRoute}
                  onClick={() => handleGenerateStateRouteForShipment(selectedShipmentId)}
                  className="px-3 py-1.5 bg-[#4D148C] hover:bg-[#3b0f6e] disabled:opacity-50 text-white rounded-lg text-xs font-extrabold shrink-0 cursor-pointer shadow-xs self-start sm:self-center flex items-center space-x-1"
                >
                  <Sparkles className={`w-3.5 h-3.5 text-[#FF6200] ${isGeneratingRoute ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingRoute ? 'Generating Route...' : 'Generate Dynamic Route'}</span>
                </button>
              </div>
            )}

            {/* Suggested Next Facility Stop based on Corridor */}
            {suggestedNextFacility && (
              <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl flex items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black uppercase text-[#FF6200] flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Suggested Next Corridor Stop ({suggestedNextFacility.routeName})</span>
                  </span>
                  <span className="font-bold text-[#4D148C] dark:text-purple-300 block">
                    {suggestedNextFacility.nextFacility}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFacility(suggestedNextFacility.nextFacility);
                    setUseCustomFacility(false);
                    setNewNotes(`Arrived and processed through ${suggestedNextFacility.nextFacility} hub along the ${suggestedNextFacility.routeName} corridor.`);
                  }}
                  className="px-3 py-1.5 bg-[#FF6200] hover:bg-[#e05600] text-white rounded-lg text-xs font-extrabold shrink-0 cursor-pointer shadow-xs"
                >
                  Apply Stop
                </button>
              </div>
            )}

            <form onSubmit={handleUpdateTrackingSubmit} className="space-y-4">
              {/* Status Select with Live Preview */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  New Shipment Status
                </label>
                <div className="space-y-2">
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ShipmentStatus)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center space-x-2 pt-0.5">
                    <span className="text-[11px] text-slate-400">Badge preview:</span>
                    <StatusBadge status={newStatus} size="sm" />
                  </div>
                </div>
              </div>

              {/* Official Facility Dropdown with Facility Icons */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Official FedEEXX Facility *
                  </label>
                  <button
                    type="button"
                    onClick={() => setUseCustomFacility(!useCustomFacility)}
                    className="text-[11px] text-[#4D148C] dark:text-purple-400 font-bold underline cursor-pointer"
                  >
                    {useCustomFacility ? 'Select Official Hub' : 'Custom Terminal'}
                  </button>
                </div>

                {!useCustomFacility ? (
                  <select
                    value={selectedFacility}
                    onChange={(e) => setSelectedFacility(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    {OFFICIAL_FACILITIES.map((fac) => {
                      const info = getFacilityInfo(fac);
                      return (
                        <option key={fac} value={fac}>
                          {fac} ({info.typeLabel})
                        </option>
                      );
                    })}
                  </select>
                ) : (
                  <input
                    type="text"
                    required
                    value={customFacility}
                    onChange={(e) => setCustomFacility(e.target.value)}
                    placeholder="Enter custom terminal or partner facility..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  />
                )}
              </div>

              {/* Quick Admin Preset Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Quick Admin Preset Messages
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: '💳 Customs Fee Required', text: 'Customs clearance inspection completed. Customs fee required prior to final dispatch.' },
                    { label: '⚠️ Verification Hold', text: 'Package held for address and security verification at regional sorting facility.' },
                    { label: '💵 Additional Charges', text: 'Additional regional transit charges apply upon arrival at destination facility.' },
                    { label: '🚚 Departed Facility', text: `Departed ${useCustomFacility ? customFacility || 'facility' : selectedFacility}. In transit to next corridor stop.` },
                    { label: '🏢 Arrived at Hub', text: `Arrived and scanned into ${useCustomFacility ? customFacility || 'facility' : selectedFacility} sorting system.` },
                    { label: '📍 Out for Delivery', text: 'Loaded onto local delivery vehicle. Out for final delivery to recipient.' },
                    { label: '✅ Delivered & Signed', text: 'Package successfully delivered and signed by authorized recipient.' }
                  ].map((preset, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => setNewNotes(preset.text)}
                      className="text-[10px] font-bold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-purple-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scan Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Scan Notes & Manifest Update
                </label>
                <textarea
                  rows={3}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g., Package processed through automated sorting facility and loaded onto outbound transport."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowUpdateModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer flex items-center space-x-2 uppercase tracking-wider"
                >
                  <Save className="w-4 h-4" />
                  <span>Append to Timeline</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. BULK STATUS UPDATE MODAL */}
      {showBulkStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 space-y-5 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#FF6200]" />
                <h2 className="text-lg font-extrabold">Bulk Update Status ({selectedCount})</h2>
              </div>
              <button
                onClick={() => setShowBulkStatusModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBulkStatusSubmit} className="space-y-4">
              <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl text-xs text-[#4D148C] dark:text-purple-300 font-medium">
                This will update the current status and append a new checkpoint to all <strong>{selectedCount}</strong> selected shipments.
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  New Status
                </label>
                <select
                  value={bulkStatus}
                  onChange={(e) => setBulkStatus(e.target.value as ShipmentStatus)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                  }`}
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Bulk Scan Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={bulkStatusNotes}
                  onChange={(e) => setBulkStatusNotes(e.target.value)}
                  placeholder="e.g., Bulk batch departure from international gateway terminal."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowBulkStatusModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white text-xs font-extrabold shadow-md cursor-pointer uppercase tracking-wider"
                >
                  Apply to {selectedCount} Shipments
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. BULK FACILITY / LOCATION UPDATE MODAL */}
      {showBulkLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 space-y-5 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-[#FF6200]" />
                <h2 className="text-lg font-extrabold">Bulk Relocate to Facility ({selectedCount})</h2>
              </div>
              <button
                onClick={() => setShowBulkLocationModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBulkLocationSubmit} className="space-y-4">
              <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl text-xs text-[#4D148C] dark:text-purple-300 font-medium">
                This will update the current facility checkpoint for <strong>{selectedCount}</strong> selected shipments.
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Destination FedEEXX Facility
                </label>
                <select
                  value={bulkFacility}
                  onChange={(e) => setBulkFacility(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                    darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
                  }`}
                >
                  {OFFICIAL_FACILITIES.map((fac) => (
                    <option key={fac} value={fac}>
                      {fac}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowBulkLocationModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#4D148C] hover:bg-[#3b0f6e] text-white text-xs font-extrabold shadow-md cursor-pointer uppercase tracking-wider"
                >
                  Transfer {selectedCount} Shipments
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 8. BULK DELETE CONFIRMATION MODAL */}
      {showBulkDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center space-x-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black">Confirm Bulk Deletion</h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete <strong>{selectedCount}</strong> selected shipments from the database? This action cannot be undone.
            </p>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowBulkDeleteConfirm(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBulkDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-md cursor-pointer uppercase tracking-wider"
              >
                Delete {selectedCount} Records
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
