'use client';

import { useEffect, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Header, ScrapeButton } from '@/components/layout/header';
import { HackathonCard } from '@/components/hackathons/hackathon-card';
import { HackathonFilters } from '@/components/hackathons/hackathon-filters';
import { AddHackathonModal } from '@/components/hackathons/add-hackathon-modal';
import type { Hackathon } from '@/lib/types';

export default function HackathonsPage() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [maxCost, setMaxCost] = useState('');
  const [accommodationOnly, setAccommodationOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchHackathons = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (country) params.set('country', country);
    if (maxCost) params.set('maxCostEur', maxCost);
    if (accommodationOnly) params.set('accommodationOnly', 'true');
    if (bookmarkedOnly) params.set('bookmarkedOnly', 'true');

    const res = await fetch(`/api/hackathons?${params}`);
    const data = await res.json();
    setHackathons(data);
    setLoading(false);
  }, [search, country, maxCost, accommodationOnly, bookmarkedOnly]);

  useEffect(() => {
    fetchHackathons();
  }, [fetchHackathons]);

  async function handleBookmark(id: string) {
    await fetch('/api/hackathons', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchHackathons();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Header title="Hackathons" />
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent-dim/30 text-accent text-sm rounded-lg hover:bg-accent/20 transition-colors"
          >
            <Plus size={14} />
            Add Hackathon
          </button>
          <ScrapeButton
            endpoint="/api/scrape/hackathons"
            label="Refresh Hackathons"
            onComplete={fetchHackathons}
          />
        </div>
      </div>

      <AddHackathonModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onCreated={fetchHackathons}
      />

      <div className="mb-6">
        <HackathonFilters
          search={search}
          country={country}
          maxCost={maxCost}
          accommodationOnly={accommodationOnly}
          bookmarkedOnly={bookmarkedOnly}
          onSearchChange={setSearch}
          onCountryChange={setCountry}
          onMaxCostChange={setMaxCost}
          onAccommodationOnlyChange={setAccommodationOnly}
          onBookmarkedOnlyChange={setBookmarkedOnly}
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-pulse text-muted">Loading hackathons...</div>
        </div>
      ) : hackathons.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted text-lg">No hackathons found</p>
          <p className="text-muted text-sm mt-2">
            Click &quot;Refresh Hackathons&quot; to scrape for new events
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {hackathons.map(h => (
            <HackathonCard key={h.id} hackathon={h} onBookmark={handleBookmark} />
          ))}
        </div>
      )}
    </div>
  );
}
