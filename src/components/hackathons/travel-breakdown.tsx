'use client';

import { Bus, Train, Plane, ExternalLink, Clock, DollarSign } from 'lucide-react';
import type { TravelEstimate } from '@/lib/types';
import { formatEur } from '@/lib/utils';

const MODE_CONFIG = {
  bus: { icon: Bus, label: 'Bus', color: 'text-green-400' },
  train: { icon: Train, label: 'Train', color: 'text-blue-400' },
  budget_flight: { icon: Plane, label: 'Budget Flight', color: 'text-purple-400' },
};

export function TravelBreakdown({ estimates }: { estimates: TravelEstimate[] }) {
  if (estimates.length === 0) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-3">Travel from Utrecht</h3>
        <p className="text-muted text-sm">No travel estimates available for this city.</p>
      </div>
    );
  }

  const cheapest = estimates.reduce((min, e) =>
    e.estimatedPriceEur < min.estimatedPriceEur ? e : min
  );

  return (
    <div className="bg-card border border-card-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Travel from Utrecht</h3>
      <div className="space-y-3">
        {estimates.map((est) => {
          const config = MODE_CONFIG[est.mode];
          const Icon = config.icon;
          const isCheapest = est === cheapest;

          return (
            <div
              key={est.mode}
              className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                isCheapest
                  ? 'border-accent-dim/50 bg-accent-glow'
                  : 'border-card-border hover:border-card-border/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className={config.color} />
                <div>
                  <p className="font-medium text-sm">
                    {config.label}
                    {isCheapest && (
                      <span className="ml-2 text-xs text-accent">Cheapest</span>
                    )}
                  </p>
                  <p className="text-xs text-muted">{est.provider}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-sm text-muted">
                  <Clock size={14} />
                  {est.estimatedDurationHours}h
                </span>
                <span className="flex items-center gap-1 text-sm font-medium">
                  <DollarSign size={14} />
                  {formatEur(est.estimatedPriceEur)}
                </span>
                <a
                  href={est.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1.5 text-xs bg-accent/10 text-accent border border-accent-dim/30 rounded-lg hover:bg-accent/20 transition-colors"
                >
                  Book <ExternalLink size={12} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
