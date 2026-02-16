'use client';

import Link from 'next/link';
import { MapPin, Calendar, Train, Bus, Plane, Bookmark, Bed } from 'lucide-react';
import type { Hackathon } from '@/lib/types';
import { formatDateRange, formatEur } from '@/lib/utils';

const TRAVEL_ICONS = {
  bus: Bus,
  train: Train,
  flight: Plane,
};

export function HackathonCard({
  hackathon,
  onBookmark,
}: {
  hackathon: Hackathon;
  onBookmark?: (id: string) => void;
}) {
  const TravelIcon = hackathon.cheapestTravelMode
    ? TRAVEL_ICONS[hackathon.cheapestTravelMode]
    : null;

  return (
    <Link
      href={`/hackathons/${hackathon.id}`}
      className="block bg-card border border-card-border rounded-xl p-5 card-glow transition-all hover:border-accent-dim/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{hackathon.name}</h3>
          <div className="flex items-center gap-3 mt-2 text-sm text-muted">
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {hackathon.city}, {hackathon.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {formatDateRange(hackathon.dateStart, hackathon.dateEnd)}
            </span>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onBookmark?.(hackathon.id);
          }}
          className="p-1.5 rounded-lg hover:bg-card-border/50 transition-colors"
        >
          <Bookmark
            size={18}
            className={hackathon.isBookmarked ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}
          />
        </button>
      </div>

      {hackathon.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {hackathon.topics.slice(0, 4).map(topic => (
            <span
              key={topic}
              className="px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent border border-accent-dim/20"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-card-border">
        <div className="flex items-center gap-3">
          {TravelIcon && (
            <span className="flex items-center gap-1 text-sm text-muted">
              <TravelIcon size={14} />
              {formatEur(hackathon.travelEstimateEur)}
            </span>
          )}
          {hackathon.accommodationProvided === 'yes' && (
            <span className="flex items-center gap-1 text-xs text-success">
              <Bed size={14} />
              Free stay
            </span>
          )}
        </div>
        <span className="text-xs px-2 py-1 rounded bg-card-border text-muted">
          {hackathon.source}
        </span>
      </div>
    </Link>
  );
}
