import React, { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import {
  Cloud,
  FileCheck2,
  Globe2,
  LogOut,
  Menu,
  Moon,
  Shield,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { AdminAccessModal } from './components/AdminAccessModal';
import { AdminPanelView } from './components/AdminPanelView';
import { ApprovalInfoView } from './components/ApprovalInfoView';
import { CountryDetailView } from './components/CountryDetailView';
import { CountryListView } from './components/CountryListView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginPage } from './components/LoginPage';
import { SuperAdminPanelView } from './components/SuperAdminPanelView';
import { TypingText } from './components/TypingText';
import { INITIAL_COUNTRIES, MANUAL_METADATA } from './data/manualSeedData';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogleCloud,
} from './firebase';
import type {
  AnalyticsEvent,
  AuditLogEntry,
  BackupSnapshot,
  CountryManual,
  StaffRole,
  StaffSession,
} from './types';

type DashboardView =
  | 'country_list'
  | 'country_detail'
  | 'approval_info'
  | 'admin_panel'
  | 'super_admin_panel';

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

function tsToMs(ts: unknown): number {
  if (typeof ts === 'number') return ts;
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

function makeSafeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function DashboardApp() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Staff Session (Name + USBA ID)
  const [staffSession, setStaffSession] = useState<StaffSession | null>(null);
  const [adminRole, setAdminRole] = useState<StaffRole>('staff');
  const [adminToken, setAdminToken] = useState<string | null>(null);

  // Firebase Auth state
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isConnectingCloud, setIsConnectingCloud] = useState(false);

  // Active Navigation
  const [view, setView] = useState<DashboardView>('country_list');
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [cloudBannerMsg, setCloudBannerMsg] = useState('');

  // Manual & Operational Data (seeded locally from PDF, synced live with Firestore when connected)
  const [countries, setCountries] = useState<CountryManual[]>(INITIAL_COUNTRIES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>([]);
  const [backups, setBackups] = useState<BackupSnapshot[]>([]);

  // 6-hour backup tracking
  const [lastBackupMs, setLastBackupMs] = useState<number | null>(null);
  const [nextAutoBackupMs, setNextAutoBackupMs] = useState<number>(() => Date.now() + SIX_HOURS_MS);
  const pageStartRef = useRef<number>(Date.now());
  const seededOnceRef = useRef<boolean>(false);

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const handleConnectCloud = useCallback(async () => {
    setIsConnectingCloud(true);
    setCloudBannerMsg('');
    try {
      await signInWithGoogleCloud();
    } catch (err) {
      setCloudBannerMsg(
        err instanceof Error ? err.message : 'Google Cloud sign-in was cancelled or failed.'
      );
    } finally {
      setIsConnectingCloud(false);
    }
  }, []);

  // Real-time Firestore listener for country manuals — active WITH OR WITHOUT Google Sign-In
  // so every check-in staff member immediately sees admin edits without refreshing the page.
  useEffect(() => {
    if (!authReady) return;

    const countriesQuery = query(
      collection(db, 'manual_countries'),
      where('order', '>=', 0),
      orderBy('order', 'asc'),
      limit(200)
    );
    const unsubCountries = onSnapshot(
      countriesQuery,
      async (snapshot) => {
        if (snapshot.empty) {
          if (firebaseUser && !seededOnceRef.current) {
            seededOnceRef.current = true;
            // Seed initial PDF countries to Firestore once when an authorized admin connects
            try {
              const batch = writeBatch(db);
              for (const c of INITIAL_COUNTRIES) {
                const ref = doc(db, 'manual_countries', c.id);
                batch.set(ref, {
                  ...c,
                  updatedBy: staffSession?.name || firebaseUser.displayName || 'Manual Seed (v1.0)',
                  updatedByUid: firebaseUser.uid,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // Non-admin first visitor cannot seed; bundled INITIAL_COUNTRIES stays visible
            }
          }
          return;
        }
        const loaded: CountryManual[] = snapshot.docs.map((d) => d.data() as CountryManual);
        setCountries(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'manual_countries');
      }
    );

    return () => {
      unsubCountries();
    };
  }, [authReady, firebaseUser?.uid]);

  // Attach authenticated Firestore real-time listeners for analytics, audit logs, and backups
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    const isOwner = firebaseUser.email === 'radoanrasel112233@gmail.com';
    const isCloudAdmin = isOwner || adminRole === 'admin' || adminRole === 'super_admin';
    const isCloudSuperAdmin = isOwner || adminRole === 'super_admin';

    let unsubAudit: (() => void) | undefined;
    let unsubAnalytics: (() => void) | undefined;
    let unsubBackups: (() => void) | undefined;

    if (isCloudAdmin) {
      const analyticsQuery = query(
        collection(db, 'analytics_events'),
        orderBy('createdAt', 'desc'),
        limit(300)
      );
      unsubAnalytics = onSnapshot(
        analyticsQuery,
        (snap) => {
          const items: AnalyticsEvent[] = snap.docs.map((d) => {
            const raw = d.data() as AnalyticsEvent;
            return { ...raw, createdAtMs: tsToMs(raw.createdAt) };
          });
          setAnalyticsEvents(items);
        },
        () => {}
      );
    }

    if (isCloudSuperAdmin) {
      const auditQuery = query(
        collection(db, 'audit_logs'),
        orderBy('createdAt', 'desc'),
        limit(200)
      );
      unsubAudit = onSnapshot(
        auditQuery,
        (snap) => {
          const items: AuditLogEntry[] = snap.docs.map((d) => {
            const raw = d.data() as AuditLogEntry;
            return { ...raw, createdAtMs: tsToMs(raw.createdAt) };
          });
          setAuditLogs(items);
        },
        () => {
          // Graceful fallback if current Google account is not yet granted super_admin in /admins
        }
      );

      const backupsQuery = query(
        collection(db, 'backups'),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      unsubBackups = onSnapshot(
        backupsQuery,
        (snap) => {
          const items: BackupSnapshot[] = snap.docs.map((d) => {
            const raw = d.data() as BackupSnapshot;
            return { ...raw, createdAtMs: tsToMs(raw.createdAt) };
          });
          setBackups(items);
          if (items[0]?.createdAtMs) {
            setLastBackupMs(items[0].createdAtMs);
            setNextAutoBackupMs(items[0].createdAtMs + SIX_HOURS_MS);
          }
        },
        () => {}
      );
    }

    return () => {
      if (unsubAudit) unsubAudit();
      if (unsubAnalytics) unsubAnalytics();
      if (unsubBackups) unsubBackups();
    };
  }, [authReady, firebaseUser, adminRole]);

  // Record Audit Activity (both local state and Firestore when authenticated)
  const recordAudit = useCallback(
    async (
      action: string,
      target: string,
      details: string,
      overrideSession?: StaffSession,
      overrideRole?: StaffRole
    ) => {
      const session = overrideSession || staffSession;
      if (!session) return;
      const id = makeSafeId('audit');
      const role = overrideRole || adminRole;
      const entry: AuditLogEntry = {
        id,
        uid: firebaseUser?.uid || 'local-staff',
        staffName: session.name,
        usbaId: session.usbaId,
        role,
        action,
        target,
        details,
        createdAtMs: Date.now(),
      };

      setAuditLogs((prev) => [entry, ...prev].slice(0, 250));

      if (firebaseUser) {
        try {
          await setDoc(doc(db, 'audit_logs', id), {
            id,
            uid: firebaseUser.uid,
            staffName: session.name,
            usbaId: session.usbaId,
            role,
            action,
            target: target.slice(0, 200),
            details: details.slice(0, 500),
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `audit_logs/${id}`);
        }
      }
    },
    [staffSession, adminRole, firebaseUser]
  );

  // Record Page View Analytics
  const recordPageView = useCallback(
    async (page: string, country?: CountryManual) => {
      if (!staffSession) return;
      const now = Date.now();
      const elapsedSec = Math.min(3600, Math.max(1, Math.round((now - pageStartRef.current) / 1000)));
      pageStartRef.current = now;

      const id = makeSafeId('ev');
      const ev: AnalyticsEvent = {
        id,
        uid: firebaseUser?.uid || 'local-staff',
        staffName: staffSession.name,
        usbaId: staffSession.usbaId,
        page,
        countryId: country?.id || '',
        countryName: country?.name || '',
        durationSeconds: elapsedSec,
        createdAtMs: now,
      };

      setAnalyticsEvents((prev) => [ev, ...prev].slice(0, 300));

      if (firebaseUser) {
        try {
          await setDoc(doc(db, 'analytics_events', id), {
            id,
            uid: firebaseUser.uid,
            staffName: staffSession.name,
            usbaId: staffSession.usbaId,
            page,
            countryId: country?.id || '',
            countryName: country?.name || '',
            durationSeconds: elapsedSec,
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `analytics_events/${id}`);
        }
      }
    },
    [staffSession, firebaseUser]
  );

  // Create Backup Snapshot in Firebase
  const createBackupSnapshot = useCallback(
    async (triggerType: 'AUTO_6H' | 'MANUAL' | 'PRE_RESTORE') => {
      if (!staffSession) return;
      if (!firebaseUser) {
        throw new Error('Link your Firebase Google account to save backup snapshots to Firestore.');
      }

      const id = makeSafeId('backup');
      const cleanCountries = countries.map((c) => ({
        ...c,
        createdAt: null,
        updatedAt: null,
      }));

      try {
        await setDoc(doc(db, 'backups', id), {
          id,
          uid: firebaseUser.uid,
          triggerType,
          createdByName: staffSession.name,
          createdByUsbaId: staffSession.usbaId,
          countryCount: cleanCountries.length,
          countriesData: cleanCountries,
          createdAt: serverTimestamp(),
        });
        const now = Date.now();
        setLastBackupMs(now);
        setNextAutoBackupMs(now + SIX_HOURS_MS);
        await recordAudit(
          'BACKUP_CREATED',
          id,
          `${triggerType} snapshot of ${cleanCountries.length} countries saved to Firebase.`
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `backups/${id}`);
      }
    },
    [staffSession, firebaseUser, countries, recordAudit]
  );

  // Automatic 6-hour Firebase Backup Scheduler
  useEffect(() => {
    if (!staffSession || !firebaseUser) return;

    const checkAndRunBackup = () => {
      const now = Date.now();
      if (!lastBackupMs || now - lastBackupMs >= SIX_HOURS_MS) {
        createBackupSnapshot('AUTO_6H').catch(() => {
          // Non-admin user cannot write to /backups; ignore silently
        });
      }
    };

    const interval = window.setInterval(checkAndRunBackup, 60 * 1000);
    return () => window.clearInterval(interval);
  }, [staffSession, firebaseUser, lastBackupMs, createBackupSnapshot]);

  // Handlers
  const handleStaffLogin = async (name: string, usbaId: string) => {
    const newSession: StaffSession = {
      name,
      usbaId,
      loginTime: new Date().toISOString(),
    };
    setStaffSession(newSession);
    setAdminRole('staff');
    setAdminToken(null);
    setView('country_list');
    setSelectedCountryId(null);
    pageStartRef.current = Date.now();
    await recordAudit('LOGIN', 'Manual Dashboard', `Staff ${name} (${usbaId}) logged in.`, newSession, 'staff');
  };

  const handleStaffLogout = async () => {
    if (staffSession) {
      await recordAudit('LOGOUT', 'Manual Dashboard', `Staff ${staffSession.name} (${staffSession.usbaId}) logged out.`);
    }
    setStaffSession(null);
    setAdminRole('staff');
    setAdminToken(null);
    setView('country_list');
    setSelectedCountryId(null);
  };

  const handleNavigate = (targetView: DashboardView, country?: CountryManual) => {
    setView(targetView);
    setMobileMenuOpen(false);
    if (targetView === 'country_detail' && country) {
      setSelectedCountryId(country.id);
      recordPageView('country_detail', country);
      recordAudit('VIEW_PAGE', country.name, `Inspected verification rules for ${country.name}.`);
    } else {
      if (targetView !== 'country_detail') setSelectedCountryId(null);
      recordPageView(targetView);
    }
  };

  const handleAdminUnlockSuccess = async (role: 'admin' | 'super_admin', token: string) => {
    setAdminRole(role);
    setAdminToken(token);
    const targetView: DashboardView = role === 'super_admin' ? 'super_admin_panel' : 'admin_panel';
    setView(targetView);
    await recordAudit(
      role === 'super_admin' ? 'SUPER_ADMIN_UNLOCK' : 'ADMIN_UNLOCK',
      targetView,
      `Unlocked ${role === 'super_admin' ? 'Super Admin' : 'Admin'} Panel.`,
      undefined,
      role
    );
  };

  const handleSaveCountry = async (country: CountryManual, isNew: boolean) => {
    if (!adminToken) {
      throw new Error('Admin session expired. Please re-authenticate.');
    }

    if (!firebaseUser) {
      throw new Error(
        'Firebase Google Account is not linked. Click "Sync Firebase" first so your changes save immediately for all users.'
      );
    }

    const previousCountries = countries;
    if (!isNew && adminRole !== 'super_admin') {
      const existingCountry = previousCountries.find((c) => c.id === country.id);
      if (
        existingCountry &&
        (country.airports.length < existingCountry.airports.length ||
          country.visaCategories.length < existingCountry.visaCategories.length ||
          country.verificationLinks.length < existingCountry.verificationLinks.length)
      ) {
        throw new Error('Only Super Admin can delete existing airports, visa categories, or links.');
      }
    }

    // Optimistically update local state, then immediately persist to Firestore
    setCountries((prev) => {
      if (isNew) return [...prev, country];
      return prev.map((c) => (c.id === country.id ? country : c));
    });

    const docRef = doc(db, 'manual_countries', country.id);
    try {
      const existingSnap = await getDoc(docRef);
      const { createdAt: _c, updatedAt: _u, id: _id, ...updatableFields } = country;
      if (existingSnap.exists()) {
        await updateDoc(docRef, {
          ...updatableFields,
          updatedBy: staffSession?.name || country.updatedBy,
          updatedByUid: firebaseUser.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...updatableFields,
          id: country.id,
          updatedBy: staffSession?.name || country.updatedBy,
          updatedByUid: firebaseUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await recordAudit(
        isNew ? 'COUNTRY_ADD' : 'COUNTRY_EDIT',
        country.name,
        `${isNew ? 'Added' : 'Updated'} country guidelines for ${country.name}.`
      );
    } catch (error) {
      setCountries(previousCountries);
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `manual_countries/${country.id}`);
    }
  };

  const handleDeleteCountry = async (countryId: string, countryName: string) => {
    if (!adminToken) {
      throw new Error('Admin session expired.');
    }
    if (adminRole !== 'super_admin') {
      throw new Error('Only Super Admin can delete countries or content.');
    }
    if (!firebaseUser) {
      throw new Error('Firebase Google Account is not linked.');
    }

    const previousCountries = countries;
    setCountries((prev) => prev.filter((c) => c.id !== countryId));

    try {
      await deleteDoc(doc(db, 'manual_countries', countryId));
      await recordAudit('COUNTRY_DELETE', countryName, `Deleted country "${countryName}" (${countryId}).`);
    } catch (error) {
      setCountries(previousCountries);
      handleFirestoreError(error, OperationType.DELETE, `manual_countries/${countryId}`);
    }
  };

  const handleRestoreBackup = async (snapshot: BackupSnapshot) => {
    if (!firebaseUser) {
      throw new Error('Firebase Google Account must be linked to restore backups.');
    }
    if (adminRole !== 'super_admin') {
      throw new Error('Only Super Admin can restore Firebase backups.');
    }

    // Create pre-restore safety backup first
    await createBackupSnapshot('PRE_RESTORE');

    try {
      const existingSnap = await getDocs(
        query(collection(db, 'manual_countries'), where('order', '>=', 0))
      );
      const existingIds = new Set(existingSnap.docs.map((d) => d.id));
      const batch = writeBatch(db);
      const restoredIds = new Set(snapshot.countriesData.map((c) => c.id));

      existingSnap.docs.forEach((d) => {
        if (!restoredIds.has(d.id)) {
          batch.delete(d.ref);
        }
      });

      snapshot.countriesData.forEach((country, idx) => {
        const ref = doc(db, 'manual_countries', country.id);
        const { createdAt: _c, updatedAt: _u, id: _id, ...updatableFields } = country;
        const basePayload = {
          ...updatableFields,
          order: country.order ?? idx + 1,
          updatedBy: staffSession?.name || 'Super Admin Restore',
          updatedByUid: firebaseUser.uid,
          updatedAt: serverTimestamp(),
        };
        if (existingIds.has(country.id)) {
          batch.update(ref, basePayload);
        } else {
          batch.set(ref, {
            ...basePayload,
            id: country.id,
            createdAt: serverTimestamp(),
          });
        }
      });

      await batch.commit();
      setCountries(snapshot.countriesData);
      await recordAudit(
        'BACKUP_RESTORED',
        snapshot.id,
        `Restored ${snapshot.countryCount} countries from ${snapshot.triggerType} backup.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'manual_countries');
    }
  };

  const handleGrantCloudAdmin = async (
    uid: string,
    email: string,
    name: string,
    role: 'admin' | 'super_admin' = 'admin'
  ) => {
    if (adminRole !== 'super_admin') {
      throw new Error('Only Super Admin can authorize admin accounts.');
    }
    if (!firebaseUser) {
      throw new Error('Link Firebase Google Account first.');
    }
    try {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email,
        staffName: name,
        role,
        grantedAt: serverTimestamp(),
      });
      await recordAudit(
        'ADMIN_GRANTED',
        email,
        `Authorized ${name} (${uid}) as Firebase ${role === 'super_admin' ? 'Super Admin' : 'Admin (Add/Edit)'}.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `admins/${uid}`);
    }
  };

  const selectedCountry = countries.find((c) => c.id === selectedCountryId) || null;

  // Render Page 1: Login Page
  if (!staffSession) {
    return (
      <LoginPage
        onLogin={handleStaffLogin}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        cloudUserEmail={firebaseUser?.email || null}
        onConnectCloud={handleConnectCloud}
        isConnectingCloud={isConnectingCloud}
      />
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100">
      {/* Persistent Full-Application Aircraft Background Photo */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url('/assets/manual/usba_a330_bg.jpg')`,
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-slate-50/86 dark:bg-slate-950/88 backdrop-blur-[1.5px]"
      />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Mark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0 md:justify-self-start">
            <button
              type="button"
              data-no-btn-highlight="true"
              onClick={() => handleNavigate('country_list')}
              className="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
            >
              <img
                src="/assets/manual/img_15.png"
                alt="US-Bangla Airlines"
                referrerPolicy="no-referrer"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </button>
            <TypingText
              text="build by radoan rasel"
              typingSpeedMs={75}
              deletingSpeedMs={42}
              pauseAfterTypeMs={2400}
              className="font-mono text-[10px] sm:text-xs font-semibold tracking-wide text-[#0B3B82] dark:text-sky-400 whitespace-nowrap"
              cursorClassName="bg-[#D62828] dark:bg-sky-400"
            />
          </div>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-2.5 lg:gap-3.5 text-xs lg:text-sm font-medium md:justify-self-center">
            <button
              type="button"
              data-btn-tone={view === 'approval_info' ? 'primary' : undefined}
              onClick={() => handleNavigate('approval_info')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'approval_info'
                  ? 'bg-[#0B3B82] text-white font-semibold'
                  : 'bg-slate-50/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-[#0B3B82] dark:hover:text-sky-300'
              }`}
            >
              APPROVAL INFO
            </button>
            <button
              type="button"
              data-btn-tone={view === 'country_list' || view === 'country_detail' ? 'primary' : undefined}
              onClick={() => handleNavigate('country_list')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'country_list' || view === 'country_detail'
                  ? 'bg-[#0B3B82] text-white font-semibold'
                  : 'bg-slate-50/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-[#0B3B82] dark:hover:text-sky-300'
              }`}
            >
              COUNTRY WISE INFO
            </button>
            <button
              type="button"
              data-btn-tone={view === 'admin_panel' || view === 'super_admin_panel' ? 'danger' : undefined}
              onClick={() => {
                if (adminRole === 'super_admin') {
                  handleNavigate('super_admin_panel');
                } else if (adminRole === 'admin') {
                  handleNavigate('admin_panel');
                } else {
                  setAdminModalOpen(true);
                }
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'admin_panel' || view === 'super_admin_panel'
                  ? 'bg-[#D62828] text-white font-semibold'
                  : 'bg-slate-50/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-[#0B3B82] dark:hover:text-sky-300'
              }`}
            >
              {adminRole === 'super_admin'
                ? 'Super Admin'
                : adminRole === 'admin'
                ? 'Admin Panel'
                : 'Admin Access'}
            </button>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0 md:justify-self-end">
            <button
              type="button"
              data-btn-tone="primary"
              onClick={handleStaffLogout}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
            <button
              type="button"
              onClick={() => handleNavigate('approval_info')}
              className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              APPROVAL INFO
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('country_list')}
              className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >
              <Globe2 className="w-4 h-4" />
              COUNTRY WISE INFO
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (adminRole === 'super_admin') {
                  handleNavigate('super_admin_panel');
                } else if (adminRole === 'admin') {
                  handleNavigate('admin_panel');
                } else {
                  setAdminModalOpen(true);
                }
              }}
              className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >
              <Shield className="w-4 h-4" />
              {adminRole === 'super_admin'
                ? 'Super Admin Panel'
                : adminRole === 'admin'
                ? 'Admin Panel'
                : 'Admin / Super Admin Login'}
            </button>
            <button
              type="button"
              data-btn-tone="danger"
              onClick={handleStaffLogout}
              className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Workspace Toolbar: Staff Identity, 2 Primary Manual Mode Cards, Theme & Firebase Sync */}
        <section className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {staffSession.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{staffSession.usbaId}</span>
              <span aria-hidden="true">·</span>
              <span>{MANUAL_METADATA.department}</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              US-Bangla Airlines Visa Verification Manual
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Prepared By: {MANUAL_METADATA.preparedBy}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-btn-tone={view === 'approval_info' ? 'primary' : undefined}
              onClick={() => handleNavigate('approval_info')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                view === 'approval_info'
                  ? 'bg-[#0B3B82] text-white border-[#0B3B82]'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <FileCheck2 className="w-4 h-4" />
              APPROVAL INFO
            </button>

            <button
              type="button"
              data-btn-tone={view === 'country_list' || view === 'country_detail' ? 'primary' : undefined}
              onClick={() => handleNavigate('country_list')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                view === 'country_list' || view === 'country_detail'
                  ? 'bg-[#0B3B82] text-white border-[#0B3B82]'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              COUNTRY WISE INFO
            </button>

            <button
              type="button"
              onClick={() => setAdminModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              {adminRole === 'staff' ? 'Admin / Super Admin' : 'Switch Role'}
            </button>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {!firebaseUser ? (
              <button
                type="button"
                onClick={handleConnectCloud}
                disabled={isConnectingCloud}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg text-xs font-semibold border border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 hover:bg-blue-100 cursor-pointer"
              >
                <Cloud className="w-4 h-4" />
                {isConnectingCloud ? 'Syncing...' : 'Sync Firebase'}
              </button>
            ) : (
              <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium px-2">
                Firebase Synced
              </span>
            )}
          </div>
        </section>

        {cloudBannerMsg && (
          <div className="px-4 py-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
            <span>{cloudBannerMsg}</span>
            <button
              type="button"
              onClick={() => setCloudBannerMsg('')}
              aria-label="Dismiss notice"
              className="p-1 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active View Content */}
        <AnimatePresence mode="wait">
          {view === 'approval_info' && (
            <motion.div
              key="approval_info"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ApprovalInfoView />
            </motion.div>
          )}

          {view === 'country_list' && (
            <motion.div
              key="country_list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <CountryListView
                countries={countries}
                onSelectCountry={(country) => handleNavigate('country_detail', country)}
              />
            </motion.div>
          )}

          {view === 'country_detail' && selectedCountry && (
            <motion.div
              key={`country_detail_${selectedCountry.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <CountryDetailView
                country={selectedCountry}
                onBack={() => handleNavigate('country_list')}
              />
            </motion.div>
          )}

          {view === 'admin_panel' && (adminRole === 'admin' || adminRole === 'super_admin') && (
            <motion.div
              key="admin_panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <AdminPanelView
                countries={countries}
                analyticsEvents={analyticsEvents}
                onSaveCountry={handleSaveCountry}
                onDeleteCountry={handleDeleteCountry}
                staffName={staffSession.name}
                canDelete={adminRole === 'super_admin'}
              />
            </motion.div>
          )}

          {view === 'super_admin_panel' && adminRole === 'super_admin' && (
            <motion.div
              key="super_admin_panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <SuperAdminPanelView
                countries={countries}
                auditLogs={auditLogs}
                analyticsEvents={analyticsEvents}
                backups={backups}
                nextAutoBackupMs={nextAutoBackupMs}
                lastBackupMs={lastBackupMs}
                onSaveCountry={handleSaveCountry}
                onDeleteCountry={handleDeleteCountry}
                onCreateManualBackup={() => createBackupSnapshot('MANUAL')}
                onRestoreBackup={handleRestoreBackup}
                onGrantCloudAdmin={handleGrantCloudAdmin}
                staffName={staffSession.name}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Operational Footer */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span>
            Prepared By: {MANUAL_METADATA.preparedBy} · Approved By: {MANUAL_METADATA.approvedBy}
          </span>
          <span>
            {MANUAL_METADATA.airlineName} · {MANUAL_METADATA.status} · v{MANUAL_METADATA.version}
          </span>
        </div>
      </footer>

      {/* Admin / Super Admin Passcode Modal */}
      <AdminAccessModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        staffSession={staffSession}
        cloudUserEmail={firebaseUser?.email || null}
        onConnectCloud={handleConnectCloud}
        onSuccess={handleAdminUnlockSuccess}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DashboardApp />
    </ErrorBoundary>
  );
}
