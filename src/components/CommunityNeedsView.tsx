import {
  AlertCircle,
  CheckCircle2,
  HandHeart,
  MapPin,
  PackageCheck,
  Search,
  Trash2,
  User,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { DONATION_CATEGORIES, SRI_LANKA_LOCATIONS } from '../data/initialData';
import { CommunityNeedEntry, DonationCategory, UrgencyLevel } from '../types';

interface CommunityNeedsViewProps {
  needs: CommunityNeedEntry[];
  onAddNeed: (entry: Omit<CommunityNeedEntry, 'id' | 'createdAt' | 'isSample'>) => void;
  onRemoveNeed: (id: string) => void;
  onPledgeDonation: (need: CommunityNeedEntry) => void;
}

export function CommunityNeedsView({
  needs,
  onAddNeed,
  onRemoveNeed,
  onPledgeDonation,
}: CommunityNeedsViewProps) {
  const [requesterName, setRequesterName] = useState('');
  const [location, setLocation] = useState('Ratnapura');
  const [requiredItem, setRequiredItem] = useState('');
  const [category, setCategory] = useState<DonationCategory>('Drinking Water & Hydration');
  const [quantity, setQuantity] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('High');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [urgencyFilter, setUrgencyFilter] = useState<'all' | UrgencyLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNeeds = useMemo(() => {
    return needs.filter((n) => {
      if (urgencyFilter !== 'all' && n.urgency !== urgencyFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          n.requesterName.toLowerCase().includes(q) ||
          n.location.toLowerCase().includes(q) ||
          n.requiredItem.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [needs, urgencyFilter, searchQuery]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    setSubmitSuccess(false);

    if (!requesterName.trim()) {
      setFormError('Please enter your name, shelter, or community contact.');
      return;
    }
    if (!requiredItem.trim()) {
      setFormError('Please specify the required essential item.');
      return;
    }
    if (!quantity.trim()) {
      setFormError('Please enter the estimated quantity needed.');
      return;
    }

    onAddNeed({
      requesterName: requesterName.trim(),
      location: location.trim(),
      requiredItem: requiredItem.trim(),
      category,
      quantity: quantity.trim(),
      urgency,
      notes: notes.trim() || undefined,
    });

    setRequesterName('');
    setRequiredItem('');
    setQuantity('');
    setNotes('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 4000);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-slate-900">Community Needs Board</h1>
        <p className="mt-1 text-sm text-slate-600">
          Affected households, relief centers, and local volunteers can post urgent item requests
          here. Donors can pledge matching supplies directly from each request.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Community Need Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <HandHeart className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">Request Essential Items</h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
            <div>
              <label htmlFor="need-name" className="block text-xs font-semibold text-slate-700">
                Name / Community Center <span className="text-orange-600">*</span>
              </label>
              <input
                id="need-name"
                type="text"
                required
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                placeholder="e.g., Ruwan Jayasinghe or Kaduwela Temple Shelter"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="need-location"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Location (District) <span className="text-orange-600">*</span>
                </label>
                <select
                  id="need-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  {SRI_LANKA_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="need-urgency"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Urgency Level <span className="text-orange-600">*</span>
                </label>
                <select
                  id="need-urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="Critical">Critical (Immediate)</option>
                  <option value="High">High (Within 24 hours)</option>
                  <option value="Moderate">Moderate (1–3 days)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="need-item" className="block text-xs font-semibold text-slate-700">
                Required Item <span className="text-orange-600">*</span>
              </label>
              <input
                id="need-item"
                type="text"
                required
                value={requiredItem}
                onChange={(e) => setRequiredItem(e.target.value)}
                placeholder="e.g., Bottled drinking water, sanitary pads, dry rice"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="need-category"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Category
                </label>
                <select
                  id="need-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DonationCategory)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  {DONATION_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="need-quantity"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Quantity Needed <span className="text-orange-600">*</span>
                </label>
                <input
                  id="need-quantity"
                  type="text"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 50 packs / 100 liters"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="need-notes" className="block text-xs font-semibold text-slate-700">
                Additional Details (Optional)
              </label>
              <textarea
                id="need-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Number of families, nearest landmark, road accessibility"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-medium text-orange-800"
              >
                {formError}
              </p>
            )}

            {submitSuccess && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                Community need posted immediately to the board.
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Submit Community Need
            </button>
          </form>
        </section>

        {/* Submitted Needs List */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Active Community Requests (<span className="tabular-nums">{filteredNeeds.length}</span>)
              </h2>
              <p className="text-xs text-slate-500">
                Prioritized requests from affected communities
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search requests..."
                  aria-label="Search community needs"
                  className="w-40 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-2.5 pl-8 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {(['all', 'Critical', 'High', 'Moderate'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setUrgencyFilter(level)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      urgencyFilter === level
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {level === 'all' ? 'All' : level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredNeeds.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-900">No requests match this filter</p>
              <p className="mt-1 text-xs text-slate-500">
                Adjust the urgency filter or submit a new request on the left.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredNeeds.map((need) => {
                const urgencyColor =
                  need.urgency === 'Critical'
                    ? 'text-orange-700'
                    : need.urgency === 'High'
                      ? 'text-amber-700'
                      : 'text-blue-700';

                return (
                  <li key={need.id} className="py-4 first:pt-4 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className={`inline-flex items-center gap-1 font-semibold ${urgencyColor}`}>
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {need.urgency} Urgency
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-700">
                            <MapPin className="h-3 w-3 text-slate-400" aria-hidden="true" />
                            {need.location}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {need.isSample
                              ? 'Sample Entry'
                              : `Posted ${new Date(need.createdAt).toLocaleDateString()}`}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm font-semibold text-slate-900">
                          {need.requiredItem}{' '}
                          <span className="font-normal text-slate-600">— {need.quantity}</span>
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            {need.requesterName}
                          </span>
                          {need.category && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{need.category}</span>
                            </>
                          )}
                        </div>

                        {need.notes && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {need.notes}
                          </p>
                        )}

                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => onPledgeDonation(need)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
                          >
                            <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            Offer Donation for This Need
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveNeed(need.id)}
                        aria-label={`Remove request from ${need.requesterName}`}
                        title="Remove entry"
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
