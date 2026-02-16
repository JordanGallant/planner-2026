'use client';

import { RefreshCw } from 'lucide-react';
import { useState } from 'react';

export function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
    </header>
  );
}

export function ScrapeButton({
  endpoint,
  label,
  onComplete,
}: {
  endpoint: string;
  label: string;
  onComplete?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function handleScrape() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(endpoint, { method: 'POST' });
      const data = await res.json();
      setResult(`Found ${data.count ?? 0} items`);
      onComplete?.();
    } catch {
      setResult('Scrape failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleScrape}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent-dim/30 text-accent text-sm rounded-lg hover:bg-accent/20 transition-colors disabled:opacity-50"
      >
        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        {loading ? 'Scraping...' : label}
      </button>
      {result && <span className="text-xs text-muted">{result}</span>}
    </div>
  );
}
