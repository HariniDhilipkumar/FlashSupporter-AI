import {
  ArrowRight,
  Bot,
  HandHeart,
  Info,
  PackageCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  AppSection,
  CommunityNeedEntry,
  DisasterAlert,
  DonationEntry,
} from '../types';
import { AlertCard } from './AlertCard';

interface HomeDashboardProps {
  alerts: DisasterAlert[];
  donations: DonationEntry[];
  needs: CommunityNeedEntry[];
  onNavigate: (section: AppSection) => void;
  onAskAI: (location: string, type: string) => void;
}

export function HomeDashboard({
  alerts,
  donations,
  needs,
  onNavigate,
  onAskAI,
}: HomeDashboardProps) {
  const verifiedCount = alerts.filter((a) => a.sourceType === 'verified').length;
  const sampleCount = alerts.filter((a) => a.sourceType === 'sample').length;
  const criticalNeedsCount = needs.filter((n) => n.urgency === 'Critical').length;

  return (
    <div className="space-y-8">
      {/* Purpose & Primary Operations Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-blue-700">
              Sri Lanka Disaster Coordination Platform
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              FlashSupporter AI – Disaster Response and Donation Coordination System
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Connecting disaster-affected communities across Sri Lanka with donors ready to
              supply clean water, dry rations, medical kits, and emergency shelter items, alongside
              AI-assisted preparedness guidance.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('donations')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
              >
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
                Donate Essential Items
              </button>
              <button
                type="button"
                onClick={() => onNavigate('needs')}
                className="inline-flex items-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 whitespace-nowrap shrink-0"
              >
                <HandHeart className="h-4 w-4" aria-hidden="true" />
                Submit Community Need
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-assistant')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
              >
                <Bot className="h-4 w-4 text-blue-600" aria-hidden="true" />
                Ask AI Assistant
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 lg:col-span-4">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Demonstration Data Notice
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Alert cards shown in this prototype include clearly marked sample demonstration
                  data and verified bulletin format examples. Donations and community needs you
                  submit are saved locally in your browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Summary KPI Strip */}
      <section aria-label="Coordination Summary Metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="text-xs font-medium text-slate-500">Active Alert Feed</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {alerts.length}
              </span>
              <span className="text-xs text-slate-600">
                {verifiedCount} verified · {sampleCount} sample
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('donations')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="text-xs font-medium text-slate-500">Submitted Donations</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold text-blue-700 tabular-nums">
                {donations.length}
              </span>
              <span className="text-xs text-slate-600">Available relief offers</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('needs')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="text-xs font-medium text-slate-500">Community Requests</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold text-orange-700 tabular-nums">
                {needs.length}
              </span>
              <span className="text-xs text-slate-600">
                {criticalNeedsCount} critical priority
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('summary')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="text-xs font-medium text-slate-500">Overview & Breakdown</span>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">View Full Summary</span>
              <ArrowRight className="h-4 w-4 text-blue-700" aria-hidden="true" />
            </div>
          </button>
        </div>
      </section>

      {/* Featured Disaster Alerts */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Flood, Landslide & Emergency Alerts
            </h2>
            <p className="text-sm text-slate-600">
              Showing demonstration and reference-format advisories across Sri Lankan districts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            Filter All Alerts
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {alerts.slice(0, 4).map((alert) => (
            <AlertCard key={alert.id} alert={alert} onAskAI={onAskAI} />
          ))}
        </div>
      </section>
    </div>
  );
}
