import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe2, MapPin, Plane, Search, X } from 'lucide-react';
import type { CountryManual } from '../types';
import { isSafeImageUrl } from '../utils/imageCompressor';

interface CountryListViewProps {
  countries: CountryManual[];
  onSelectCountry: (country: CountryManual) => void;
}

export const CountryListView: React.FC<CountryListViewProps> = ({ countries, onSelectCountry }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');

  const availableRegions = useMemo(() => {
    const set = new Set<string>();
    countries.forEach((c) => set.add(c.region));
    return ['ALL', ...Array.from(set)];
  }, [countries]);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return countries.filter((country) => {
      if (selectedRegion !== 'ALL' && country.region !== selectedRegion) {
        return false;
      }
      if (!q) return true;
      const airportMatch = country.airports.some(
        (a) => a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q)
      );
      const cityMatch = country.majorCities.some((city) => city.toLowerCase().includes(q));
      const visaMatch = country.visaCategories.some((v) => v.title.toLowerCase().includes(q));
      return (
        country.name.toLowerCase().includes(q) ||
        country.capital.toLowerCase().includes(q) ||
        country.region.toLowerCase().includes(q) ||
        airportMatch ||
        cityMatch ||
        visaMatch
      );
    });
  }, [countries, searchQuery, selectedRegion]);

  const groupedByRegion = useMemo(() => {
    const groups = new Map<string, CountryManual[]>();
    filteredCountries.forEach((country) => {
      const existing = groups.get(country.region) || [];
      existing.push(country);
      groups.set(country.region, existing);
    });
    return Array.from(groups.entries());
  }, [filteredCountries]);

  return (
    <div className="space-y-6">
      {/* Header & Search Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Country-Wise Document Verification
          </h2>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search country or airport (e.g. SIN, DXB)..."
            aria-label="Search destinations"
            className="w-full pl-10 pr-10 py-2.5 min-h-[44px] rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
          {searchQuery && (
            <button
              type="button"
              data-no-btn-highlight="true"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Region Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter by region">
        {availableRegions.map((region) => {
          const isActive = selectedRegion === region;
          return (
            <button
              key={region}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-btn-tone={isActive ? 'primary' : undefined}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isActive
                  ? 'bg-[#0B3B82] text-white border-[#0B3B82]'
                  : 'bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {region === 'ALL' ? 'All Regions' : region}
            </button>
          );
        })}
      </div>

      {/* Empty Search Result */}
      {groupedByRegion.length === 0 ? (
        <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <Globe2 className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            No matching destinations found
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No countries matched &ldquo;{searchQuery}&rdquo;. Try searching another country name or IATA code.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedRegion('ALL');
            }}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByRegion.map(([region, regionCountries]) => (
            <section key={region} className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                  {region}
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {regionCountries.length} {regionCountries.length === 1 ? 'Destination' : 'Destinations'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {regionCountries.map((country) => {
                  const airportCodes = country.airports.map((a) => a.code).filter(Boolean).join(' · ');
                  const hasBanner = isSafeImageUrl(country.bannerImage);

                  return (
                    <motion.button
                      key={country.id}
                      type="button"
                      data-no-btn-highlight="true"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.15 }}
                      onClick={() => onSelectCountry(country)}
                      className="group text-left bg-white/95 dark:bg-slate-900/95 border-[1.5px] border-[#0B3B82]/35 dark:border-sky-400/35 hover:border-[#0B3B82] dark:hover:border-sky-300 rounded-xl overflow-hidden shadow-sm transition-colors flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      {/* Country Banner */}
                      <div className="relative h-36 w-full bg-slate-800 overflow-hidden">
                        {hasBanner ? (
                          <img
                            src={country.bannerImage}
                            alt={country.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-300 ease-out will-change-transform"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-950 to-slate-900 flex items-center justify-center">
                            <Globe2 className="w-10 h-10 text-blue-300/60" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                          <h4 className="text-lg font-bold text-white leading-tight truncate">
                            {country.name}
                          </h4>
                          {airportCodes && (
                            <span className="font-mono text-xs font-semibold text-sky-200 shrink-0">
                              {airportCodes}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3 w-full">
                        <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">Capital: {country.capital}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Plane className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">
                              {country.airports.length} {country.airports.length === 1 ? 'Main Airport' : 'Main Airports'}
                            </span>
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {country.visaCategories.length} Visa Categories
                          </span>
                          <span className="action-btn-highlight inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50/90 dark:bg-slate-800 font-semibold text-[#0B3B82] dark:text-sky-300 group-hover:translate-x-0.5 transition-transform">
                            Open Manual
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
