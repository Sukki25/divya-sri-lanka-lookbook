'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { LOOKS, PIECES, getLookPieces, padLook } from '@/data/lookbook';

interface PieceModalProps {
  pieceId: string | null;
  onClose: () => void;
}

export function PieceModal({ pieceId, onClose }: PieceModalProps) {
  useEffect(() => {
    if (!pieceId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pieceId, onClose]);

  const piece = pieceId ? PIECES[pieceId] : null;
  const matchingLooks = pieceId
    ? LOOKS.filter((look) => getLookPieces(look).includes(pieceId))
    : [];

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="piece-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close piece details"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--soft)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex aspect-square w-full items-center justify-center rounded-sm bg-[var(--bg)] p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/pieces/${piece.id}.webp`}
                alt={piece.name}
                className="max-h-full max-w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
              />
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--soft)]">
                {piece.label} in the wardrobe list
              </p>
              <h3 id="piece-modal-title" className="mt-1 text-xl font-semibold tracking-tight">
                {piece.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--soft)]">{piece.description}</p>

              <div className="mt-4 border-t border-[var(--line)] pt-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--soft)]">
                  Worn in
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {matchingLooks.map((look) => (
                    <a
                      key={look.n}
                      href={`#look-${padLook(look.n)}`}
                      onClick={onClose}
                      className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                    >
                      Look {padLook(look.n)} · {look.v}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
