'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface AddHackathonModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function AddHackathonModal({ open, onClose, onCreated }: AddHackathonModalProps) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [description, setDescription] = useState('');
  const [topics, setTopics] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !country.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/hackathons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          city: city.trim(),
          country: country.trim(),
          dateStart: dateStart || undefined,
          dateEnd: dateEnd || undefined,
          description: description.trim() || undefined,
          topics: topics.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create hackathon');
      }

      setName('');
      setCity('');
      setCountry('');
      setDateStart('');
      setDateEnd('');
      setDescription('');
      setTopics('');
      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create hackathon');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-card border border-card-border rounded-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Add Hackathon</h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-card-border/30 transition-colors">
            <X size={18} className="text-muted" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. ETH Cannes"
              required
              disabled={loading}
              className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-muted mb-1">City *</label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                placeholder="e.g. Cannes"
                required
                disabled={loading}
                className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Country *</label>
              <input
                type="text"
                value={country}
                onChange={e => setCountry(e.target.value)}
                placeholder="e.g. France"
                required
                disabled={loading}
                className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-muted mb-1">Start Date</label>
              <input
                type="date"
                value={dateStart}
                onChange={e => setDateStart(e.target.value)}
                disabled={loading}
                className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">End Date</label>
              <input
                type="date"
                value={dateEnd}
                onChange={e => setDateEnd(e.target.value)}
                disabled={loading}
                className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief description of the hackathon..."
              rows={2}
              disabled={loading}
              className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Topics (comma-separated)</label>
            <input
              type="text"
              value={topics}
              onChange={e => setTopics(e.target.value)}
              placeholder="e.g. web3, blockchain, defi"
              disabled={loading}
              className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-accent-dim/50"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !name.trim() || !city.trim() || !country.trim()}
            className="w-full px-4 py-2 bg-accent/20 border border-accent-dim/30 text-accent text-sm rounded-lg hover:bg-accent/30 transition-colors disabled:opacity-50"
          >
            {loading ? 'Estimating travel...' : 'Create Hackathon'}
          </button>
        </form>
      </div>
    </div>
  );
}
