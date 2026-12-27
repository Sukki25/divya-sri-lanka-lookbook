'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Check, ChevronDown, Copy, Sparkles } from 'lucide-react';
import { Look, PIECES, buildPrompt, padLook } from '@/data/lookbook';
import { LookBoard } from './LookBoard';

interface LookCardProps {
  look: Look;
  isSaved: boolean;
  onToggleSave: (lookNumber: number) => void;
  onSelectPiece: (pieceId: string) => void;
}

export function LookCard({
  look,
  isSaved,
  onToggleSave,
  onSelectPiece,
}: LookCardProps) {
  const [copied, setCopied] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);

  const promptText = buildPrompt(look);

  async function handleCopyPrompt() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setPromptOpen(true);
    }
  }

  const renderPieceLinks = (ids: string[]) =>
    ids.map((id, idx) => (
      <span key={`${id}-${idx}`}>
        {idx > 0 && ', '}
        <button
          type="button"
          onClick={() => onSelectPiece(id)}
          className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer text-left"
        >
          {PIECES[id]?.name ?? id}
        </button>
      </span>
    ));

  const outfitIds = [...look.c, ...(look.under ? [look.under] : [])];

  return (
    <motion.article
      id={`look-${padLook(look.n)}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col scroll-mt-24"
    >
      <div className="relative">
        <LookBoard look={look} onSelectPiece={onSelectPiece} />
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
          {look.hero && (
            <span className="rounded-full bg-[var(--ink)]/85 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--bg)] backdrop-blur-sm">
              Hero
            </span>
          )}
          {look.swim && (
            <span className="rounded-full bg-[var(--surface)]/90 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm border border-[var(--line)]">
              Flat lay
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">
          Look {padLook(look.n)} – {look.v}
        </h3>
      </div>

      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--ink)]">
        <li>
          <span className="font-semibold text-[var(--ink)]">Outfit:</span>{' '}
          <span className="text-[var(--soft)]">{renderPieceLinks(outfitIds)}</span>
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Jewellery &amp; Accessories:</span>{' '}
          <span className="text-[var(--soft)]">{renderPieceLinks(look.j)}</span>
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Footwear:</span>{' '}
          <span className="text-[var(--soft)]">{renderPieceLinks([look.f])}</span>
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Bag:</span>{' '}
          <span className="text-[var(--soft)]">
            {look.b ? renderPieceLinks([look.b]) : 'None'}
          </span>
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Tip:</span>{' '}
          <span className="text-[var(--ink)]">{look.tip}</span>
        </li>
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyPrompt}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--ink)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy prompt
            </>
          )}
        </button>

        <motion.button
          type="button"
          onClick={() => onToggleSave(look.n)}
          aria-pressed={isSaved}
          aria-label={`Save look ${look.n}`}
          whileTap={{ scale: 0.94 }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            isSaved
              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
              : 'border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
          {isSaved ? 'Saved' : 'Save'}
        </motion.button>

        <button
          type="button"
          onClick={() => setPromptOpen((v) => !v)}
          aria-expanded={promptOpen}
          className="ml-auto inline-flex items-center gap-1 text-xs text-[var(--soft)] hover:text-[var(--ink)] transition-colors cursor-pointer"
        >
          <Sparkles className="h-3 w-3" />
          {look.swim ? 'Flat lay prompt' : 'Prompt on Divya'}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              promptOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {promptOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 rounded-sm border border-[var(--line)] bg-[var(--surface)] p-3 text-xs leading-relaxed text-[var(--soft)]"
        >
          {promptText}
        </motion.div>
      )}
    </motion.article>
  );
}
