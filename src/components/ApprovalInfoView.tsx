import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, FileText, Lock, ShieldAlert, ZoomIn, X } from 'lucide-react';
import { APPROVAL_PAGE_DATA, MANUAL_METADATA, PURPOSE_OBJECTIVE_DATA } from '../data/manualSeedData';

export const ApprovalInfoView: React.FC = () => {
  const [activeSubPage, setActiveSubPage] = useState<'approval' | 'purpose' | 'guidelines'>('approval');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Sub-page Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Approval Information & Core Guidelines
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            Official controlled manual authorization pages (Read-Only)
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Approval Information Pages"
          className="inline-flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/90 rounded-lg border border-slate-200 dark:border-slate-700"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'approval'}
            data-btn-tone={activeSubPage === 'approval' ? 'primary' : undefined}
            onClick={() => setActiveSubPage('approval')}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubPage === 'approval'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            1. APPROVAL PAGE
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'purpose'}
            data-btn-tone={activeSubPage === 'purpose' ? 'primary' : undefined}
            onClick={() => setActiveSubPage('purpose')}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubPage === 'purpose'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2. PURPOSE & OBJECTIVE
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'guidelines'}
            data-btn-tone={activeSubPage === 'guidelines' ? 'primary' : undefined}
            onClick={() => setActiveSubPage('guidelines')}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubPage === 'guidelines'
                ? 'bg-[#0B3B82] text-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            General Guidelines & Disclaimer
          </button>
        </div>
      </div>

      {/* Read-Only Notice */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
          <span>Controlled Document — Read-Only Official Reference</span>
        </div>
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Approved By: {MANUAL_METADATA.approvedBy}
        </span>
      </div>

      {/* Page 1: APPROVAL PAGE */}
      {activeSubPage === 'approval' && (
        <motion.article
          key="approval"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 max-w-4xl mx-auto shadow-sm space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-blue-900 dark:text-blue-400">
                US-BANGLA AIRLINES · AIRPORT SERVICES
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {APPROVAL_PAGE_DATA.title}
              </h3>
            </div>
            <img
              src="/assets/manual/img_15.png"
              alt="US-Bangla Airlines"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain self-start sm:self-center"
            />
          </div>

          {/* Document Information */}
          <section className="space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-800 dark:text-blue-400" />
              Document Information
            </h4>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Document Title</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {APPROVAL_PAGE_DATA.documentInfo.documentTitle}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Department</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {APPROVAL_PAGE_DATA.documentInfo.department}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Version</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                  {APPROVAL_PAGE_DATA.documentInfo.version}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Effective Date</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                  {APPROVAL_PAGE_DATA.documentInfo.effectiveDate}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Approved By</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {MANUAL_METADATA.approvedBy}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">Prepared By</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {MANUAL_METADATA.preparedBy}
                </dd>
              </div>
            </dl>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Approval & Authorization */}
          <section className="space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {APPROVAL_PAGE_DATA.authorizationTitle}
            </h4>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {APPROVAL_PAGE_DATA.authorizationParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Controlled Document */}
          <section className="space-y-2">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {APPROVAL_PAGE_DATA.controlledTitle}
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {APPROVAL_PAGE_DATA.controlledText}
            </p>
          </section>
        </motion.article>
      )}

      {/* Page 2: PURPOSE & OBJECTIVE */}
      {activeSubPage === 'purpose' && (
        <motion.article
          key="purpose"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 max-w-4xl mx-auto shadow-sm space-y-8"
        >
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
            <p className="text-xs font-semibold tracking-wider text-blue-900 dark:text-blue-400">
              US-BANGLA AIRLINES · MANUAL SECTION 1
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
              {PURPOSE_OBJECTIVE_DATA.title}
            </h3>
          </div>

          <section className="space-y-3">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              {PURPOSE_OBJECTIVE_DATA.purposeTitle}
            </h4>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {PURPOSE_OBJECTIVE_DATA.purposeParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          <section className="space-y-4">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              {PURPOSE_OBJECTIVE_DATA.objectivesTitle}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {PURPOSE_OBJECTIVE_DATA.objectivesIntro}
            </p>
            <ol className="space-y-3">
              {PURPOSE_OBJECTIVE_DATA.objectives.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-blue-900 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded px-2 py-0.5 mt-0.5 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          <section className="rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{PURPOSE_OBJECTIVE_DATA.importantNoticeTitle}</span>
            </div>
            <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              {PURPOSE_OBJECTIVE_DATA.importantNoticeText}
            </p>
          </section>
        </motion.article>
      )}

      {/* Supplementary Reference: General Document Verification Guidelines & Disclaimer */}
      {activeSubPage === 'guidelines' && (
        <motion.article
          key="guidelines"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 max-w-4xl mx-auto shadow-sm space-y-8"
        >
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
            <p className="text-xs font-semibold tracking-wider text-blue-900 dark:text-blue-400">
              US-BANGLA AIRLINES · STANDARD CHECK-IN PROTOCOL
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
              {PURPOSE_OBJECTIVE_DATA.generalGuidelines.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Passport Verification
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {PURPOSE_OBJECTIVE_DATA.generalGuidelines.passportVerification.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Visa Verification
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {PURPOSE_OBJECTIVE_DATA.generalGuidelines.visaVerification.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Travel Verification
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {PURPOSE_OBJECTIVE_DATA.generalGuidelines.travelVerification.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="relative group rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <img
                  src={PURPOSE_OBJECTIVE_DATA.generalGuidelines.passportSpecimenImage}
                  alt="Bangladeshi Passport Bio-Page Verification Specimen"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
                <button
                  type="button"
                  data-btn-tone="on-dark"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-xs font-medium hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  Inspect Specimen
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Passport Bio-Page Reference: Verify Surname, Given Name, Passport Number, DOB, Sex, and Date of Expiry.
              </p>
            </div>
          </div>

          <section className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 sm:p-5 space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Blank Passport Page Requirement
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {PURPOSE_OBJECTIVE_DATA.generalGuidelines.blankPageRequirement}
            </p>
          </section>

          <section className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-slate-500" />
              Disclaimer
            </h4>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {PURPOSE_OBJECTIVE_DATA.disclaimer.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </section>
        </motion.article>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-xl p-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close specimen view"
              className="absolute top-3 right-3 p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={PURPOSE_OBJECTIVE_DATA.generalGuidelines.passportSpecimenImage}
              alt="Passport Specimen Full View"
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};
