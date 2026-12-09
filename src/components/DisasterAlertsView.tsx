import { Info, Search, ShieldCheck, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SRI_LANKA_LOCATIONS } from '../data/initialData';
import { AlertSeverity, AlertSourceType, DisasterAlert } from '../types';
import { AlertCard } from './AlertCard';

interface DisasterAlertsViewProps {
  alerts: DisasterAlert[];
  onAskAI: (location: string, type: string) => void;
}

export function DisasterAlertsView({ alerts, onAskAI }: DisasterAlertsViewProps) {
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<'all' | AlertSourceType>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | AlertSeverity>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const availableDistricts = useMemo(() => {
    const alertDistricts = new Set(alerts.map((a) => a.district));
    return SRI_LANKA_LOCATIONS.filter((loc) => alertDistricts.has(loc));
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      if (locationFilter !== 'All' && alert.district !== locationFilter) {
        return false;
      }
      if (sourceFilter !== 'all' && alert.sourceType !== sourceFilter) {
        return false;
      }
      if (severityFilter !== 'all' && alert.severity !== severityFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          alert.title.toLowerCase().includes(q) ||
          alert.location.toLowerCase().includes(q) ||
          alert.district.toLowerCase().includes(q) ||
          alert.type.toLowerCase().includes(q) ||
          alert.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [alerts, locationFilter, sourceFilter, severityFilter, searchQuery]);

  const verifiedCount = alerts.filter((a) => a.sourceType === 'verified').length;
  const sampleCount = alerts.filter((a) => a.sourceType === 'sample').length;

  const hasActiveFilters =
    locationFilter !== 'All' ||
    sourceFilter !== 'all' ||
    severityFilter !== 'all' ||
    searchQuery.trim() !== '';

  function clearFilters() {
    setLocationFilter('All');
    setSourceFilter('all');
    setSeverityFilter('all');
    setSearchQuery('');
  }

  return (
    <div className="space-y-6">
      {/* Header & Source Legend */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Disaster Alerts Directory</h1>
            <p className="mt-1 text-sm text-slate-600">
              Filter flood, landslide, and severe weather advisories across Sri Lanka. Verified
              bulletins are clearly separated from sample demonstration alerts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Verified Alert ({verifiedCount})
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-orange-700">
              <Info className="h-4 w-4" aria-hidden="true" />
              Sample Demonstration ({sampleCount})
            </span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <label htmlFor="alert-search" className="sr-only">
              Search alerts by keyword or town
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="alert-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search town, district, or hazard..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="alert-district-filter" className="sr-only">
              Filter by Sri Lankan district
            </label>
            <select
              id="alert-district-filter"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="All">All Districts ({alerts.length})</option>
              {availableDistricts.map((district) => (
                <option key={district} value={district}>
                  {district} District
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="alert-severity-filter" className="sr-only">
              Filter by severity
            </label>
            <select
              id="alert-severity-filter"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as 'all' | AlertSeverity)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="all">All Severities</option>
              <option value="High">High Severity</option>
              <option value="Moderate">Moderate Severity</option>
              <option value="Low">Low Severity</option>
            </select>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 md:col-span-3">
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                sourceFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setSourceFilter('verified')}
              className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                sourceFilter === 'verified'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Verified
            </button>
            <button
              type="button"
              onClick={() => setSourceFilter('sample')}
              className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                sourceFilter === 'sample'
                  ? 'bg-white text-orange-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sample
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>
          Showing <strong className="font-semibold text-slate-900 tabular-nums">{filteredAlerts.length}</strong> of{' '}
          <span className="tabular-nums">{alerts.length}</span> alerts
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {/* Alerts Grid or Empty State */}
      {filteredAlerts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">No alerts match your filters</p>
          <p className="mt-1 text-sm text-slate-600">
            Try selecting another Sri Lankan district or clearing the search criteria.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredAlerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} onAskAI={onAskAI} />
          ))}
        </div>
      )}
    </div>
  );
}
