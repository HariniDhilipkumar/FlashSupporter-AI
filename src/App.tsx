import {
  BarChart3,
  Bot,
  HandHeart,
  LayoutDashboard,
  Menu,
  PackageCheck,
  PhoneCall,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AIAssistantView } from './components/AIAssistantView';
import { CommunityNeedsView } from './components/CommunityNeedsView';
import { DisasterAlertsView } from './components/DisasterAlertsView';
import { DonationsView } from './components/DonationsView';
import { HomeDashboard } from './components/HomeDashboard';
import { SummaryDashboardView } from './components/SummaryDashboardView';
import { SAMPLE_DISASTER_ALERTS } from './data/initialData';
import {
  AppSection,
  CommunityNeedEntry,
  DonationCategory,
  DonationEntry,
} from './types';
import {
  loadDonations,
  loadNeeds,
  resetDemoData,
  saveDonations,
  saveNeeds,
} from './utils/storage';

const NAV_ITEMS: { id: AppSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard },
  { id: 'alerts', label: 'Disaster Alerts', icon: ShieldAlert },
  { id: 'donations', label: 'Donations', icon: PackageCheck },
  { id: 'needs', label: 'Community Needs', icon: HandHeart },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
  { id: 'summary', label: 'Summary', icon: BarChart3 },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [donations, setDonations] = useState<DonationEntry[]>(() => loadDonations());
  const [needs, setNeeds] = useState<CommunityNeedEntry[]>(() => loadNeeds());

  const [donationPrefill, setDonationPrefill] = useState<{
    location?: string;
    category?: DonationCategory;
    notes?: string;
  } | null>(null);

  const [aiPrefill, setAiPrefill] = useState<{
    location: string;
    category: string;
  } | null>(null);

  useEffect(() => {
    saveDonations(donations);
  }, [donations]);

  useEffect(() => {
    saveNeeds(needs);
  }, [needs]);

  function handleNavigate(section: AppSection) {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddDonation(entry: Omit<DonationEntry, 'id' | 'createdAt' | 'isSample'>) {
    const newEntry: DonationEntry = {
      ...entry,
      id: `don-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isSample: false,
    };
    setDonations((prev) => [newEntry, ...prev]);
  }

  function handleRemoveDonation(id: string) {
    setDonations((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddNeed(entry: Omit<CommunityNeedEntry, 'id' | 'createdAt' | 'isSample'>) {
    const newEntry: CommunityNeedEntry = {
      ...entry,
      id: `need-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isSample: false,
    };
    setNeeds((prev) => [newEntry, ...prev]);
  }

  function handleRemoveNeed(id: string) {
    setNeeds((prev) => prev.filter((item) => item.id !== id));
  }

  function handlePledgeForNeed(need: CommunityNeedEntry) {
    setDonationPrefill({
      location: need.location,
      category: need.category,
      notes: `In response to request from ${need.requesterName}: ${need.requiredItem} (${need.quantity}).`,
    });
    handleNavigate('donations');
  }

  function handleAskAIFromAlert(location: string, type: string) {
    setAiPrefill({ location, category: type });
    handleNavigate('ai-assistant');
  }

  function handleResetDemoData() {
    const restored = resetDemoData();
    setDonations(restored.donations);
    setNeeds(restored.needs);
  }

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-5">
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="text-left text-base font-bold tracking-tight text-blue-900 whitespace-nowrap"
          >
            FlashSupporter AI
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              <PhoneCall className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
              <span>Sri Lanka Hotlines</span>
            </div>
            <dl className="mt-2 space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <dt>Disaster Mgmt (DMC)</dt>
                <dd className="font-mono font-semibold text-slate-900">117</dd>
              </div>
              <div className="flex justify-between">
                <dt>Ambulance (Suwa Seriya)</dt>
                <dd className="font-mono font-semibold text-slate-900">1990</dd>
              </div>
              <div className="flex justify-between">
                <dt>Police Emergency</dt>
                <dd className="font-mono font-semibold text-slate-900">119</dd>
              </div>
            </dl>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar (3-zone contract, <=15% mobile height) */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:h-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <span className="truncate text-sm font-semibold text-slate-900 sm:text-base">
              <span className="lg:hidden">FlashSupporter AI · </span>
              {currentNav.label}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('donations')}
              className="rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Donate Items
            </button>
          </div>
        </header>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-50 text-blue-800'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Active View Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeSection === 'dashboard' && (
            <HomeDashboard
              alerts={SAMPLE_DISASTER_ALERTS}
              donations={donations}
              needs={needs}
              onNavigate={handleNavigate}
              onAskAI={handleAskAIFromAlert}
            />
          )}

          {activeSection === 'alerts' && (
            <DisasterAlertsView
              alerts={SAMPLE_DISASTER_ALERTS}
              onAskAI={handleAskAIFromAlert}
            />
          )}

          {activeSection === 'donations' && (
            <DonationsView
              donations={donations}
              onAddDonation={handleAddDonation}
              onRemoveDonation={handleRemoveDonation}
              prefillData={donationPrefill}
              onClearPrefill={() => setDonationPrefill(null)}
            />
          )}

          {activeSection === 'needs' && (
            <CommunityNeedsView
              needs={needs}
              onAddNeed={handleAddNeed}
              onRemoveNeed={handleRemoveNeed}
              onPledgeDonation={handlePledgeForNeed}
            />
          )}

          {activeSection === 'ai-assistant' && (
            <AIAssistantView
              prefill={aiPrefill}
              onClearPrefill={() => setAiPrefill(null)}
            />
          )}

          {activeSection === 'summary' && (
            <SummaryDashboardView
              alerts={SAMPLE_DISASTER_ALERTS}
              donations={donations}
              needs={needs}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          FlashSupporter AI – Disaster Response and Donation Coordination System · Sri Lanka
          Relief Prototype
        </footer>
      </div>
    </div>
  );
}
