import React from 'react';
import type { BookWork } from '../data/publications';

const COVER_PALETTES: Record<BookWork['coverTone'], string> = {
  gold: 'from-[#1B160B] via-[#0B0B0D] to-[#261D09] border-[#D4AF37]/50',
  obsidian: 'from-[#141416] via-[#09090B] to-[#1C1810] border-[#D4AF37]/35',
  crimson: 'from-[#221014] via-[#0F0B0D] to-[#050505] border-rose-400/35',
  charcoal: 'from-[#1A1A1D] via-[#0C0C0E] to-[#141416] border-zinc-600/50',
};

export const BookCoverCard: React.FC<{ book: BookWork }> = ({ book }) => {
  if (book.coverImage) {
    return (
      <div className="relative w-full max-w-[220px] aspect-[2/3] rounded-r-xl rounded-l-sm border border-[#D4AF37]/45 bg-[#0B0B0D] shadow-2xl overflow-hidden group">
        <img
          src={book.coverImage}
          alt={`${book.title} cover`}
          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/60 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[2/3] w-full max-w-[220px] rounded-r-xl rounded-l-sm border bg-gradient-to-br p-5 flex flex-col justify-between shadow-2xl overflow-hidden ${COVER_PALETTES[book.coverTone]}`}
      aria-label={`Book cover illustration for ${book.title}`}
    >
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/60 to-transparent" />
      <div className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-widest text-zinc-400">
        {book.status === 'Published' ? 'Book One' : 'Draft'}
      </div>

      <div className="pl-2 pt-4">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#F0D58C] font-semibold">
          {book.seriesOrSubtitle}
        </p>
        <h4 className="mt-3 font-editorial text-xl font-bold text-white leading-snug">
          {book.title}
        </h4>
      </div>

      <div className="pl-2 border-t border-white/10 pt-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-300 font-medium">
          Frankline Muyeku
        </p>
        <p className="text-[10px] text-zinc-400 mt-0.5">{book.genre}</p>
      </div>
    </div>
  );
};
