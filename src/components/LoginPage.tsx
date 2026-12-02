import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Globe2,
  IdCard,
  Lock,
  Moon,
  PlaneTakeoff,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { MANUAL_METADATA } from '../data/manualSeedData';
import { TypingText } from './TypingText';

interface LoginPageProps {
  onLogin: (name: string, usbaId: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  cloudUserEmail: string | null;
  onConnectCloud: () => Promise<void>;
  isConnectingCloud: boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
  isDark,
  onToggleTheme,
  cloudUserEmail,
  onConnectCloud,
  isConnectingCloud,
}) => {
  const [name, setName] = useState('');
  const [usbaId, setUsbaId] = useState('');
  const [focusedField, setFocusedField] = useState<'name' | 'usbaId' | null>(null);
  const [error, setError] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const isNameValid = name.trim().length >= 2;
  const isIdValid = usbaId.trim().length >= 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanId = usbaId.trim();
    if (!cleanName || cleanName.length < 2) {
      setError('Please enter your full staff name.');
      return;
    }
    if (!cleanId || cleanId.length < 2) {
      setError('Please enter your USBA ID.');
      return;
    }
    setError('');
    onLogin(cleanName, cleanId.toUpperCase());
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between bg-[#050C1A] text-slate-900 dark:text-slate-100">
      {/* Dynamic Aircraft Background Photo */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scale: 1.02 }}
        animate={shouldReduceMotion ? undefined : { scale: [1.02, 1.07, 1.02] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: `url('/assets/manual/usba_a330_bg.jpg')`,
        }}
      />

      {/* Directional Corporate Atmospheric Scrim (keeps left aircraft showcase vivid, right login sharp) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-r from-[#040B18]/88 via-[#07152E]/62 to-[#040B18]/86"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-t from-[#040B18]/90 via-transparent to-[#040B18]/55"
      />

      {/* Subtle Aviation Flight-Arc Vector Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="fixed inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      >
        <path
          d="M-40 520 Q 340 160 760 280 T 1260 110"
          stroke="url(#flightArc)"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />
        <circle cx="340" cy="245" r="3" fill="#38BDF8" />
        <circle cx="760" cy="280" r="3.5" fill="#EF4444" />
        <defs>
          <linearGradient id="flightArc" x1="0" y1="520" x2="1200" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="0.45" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="0.85" stopColor="#EF4444" stopOpacity="0.8" />
            <stop offset="1" stopColor="#EF4444" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top Corporate Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between gap-4 px-5 sm:px-8 pt-4 pb-2">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3.5"
        >
          <div className="bg-white/96 px-3.5 py-1.5 rounded-lg shadow-lg shadow-black/25 border border-white/60">
            <img
              src="/assets/manual/img_15.png"
              alt="US-Bangla Airlines Logo"
              referrerPolicy="no-referrer"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col border-l border-white/25 pl-3.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-sky-300 font-semibold">
              US-Bangla Airlines
            </span>
            <span className="text-xs font-medium text-slate-200/90">
              {MANUAL_METADATA.department} Portal
            </span>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={onToggleTheme}
          initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium bg-white/10 hover:bg-white/18 backdrop-blur-md text-white border border-white/20 transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-sky-300" />}
          <span className="whitespace-nowrap">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </motion.button>
      </header>

      {/* Main Split Aviation Enterprise Workspace */}
      <main className="relative z-10 w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 px-5 sm:px-8 py-4">
        {/* Left Corporate Hero Column (Desktop Showcase) */}
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex lg:col-span-7 flex-col justify-center space-y-6 pr-4"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-sky-300">
              <span className="w-6 h-[2px] bg-[#D62828]" />
              <span>Flight Operations &amp; Check-In Compliance</span>
            </div>

            <h2 className="font-display text-3xl xl:text-[2.5rem] font-bold tracking-tight text-white leading-[1.15] drop-shadow-md max-w-xl">
              Seamless Passenger Document Verification Across International Stations
            </h2>

            <p className="text-sm text-slate-200/85 max-w-lg leading-relaxed">
              Standardized check-in counter reference manual covering entry rules, visa specimens, transit conditions, and regulatory advisories.
            </p>
          </div>

          {/* Hairline Enterprise Telemetry Strip */}
          <div className="grid grid-cols-3 gap-5 max-w-lg pt-5 border-t border-white/15">
            <div>
              <div className="flex items-center gap-1.5 text-sky-300 text-xs font-medium mb-1">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Coverage</span>
              </div>
              <p className="font-display text-xl font-bold text-white tabular-nums">10 Stations</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sky-300 text-xs font-medium mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Manual</span>
              </div>
              <p className="font-display text-xl font-bold text-white tabular-nums">
                Version {MANUAL_METADATA.version}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sky-300 text-xs font-medium mb-1">
                <PlaneTakeoff className="w-3.5 h-3.5" />
                <span>Division</span>
              </div>
              <p className="font-display text-base font-semibold text-white leading-7 truncate">
                {MANUAL_METADATA.department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300/90 pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Prepared By: {MANUAL_METADATA.preparedBy}</span>
          </div>
        </motion.section>

        {/* Right Corporate Login Card */}
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[440px] p-[1px] rounded-2xl bg-gradient-to-br from-white/65 via-sky-300/35 to-[#0B3B82]/45 dark:from-sky-400/35 dark:via-slate-700/60 dark:to-[#D62828]/35 shadow-[0_28px_70px_-15px_rgba(2,6,23,0.85)]">
            <div className="relative rounded-[15px] overflow-hidden bg-gradient-to-b from-white/95 via-white/92 to-slate-50/95 dark:from-slate-900/95 dark:via-slate-900/92 dark:to-slate-950/95 backdrop-blur-2xl">
              {/* Subtle Inner Corner Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,134,191,0.10),transparent_58%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_58%)]"
              />

              {/* US-Bangla Tricolor Corporate Bar with Dynamic Light Sweep */}
              <div className="relative h-1.5 w-full overflow-hidden bg-gradient-to-r from-[#0B3B82] via-[#0086BF] to-[#D62828]">
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-100%' }}
                    animate={{ x: '220%' }}
                    transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                  />
                )}
              </div>

              <div className="relative p-6 sm:p-7">
                {/* Corporate Header Meta */}
                <div className="mb-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800">
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#0B3B82] dark:text-sky-400">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <span>{MANUAL_METADATA.department} · VER {MANUAL_METADATA.version}</span>
                    </div>

                    <div className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700/80 rounded px-2 py-0.5 bg-slate-50/80 dark:bg-slate-800/70">
                      <Lock className="w-2.5 h-2.5 text-[#0B3B82] dark:text-sky-400" />
                      <span>STAFF GATEWAY</span>
                    </div>
                  </div>

                  <h1 className="font-display text-xl sm:text-[1.42rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.22]">
                    International Visa &amp; Travel Document Verification Manual
                  </h1>

                  {/* Framed Typing Credit Strip */}
                  <div className="min-h-[26px] flex items-center pl-2.5 pr-2 py-1 border-l-2 border-[#D62828] dark:border-sky-400 bg-slate-100/75 dark:bg-slate-800/55 rounded-r-md">
                    <TypingText
                      text="BUILD BY RADOAN RASEL"
                      typingSpeedMs={55}
                      deletingSpeedMs={26}
                      pauseAfterTypeMs={4200}
                      pauseAfterDeleteMs={180}
                      className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#0B3B82] dark:text-sky-300"
                      cursorClassName="bg-[#D62828] dark:bg-sky-400"
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="staff-name"
                        className="block text-[11px] font-semibold tracking-wider uppercase text-slate-700 dark:text-slate-200"
                      >
                        NAME
                      </label>
                      {isNameValid && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Verified
                        </span>
                      )}
                    </div>
                    <div
                      className={`relative flex items-center rounded-xl border transition-all duration-200 ${
                        focusedField === 'name'
                          ? 'bg-white dark:bg-slate-800 border-[#0B3B82] dark:border-sky-400 shadow-[0_0_0_3px_rgba(11,59,130,0.12)] dark:shadow-[0_0_0_3px_rgba(56,189,248,0.16)]'
                          : 'bg-slate-50/90 dark:bg-slate-800/75 border-slate-300/90 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`ml-2 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          focusedField === 'name' || isNameValid
                            ? 'bg-[#0B3B82] dark:bg-sky-500 text-white'
                            : 'bg-slate-200/70 dark:bg-slate-700/70 text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        id="staff-name"
                        type="text"
                        required
                        value={name}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name"
                        autoComplete="name"
                        className="w-full px-3 py-2.5 min-h-[46px] bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                      />
                      {isNameValid && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="mr-3 text-emerald-600 dark:text-emerald-400 shrink-0"
                        >
                          <Check className="w-4 h-4" />
                        </motion.span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="usba-id"
                        className="block text-[11px] font-semibold tracking-wider uppercase text-slate-700 dark:text-slate-200"
                      >
                        USBA ID
                      </label>
                      {isIdValid && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Ready
                        </span>
                      )}
                    </div>
                    <div
                      className={`relative flex items-center rounded-xl border transition-all duration-200 ${
                        focusedField === 'usbaId'
                          ? 'bg-white dark:bg-slate-800 border-[#0B3B82] dark:border-sky-400 shadow-[0_0_0_3px_rgba(11,59,130,0.12)] dark:shadow-[0_0_0_3px_rgba(56,189,248,0.16)]'
                          : 'bg-slate-50/90 dark:bg-slate-800/75 border-slate-300/90 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`ml-2 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          focusedField === 'usbaId' || isIdValid
                            ? 'bg-[#0B3B82] dark:bg-sky-500 text-white'
                            : 'bg-slate-200/70 dark:bg-slate-700/70 text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        <IdCard className="w-4 h-4" />
                      </span>
                      <input
                        id="usba-id"
                        type="text"
                        required
                        value={usbaId}
                        onFocus={() => setFocusedField('usbaId')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setUsbaId(e.target.value)}
                        placeholder="e.g. USBA-1042"
                        className="w-full px-3 py-2.5 min-h-[46px] bg-transparent font-mono text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none uppercase"
                      />
                      {isIdValid && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="mr-3 text-emerald-600 dark:text-emerald-400 shrink-0"
                        >
                          <Check className="w-4 h-4" />
                        </motion.span>
                      )}
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl px-3 py-2">
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                    className="group relative overflow-hidden w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B3B82] via-[#0F4FA8] to-[#08306B] hover:from-[#092E66] hover:to-[#0B3B82] text-white text-sm font-semibold tracking-[0.12em] shadow-[0_12px_28px_-8px_rgba(11,59,130,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-700"
                  >
                    {!shouldReduceMotion && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ x: '-120%' }}
                        animate={{ x: '240%' }}
                        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.2, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      />
                    )}
                    <span className="relative z-10">LOG IN</span>
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </form>

                {/* Boarding-Pass Perforated Divider & Cloud Sync Strip */}
                <div className="relative mt-5 pt-4 border-t border-dashed border-slate-300/90 dark:border-slate-700/80 flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 -top-2 w-4 h-4 rounded-full bg-[#061226]/85 border border-white/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-8 -top-2 w-4 h-4 rounded-full bg-[#061226]/85 border border-white/20"
                  />

                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 truncate">
                    <Cloud className="w-3.5 h-3.5 text-[#0B3B82] dark:text-sky-400 shrink-0" />
                    <span className="truncate font-medium">
                      {cloudUserEmail ? `Cloud linked: ${cloudUserEmail}` : 'Firebase cloud sync optional'}
                    </span>
                  </div>
                  {!cloudUserEmail && (
                    <button
                      type="button"
                      onClick={onConnectCloud}
                      disabled={isConnectingCloud}
                      className="text-xs font-semibold text-[#0B3B82] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      {isConnectingCloud ? 'Connecting...' : 'Link Google Sync'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Bottom Footer Attribution */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-4 pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-200/90">
        <p className="text-center sm:text-left lg:hidden">
          Prepared By: {MANUAL_METADATA.preparedBy}
        </p>
        <p className="hidden lg:block text-slate-300/80">
          US-Bangla Airlines · Official Airport Services Reference
        </p>

        <div className="font-display font-semibold tracking-wide text-sm bg-gradient-to-r from-white via-sky-300 to-red-300 bg-clip-text text-transparent animate-credit-shimmer">
          Build by Radoan Rasel
        </div>
      </footer>
    </div>
  );
};
