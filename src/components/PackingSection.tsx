'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  LOOKS,
  PIECES,
  PIECE_ORDER,
  PieceMeta,
  getLookPieces,
} from '@/data/lookbook';

interface PackingSectionProps {
  savedLookNumbers: Set<number>;
  onSelectPiece: (pieceId: string) => void;
  onClearSaved: () => void;
}

const CATEGORY_LABELS: { key: PieceMeta['category']; label: string }[] = [
  { key: 'clothes', label: 'Clothes' },
  { key: 'jewellery', label: 'Jewellery & Accessories' },
  { key: 'footwear', label: 'Footwear' },
  { key: 'bags', label: 'Bags' },
];

export function PackingSection({
  savedLookNumbers,
  onSelectPiece,
  onClearSaved,
}: PackingSectionProps) {
  const [copied, setCopied] = useState(false);

  const activeLooks =
    savedLookNumbers.size > 0
      ? LOOKS.filter((l) => savedLookNumbers.has(l.n))
      : LOOKS;

  const neededSet = new Set(activeLooks.flatMap(getLookPieces));
  const neededIds = PIECE_ORDER.filter((id) => neededSet.has(id));

  async function handleCopy() {
    const text = neededIds.map((id) => `[ ] ${PIECES[id].name}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <section
      id="packing"
      data-nav-section
      className="scroll-mt-20 border-t border-[var(--line)] py-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--soft)]">
            Checklist
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight">Pack</h2>
          <p className="mt-2 text-sm text-[var(--soft)]">
            {savedLookNumbers.size > 0
              ? `${neededIds.length} pieces for ${savedLookNumbers.size} saved ${
                  savedLookNumbers.size > 1 ? 'looks' : 'look'
                }. Saved on this device only.`
              : `${neededIds.length} pieces for all 28 looks. Save your favourites above to shorten the list.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {savedLookNumbers.size > 0 && (
            <button
              type="button"
              onClick={onClearSaved}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--soft)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show all 28
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied list
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy list
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {CATEGORY_LABELS.map(({ key, label }) => {
          const groupIds = neededIds.filter((id) => PIECES[id].category === key);
          if (!groupIds.length) return null;

          return (
            <div key={key}>
              <div className="mb-4 flex items-baseline justify-between border-b border-[var(--line)] pb-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--ink)]">
                  {label}
                </h3>
                <span className="font-mono text-xs text-[var(--soft)]">
                  {groupIds.length}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8">
                {groupIds.map((id) => {
                  const piece = PIECES[id];
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      onClick={() => onSelectPiece(id)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className="group flex flex-col items-center rounded-sm border border-[var(--line)] bg-[var(--surface)] p-2.5 text-center transition-colors hover:border-[var(--ink)] cursor-pointer"
                    >
                      <div className="flex aspect-square w-full items-center justify-center p-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/pieces/${id}.webp`}
                          alt={piece.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-2 line-clamp-2 text-[11px] leading-tight text-[var(--soft)] group-hover:text-[var(--ink)]">
                        {piece.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
