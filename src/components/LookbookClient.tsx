'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDown, AlertCircle } from 'lucide-react';
import {
  DAYS,
  GAPS,
  HERO_LOOK_NUMBERS,
  LOOKS,
  padLook,
} from '@/data/lookbook';
import { DayNav } from './DayNav';
import { LookBoard } from './LookBoard';
import { LookCard } from './LookCard';
import { PackingSection } from './PackingSection';
import { PieceModal } from './PieceModal';

const HERO_BG_INDICES = [2, 0, 3, 1];
const STORAGE_KEY = 'looks-v2';
const SAVED_EVENT = 'looks-v2-change';
const EMPTY_SAVED_RAW = '[]';

function subscribeSaved(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(SAVED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(SAVED_EVENT, callback);
  };
}

function getSavedSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_SAVED_RAW;
  } catch {
    return EMPTY_SAVED_RAW;
  }
}

function parseSavedSet(raw: string): Set<number> {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((n): n is number => typeof n === 'number'));
    }
  } catch {
    // Ignore parse error
  }
  return new Set();
}

export function LookbookClient() {
  const savedRaw = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    () => EMPTY_SAVED_RAW
  );
  const savedLooks = parseSavedSet(savedRaw);
  const [selectedPiece, setSelectedPiece] = useState<string | null>(null);

  const toggleSave = useCallback(
    (lookNumber: number) => {
      const next = new Set(parseSavedSet(getSavedSnapshot()));
      if (next.has(lookNumber)) {
        next.delete(lookNumber);
      } else {
        next.add(lookNumber);
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
        window.dispatchEvent(new Event(SAVED_EVENT));
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const clearSaved = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(SAVED_EVENT));
    } catch {
      // Ignore
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        {/* Editorial Hero */}
        <header className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--soft)]">
                30 Dec 2026 – 10 Jan 2027 · Sri Lanka
              </p>
              <h1 className="mt-2 text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
                Divya in Sri&nbsp;Lanka
              </h1>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end md:text-right">
              <p className="text-sm text-[var(--soft)]">
                28 looks · 12 days · 61 wardrobe pieces
              </p>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[var(--soft)]">
                  Tap any piece to inspect
                </span>
                <a
                  href="#day-1"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
                >
                  Start Day 1
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* 4-Card Hero Collage */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {HERO_LOOK_NUMBERS.map((lookNum, idx) => {
              const look = LOOKS[lookNum - 1];
              return (
                <motion.a
                  key={lookNum}
                  href={`#look-${padLook(lookNum)}`}
                  aria-label={`Jump to Look ${padLook(lookNum)} – ${look.v}`}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 * idx + 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group block"
                >
                  <LookBoard
                    look={look}
                    bgIndex={HERO_BG_INDICES[idx]}
                    interactive={false}
                  />
                  <div className="mt-2 flex items-baseline justify-between text-xs">
                    <span className="font-medium group-hover:text-[var(--accent)] transition-colors">
                      Look {padLook(lookNum)}
                    </span>
                    <span className="text-[var(--soft)] truncate ml-2">{look.v}</span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </header>

        {/* Sticky Scroll-Spy Day Navigator */}
        <DayNav savedCount={savedLooks.size} />

        {/* Day-by-Day Editorial Sections */}
        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          {DAYS.map((dayInfo) => {
            const dayLooks = LOOKS.filter((l) => l.d === dayInfo.day);
            const gridCols =
              dayLooks.length === 1
                ? 'grid-cols-1 max-w-md'
                : dayLooks.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

            return (
              <section
                key={dayInfo.day}
                id={`day-${dayInfo.day}`}
                data-nav-section
                className="scroll-mt-20 border-b border-[var(--line)] py-14 first:pt-12 last:border-b-0"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4 }}
                  className="mb-8 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between"
                >
                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      Day {dayInfo.day}
                    </h2>
                    <p className="text-sm font-medium text-[var(--ink)]">
                      {dayInfo.date}, {dayInfo.place}
                    </p>
                    <p className="text-sm text-[var(--soft)]">{dayInfo.plan}</p>
                  </div>

                  {dayInfo.dressRule && (
                    <p className="inline-flex items-start gap-2 rounded-sm border border-[var(--accent)]/30 bg-[var(--accent)]/5 px-3 py-2 text-xs font-medium text-[var(--accent)] md:max-w-md">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{dayInfo.dressRule}</span>
                    </p>
                  )}
                </motion.div>

                <div className={`grid gap-8 ${gridCols}`}>
                  {dayLooks.map((look) => (
                    <LookCard
                      key={look.n}
                      look={look}
                      isSaved={savedLooks.has(look.n)}
                      onToggleSave={toggleSave}
                      onSelectPiece={setSelectedPiece}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Dynamic Packing List */}
          <PackingSection
            savedLookNumbers={savedLooks}
            onSelectPiece={setSelectedPiece}
            onClearSaved={clearSaved}
          />

          {/* Still to get / Gaps */}
          <section
            id="gaps"
            data-nav-section
            className="scroll-mt-20 border-t border-[var(--line)] py-16"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--soft)]">
              Missing Items
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              Still to get
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GAPS.map((gap) => (
                <div
                  key={gap.item}
                  className="rounded-sm border border-[var(--line)] bg-[var(--surface)] p-4"
                >
                  <p className="text-sm font-medium">{gap.item}</p>
                  <p className="mt-1 text-xs text-[var(--soft)]">{gap.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Image Generation Guide */}
          <section
            id="prompts"
            data-nav-section
            className="scroll-mt-20 border-t border-[var(--line)] py-16"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--soft)]">
              AI Try-On Workflow
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              See them on Divya
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'Tap “Copy prompt” on any look above.',
                'Paste it into your image generation tool.',
                'Attach her two green tee reference photos, plus a screenshot of that look’s board.',
                'Swim looks generate clothes-only flat lays. Settings are generic, not named venues.',
              ].map((step, i) => (
                <li
                  key={i}
                  className="rounded-sm border border-[var(--line)] bg-[var(--surface)] p-4"
                >
                  <span className="font-mono text-xs text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--soft)]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-[var(--line)] py-10 text-xs text-[var(--soft)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>
              Dress notes:{' '}
              <a
                href="https://www.therooftopguide.com/rooftop-bars-in-colombo/sky-lounge-at-the-kingsbury-hotel"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Sky Lounge
              </a>{' '}
              lists smart casual,{' '}
              <a
                href="https://www.therooftopguide.com/rooftop-bars-in-colombo/on14-rooftop-bar-and-lounge"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-[var(--ink)]"
              >
                ON14
              </a>{' '}
              casual.{' '}
              <a
                href="https://www.bluelankatours.com/blog/red-mosque-colombo"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Red Mosque
              </a>{' '}
              requires full sleeves, full length &amp; covered hair.
            </p>
            <p className="font-mono">Divya in Sri Lanka · Lookbook v2</p>
          </div>
        </footer>

        <PieceModal
          pieceId={selectedPiece}
          onClose={() => setSelectedPiece(null)}
        />
      </div>
    </MotionConfig>
  );
}
