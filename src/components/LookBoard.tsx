'use client';

import { motion } from 'framer-motion';
import {
  BOARD_BG_DARK,
  BOARD_BG_LIGHT,
  Look,
  PIECES,
  computeBoardLayout,
} from '@/data/lookbook';

interface LookBoardProps {
  look: Look;
  bgIndex?: number;
  interactive?: boolean;
  onSelectPiece?: (pieceId: string) => void;
  className?: string;
}

export function LookBoard({
  look,
  bgIndex,
  interactive = true,
  onSelectPiece,
  className = '',
}: LookBoardProps) {
  const placements = computeBoardLayout(look);
  const idx = bgIndex ?? (look.d - 1) % 4;
  const lightBg = BOARD_BG_LIGHT[idx];
  const darkBg = BOARD_BG_DARK[idx];

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[var(--line)] transition-colors ${className}`}
      style={
        {
          '--board-light': lightBg,
          '--board-dark': darkBg,
        } as React.CSSProperties
      }
    >
      <div className="absolute inset-0 bg-[var(--board-light)] dark:bg-[var(--board-dark)] transition-colors duration-300" />
      {placements.map((item) => {
        const piece = PIECES[item.id];
        const style: React.CSSProperties = {
          left: `${item.x}%`,
          top: `${item.y}%`,
          width: `${item.w}%`,
          height: `${item.h}%`,
          zIndex: item.z,
        };

        if (!interactive) {
          return (
            <span key={`${look.n}-${item.id}`} className="absolute block select-none" style={style}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/pieces/${item.id}.webp`}
                alt={piece?.name ?? ''}
                loading="lazy"
                className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)]"
              />
            </span>
          );
        }

        return (
          <motion.button
            key={`${look.n}-${item.id}`}
            type="button"
            onClick={() => onSelectPiece?.(item.id)}
            aria-label={`Inspect ${piece?.name ?? item.id}`}
            style={style}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="group/piece absolute block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/pieces/${item.id}.webp`}
              alt={piece?.name ?? ''}
              loading="lazy"
              className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)] transition-[filter] duration-200 group-hover/piece:drop-shadow-[0_12px_20px_rgba(0,0,0,0.22)]"
            />
          </motion.button>
        );
      })}
    </div>
  );
}
