import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Clock,
  DatabaseBackup,
  History,
  RotateCcw,
  Search,
  Shield,
  UserPlus,
} from 'lucide-react';
import type {
  AnalyticsEvent,
  AuditLogEntry,
  BackupSnapshot,
  CountryManual,
} from '../types';
import { AdminPanelView } from './AdminPanelView';
import { AnalyticsSection } from './AnalyticsSection';

interface SuperAdminPanelViewProps {
  countries: CountryManual[];
  auditLogs: AuditLogEntry[];
  analyticsEvents: AnalyticsEvent[];
  backups: BackupSnapshot[];
  nextAutoBackupMs: number;
  lastBackupMs: number | null;
  onSaveCountry: (country: CountryManual, isNew: boolean) => Promise<void>;
  onDeleteCountry: (countryId: string, countryName: string) => Promise<void>;
  onCreateManualBackup: () => Promise<void>;
  onRestoreBackup: (snapshot: BackupSnapshot) => Promise<void>;
  onGrantCloudAdmin: (
    uid: string,
    email: string,
    name: string,
    role: 'admin' | 'super_admin'
  ) => Promise<void>;
  staffName: string;
}

export const SuperAdminPanelView: React.FC<SuperAdminPanelViewProps> = ({
  countries,
  auditLogs,
  analyticsEvents,
  backups,
  nextAutoBackupMs,
  lastBackupMs,
  onSaveCountry,
  onDeleteCountry,
  onCreateManualBackup,
  onRestoreBackup,
  onGrantCloudAdmin,
  staffName,
}) => {
  const [tab, setTab] = useState<'audit' | 'backups' | 'countries' | 'analytics'>('audit');
  const [logSearch, setLogSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [restoreTarget, setRestoreTarget] = useState<BackupSnapshot | null>(null);
  const [busyBackup, setBusyBackup] = useState(false);
  const [backupStatus, setBackupStatus] = useState('');

  // Optional cloud admin grant form
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'admin' | 'super_admin'>('admin');

  const filteredLogs = useMemo(() => {
    const q = logSearch.trim().toLowerCase();
    return auditLogs.filter((log) => {
      if (actionFilter !== 'ALL' && log.action !== actionFilter) {
        return false;
      }
      if (!q) return true;
      return (
        log.staffName.toLowerCase().includes(q) ||
        log.usbaId.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.target.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q)
      );
    });
  }, [auditLogs, logSearch, actionFilter]);

  const distinctActions = useMemo(() => {
    const set = new Set<string>();
    auditLogs.forEach((l) => set.add(l.action));
    return ['ALL', ...Array.from(set)];
  }, [auditLogs]);

  const formatCountdown = (ms: number) => {
    const diff = Math.max(0, ms - Date.now());
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hrs}h ${mins}m`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Super Admin Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold text-red-700 dark:text-red-400 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            Super Admin Governance Console
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
            Audit Logs, 6-Hour Firebase Backups & Content Control
          </h2>
        </div>

        <div className="inline-flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            data-btn-tone={tab === 'audit' ? 'primary' : undefined}
            onClick={() => setTab('audit')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
              tab === 'audit'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Audit Log ({auditLogs.length})
          </button>
          <button
            type="button"
            data-btn-tone={tab === 'backups' ? 'primary' : undefined}
            onClick={() => setTab('backups')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
              tab === 'backups'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            <DatabaseBackup className="w-3.5 h-3.5" />
            Backup & Restore ({backups.length})
          </button>
          <button
            type="button"
            data-btn-tone={tab === 'countries' ? 'primary' : undefined}
            onClick={() => setTab('countries')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
              tab === 'countries'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            Country Editor
          </button>
          <button
            type="button"
            data-btn-tone={tab === 'analytics' ? 'primary' : undefined}
            onClick={() => setTab('analytics')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
              tab === 'analytics'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Analytics
          </button>
        </div>
      </div>

      {/* TAB 1: AUDIT LOG */}
      {tab === 'audit' && (
        <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Staff, Admin & Super Admin Activity Audit Log
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Records all logins, logouts, page inspections, edits, backups, and restores.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Search staff, USBA ID, action..."
                  className="pl-8 pr-3 py-2 min-h-[38px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                aria-label="Filter by action"
                className="px-3 py-2 min-h-[38px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              >
                {distinctActions.map((act) => (
                  <option key={act} value={act}>
                    {act === 'ALL' ? 'All Actions' : act}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No audit log entries match your filter.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4 font-semibold">Timestamp</th>
                    <th className="py-2.5 px-3 font-semibold">Staff Name</th>
                    <th className="py-2.5 px-3 font-semibold">USBA ID</th>
                    <th className="py-2.5 px-3 font-semibold">Role</th>
                    <th className="py-2.5 px-3 font-semibold">Action</th>
                    <th className="py-2.5 pl-3 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {log.createdAtMs ? new Date(log.createdAtMs).toLocaleString() : 'Just now'}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                        {log.staffName}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {log.usbaId}
                      </td>
                      <td className="py-2.5 px-3 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {log.role}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs font-semibold text-blue-800 dark:text-blue-400 whitespace-nowrap">
                        {log.action}
                      </td>
                      <td className="py-2.5 pl-3 text-xs text-slate-700 dark:text-slate-300 max-w-md truncate">
                        {log.target ? `${log.target} — ${log.details}` : log.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BACKUP & RESTORE */}
      {tab === 'backups' && (
        <div className="space-y-6">
          {/* 6-Hour Auto-Backup Status & Controls */}
          <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <History className="w-4 h-4 text-blue-800 dark:text-blue-400" />
                  Automated 6-Hour Firebase Backup & Recovery
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Snapshots are automatically saved to Firebase Firestore every 6 hours. Restore anytime in case of accidental deletion or data loss.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={busyBackup}
                  onClick={async () => {
                    setBusyBackup(true);
                    setBackupStatus('');
                    try {
                      await onCreateManualBackup();
                      setBackupStatus('Manual backup snapshot saved to Firebase.');
                    } catch (err) {
                      setBackupStatus(err instanceof Error ? err.message : 'Backup failed.');
                    } finally {
                      setBusyBackup(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <DatabaseBackup className="w-4 h-4" />
                  {busyBackup ? 'Backing Up...' : 'Create Backup Now'}
                </button>

                {backups.length > 0 && (
                  <button
                    type="button"
                    disabled={busyBackup}
                    onClick={() => setRestoreTarget(backups[0])}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restore Latest Backup
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 dark:text-slate-400">Auto-Backup Cadence</span>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  Every 6 Hours
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Last Backup Recorded</span>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                  {lastBackupMs ? new Date(lastBackupMs).toLocaleString() : 'No snapshot yet'}
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Next Auto-Backup</span>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                  In {formatCountdown(nextAutoBackupMs)}
                </p>
              </div>
            </div>

            {backupStatus && (
              <p className="text-xs font-medium text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-2">
                {backupStatus}
              </p>
            )}
          </div>

          {/* Saved Snapshots Table */}
          <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Firebase Recovery Snapshots ({backups.length})
            </h4>

            {backups.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                No snapshots stored in Firebase yet. Click &ldquo;Create Backup Now&rdquo; or wait for the 6-hour auto-backup cycle.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-4 font-semibold">Timestamp</th>
                      <th className="py-2 px-4 font-semibold">Type</th>
                      <th className="py-2 px-4 font-semibold">Triggered By</th>
                      <th className="py-2 px-4 font-semibold">Countries</th>
                      <th className="py-2 pl-4 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {backups.map((snap) => (
                      <tr key={snap.id}>
                        <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                          {snap.createdAtMs ? new Date(snap.createdAtMs).toLocaleString() : 'Just now'}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs font-semibold text-blue-800 dark:text-blue-400">
                          {snap.triggerType}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-700 dark:text-slate-300">
                          {snap.createdByName} ({snap.createdByUsbaId})
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                          {snap.countryCount}
                        </td>
                        <td className="py-2.5 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => setRestoreTarget(snap)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Restore Data
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Optional Cloud Admin UID Grant */}
          <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-blue-800 dark:text-blue-400" />
              Authorize Additional Firebase Admin Account
            </h4>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newAdminUid.trim() || !newAdminEmail.trim()) return;
                await onGrantCloudAdmin(
                  newAdminUid.trim(),
                  newAdminEmail.trim(),
                  newAdminName.trim() || 'Supervisor',
                  newAdminRole
                );
                setNewAdminUid('');
                setNewAdminEmail('');
                setNewAdminName('');
                setNewAdminRole('admin');
                setBackupStatus('Admin authorization added to Firebase.');
              }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
            >
              <input
                type="text"
                placeholder="Firebase User UID"
                value={newAdminUid}
                onChange={(e) => setNewAdminUid(e.target.value)}
                className="sm:col-span-3 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-mono"
              />
              <input
                type="email"
                placeholder="Google Email"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="sm:col-span-3 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
              />
              <input
                type="text"
                placeholder="Staff Name"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
              />
              <select
                value={newAdminRole}
                onChange={(e) => setNewAdminRole(e.target.value as 'admin' | 'super_admin')}
                aria-label="Admin role"
                className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              >
                <option value="admin">Admin (Add/Edit)</option>
                <option value="super_admin">Super Admin (Delete)</option>
              </select>
              <button
                type="submit"
                data-btn-tone="primary"
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
              >
                Authorize
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: COUNTRY EDITOR */}
      {tab === 'countries' && (
        <AdminPanelView
          countries={countries}
          analyticsEvents={analyticsEvents}
          onSaveCountry={onSaveCountry}
          onDeleteCountry={onDeleteCountry}
          staffName={staffName}
          hideTabs
          canDelete
        />
      )}

      {/* TAB 4: ANALYTICS */}
      {tab === 'analytics' && <AnalyticsSection events={analyticsEvents} countries={countries} />}

      {/* Restore Confirmation Dialog */}
      {restoreTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4"
          onClick={() => setRestoreTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xl"
          >
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Restore Manual Data from Firebase Backup?
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              This will restore all {restoreTarget.countryCount} destination records from the{' '}
              <span className="font-mono font-semibold">{restoreTarget.triggerType}</span> snapshot created on{' '}
              <span className="font-mono">
                {restoreTarget.createdAtMs ? new Date(restoreTarget.createdAtMs).toLocaleString() : 'snapshot'}
              </span>
              . A pre-restore safety snapshot will be saved first.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setRestoreTarget(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const snap = restoreTarget;
                  setRestoreTarget(null);
                  setBusyBackup(true);
                  try {
                    await onRestoreBackup(snap);
                    setBackupStatus(`Successfully restored ${snap.countryCount} countries from Firebase.`);
                  } catch (err) {
                    setBackupStatus(err instanceof Error ? err.message : 'Restore failed.');
                  } finally {
                    setBusyBackup(false);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Restore
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
