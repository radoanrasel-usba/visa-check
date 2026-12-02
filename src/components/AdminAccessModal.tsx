import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, KeyRound, Lock, ShieldCheck, X } from 'lucide-react';
import type { StaffSession } from '../types';

interface AdminAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffSession: StaffSession;
  cloudUserEmail: string | null;
  onConnectCloud: () => Promise<void>;
  onSuccess: (role: 'admin' | 'super_admin', token: string) => void;
}

export const AdminAccessModal: React.FC<AdminAccessModalProps> = ({
  isOpen,
  onClose,
  staffSession,
  cloudUserEmail,
  onConnectCloud,
  onSuccess,
}) => {
  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [adminSetupCode, setAdminSetupCode] = useState('');
  const [superSetupCode, setSuperSetupCode] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setPasscode('');
    setStatusLoading(true);
    fetch('/api/auth/admin-status')
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        setConfigured(Boolean(data.configured));
      })
      .catch(() => {
        setConfigured(true);
      })
      .finally(() => setStatusLoading(false));
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClaimSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/claim-passcodes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminPasscode: adminSetupCode,
          superAdminPasscode: superSetupCode,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not configure passcodes.');
        return;
      }
      setConfigured(true);
      setAdminSetupCode('');
      setSuperSetupCode('');
    } catch {
      setError('Failed to reach authentication server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/verify-passcode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passcode,
          staffName: staffSession.name,
          usbaId: staffSession.usbaId,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        role?: 'admin' | 'super_admin';
        token?: string;
        error?: string;
        needsClaim?: boolean;
      };
      if (data.needsClaim) {
        setConfigured(false);
        return;
      }
      if (!res.ok || !data.ok || !data.role || !data.token) {
        setError(data.error || 'Incorrect passcode.');
        return;
      }
      onSuccess(data.role, data.token);
      onClose();
    } catch {
      setError('Failed to verify passcode.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {configured ? 'Admin & Super Admin Access' : 'First-Run Passcode Setup'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Staff: {staffSession.name} ({staffSession.usbaId})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Firebase Cloud Link Status */}
        <div className="rounded-lg p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 min-w-0">
            <Cloud className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="truncate">
              {cloudUserEmail ? `Firebase linked: ${cloudUserEmail}` : 'Link Google account to persist edits to Firebase'}
            </span>
          </div>
          {!cloudUserEmail && (
            <button
              type="button"
              onClick={onConnectCloud}
              className="px-2.5 py-1.5 rounded bg-[#0B3B82] text-white text-xs font-semibold hover:bg-[#092E66] shrink-0 cursor-pointer"
            >
              Link Account
            </button>
          )}
        </div>

        {statusLoading ? (
          <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Checking server authentication status...
          </div>
        ) : !configured ? (
          <form onSubmit={handleClaimSetup} className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              No server passcode secrets are configured yet. Set your Admin Passcode and Super Admin Passcode once to lock and protect the administrative panels.
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                value={adminSetupCode}
                onChange={(e) => setAdminSetupCode(e.target.value)}
                placeholder="Enter Admin passcode"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Super Admin Passcode
              </label>
              <input
                type="password"
                required
                value={superSetupCode}
                onChange={(e) => setSuperSetupCode(e.target.value)}
                placeholder="Enter Super Admin passcode"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            {error && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[44px] rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Save & Continue'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyPasscode} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passcode-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Enter Admin or Super Admin Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-passcode-input"
                  type="password"
                  required
                  autoFocus
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                Admin password opens country & media management. Super Admin password also unlocks Audit Logs & Firebase Restore.
              </p>
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? 'Verifying...' : 'Unlock Panel'}</span>
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};
