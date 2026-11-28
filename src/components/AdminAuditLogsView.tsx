import React, { useState } from 'react';
import { AdminAuditLog } from '../types';
import { 
  History, 
  Search, 
  Trash2, 
  Download, 
  Filter, 
  ShieldCheck, 
  Clock, 
  User, 
  FileText,
  AlertCircle,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

interface AdminAuditLogsViewProps {
  logs: AdminAuditLog[];
  onClearLogs: () => void;
  darkMode: boolean;
}

export const AdminAuditLogsView: React.FC<AdminAuditLogsViewProps> = ({
  logs,
  onClearLogs,
  darkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = 
      log.admin_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.change_summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAction = 
      actionFilter === 'all' || log.action_type === actionFilter;

    return matchesSearch && matchesAction;
  });

  const getActionBadge = (actionType: AdminAuditLog['action_type']) => {
    switch (actionType) {
      case 'create':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800">
            CREATE SHIPMENT
          </span>
        );
      case 'scan_update':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-[#4D148C] border border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800">
            CHECKPOINT SCAN
          </span>
        );
      case 'update_details':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-300 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800">
            EDIT DETAILS
          </span>
        );
      case 'bulk_status':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#FF6200] border border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800">
            BULK STATUS
          </span>
        );
      case 'bulk_location':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800">
            BULK LOCATION
          </span>
        );
      case 'bulk_delete':
      case 'delete':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800">
            DELETION
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
            ADMIN ACTION
          </span>
        );
    }
  };

  const handleExportLogs = () => {
    const jsonContent = JSON.stringify(logs, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fedeexx-audit-logs-${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Search and Action Bar */}
      <div className={`p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by admin email, tracking #, or changes..."
              className={`w-full pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
              }`}
            />
          </div>

          {/* Action Filter */}
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className={`px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
              darkMode ? 'bg-slate-950 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-300'
            }`}
          >
            <option value="all">All Action Types</option>
            <option value="create">Shipment Created</option>
            <option value="scan_update">Checkpoint Scan Added</option>
            <option value="update_details">Details Modified</option>
            <option value="bulk_status">Bulk Status Updated</option>
            <option value="bulk_location">Bulk Location Updated</option>
            <option value="bulk_delete">Bulk Deleted</option>
            <option value="delete">Shipment Deleted</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportLogs}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center space-x-1.5 cursor-pointer ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title="Download Audit Logs as JSON"
          >
            <Download className="w-3.5 h-3.5 text-[#FF6200]" />
            <span>Export Logs</span>
          </button>

          {logs.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear the audit logs?')) {
                  onClearLogs();
                }
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-100 transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* Logs Table */}
      <div className={`rounded-2xl border shadow-md overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`border-b text-[11px] font-extrabold uppercase tracking-wider ${
                darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}>
                <th className="py-3.5 px-5">Timestamp</th>
                <th className="py-3.5 px-5">Dispatcher / Admin</th>
                <th className="py-3.5 px-5">Action Type</th>
                <th className="py-3.5 px-5">Tracking #</th>
                <th className="py-3.5 px-5">Audit Description / Changes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500">
                    <div className="space-y-1">
                      <p className="font-bold">No audit trail records found.</p>
                      <p className="text-xs">Any changes made by dispatchers will be chronologically recorded here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}`}>
                    <td className="py-3.5 px-5 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                      <User className="w-3.5 h-3.5 text-[#4D148C] dark:text-purple-400 shrink-0" />
                      <span className="font-mono text-xs">{log.admin_email}</span>
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      {getActionBadge(log.action_type)}
                    </td>
                    <td className="py-3.5 px-5 font-mono font-bold text-[#4D148C] dark:text-purple-400 whitespace-nowrap">
                      {log.tracking_number}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 dark:text-slate-300 font-medium">
                      {log.change_summary}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
