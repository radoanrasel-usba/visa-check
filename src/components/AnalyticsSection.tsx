import React, { useMemo } from 'react';
import { BarChart3, Clock, Eye, Users } from 'lucide-react';
import type { AnalyticsEvent, CountryManual } from '../types';

interface AnalyticsSectionProps {
  events: AnalyticsEvent[];
  countries: CountryManual[];
}

export const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({ events, countries }) => {
  const stats = useMemo(() => {
    const totalViews = events.length;
    const uniqueStaff = new Set(events.map((e) => `${e.staffName}:${e.usbaId}`)).size;
    const totalDuration = events.reduce((acc, e) => acc + (e.durationSeconds || 0), 0);
    const avgDuration = totalViews > 0 ? Math.round(totalDuration / totalViews) : 0;

    const countryCounts = new Map<string, { name: string; count: number }>();
    const sectionCounts = new Map<string, number>();

    events.forEach((ev) => {
      sectionCounts.set(ev.page, (sectionCounts.get(ev.page) || 0) + 1);
      if (ev.countryId) {
        const current = countryCounts.get(ev.countryId) || {
          name: ev.countryName || ev.countryId,
          count: 0,
        };
        current.count += 1;
        countryCounts.set(ev.countryId, current);
      }
    });

    const topCountries = Array.from(countryCounts.entries())
      .map(([id, info]) => ({ id, ...info }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const maxCountryViews = topCountries[0]?.count || 1;
    const topCountryName = topCountries[0]?.name || 'No views yet';

    const sections = Array.from(sectionCounts.entries())
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count);

    return {
      totalViews,
      uniqueStaff,
      avgDuration,
      topCountryName,
      topCountries,
      maxCountryViews,
      sections,
    };
  }, [events]);

  const formatPageLabel = (page: string) => {
    switch (page) {
      case 'country_list':
        return 'Country Directory';
      case 'country_detail':
        return 'Country Verification Detail';
      case 'approval_info':
        return 'Approval Info & Purpose';
      case 'admin_panel':
        return 'Admin Panel';
      case 'super_admin_panel':
        return 'Super Admin Panel';
      default:
        return page;
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Page Views</span>
            <Eye className="w-4 h-4 text-blue-700 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {stats.totalViews}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Active Staff Recorded</span>
            <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {stats.uniqueStaff}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Top Viewed Country</span>
            <BarChart3 className="w-4 h-4 text-blue-700 dark:text-blue-400" />
          </div>
          <p className="text-lg font-bold text-slate-900 dark:text-white truncate">
            {stats.topCountryName}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Avg View Engagement</span>
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {stats.avgDuration}s
          </p>
        </div>
      </div>

      {/* Breakdown Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Country Guide Page Views
            </h4>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {countries.length} Countries Configured
            </span>
          </div>

          {stats.topCountries.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
              Country page views will appear here as staff inspect destination manuals.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.topCountries.map((item) => {
                const pct = Math.max(6, Math.round((item.count / stats.maxCountryViews) * 100));
                return (
                  <div key={item.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {item.name}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {item.count} views
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0B3B82] dark:bg-blue-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Section Engagement Breakdown
          </h4>
          {stats.sections.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
              No navigation telemetry recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2 font-semibold">Manual Section</th>
                    <th className="py-2 text-right font-semibold">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats.sections.map((row) => (
                    <tr key={row.page}>
                      <td className="py-2.5 text-slate-800 dark:text-slate-200">
                        {formatPageLabel(row.page)}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.count}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Recent Engagement Log */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Recent Staff Page Views
        </h4>
        {events.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
            No recent page view events recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Staff Name</th>
                  <th className="py-2 px-4 font-semibold">USBA ID</th>
                  <th className="py-2 px-4 font-semibold">Section</th>
                  <th className="py-2 px-4 font-semibold">Destination</th>
                  <th className="py-2 pl-4 text-right font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {events.slice(0, 20).map((ev) => (
                  <tr key={ev.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-2 pr-4 font-medium text-slate-900 dark:text-slate-100">
                      {ev.staffName}
                    </td>
                    <td className="py-2 px-4 font-mono">{ev.usbaId}</td>
                    <td className="py-2 px-4">{formatPageLabel(ev.page)}</td>
                    <td className="py-2 px-4">{ev.countryName || '—'}</td>
                    <td className="py-2 pl-4 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {ev.createdAtMs ? new Date(ev.createdAtMs).toLocaleString() : 'Just now'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
