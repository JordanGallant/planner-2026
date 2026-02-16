'use client';

import Link from 'next/link';
import { Bookmark, ExternalLink } from 'lucide-react';
import type { Project } from '@/lib/types';
import { formatEur } from '@/lib/utils';
import { PROJECT_CATEGORIES } from '@/lib/constants';

export function ProjectCard({
  project,
  onBookmark,
}: {
  project: Project;
  onBookmark?: (id: string) => void;
}) {
  const categoryConfig = PROJECT_CATEGORIES.find(c => c.value === project.category);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="block bg-card border border-card-border rounded-xl p-5 card-glow transition-all hover:border-accent-dim/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-medium ${categoryConfig?.color ?? 'text-muted'}`}>
              {categoryConfig?.label ?? project.category}
            </span>
            <span className="text-xs text-muted">via {project.source}</span>
          </div>
          <h3 className="font-semibold text-foreground truncate">{project.title}</h3>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onBookmark?.(project.id);
          }}
          className="p-1.5 rounded-lg hover:bg-card-border/50 transition-colors"
        >
          <Bookmark
            size={18}
            className={project.isBookmarked ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}
          />
        </button>
      </div>

      {project.description && (
        <p className="text-sm text-muted mt-2 line-clamp-2">{project.description}</p>
      )}

      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tags.slice(0, 4).map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-card-border text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-card-border">
        <div className="flex items-center gap-3">
          {project.hasBom && (
            <span className="text-xs text-success">Has BOM</span>
          )}
          {project.estimatedBomCostEur !== null && (
            <span className="text-xs text-muted">
              BOM: {formatEur(project.estimatedBomCostEur)}
            </span>
          )}
        </div>
        <span className="flex items-center gap-1 text-xs text-accent">
          View <ExternalLink size={12} />
        </span>
      </div>
    </Link>
  );
}
