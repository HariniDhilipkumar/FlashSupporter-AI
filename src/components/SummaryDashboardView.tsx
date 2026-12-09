import { RotateCcw } from 'lucide-react';
import { useMemo } from 'react';
import { DONATION_CATEGORIES } from '../data/initialData';
import { CommunityNeedEntry, DisasterAlert, DonationEntry } from '../types';

interface SummaryDashboardViewProps {
  alerts: DisasterAlert[];
  donations: DonationEntry[];
  needs: CommunityNeedEntry[];
  onResetDemoData: () => void;
}

export function SummaryDashboardView({
  alerts,
  donations,
  needs,
  onResetDemoData,
}: SummaryDashboardViewProps) {
  const sampleAlertsCount = alerts.filter((a) => a.sourceType === 'sample').length;
  const verifiedAlertsCount = alerts.filter((a) => a.sourceType === 'verified').length;

  const criticalNeeds = needs.filter((n) => n.urgency === 'Critical').length;
  const highNeeds = needs.filter((n) => n.urgency === 'High').length;
  const moderateNeeds = needs.filter((n) => n.urgency === 'Moderate').length;

  const categoryBreakdown = useMemo(() => {
    return DONATION_CATEGORIES.map((category) => {
      const count = donations.filter((d) => d.category === category).length;
      return { category, count };
    });
  }, [donations]);

  const maxCategoryCount = Math.max(1, ...categoryBreakdown.map((c) => c.count));

  const districtRows = useMemo(() => {
    const districts = new Set<string>();
    alerts.forEach((a) => districts.add(a.district));
    donations.forEach((d) => districts.add(d.location));
    needs.forEach((n) => districts.add(n.location));

    return Array.from(districts)
      .sort()
      .map((district) => ({
        district,
        alertsCount: alerts.filter((a) => a.district === district).length,
        donationsCount: donations.filter((d) => d.location === district).length,
        needsCount: needs.filter((n) => n.location === district).length,
      }));
  }, [alerts, donations, needs]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Coordination Summary Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Live count of sample and verified alerts, donor contributions, and community requests
            across Sri Lanka.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemoData}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Sample Data
        </button>
      </div>

      {/* Primary Count Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Sample Alerts (Demo)</p>
          <p className="mt-2 font-mono text-3xl font-bold text-orange-600 tabular-nums">
            {sampleAlertsCount}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Plus {verifiedAlertsCount} verified reference alerts
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Disaster Alerts</p>
          <p className="mt-2 font-mono text-3xl font-bold text-slate-900 tabular-nums">
            {alerts.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">Flood, landslide & coastal watches</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Submitted Donations</p>
          <p className="mt-2 font-mono text-3xl font-bold text-blue-700 tabular-nums">
            {donations.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {donations.filter((d) => !d.isSample).length} user-submitted ·{' '}
            {donations.filter((d) => d.isSample).length} sample
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Community Requests</p>
          <p className="mt-2 font-mono text-3xl font-bold text-orange-700 tabular-nums">
            {needs.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {criticalNeeds} critical · {highNeeds} high · {moderateNeeds} moderate
          </p>
        </div>
      </div>

      {/* Category & Urgency Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="text-base font-semibold text-slate-900">Donations by Item Category</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Distribution of pledged items across relief categories
          </p>

          <div className="mt-5 space-y-3.5">
            {categoryBreakdown.map(({ category, count }) => {
              const widthPct = Math.round((count / maxCategoryCount) * 100);
              return (
                <div key={category}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">{category}</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {count}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${count === 0 ? 0 : Math.max(8, widthPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-semibold text-slate-900">Requests by Urgency Level</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Priority breakdown of community assistance requests
          </p>

          <div className="mt-5 divide-y divide-slate-100">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-semibold text-orange-700">Critical Urgency</p>
                <p className="text-xs text-slate-500">Immediate water, medical & shelter needs</p>
              </div>
              <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {criticalNeeds}
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-semibold text-amber-700">High Urgency</p>
                <p className="text-xs text-slate-500">Needed within 24 hours</p>
              </div>
              <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {highNeeds}
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-semibold text-blue-700">Moderate Urgency</p>
                <p className="text-xs text-slate-500">Needed within 1 to 3 days</p>
              </div>
              <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {moderateNeeds}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* District Activity Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-semibold text-slate-900">District Coordination Overview</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Active alerts, donor offers, and community needs grouped by Sri Lankan district
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">District</th>
                <th className="px-4 py-2.5 text-right">Alerts</th>
                <th className="px-4 py-2.5 text-right">Donations</th>
                <th className="py-2.5 pl-4 text-right">Community Needs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {districtRows.map((row) => (
                <tr key={row.district} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-medium text-slate-900">{row.district}</td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-700 tabular-nums">
                    {row.alertsCount}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-blue-700 tabular-nums">
                    {row.donationsCount}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-mono text-orange-700 tabular-nums">
                    {row.needsCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
