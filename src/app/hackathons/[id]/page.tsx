'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Bookmark } from 'lucide-react';
import type { Hackathon, TravelEstimate } from '@/lib/types';
import { TravelBreakdown } from '@/components/hackathons/travel-breakdown';
import { CostSummary } from '@/components/hackathons/cost-summary';

export default function HackathonDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [hackathon, setHackathon] = useState<Hackathon | null>(null);
  const [estimates, setEstimates] = useState<TravelEstimate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      // Fetch hackathon
      const res = await fetch(`/api/hackathons`);
      const hackathons: Hackathon[] = await res.json();
      const h = hackathons.find(h => h.id === id);
      setHackathon(h ?? null);

      if (h) {
        // Fetch or generate travel estimates
        const travelRes = await fetch('/api/travel/estimate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            hackathonId: h.id,
            city: h.city,
            lat: h.latitude || undefined,
            lng: h.longitude || undefined,
          }),
        });
        const travelData = await travelRes.json();
        setEstimates(travelData.estimates || []);
      }

      setLoading(false);
    }
    load();
  }, [id]);

  async function handleBookmark() {
    if (!hackathon) return;
    const res = await fetch('/api/hackathons', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: hackathon.id }),
    });
    const updated = await res.json();
    setHackathon(updated);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-muted">Loading...</div>
      </div>
    );
  }

  if (!hackathon) {
    return (
      <div className="text-center py-20">
        <p className="text-muted text-lg">Hackathon not found</p>
        <Link href="/hackathons" className="text-accent text-sm mt-2 inline-block">
          Back to hackathons
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/hackathons"
            className="p-2 rounded-lg hover:bg-card-border/30 transition-colors"
          >
            <ArrowLeft size={20} className="text-muted" />
          </Link>
          <div>
            <h2 className="text-2xl font-bold">{hackathon.name}</h2>
            <p className="text-sm text-muted">{hackathon.source}</p>
          </div>
        </div>
        <button
          onClick={handleBookmark}
          className="flex items-center gap-2 px-4 py-2 bg-card border border-card-border rounded-lg hover:border-accent-dim/30 transition-colors"
        >
          <Bookmark
            size={16}
            className={hackathon.isBookmarked ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}
          />
          {hackathon.isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
      </div>

      {hackathon.description && (
        <div className="bg-card border border-card-border rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-sm text-muted leading-relaxed">{hackathon.description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TravelBreakdown estimates={estimates} />
        </div>
        <div>
          <CostSummary hackathon={hackathon} />
        </div>
      </div>
    </div>
  );
}
