'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, MapPin, Cpu, Bookmark } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/hackathons', label: 'Hackathons', icon: MapPin },
  { href: '/projects', label: 'Projects', icon: Cpu },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-56 bg-card border-r border-card-border flex flex-col z-40">
      <div className="p-5 border-b border-card-border">
        <h1 className="text-lg font-bold text-accent tracking-wide">
          2026 Planner
        </h1>
        <p className="text-xs text-muted mt-0.5">Hackathons & Projects</p>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-accent-glow text-accent border border-accent-dim/30'
                  : 'text-muted hover:text-foreground hover:bg-card-border/30'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-card-border">
        <Link
          href="/hackathons?bookmarkedOnly=true"
          className="flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors"
        >
          <Bookmark size={14} />
          Bookmarked items
        </Link>
      </div>
    </aside>
  );
}
