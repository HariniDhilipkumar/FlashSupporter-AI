import {
  AlertTriangle,
  Bot,
  CheckSquare,
  Info,
  Loader2,
  Package,
  PhoneCall,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SRI_LANKA_LOCATIONS } from '../data/initialData';
import { AIGuidanceResult } from '../types';

interface AIAssistantViewProps {
  prefill?: {
    location: string;
    category: string;
  } | null;
  onClearPrefill?: () => void;
}

const EXAMPLE_SCENARIOS = [
  {
    label: 'Rising river near homes',
    location: 'Ratnapura',
    category: 'Flood',
    situation:
      'Water from the nearby river has reached the garden and lower road. Two families with elderly parents are preparing to stay on the upper floor or move to a local school shelter.',
  },
  {
    label: 'Hillside cracks & muddy water',
    location: 'Kandy',
    category: 'Landslide',
    situation:
      'After heavy rain, we noticed small cracks near the retaining wall behind our house and muddy spring water flowing down the slope.',
  },
  {
    label: 'Power outage & blocked road',
    location: 'Kalutara',
    category: 'Power & Access Disruption',
    situation:
      'Our lane is cut off by floodwater for the last 6 hours and electricity is down. We have infants and limited clean drinking water.',
  },
];

export function AIAssistantView({ prefill, onClearPrefill }: AIAssistantViewProps) {
  const [location, setLocation] = useState('Ratnapura');
  const [category, setCategory] = useState('Flood');
  const [situation, setSituation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AIGuidanceResult | null>(null);

  useEffect(() => {
    if (prefill) {
      if (prefill.location) setLocation(prefill.location);
      if (prefill.category) setCategory(prefill.category);
      onClearPrefill?.();
    }
  }, [prefill, onClearPrefill]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!location.trim()) {
      setError('Please enter or select a location in Sri Lanka.');
      return;
    }
    if (situation.trim().length < 8) {
      setError('Please provide a short description of the current situation (at least 8 characters).');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/ai-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: location.trim(),
          category: category.trim(),
          situation: situation.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'Unable to retrieve AI guidance right now.');
        return;
      }

      setResult(data as AIGuidanceResult);
    } catch {
      setError('Network error while contacting the AI Assistant server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function applyExample(example: (typeof EXAMPLE_SCENARIOS)[number]) {
    setLocation(example.location);
    setCategory(example.category);
    setSituation(example.situation);
    setError('');
  }

  return (
    <div className="space-y-6">
      {/* Header & Mandatory AI Safety Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">AI Disaster Preparedness Assistant</h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              Enter a Sri Lankan location and describe what you are experiencing. Gemini AI will
              analyze your description to suggest practical emergency supplies and safety precautions.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-orange-200 bg-orange-50 p-4">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-slate-800">
              <span className="font-semibold text-orange-900">Important Notice: </span>
              Responses are <strong>AI-generated preparedness guidance only</strong>. They are{' '}
              <strong>not</strong> an official disaster prediction, live weather report, or verified
              government warning. This tool cannot predict landslides or floods. Always follow
              official notices from the Sri Lanka Disaster Management Centre (117), NBRO, and
              Department of Meteorology.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Input Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Bot className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">Describe Your Situation</h2>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">Quick example scenarios:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {EXAMPLE_SCENARIOS.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => applyExample(ex)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="ai-location" className="block text-xs font-semibold text-slate-700">
                Location in Sri Lanka <span className="text-orange-600">*</span>
              </label>
              <input
                id="ai-location"
                list="sri-lanka-districts"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Ratnapura, Elapatha, or Kandy"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
              <datalist id="sri-lanka-districts">
                {SRI_LANKA_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="ai-category" className="block text-xs font-semibold text-slate-700">
                Situation Type
              </label>
              <select
                id="ai-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="Flood">Flood / Rising Water</option>
                <option value="Landslide">Slope / Landslide Concern</option>
                <option value="Coastal Gale">Strong Wind / Storm</option>
                <option value="Power & Access Disruption">Power Outage / Blocked Road</option>
                <option value="General Preparedness">General Emergency Preparedness</option>
              </select>
            </div>

            <div>
              <label htmlFor="ai-situation" className="block text-xs font-semibold text-slate-700">
                Current Situation Details <span className="text-orange-600">*</span>
              </label>
              <textarea
                id="ai-situation"
                rows={5}
                required
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Describe water levels, road access, household needs (infants, elderly, medications), or shelter conditions..."
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2.5 text-xs font-medium text-orange-800"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Analyzing Situation...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Analyze & Suggest Supplies
                </>
              )}
            </button>
          </form>
        </section>

        {/* Guidance Output Panel */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Generating guidance">
              <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
              <div className="h-16 w-full animate-pulse rounded bg-slate-100" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="h-24 animate-pulse rounded bg-slate-100" />
                <div className="h-24 animate-pulse rounded bg-slate-100" />
                <div className="h-24 animate-pulse rounded bg-slate-100" />
                <div className="h-24 animate-pulse rounded bg-slate-100" />
              </div>
              <div className="h-28 w-full animate-pulse rounded bg-slate-100" />
            </div>
          ) : !result ? (
            <div className="py-14 text-center">
              <Bot className="mx-auto h-10 w-10 text-blue-600/70" aria-hidden="true" />
              <h2 className="mt-3 text-base font-semibold text-slate-900">
                Ready to Assist with Preparedness Planning
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                Enter a location in Sri Lanka and describe the situation on the left to receive
                tailored supply recommendations and safety precautions.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    AI Preparedness Analysis · {result.location}
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-slate-900">
                    Suggested Supplies & Safety Precautions
                  </h2>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {new Date(result.generatedAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              {/* Assessment */}
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                  Situation Overview
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {result.guidance.situationAssessment}
                </p>
              </div>

              {/* Recommended Supplies */}
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Package className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  Suggested Emergency Supplies
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {result.guidance.recommendedSupplies.map((supply, idx) => (
                    <div
                      key={`${supply.item}-${idx}`}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <p className="text-xs font-semibold text-blue-700">{supply.category}</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">{supply.item}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{supply.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety Precautions */}
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <ShieldAlert className="h-4 w-4 text-orange-600" aria-hidden="true" />
                  Recommended Safety Precautions
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {result.guidance.safetyPrecautions.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckSquare
                        className="mt-1 h-4 w-4 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Sri Lankan Contacts */}
              <div className="border-t border-slate-100 pt-4">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <PhoneCall className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  Official Sri Lankan Emergency Contacts
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {result.guidance.localContacts.map((contact, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-slate-700">{contact.service}</span>
                      <span className="font-mono font-semibold text-blue-700">
                        {contact.numberOrAction}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer Footer */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{result.guidance.disclaimer}</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
