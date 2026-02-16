'use client';

import { Search } from 'lucide-react';
import { PROJECT_CATEGORIES } from '@/lib/constants';

interface ProjectFiltersProps {
  search: string;
  category: string;
  bookmarkedOnly: boolean;
  onSearchChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  onBookmarkedOnlyChange: (v: boolean) => void;
}

export function ProjectFilters({
  search,
  category,
  bookmarkedOnly,
  onSearchChange,
  onCategoryChange,
  onBookmarkedOnlyChange,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 bg-card border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent-dim"
          />
        </div>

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

      <div className="flex gap-2">
        <button
          onClick={() => onCategoryChange('')}
          className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
            category === ''
              ? 'bg-accent/10 text-accent border border-accent-dim/30'
              : 'bg-card border border-card-border text-muted hover:text-foreground'
          }`}
        >
          All
        </button>
        {PROJECT_CATEGORIES.map(cat => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              category === cat.value
                ? 'bg-accent/10 text-accent border border-accent-dim/30'
                : 'bg-card border border-card-border text-muted hover:text-foreground'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
