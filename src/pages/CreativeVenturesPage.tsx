import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Clapperboard, Film, Handshake, Sparkles } from 'lucide-react';
import { filmConceptsData, venturesData } from '../data/ventures';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';

export const CreativeVenturesPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Ventures Overview */}
      <section>
        <SectionHeader
          index="04"
          eyebrow="Film, Entertainment & Entrepreneurship"
          title="Creative Production & Entertainment Ventures"
          subtitle="Building creative organizations with clear stage transparency—distinguishing active production development from long-term ecosystem vision."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {venturesData.map((venture) => (
            <article
              key={venture.id}
              className="rounded-2xl border border-zinc-800 bg-[#121215] p-7 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
                      {venture.role}
                    </p>
                    <h3 className="font-editorial text-3xl font-bold text-white mt-1">
                      {venture.name}
                    </h3>
                  </div>
                  <StatusBadge label={venture.stage} />
                </div>

                {venture.motto && (
                  <p className="rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2.5 text-sm italic text-[#F0D58C]">
                    “{venture.motto}”
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {venture.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-zinc-700 bg-[#0A0A0B] px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Mission
                    </p>
                    <p className="text-zinc-200 mt-1 leading-relaxed">{venture.mission}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Vision
                    </p>
                    <p className="text-zinc-300 mt-1 leading-relaxed">{venture.vision}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#F0D58C] mb-2">
                      Current Activities
                    </p>
                    <ul className="space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                      {venture.currentActivities.map((act) => (
                        <li key={act}>• {act}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-2">
                      Projects in Development
                    </p>
                    <ul className="space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                      {venture.projectsInDevelopment.map((proj) => (
                        <li key={proj}>• {proj}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-zinc-800 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Handshake className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Collaboration Opportunities
                </p>
                <div className="flex flex-wrap gap-2">
                  {venture.collaborationOpportunities.map((opp) => (
                    <span
                      key={opp}
                      className="text-xs text-zinc-300 bg-[#0A0A0B] border border-zinc-800 rounded px-2.5 py-1"
                    >
                      {opp}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Screenwriting & Film Concepts */}
      <section>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <Clapperboard className="h-4 w-4" />
          Screenwriting & Production Slate
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-8">
          Film Concepts & Visual Storytelling
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filmConceptsData.map((concept) => (
            <div
              key={concept.title}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Film className="h-5 w-5 text-[#D4AF37]" />
                  <StatusBadge label={concept.status} />
                </div>
                <p className="text-xs font-mono text-[#F0D58C] mb-1">{concept.format}</p>
                <h3 className="font-editorial text-xl font-semibold text-white">
                  {concept.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  {concept.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery & Media Appearances */}
      <section className="space-y-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
          <Camera className="h-4 w-4" />
          Portfolio Gallery & Media
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {profileData.galleryPhotos.slice(0, 4).map((photo) => (
            <div
              key={photo.src}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121215]"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-dashed border-zinc-700 bg-[#121215]/70 p-7 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F0D58C]">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            Media Appearances Slot
          </div>
          <h3 className="font-editorial text-2xl font-semibold text-white">
            Interviews, Podcasts & Press
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            [Placeholder: Add links to author interviews, campus spotlights, podcasts, and written
            features as they are published.]
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D58C] hover:text-white"
            >
              Invite Frankline for an interview or panel
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
