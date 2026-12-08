import React, { useState } from 'react';
import {
  BarChart3,
  Edit3,
  ImagePlus,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  REGIONS,
  type AnalyticsEvent,
  type CountryManual,
  type RegionName,
  type VisaCategory,
} from '../types';
import { compressImageToDataUrl, isSafeImageUrl } from '../utils/imageCompressor';
import { AnalyticsSection } from './AnalyticsSection';

interface AdminPanelViewProps {
  countries: CountryManual[];
  analyticsEvents: AnalyticsEvent[];
  onSaveCountry: (country: CountryManual, isNew: boolean) => Promise<void>;
  onDeleteCountry: (countryId: string, countryName: string) => Promise<void>;
  staffName: string;
  hideTabs?: boolean;
  canDelete?: boolean;
}

function createEmptyCountry(order: number, staffName: string): CountryManual {
  return {
    id: '',
    name: '',
    region: 'Southeast Asia',
    capital: '',
    bannerImage: '',
    locationSummary: [''],
    majorCities: [''],
    airports: [{ name: '', code: '', location: '' }],
    visaCategories: [
      {
        id: `cat_${Date.now()}`,
        title: '1. Tourist Visa',
        description: '',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: ['Passport validity must be minimum 6 months.'],
        notes: [],
        sampleImages: [],
      },
    ],
    verificationLinks: [],
    order,
    updatedBy: staffName,
    updatedByUid: 'pending',
  };
}

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  countries,
  analyticsEvents,
  onSaveCountry,
  onDeleteCountry,
  staffName,
  hideTabs = false,
  canDelete = false,
}) => {
  const [activeTab, setActiveTab] = useState<'countries' | 'analytics'>('countries');
  const [editingCountry, setEditingCountry] = useState<CountryManual | null>(null);
  const [originalCountry, setOriginalCountry] = useState<CountryManual | null>(null);
  const [isNewCountry, setIsNewCountry] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CountryManual | null>(null);

  const startCreateCountry = () => {
    setIsNewCountry(true);
    setOriginalCountry(null);
    setErrorMsg('');
    setStatusMsg('');
    setEditingCountry(createEmptyCountry(countries.length + 1, staffName));
  };

  const startEditCountry = (country: CountryManual) => {
    setIsNewCountry(false);
    setOriginalCountry(JSON.parse(JSON.stringify(country)) as CountryManual);
    setErrorMsg('');
    setStatusMsg('');
    setEditingCountry(JSON.parse(JSON.stringify(country)) as CountryManual);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCountry) return;
    setErrorMsg('');

    const cleanName = editingCountry.name.trim();
    if (cleanName.length < 2) {
      setErrorMsg('Country name must be at least 2 characters.');
      return;
    }

    const generatedId = isNewCountry
      ? cleanName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || `country-${Date.now()}`
      : editingCountry.id;

    if (isNewCountry && countries.some((c) => c.id === generatedId)) {
      setErrorMsg(`A country with ID "${generatedId}" already exists.`);
      return;
    }

    const sanitized: CountryManual = {
      ...editingCountry,
      id: generatedId,
      name: cleanName,
      capital: editingCountry.capital.trim() || 'N/A',
      locationSummary: editingCountry.locationSummary.map((s) => s.trim()).filter(Boolean),
      majorCities: editingCountry.majorCities.map((s) => s.trim()).filter(Boolean),
      airports: editingCountry.airports
        .map((a) => ({
          name: a.name.trim(),
          code: a.code.trim().toUpperCase(),
          location: a.location.trim(),
        }))
        .filter((a) => a.name || a.code),
      visaCategories: editingCountry.visaCategories.map((cat) => ({
        ...cat,
        title: cat.title.trim() || 'Visa Category',
        checklist: cat.checklist.map((item) => item.trim()).filter(Boolean),
        subtypes: cat.subtypes.filter((s) => s.label.trim() || s.detail.trim()),
        notes: cat.notes.filter((n) => n.title.trim() || n.text.trim()),
        sampleImages: cat.sampleImages.filter((img) => isSafeImageUrl(img.url)),
      })),
      verificationLinks: editingCountry.verificationLinks.filter((l) => l.label.trim() && l.url.trim()),
      updatedBy: staffName,
    };

    if (!canDelete && !isNewCountry && originalCountry) {
      if (sanitized.airports.length < originalCountry.airports.length) {
        setErrorMsg('Only Super Admin can delete existing airports. Please keep all saved airport entries.');
        return;
      }
      if (sanitized.visaCategories.length < originalCountry.visaCategories.length) {
        setErrorMsg('Only Super Admin can delete existing visa categories.');
        return;
      }
      if (sanitized.verificationLinks.length < originalCountry.verificationLinks.length) {
        setErrorMsg('Only Super Admin can delete existing verification links.');
        return;
      }
      for (const origCat of originalCountry.visaCategories) {
        const nextCat = sanitized.visaCategories.find((c) => c.id === origCat.id);
        if (!nextCat) {
          setErrorMsg('Only Super Admin can delete existing visa categories.');
          return;
        }
        if (nextCat.notes.length < origCat.notes.length) {
          setErrorMsg('Only Super Admin can delete existing notes or alerts.');
          return;
        }
        if (nextCat.sampleImages.length < origCat.sampleImages.length) {
          setErrorMsg('Only Super Admin can delete existing sample photos.');
          return;
        }
      }
    }

    setSaving(true);
    try {
      await onSaveCountry(sanitized, isNewCountry);
      setStatusMsg(`Saved "${sanitized.name}" to Firebase. All users will see this update immediately.`);
      setEditingCountry(null);
      setOriginalCountry(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save country.');
    } finally {
      setSaving(false);
    }
  };

  const handleBannerUpload = async (file: File) => {
    if (!editingCountry) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 900, 0.72);
      setEditingCountry({ ...editingCountry, bannerImage: dataUrl });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to process banner image.');
    }
  };

  const handleSampleImageUpload = async (catIndex: number, file: File) => {
    if (!editingCountry) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 850, 0.7);
      const updatedCats = [...editingCountry.visaCategories];
      const cat = { ...updatedCats[catIndex] };
      cat.sampleImages = [
        ...cat.sampleImages,
        {
          id: `sample_${Date.now()}`,
          caption: file.name.replace(/\.[^.]+$/, '') || 'Visa Sample Specimen',
          url: dataUrl,
        },
      ];
      updatedCats[catIndex] = cat;
      setEditingCountry({ ...editingCountry, visaCategories: updatedCats });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to upload sample photo.');
    }
  };

  const updateCategory = (idx: number, patch: Partial<VisaCategory>) => {
    if (!editingCountry) return;
    const next = [...editingCountry.visaCategories];
    next[idx] = { ...next[idx], ...patch };
    setEditingCountry({ ...editingCountry, visaCategories: next });
  };

  return (
    <div className="space-y-6">
      {!hideTabs && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Admin Operations Panel
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Manage destination manuals, visa checklists, sample photos, and view staff analytics.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              data-btn-tone={activeTab === 'countries' ? 'primary' : undefined}
              onClick={() => setActiveTab('countries')}
              className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
                activeTab === 'countries'
                  ? 'bg-[#0B3B82] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              Country Content Manager
            </button>
            <button
              type="button"
              data-btn-tone={activeTab === 'analytics' ? 'primary' : undefined}
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#0B3B82] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Engagement Analytics
            </button>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
          <span>{statusMsg}</span>
          <button
            type="button"
            onClick={() => setStatusMsg('')}
            aria-label="Dismiss status message"
            className="p-1 rounded-md cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="px-4 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs font-medium text-red-900 dark:text-red-200">
          {errorMsg}
        </div>
      )}

      {activeTab === 'analytics' && !hideTabs ? (
        <AnalyticsSection events={analyticsEvents} countries={countries} />
      ) : editingCountry ? (
        /* Country Editor Form */
        <form
          onSubmit={handleSave}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 space-y-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {isNewCountry ? 'Add New Country' : `Edit Country: ${editingCountry.name}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditingCountry(null)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
          </div>

          {/* Core Country Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Country Name
              </label>
              <input
                type="text"
                required
                value={editingCountry.name}
                onChange={(e) => setEditingCountry({ ...editingCountry, name: e.target.value })}
                placeholder="e.g. Nepal"
                className="w-full px-3 py-2 min-h-[42px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Region
              </label>
              <select
                value={editingCountry.region}
                onChange={(e) =>
                  setEditingCountry({ ...editingCountry, region: e.target.value as RegionName })
                }
                className="w-full px-3 py-2 min-h-[42px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Capital City
              </label>
              <input
                type="text"
                required
                value={editingCountry.capital}
                onChange={(e) => setEditingCountry({ ...editingCountry, capital: e.target.value })}
                placeholder="e.g. Kathmandu"
                className="w-full px-3 py-2 min-h-[42px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Country Banner Photo */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Country Banner Photo (URL or Upload)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={editingCountry.bannerImage || ''}
                onChange={(e) => setEditingCountry({ ...editingCountry, bannerImage: e.target.value })}
                placeholder="/assets/manual/... or https://..."
                className="flex-1 min-w-[220px] px-3 py-2 min-h-[42px] rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700">
                <Upload className="w-3.5 h-3.5" />
                Upload Banner
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleBannerUpload(file);
                  }}
                />
              </label>
            </div>
          </div>

          {/* Location Summary & Major Cities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Location Summary (one bullet per line)
              </label>
              <textarea
                rows={4}
                value={editingCountry.locationSummary.join('\n')}
                onChange={(e) =>
                  setEditingCountry({
                    ...editingCountry,
                    locationSummary: e.target.value.split('\n'),
                  })
                }
                className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Major Cities (one per line)
              </label>
              <textarea
                rows={4}
                value={editingCountry.majorCities.join('\n')}
                onChange={(e) =>
                  setEditingCountry({
                    ...editingCountry,
                    majorCities: e.target.value.split('\n'),
                  })
                }
                className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Main Airports */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Main Airports</h4>
              <button
                type="button"
                onClick={() =>
                  setEditingCountry({
                    ...editingCountry,
                    airports: [...editingCountry.airports, { name: '', code: '', location: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Airport
              </button>
            </div>

            <div className="space-y-2">
              {editingCountry.airports.map((ap, i) => (
                <div key={i} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Airport Name"
                    value={ap.name}
                    onChange={(e) => {
                      const next = [...editingCountry.airports];
                      next[i] = { ...next[i], name: e.target.value };
                      setEditingCountry({ ...editingCountry, airports: next });
                    }}
                    className="sm:col-span-5 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="IATA (e.g. SIN)"
                    value={ap.code}
                    onChange={(e) => {
                      const next = [...editingCountry.airports];
                      next[i] = { ...next[i], code: e.target.value };
                      setEditingCountry({ ...editingCountry, airports: next });
                    }}
                    className="sm:col-span-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs text-slate-900 dark:text-white uppercase"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={ap.location}
                    onChange={(e) => {
                      const next = [...editingCountry.airports];
                      next[i] = { ...next[i], location: e.target.value };
                      setEditingCountry({ ...editingCountry, airports: next });
                    }}
                    className="sm:col-span-4 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                  {(canDelete || isNewCountry || i >= (originalCountry?.airports.length ?? 0)) && (
                    <button
                      type="button"
                      data-btn-tone="danger"
                      onClick={() => {
                        const next = editingCountry.airports.filter((_, idx) => idx !== i);
                        setEditingCountry({ ...editingCountry, airports: next });
                      }}
                      aria-label="Remove airport"
                      className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer justify-self-end"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Visa Categories & Sample Specimen Photos */}
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Visa Categories, Checklists & Sample Photos
              </h4>
              <button
                type="button"
                onClick={() =>
                  setEditingCountry({
                    ...editingCountry,
                    visaCategories: [
                      ...editingCountry.visaCategories,
                      {
                        id: `cat_${Date.now()}`,
                        title: `${editingCountry.visaCategories.length + 1}. New Visa Category`,
                        description: '',
                        subtypes: [],
                        checklistTitle: 'What do we need to check for this visa?',
                        checklist: ['Passport validity must be minimum 6 months.'],
                        notes: [],
                        sampleImages: [],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0B3B82] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Visa Category
              </button>
            </div>

            {editingCountry.visaCategories.map((cat, cIdx) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => updateCategory(cIdx, { title: e.target.value })}
                    placeholder="Visa Category Title"
                    className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white"
                  />
                  {(canDelete ||
                    isNewCountry ||
                    !originalCountry?.visaCategories.some((oc) => oc.id === cat.id)) && (
                    <button
                      type="button"
                      data-btn-tone="danger"
                      onClick={() => {
                        const next = editingCountry.visaCategories.filter((_, idx) => idx !== cIdx);
                        setEditingCountry({ ...editingCountry, visaCategories: next });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Section
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Description / Context (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={cat.description || ''}
                    onChange={(e) => updateCategory(cIdx, { description: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Checklist Items (one requirement per line)
                  </label>
                  <textarea
                    rows={4}
                    value={cat.checklist.join('\n')}
                    onChange={(e) => updateCategory(cIdx, { checklist: e.target.value.split('\n') })}
                    className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                {/* Notes / Alerts */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Notes & INAD Alerts
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCategory(cIdx, {
                          notes: [...cat.notes, { type: 'note', title: 'Important Note', text: '' }],
                        })
                      }
                      className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      + Add Note / Alert
                    </button>
                  </div>
                  {cat.notes.map((n, nIdx) => (
                    <div key={nIdx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                      <select
                        value={n.type}
                        onChange={(e) => {
                          const notes = [...cat.notes];
                          notes[nIdx] = {
                            ...notes[nIdx],
                            type: e.target.value as 'note' | 'alert' | 'warning',
                          };
                          updateCategory(cIdx, { notes });
                        }}
                        className="sm:col-span-2 px-2 py-2 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
                      >
                        <option value="note">Note</option>
                        <option value="warning">Warning</option>
                        <option value="alert">INAD Alert</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Title"
                        value={n.title}
                        onChange={(e) => {
                          const notes = [...cat.notes];
                          notes[nIdx] = { ...notes[nIdx], title: e.target.value };
                          updateCategory(cIdx, { notes });
                        }}
                        className="sm:col-span-3 px-2.5 py-2 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Note text..."
                        value={n.text}
                        onChange={(e) => {
                          const notes = [...cat.notes];
                          notes[nIdx] = { ...notes[nIdx], text: e.target.value };
                          updateCategory(cIdx, { notes });
                        }}
                        className="sm:col-span-6 px-2.5 py-2 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
                      />
                      {(canDelete ||
                        isNewCountry ||
                        nIdx >=
                          (originalCountry?.visaCategories.find((oc) => oc.id === cat.id)?.notes.length ?? 0)) && (
                        <button
                          type="button"
                          data-btn-tone="danger"
                          onClick={() => {
                            const notes = cat.notes.filter((_, idx) => idx !== nIdx);
                            updateCategory(cIdx, { notes });
                          }}
                          aria-label="Remove note"
                          className="sm:col-span-1 p-2 rounded-lg text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Sample Photos with Country Text */}
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Sample Visa / Document Photos
                    </span>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-blue-800 dark:text-blue-400 cursor-pointer hover:bg-slate-100">
                      <ImagePlus className="w-3.5 h-3.5" />
                      Upload Sample Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleSampleImageUpload(cIdx, file);
                        }}
                      />
                    </label>
                  </div>

                  {cat.sampleImages.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {cat.sampleImages.map((img, iIdx) => (
                        <div
                          key={img.id}
                          className="flex items-center gap-3 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          <img
                            src={img.url}
                            alt={img.caption}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-contain rounded bg-slate-100 dark:bg-slate-800 shrink-0"
                          />
                          <div className="flex-1 min-w-0 space-y-1">
                            <input
                              type="text"
                              value={img.caption}
                              onChange={(e) => {
                                const imgs = [...cat.sampleImages];
                                imgs[iIdx] = { ...imgs[iIdx], caption: e.target.value };
                                updateCategory(cIdx, { sampleImages: imgs });
                              }}
                              placeholder="Sample caption text"
                              className="w-full px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                            />
                          </div>
                          {(canDelete ||
                            isNewCountry ||
                            !originalCountry?.visaCategories
                              .find((oc) => oc.id === cat.id)
                              ?.sampleImages.some((oi) => oi.id === img.id)) && (
                            <button
                              type="button"
                              data-btn-tone="danger"
                              onClick={() => {
                                const imgs = cat.sampleImages.filter((_, idx) => idx !== iIdx);
                                updateCategory(cIdx, { sampleImages: imgs });
                              }}
                              aria-label="Remove sample image"
                              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Official Verification Links */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Official Visa Verification Links
              </h4>
              <button
                type="button"
                onClick={() =>
                  setEditingCountry({
                    ...editingCountry,
                    verificationLinks: [
                      ...editingCountry.verificationLinks,
                      { label: '', url: 'https://' },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Link
              </button>
            </div>
            {editingCountry.verificationLinks.map((lnk, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  placeholder="Link Label"
                  value={lnk.label}
                  onChange={(e) => {
                    const next = [...editingCountry.verificationLinks];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setEditingCountry({ ...editingCountry, verificationLinks: next });
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
                <input
                  type="url"
                  placeholder="https://..."
                  value={lnk.url}
                  onChange={(e) => {
                    const next = [...editingCountry.verificationLinks];
                    next[idx] = { ...next[idx], url: e.target.value };
                    setEditingCountry({ ...editingCountry, verificationLinks: next });
                  }}
                  className="sm:col-span-7 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-mono"
                />
                {(canDelete || isNewCountry || idx >= (originalCountry?.verificationLinks.length ?? 0)) && (
                  <button
                    type="button"
                    data-btn-tone="danger"
                    onClick={() => {
                      const next = editingCountry.verificationLinks.filter((_, i) => i !== idx);
                      setEditingCountry({ ...editingCountry, verificationLinks: next });
                    }}
                    aria-label="Remove verification link"
                    className="sm:col-span-1 p-2 rounded-lg text-red-600 cursor-pointer justify-self-end"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setEditingCountry(null)}
              className="px-4 py-2.5 min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Country Manual'}
            </button>
          </div>
        </form>
      ) : (
        /* Country Management Table */
        <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Destination Manual Entries ({countries.length})
              </h3>
              {!canDelete && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Admin permission: Add &amp; edit enabled · Only Super Admin can delete existing items.
                </p>
              )}
            </div>
            <button
              type="button"
              data-btn-tone="primary"
              onClick={startCreateCountry}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-lg bg-[#0B3B82] hover:bg-[#092E66] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Country
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">Country</th>
                  <th className="py-2.5 px-4 font-semibold">Region</th>
                  <th className="py-2.5 px-4 font-semibold">Airports</th>
                  <th className="py-2.5 px-4 font-semibold">Categories</th>
                  <th className="py-2.5 pl-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {countries.map((country) => (
                  <tr key={country.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                      {country.name}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                      {country.region}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {country.airports.map((a) => a.code).filter(Boolean).join(', ') || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                      {country.visaCategories.length}
                    </td>
                    <td className="py-3 pl-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditCountry(country)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            data-btn-tone="danger"
                            onClick={() => setDeleteTarget(country)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (Super Admin Only) */}
      {canDelete && deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xl"
          >
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Delete {deleteTarget.name}?
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              This will remove {deleteTarget.name} and all of its visa guidelines from the active manual. Super Admin can restore prior versions from Firebase backups.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = deleteTarget;
                  setDeleteTarget(null);
                  await onDeleteCountry(target.id, target.name);
                  setStatusMsg(`Deleted "${target.name}".`);
                }}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
