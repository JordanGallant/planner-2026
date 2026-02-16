'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Bookmark, ExternalLink, RefreshCw } from 'lucide-react';
import type { Project, BomItem } from '@/lib/types';
import { BomTable } from '@/components/projects/bom-table';
import { SupplierLinks } from '@/components/projects/supplier-links';
import { PROJECT_CATEGORIES } from '@/lib/constants';

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [bomItems, setBomItems] = useState<BomItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [extracting, setExtracting] = useState(false);

  useEffect(() => {
    async function load() {
      const [projectsRes, bomRes] = await Promise.all([
        fetch(`/api/projects`),
        fetch(`/api/projects/${id}/bom`),
      ]);
      const projects: Project[] = await projectsRes.json();
      const p = projects.find(p => p.id === id);
      setProject(p ?? null);

      if (bomRes.ok) {
        const bomData: BomItem[] = await bomRes.json();
        setBomItems(bomData);
      }

      setLoading(false);
    }
    load();
  }, [id]);

  async function handleBookmark() {
    if (!project) return;
    const res = await fetch('/api/projects', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: project.id }),
    });
    const updated = await res.json();
    setProject(updated);
  }

  async function handleExtractBom() {
    if (!project) return;
    setExtracting(true);
    try {
      const res = await fetch(`/api/projects/${project.id}/bom`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = await res.json();
        setBomItems(data.bomItems || []);
        if (data.project) setProject(data.project);
      }
    } catch {
      // BOM extraction failed
    } finally {
      setExtracting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-muted">Loading...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-20">
        <p className="text-muted text-lg">Project not found</p>
        <Link href="/projects" className="text-accent text-sm mt-2 inline-block">
          Back to projects
        </Link>
      </div>
    );
  }

  const categoryConfig = PROJECT_CATEGORIES.find(c => c.value === project.category);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="p-2 rounded-lg hover:bg-card-border/30 transition-colors"
          >
            <ArrowLeft size={20} className="text-muted" />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`text-xs font-medium ${categoryConfig?.color ?? 'text-muted'}`}>
                {categoryConfig?.label ?? project.category}
              </span>
              <span className="text-xs text-muted">via {project.source}</span>
            </div>
            <h2 className="text-2xl font-bold">{project.title}</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExtractBom}
            disabled={extracting}
            className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent-dim/30 text-accent text-sm rounded-lg hover:bg-accent/20 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={extracting ? 'animate-spin' : ''} />
            {extracting ? 'Extracting...' : 'Extract BOM'}
          </button>
          <button
            onClick={handleBookmark}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-card-border rounded-lg hover:border-accent-dim/30 transition-colors"
          >
            <Bookmark
              size={16}
              className={project.isBookmarked ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}
            />
            {project.isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
      </div>

      {project.description && (
        <div className="bg-card border border-card-border rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-sm text-muted leading-relaxed">{project.description}</p>
        </div>
      )}

      <div className="flex gap-2 mb-6">
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-4 py-2 text-sm bg-accent/10 border border-accent-dim/30 rounded-lg text-accent hover:bg-accent/20 transition-colors"
        >
          View on {project.source} <ExternalLink size={14} />
        </a>
      </div>

      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-card-border text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BomTable items={bomItems} />
        </div>
        <div>
          <SupplierLinks />
        </div>
      </div>
    </div>
  );
}
