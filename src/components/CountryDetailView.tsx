import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  Plane,
  X,
  ZoomIn,
} from 'lucide-react';
import type { CountryManual, SampleImage } from '../types';
import { isSafeExternalUrl, isSafeImageUrl } from '../utils/imageCompressor';
import { HoverZoomImage } from './HoverZoomImage';

interface CountryDetailViewProps {
  country: CountryManual;
  onBack: () => void;
}

export const CountryDetailView: React.FC<CountryDetailViewProps> = ({ country, onBack }) => {
  const [selectedImage, setSelectedImage] = useState<SampleImage | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Country Directory
        </button>

        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span>{country.region}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">
            {country.airports.map((a) => a.code).filter(Boolean).join(' / ') || 'INTL'}
          </span>
        </div>
      </div>

      {/* Country Hero Summary */}
      <section className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
                {country.region} · Verification Guidelines
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                {country.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-800 dark:text-blue-400" />
                  Location
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {country.locationSummary.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Major Cities</h3>
                <ol className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-decimal pl-5">
                  {country.majorCities.map((city, i) => (
                    <li key={i}>{city}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Airports Table */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Plane className="w-4 h-4 text-blue-800 dark:text-blue-400" />
                Main Airports
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-4 font-semibold">Airport Name</th>
                      <th className="py-2 px-4 font-semibold">Code</th>
                      <th className="py-2 pl-4 font-semibold">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {country.airports.map((airport, idx) => (
                      <tr key={idx} className="text-slate-700 dark:text-slate-300">
                        <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                          {airport.name}
                        </td>
                        <td className="py-2.5 px-4 font-mono font-semibold text-blue-800 dark:text-blue-400">
                          {airport.code}
                        </td>
                        <td className="py-2.5 pl-4">{airport.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-slate-900 overflow-hidden">
            {country.bannerImage && isSafeImageUrl(country.bannerImage) ? (
              <HoverZoomImage
                src={country.bannerImage}
                alt={`${country.name} reference`}
                fit="cover"
                zoomScale={1.55}
                containerClassName="w-full h-full min-h-[220px]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-950 to-slate-900 text-blue-200 text-sm font-semibold">
                {country.name}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Official Online Verification Links */}
      {country.verificationLinks.length > 0 && (
        <section className="bg-blue-50/90 dark:bg-blue-950/35 border border-blue-200 dark:border-blue-900 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-blue-950 dark:text-blue-200">
              Official Visa Verification & Arrival Card Portals
            </h3>
            <p className="text-xs text-blue-800 dark:text-blue-300 mt-0.5">
              Verify authenticity directly on official government immigration portals when required.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {country.verificationLinks
              .filter((l) => isSafeExternalUrl(l.url))
              .map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-action-btn="true"
                  data-btn-tone="primary"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
        </section>
      )}

      {/* Visa Categories & Checklists */}
      <div className="space-y-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          Types of {country.name} Visas for Bangladeshi Citizens
        </h3>

        {country.visaCategories.map((category) => (
          <article
            key={category.id}
            className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 shadow-sm space-y-5"
          >
            <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-4">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{category.title}</h4>
              {category.description && (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {category.description}
                </p>
              )}
            </div>

            {/* Subtypes */}
            {category.subtypes.length > 0 && (
              <div className="space-y-2">
                {category.subtypes.map((sub, i) => (
                  <div key={i} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white">{sub.label}: </span>
                    <span>{sub.detail}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Verification Checklist */}
              <div className={category.sampleImages.length > 0 ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 space-y-4'}>
                {category.checklist.length > 0 && (
                  <div className="space-y-3">
                    <h5 className="text-sm font-bold text-blue-900 dark:text-blue-300">
                      {category.checklistTitle || 'What do we need to check for this visa?'}
                    </h5>
                    <ol className="space-y-2.5">
                      {category.checklist.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mr-1.5">
                              {idx + 1}.
                            </span>
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Notes / Warnings / INAD Alerts */}
                {category.notes.map((note, idx) => {
                  const isAlert = note.type === 'alert';
                  const isWarning = note.type === 'warning';
                  return (
                    <div
                      key={idx}
                      className={`rounded-lg p-4 border text-sm leading-relaxed space-y-1 ${
                        isAlert
                          ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-950 dark:text-red-100'
                          : isWarning
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                          : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        {isAlert ? (
                          <AlertOctagon className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                        ) : isWarning ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                        )}
                        <span>{note.title}</span>
                      </div>
                      <p>{note.text}</p>
                    </div>
                  );
                })}
              </div>

              {/* Sample Specimen Images */}
              {category.sampleImages.length > 0 && (
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {category.sampleImages
                    .filter((img) => isSafeImageUrl(img.url))
                    .map((img) => (
                      <div
                        key={img.id}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 overflow-hidden"
                      >
                        <button
                          type="button"
                          data-no-btn-highlight="true"
                          onClick={() => setSelectedImage(img)}
                          className="relative group w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                        >
                          <HoverZoomImage
                            src={img.url}
                            alt={img.caption}
                            fit="contain"
                            zoomScale={2.5}
                            containerClassName="w-full max-h-64 bg-white dark:bg-slate-950 p-2"
                          >
                            <span
                              data-btn-tone="on-dark"
                              className="action-btn-highlight absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900/90 text-white text-xs font-medium opacity-95 group-hover:opacity-100"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                              Zoom
                            </span>
                          </HoverZoomImage>
                        </button>
                        <p className="px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">
                          {img.caption}
                        </p>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Specimen Zoom Lightbox */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-xl p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">{selectedImage.caption}</h4>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close specimen image"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain rounded-lg bg-slate-50 dark:bg-slate-950"
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};
