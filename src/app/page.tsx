'use client';

import { useEffect, useState } from 'react';
import { Database } from 'lucide-react';
import { Header, ScrapeButton } from '@/components/layout/header';
import { StatsOverview } from '@/components/dashboard/stats-overview';
import { UpcomingHackathons } from '@/components/dashboard/upcoming-hackathons';
import type { Hackathon, Project } from '@/lib/types';

export default function DashboardPage() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<string | null>(null);

  async function fetchData() {
    setLoading(true);
    const [hRes, pRes] = await Promise.all([
      fetch('/api/hackathons'),
      fetch('/api/projects'),
    ]);
    setHackathons(await hRes.json());
    setProjects(await pRes.json());
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleSeed() {
    setSeeding(true);
    setSeedResult(null);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      setSeedResult(`Seeded ${data.hackathons} hackathons, ${data.projects} projects${data.errors.length > 0 ? ` (${data.errors.length} errors)` : ''}`);
      fetchData();
    } catch {
      setSeedResult('Seeding failed');
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Header title="Dashboard" />
        <div className="flex items-center gap-2">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm rounded-lg hover:bg-purple-500/20 transition-colors disabled:opacity-50"
          >
            <Database size={14} className={seeding ? 'animate-pulse' : ''} />
            {seeding ? 'Seeding...' : 'Seed Plan 2026'}
          </button>
          {seedResult && <span className="text-xs text-muted">{seedResult}</span>}
          <ScrapeButton
            endpoint="/api/scrape/hackathons"
            label="Scrape Hackathons"
            onComplete={fetchData}
          />
          <ScrapeButton
            endpoint="/api/scrape/projects"
            label="Scrape Projects"
            onComplete={fetchData}
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-pulse text-muted">Loading dashboard...</div>
        </div>
      ) : (
        <div className="space-y-6">
          <StatsOverview hackathons={hackathons} projects={projects} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <UpcomingHackathons hackathons={hackathons} />

            <div className="bg-card border border-card-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Projects</h3>
              {projects.length === 0 ? (
                <p className="text-muted text-sm">No projects found. Try scraping for new ones.</p>
              ) : (
                <div className="space-y-3">
                  {projects.slice(0, 5).map(p => (
                    <a
                      key={p.id}
                      href={`/projects/${p.id}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-card-border/30 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-sm">{p.title}</p>
                        <p className="text-xs text-muted">
                          {p.category} &middot; {p.source}
                        </p>
                      </div>
                      {p.estimatedBomCostEur !== null && (
                        <span className="text-xs text-accent">
                          BOM: &euro;{p.estimatedBomCostEur}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
