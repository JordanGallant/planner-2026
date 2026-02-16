'use client';

import { Bed, MapPin, Calendar, ExternalLink } from 'lucide-react';
import type { Hackathon } from '@/lib/types';
import { formatDateRange, formatEur } from '@/lib/utils';

export function CostSummary({ hackathon }: { hackathon: Hackathon }) {
  return (
    <div className="bg-card border border-card-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Event Details</h3>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <MapPin size={16} className="text-accent mt-0.5" />
          <div>
            <p className="text-sm font-medium">{hackathon.city}, {hackathon.country}</p>
            {hackathon.latitude !== 0 && (
              <p className="text-xs text-muted">
                {hackathon.latitude.toFixed(2)}°N, {hackathon.longitude.toFixed(2)}°E
              </p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar size={16} className="text-accent mt-0.5" />
          <div>
            <p className="text-sm font-medium">
              {formatDateRange(hackathon.dateStart, hackathon.dateEnd)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Bed size={16} className="text-accent mt-0.5" />
          <div>
            <p className="text-sm font-medium">
              Accommodation:{' '}
              <span className={
                hackathon.accommodationProvided === 'yes'
                  ? 'text-success'
                  : hackathon.accommodationProvided === 'no'
                  ? 'text-danger'
                  : 'text-warning'
              }>
                {hackathon.accommodationProvided === 'yes'
                  ? 'Provided'
                  : hackathon.accommodationProvided === 'no'
                  ? 'Not included'
                  : 'Unknown'}
              </span>
            </p>
            {hackathon.accommodationNotes && (
              <p className="text-xs text-muted mt-1">{hackathon.accommodationNotes}</p>
            )}
          </div>
        </div>

        {hackathon.totalEstimatedCostEur !== null && (
          <div className="mt-4 pt-4 border-t border-card-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Estimated total cost</span>
              <span className="text-xl font-bold text-accent">
                {formatEur(hackathon.totalEstimatedCostEur)}
              </span>
            </div>
          </div>
        )}

        <div className="flex gap-2 mt-4">
          {hackathon.sourceUrl && (
            <a
              href={hackathon.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs bg-card-border rounded-lg text-foreground hover:bg-accent/10 hover:text-accent transition-colors"
            >
              View on {hackathon.source} <ExternalLink size={12} />
            </a>
          )}
          {hackathon.registrationUrl && (
            <a
              href={hackathon.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs bg-accent/10 border border-accent-dim/30 rounded-lg text-accent hover:bg-accent/20 transition-colors"
            >
              Register <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
