'use client';

import { Search } from 'lucide-react';
import { EUROPEAN_COUNTRIES } from '@/lib/constants';

interface HackathonFiltersProps {
  search: string;
  country: string;
  maxCost: string;
  accommodationOnly: boolean;
  bookmarkedOnly: boolean;
  onSearchChange: (v: string) => void;
  onCountryChange: (v: string) => void;
  onMaxCostChange: (v: string) => void;
  onAccommodationOnlyChange: (v: boolean) => void;
  onBookmarkedOnlyChange: (v: boolean) => void;
}

export function HackathonFilters({
  search,
  country,
  maxCost,
  accommodationOnly,
  bookmarkedOnly,
  onSearchChange,
  onCountryChange,
  onMaxCostChange,
  onAccommodationOnlyChange,
  onBookmarkedOnlyChange,
}: HackathonFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search hackathons..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 pr-4 py-2 bg-card border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent-dim"
        />
      </div>

      <select
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        className="px-3 py-2 bg-card border border-card-border rounded-lg text-sm text-foreground focus:outline-none focus:border-accent-dim"
      >
        <option value="">All countries</option>
        {EUROPEAN_COUNTRIES.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={maxCost}
        onChange={(e) => onMaxCostChange(e.target.value)}
        className="px-3 py-2 bg-card border border-card-border rounded-lg text-sm text-foreground focus:outline-none focus:border-accent-dim"
      >
        <option value="">Any cost</option>
        <option value="50">Under €50</option>
        <option value="100">Under €100</option>
        <option value="200">Under €200</option>
        <option value="500">Under €500</option>
      </select>

      <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
        <input
          type="checkbox"
          checked={accommodationOnly}
          onChange={(e) => onAccommodationOnlyChange(e.target.checked)}
          className="rounded border-card-border accent-accent"
        />
        Free stay only
      </label>

      <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
        <input
          type="checkbox"
          checked={bookmarkedOnly}
          onChange={(e) => onBookmarkedOnlyChange(e.target.checked)}
          className="rounded border-card-border accent-accent"
        />
        Bookmarked
      </label>
    </div>
  );
}
