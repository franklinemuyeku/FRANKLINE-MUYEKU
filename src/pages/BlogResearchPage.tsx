import React, { useState } from 'react';
import { BookOpen, Compass, FlaskConical, Library, Sparkles } from 'lucide-react';
import {
  blogArticlesData,
  currentlyExploringData,
  researchInterestsData,
  resourcesData,
  type BlogArticle,
} from '../data/research';
import { SectionHeader } from '../components/SectionHeader';

const CATEGORIES: Array<'All' | BlogArticle['category']> = [
  'All',
  'Data & AI',
  'Software Engineering',
  'Cybersecurity',
  'Creativity & Entrepreneurship',
];

export const BlogResearchPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');

  const visibleArticles =
    selectedCategory === 'All'
      ? blogArticlesData
      : blogArticlesData.filter((a) => a.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Research Interests */}
      <section>
        <SectionHeader
          index="06"
          eyebrow="Blog & Research"
          title="Research Questions, Essays & Study Notes"
          subtitle="Exploring artificial intelligence, data science, network security, and the craft of creative technology."
        />

        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-5">
          <FlaskConical className="h-4 w-4" />
          Core Research Interests
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {researchInterestsData.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 space-y-4"
            >
              <h3 className="font-editorial text-xl font-semibold text-white">{area.title}</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{area.focus}</p>
              <div className="pt-3 border-t border-zinc-800 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#D4AF37]">
                  Guiding Questions
                </p>
                <ul className="space-y-1.5 text-xs text-zinc-400 leading-relaxed">
                  {area.questions.map((q) => (
                    <li key={q}>• {q}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog / Journal */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-2">
              <BookOpen className="h-4 w-4" />
              Journal & Articles
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-white">
              Writing on Systems & Ideas
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                    : 'border border-zinc-700 bg-[#121215] text-zinc-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-[#121215] p-8 text-center text-sm text-zinc-400">
            No published drafts in this category yet — add new entries in{' '}
            <code className="font-mono text-zinc-200">src/data/research.ts</code>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-3">
                    <span className="text-[#F0D58C]">{article.category}</span>
                    <span className="text-zinc-500">{article.readTime}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-white leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{article.excerpt}</p>
                </div>
                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>{article.date}</span>
                  {article.isDraftPlaceholder && (
                    <span className="text-amber-300/90">Editable Draft</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Currently Exploring + Resources */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <Compass className="h-4 w-4" />
            Currently Exploring
          </div>
          <h3 className="font-editorial text-2xl font-semibold text-white">
            Active Learning Radar
          </h3>
          <ul className="space-y-3 text-sm text-zinc-300">
            {currentlyExploringData.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F0D58C]">
            <Library className="h-4 w-4 text-[#D4AF37]" />
            Selected Resources
          </div>
          <h3 className="font-editorial text-2xl font-semibold text-white">
            Study Materials & Contributions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {resourcesData.map((res) => (
              <div
                key={res.title}
                className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4 space-y-2"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                  {res.type}
                </span>
                <h4 className="font-sans text-sm font-semibold text-white">{res.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{res.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
