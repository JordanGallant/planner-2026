'use client';

import { MapPin, Cpu, Bookmark, DollarSign } from 'lucide-react';
import type { Hackathon, Project } from '@/lib/types';
import { formatEur } from '@/lib/utils';

interface StatsOverviewProps {
  hackathons: Hackathon[];
  projects: Project[];
}

export function StatsOverview({ hackathons, projects }: StatsOverviewProps) {
  const bookmarkedHackathons = hackathons.filter(h => h.isBookmarked).length;
  const bookmarkedProjects = projects.filter(p => p.isBookmarked).length;
  const withAccommodation = hackathons.filter(h => h.accommodationProvided === 'yes').length;
  const hackathonsWithCost = hackathons.filter(h => h.totalEstimatedCostEur !== null && h.totalEstimatedCostEur > 0);
  const avgCost = hackathonsWithCost.length > 0
    ? hackathonsWithCost.reduce((sum, h) => sum + (h.totalEstimatedCostEur ?? 0), 0) / hackathonsWithCost.length
    : 0;

  const stats = [
    { label: 'Hackathons', value: hackathons.length, icon: MapPin, color: 'text-accent' },
    { label: 'Projects', value: projects.length, icon: Cpu, color: 'text-purple-400' },
    { label: 'Bookmarked', value: bookmarkedHackathons + bookmarkedProjects, icon: Bookmark, color: 'text-yellow-400' },
    { label: 'Avg Travel Cost', value: formatEur(avgCost), icon: DollarSign, color: 'text-green-400' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-card border border-card-border rounded-xl p-5 card-glow transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted">{label}</span>
            <Icon size={18} className={color} />
          </div>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      ))}
    </div>
  );
}
