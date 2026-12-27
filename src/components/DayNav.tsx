'use client';

import { useEffect, useRef, useState } from 'react';
import { DAYS } from '@/data/lookbook';
import { ThemeToggle } from './ThemeToggle';

interface DayNavProps {
  savedCount: number;
}

export function DayNav({ savedCount }: DayNavProps) {
  const [activeId, setActiveId] = useState<string>('day-1');
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section[data-nav-section]')
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeLink = rail.querySelector<HTMLAnchorElement>(`a[href="#${activeId}"]`);
    if (activeLink) {
      const targetLeft = activeLink.offsetLeft - 40;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeId]);

  const linkClass = (id: string) =>
    `shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
      activeId === id
        ? 'bg-[var(--ink)] text-[var(--bg)]'
        : 'text-[var(--soft)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
    }`;

  return (
    <nav
      aria-label="Days and sections"
      className="sticky top-0 z-40 border-y border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div
          ref={railRef}
          className="no-scrollbar flex items-center gap-1 overflow-x-auto"
        >
          {DAYS.map((d) => {
            const id = `day-${d.day}`;
            return (
              <a key={id} href={`#${id}`} className={linkClass(id)}>
                <span>Day {d.day}</span>
                {d.dressRule && (
                  <span
                    aria-label="Has dress rule"
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] align-middle"
                  />
                )}
              </a>
            );
          })}
          <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-[var(--line)]" />
          <a href="#packing" className={linkClass('packing')}>
            Pack{savedCount > 0 ? ` (${savedCount})` : ''}
          </a>
          <a href="#gaps" className={linkClass('gaps')}>
            Still to get
          </a>
          <a href="#prompts" className={linkClass('prompts')}>
            Prompts
          </a>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
