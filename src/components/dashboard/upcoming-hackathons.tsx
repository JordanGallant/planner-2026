'use client';

import Link from 'next/link';
import type { Hackathon } from '@/lib/types';
import { formatDateRange, formatEur, daysUntil } from '@/lib/utils';

export function UpcomingHackathons({ hackathons }: { hackathons: Hackathon[] }) {
  const upcoming = hackathons
    .filter(h => daysUntil(h.dateStart) > 0)
    .sort((a, b) => new Date(a.dateStart).getTime() - new Date(b.dateStart).getTime())
    .slice(0, 5);

  if (upcoming.length === 0) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Upcoming Hackathons</h3>
        <p className="text-muted text-sm">No upcoming hackathons found. Try scraping for new ones.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-card-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Upcoming Hackathons</h3>
      <div className="space-y-3">
        {upcoming.map(h => (
          <Link
            key={h.id}
            href={`/hackathons/${h.id}`}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-card-border/30 transition-colors"
          >
            <div>
              <p className="font-medium text-sm">{h.name}</p>
              <p className="text-xs text-muted">
                {h.city}, {h.country} &middot; {formatDateRange(h.dateStart, h.dateEnd)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-accent">
                {formatEur(h.totalEstimatedCostEur)}
              </p>
              <p className="text-xs text-muted">
                in {daysUntil(h.dateStart)} days
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
