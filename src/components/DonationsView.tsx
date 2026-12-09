import {
  CheckCircle2,
  MapPin,
  PackagePlus,
  Phone,
  Search,
  Trash2,
  User,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { DONATION_CATEGORIES, SRI_LANKA_LOCATIONS } from '../data/initialData';
import { DonationCategory, DonationEntry } from '../types';

interface DonationsViewProps {
  donations: DonationEntry[];
  onAddDonation: (entry: Omit<DonationEntry, 'id' | 'createdAt' | 'isSample'>) => void;
  onRemoveDonation: (id: string) => void;
  prefillData?: {
    location?: string;
    category?: DonationCategory;
    notes?: string;
  } | null;
  onClearPrefill?: () => void;
}

export function DonationsView({
  donations,
  onAddDonation,
  onRemoveDonation,
  prefillData,
  onClearPrefill,
}: DonationsViewProps) {
  const [donorName, setDonorName] = useState('');
  const [location, setLocation] = useState('Colombo');
  const [category, setCategory] = useState<DonationCategory>('Drinking Water & Hydration');
  const [quantity, setQuantity] = useState('');
  const [contactDetails, setContactDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [locationFilter, setLocationFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (prefillData) {
      if (prefillData.location && SRI_LANKA_LOCATIONS.includes(prefillData.location)) {
        setLocation(prefillData.location);
      }
      if (prefillData.category) {
        setCategory(prefillData.category);
      }
      if (prefillData.notes) {
        setNotes(prefillData.notes);
      }
      onClearPrefill?.();
    }
  }, [prefillData, onClearPrefill]);

  const filteredDonations = useMemo(() => {
    return donations.filter((d) => {
      if (locationFilter !== 'All' && d.location !== locationFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          d.donorName.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.quantity.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [donations, locationFilter, searchQuery]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    setSubmitSuccess(false);

    if (!donorName.trim()) {
      setFormError('Please enter the donor name or organization.');
      return;
    }
    if (!location.trim()) {
      setFormError('Please select or enter a location in Sri Lanka.');
      return;
    }
    if (!quantity.trim()) {
      setFormError('Please specify the quantity of items you wish to donate.');
      return;
    }
    if (!contactDetails.trim()) {
      setFormError('Please provide phone or email contact details for coordination.');
      return;
    }

    onAddDonation({
      donorName: donorName.trim(),
      location: location.trim(),
      category,
      quantity: quantity.trim(),
      contactDetails: contactDetails.trim(),
      notes: notes.trim() || undefined,
    });

    setDonorName('');
    setQuantity('');
    setContactDetails('');
    setNotes('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 4000);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-slate-900">Donation Coordination</h1>
        <p className="mt-1 text-sm text-slate-600">
          Submit essential supplies you can provide for disaster-affected families in Sri Lanka.
          Submitted donations appear immediately in the directory and are saved in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Donation Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <PackagePlus className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">Submit a Donation Offer</h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
            <div>
              <label htmlFor="donor-name" className="block text-xs font-semibold text-slate-700">
                Donor Name or Group <span className="text-orange-600">*</span>
              </label>
              <input
                id="donor-name"
                type="text"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="e.g., Kasun Silva or Colombo Relief Volunteers"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="donor-location"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Location (District) <span className="text-orange-600">*</span>
                </label>
                <select
                  id="donor-location"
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
                  htmlFor="donor-category"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Item Category <span className="text-orange-600">*</span>
                </label>
                <select
                  id="donor-category"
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
            </div>

            <div>
              <label
                htmlFor="donor-quantity"
                className="block text-xs font-semibold text-slate-700"
              >
                Quantity & Details <span className="text-orange-600">*</span>
              </label>
              <input
                id="donor-quantity"
                type="text"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 30 x 5L water bottles or 20 dry ration packs"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="donor-contact"
                className="block text-xs font-semibold text-slate-700"
              >
                Contact Details (Phone or Email) <span className="text-orange-600">*</span>
              </label>
              <input
                id="donor-contact"
                type="text"
                required
                value={contactDetails}
                onChange={(e) => setContactDetails(e.target.value)}
                placeholder="e.g., +94 77 123 4567 or email@example.lk"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="donor-notes" className="block text-xs font-semibold text-slate-700">
                Pickup / Delivery Note (Optional)
              </label>
              <textarea
                id="donor-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Can deliver within Ratnapura town after 2 PM"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {formError && (
              <p role="alert" className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-medium text-orange-800">
                {formError}
              </p>
            )}

            {submitSuccess && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                Donation recorded and added to the live directory.
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Submit Donation
            </button>
          </form>
        </section>

        {/* Submitted Donations List */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Submitted Donations (<span className="tabular-nums">{filteredDonations.length}</span>)
              </h2>
              <p className="text-xs text-slate-500">
                Essential supplies offered by donors across Sri Lanka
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
                  placeholder="Filter items..."
                  aria-label="Filter submitted donations"
                  className="w-40 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-2.5 pl-8 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                aria-label="Filter donations by district"
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="All">All Districts</option>
                {SRI_LANKA_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredDonations.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-900">No donations match this filter</p>
              <p className="mt-1 text-xs text-slate-500">
                Submit a new donation using the form or clear the district filter.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredDonations.map((item) => (
                <li key={item.id} className="py-4 first:pt-4 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <span className="font-semibold text-blue-700">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-700">
                          <MapPin className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          {item.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.isSample
                            ? 'Sample Entry'
                            : `Submitted ${new Date(item.createdAt).toLocaleDateString()}`}
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm font-semibold text-slate-900">
                        {item.quantity}
                      </p>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {item.donorName}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-slate-700">
                          <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {item.contactDetails}
                        </span>
                      </div>

                      {item.notes && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {item.notes}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveDonation(item.id)}
                      aria-label={`Remove donation from ${item.donorName}`}
                      title="Remove entry"
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
