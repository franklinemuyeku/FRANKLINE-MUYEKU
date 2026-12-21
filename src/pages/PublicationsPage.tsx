import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookMarked, Feather, Quote } from 'lucide-react';
import { authorProfile, booksData, writingJournalData } from '../data/publications';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';
import { BookCoverCard } from '../components/BookCoverCard';

export const PublicationsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Author Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <SectionHeader
            index="03"
            eyebrow="Writing & Publications"
            title="Literary Works & Author Profile"
            subtitle={authorProfile.authorBio}
          />

          <div className="flex flex-wrap gap-2">
            {authorProfile.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-medium text-[#F0D58C]"
              >
                {genre}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={authorProfile.amazonStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
            >
              Visit Official Amazon Author Store
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/35 bg-[#121215] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <Quote className="h-4 w-4" />
            Writing Philosophy
          </div>
          <blockquote className="font-editorial text-lg italic text-white leading-relaxed">
            “{authorProfile.writingPhilosophy}”
          </blockquote>
          <div className="pt-3 border-t border-zinc-800 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Literary Interests
            </p>
            <ul className="space-y-1.5 text-sm text-zinc-300">
              {authorProfile.literaryInterests.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 rounded-full bg-[#D4AF37] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Books & Manuscripts Shelf */}
      <section className="space-y-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
          <BookMarked className="h-4 w-4" />
          Published Books & Works in Development
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {booksData.map((book) => (
            <article
              key={book.id}
              className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-center sm:items-start hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="shrink-0">
                <BookCoverCard book={book} />
              </div>

              <div className="flex-1 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#F0D58C]">{book.seriesOrSubtitle}</span>
                  <StatusBadge label={book.status} />
                </div>

                <h3 className="font-editorial text-2xl font-bold text-white">{book.title}</h3>
                <p className="text-xs text-zinc-400">
                  {book.genre} · <span className="font-mono">{book.isbn}</span>
                </p>

                <p className="text-sm text-zinc-300 leading-relaxed">{book.synopsis}</p>

                <div className="rounded-lg border border-zinc-800 bg-[#08080A] p-3 text-xs italic text-zinc-300">
                  {book.excerpt}
                </div>

                <div className="pt-2">
                  {book.purchaseUrl.startsWith('#') ? (
                    <Link
                      to={book.purchaseUrl === '#contact' ? '/contact' : '/publications'}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D58C] hover:text-white"
                    >
                      {book.purchaseLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={book.purchaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
                    >
                      {book.purchaseLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Writing Journal & Excerpts */}
      <section id="journal" className="border-t border-zinc-800/80 pt-16">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <Feather className="h-4 w-4" />
          Writing Journal
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-8">
          Essays, Reflections & Excerpts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {writingJournalData.map((piece) => (
            <div
              key={piece.id}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-3">
                  <span className="text-[#F0D58C]">{piece.kind}</span>
                  <span>{piece.readTime}</span>
                </div>
                <h3 className="font-editorial text-xl font-semibold text-white">{piece.title}</h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{piece.summary}</p>
              </div>
              <p className="text-xs font-mono text-zinc-500 pt-3 border-t border-zinc-800/80">
                {piece.date}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
