'use client';

import { useEffect, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Header, ScrapeButton } from '@/components/layout/header';
import { ProjectCard } from '@/components/projects/project-card';
import { ProjectFilters } from '@/components/projects/project-filters';
import { AddProjectModal } from '@/components/projects/add-project-modal';
import type { Project } from '@/lib/types';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (bookmarkedOnly) params.set('bookmarkedOnly', 'true');

    const res = await fetch(`/api/projects?${params}`);
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }, [search, category, bookmarkedOnly]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  async function handleBookmark(id: string) {
    await fetch('/api/projects', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchProjects();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Header title="Projects" />
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent-dim/30 text-accent text-sm rounded-lg hover:bg-accent/20 transition-colors"
          >
            <Plus size={14} />
            Add Project
          </button>
          <ScrapeButton
            endpoint="/api/scrape/projects"
            label="Refresh Projects"
            onComplete={fetchProjects}
          />
        </div>
      </div>

      <AddProjectModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onCreated={fetchProjects}
      />

      <div className="mb-6">
        <ProjectFilters
          search={search}
          category={category}
          bookmarkedOnly={bookmarkedOnly}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onBookmarkedOnlyChange={setBookmarkedOnly}
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-pulse text-muted">Loading projects...</div>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted text-lg">No projects found</p>
          <p className="text-muted text-sm mt-2">
            Click &quot;Refresh Projects&quot; to scrape for new projects
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} onBookmark={handleBookmark} />
          ))}
        </div>
      )}
    </div>
  );
}
