import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Compass, GraduationCap, Lightbulb, Quote, User } from 'lucide-react';
import { profileData } from '../data/profile';
import { educationData, journeyTimelineData } from '../data/education';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Page Intro + Personal Background */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="The Story Behind the Work"
            subtitle="Technologist, Data Science undergraduate, published author, and creative entrepreneur from Kenya."
          />

          <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
              <User className="h-4 w-4" />
              1 · Personal Background
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-800 py-4 text-sm">
              <div>
                <p className="text-xs text-zinc-400">Full Name</p>
                <p className="font-semibold text-white">{profileData.fullName}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Nationality & Origin</p>
                <p className="font-semibold text-white">{profileData.nationality} · Kenya</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Base</p>
                <p className="font-semibold text-white">{profileData.location}</p>
              </div>
            </div>

            <p className="text-zinc-300 leading-relaxed">{profileData.personalBackground.summary}</p>
            <p className="text-sm text-amber-200/85 bg-amber-500/10 border border-amber-400/25 rounded-lg p-3.5">
              {profileData.personalBackground.earlyInterestsPrompt}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {profileData.personalBackground.influences}
            </p>
          </div>
        </div>

        {/* Portrait & Philosophy Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#121215] p-5">
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#0A0A0B]">
              <img
                src={profileData.secondaryPortraitPath}
                alt="Frankline Muyeku portrait"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>
            <p className="mt-3 text-xs text-zinc-400">{profileData.portraitCaption}</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#17140D] to-[#0B0B0D] p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
              <Quote className="h-4 w-4" />
              4 · Personal Philosophy
            </div>
            <blockquote className="font-editorial text-xl italic text-white leading-relaxed">
              “{profileData.philosophy}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 2 · Educational Journey Table */}
      <section>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-4">
          <GraduationCap className="h-4 w-4" />
          2 · Educational Journey
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-6">
          Academic Profile
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#121215]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#0B0B0D] text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <th className="py-4 px-6">Institution</th>
                  <th className="py-4 px-6">Level / Programme</th>
                  <th className="py-4 px-6">Details & Achievement</th>
                  <th className="py-4 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-sm">
                {educationData.map((item) => (
                  <tr key={item.institution} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="py-5 px-6 font-semibold text-white">{item.institution}</td>
                    <td className="py-5 px-6 text-zinc-200">
                      <p className="font-medium">{item.programme}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{item.level}</p>
                    </td>
                    <td className="py-5 px-6 text-zinc-300 max-w-md">{item.detail}</td>
                    <td className="py-5 px-6 whitespace-nowrap">
                      <StatusBadge label={item.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3 · Intellectual Interests */}
      <section>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-4">
          <Lightbulb className="h-4 w-4" />
          3 · Intellectual Interests
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-8">
          Disciplines I Actively Explore
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profileData.intellectualInterests.map((item) => (
            <div
              key={item.area}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-6 hover:border-[#D4AF37]/45 transition-colors"
            >
              <h3 className="font-sans text-base font-semibold text-white">{item.area}</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 · Future Aspirations & My Journey Timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-5 h-fit">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <Compass className="h-4 w-4" />
            5 · Future Aspirations
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
            Where I Am Working Towards
          </h2>
          <p className="text-sm text-zinc-400">
            Clearly framed as long-term ambitions rather than completed credentials:
          </p>
          <ul className="space-y-3 text-sm text-zinc-200">
            {profileData.futureAspirations.map((goal) => (
              <li key={goal} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F0D58C] hover:text-white"
            >
              Discuss collaboration or mentorship
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Chronological Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
              Chronological Record
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-1">
              My Journey Timeline
            </h2>
          </div>

          <div className="relative border-l border-zinc-700 pl-6 space-y-8">
            {journeyTimelineData.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#D4AF37] bg-[#050505]" />
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                    {item.phase}
                  </span>
                  <span className="text-xs text-zinc-500">·</span>
                  <span className="text-xs text-[#F0D58C]">{item.category}</span>
                </div>
                <h3 className="font-editorial text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Portrait Gallery */}
      <section className="border-t border-zinc-800/80 pt-16">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <Camera className="h-4 w-4" />
          Portrait Gallery
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-8">
          Selected Photographs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {profileData.galleryPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="rounded-xl border border-zinc-800 bg-[#121215] overflow-hidden hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="aspect-[3/4] bg-[#0A0A0B] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>
              <figcaption className="p-3.5">
                <p className="text-xs font-semibold text-white">{photo.title}</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
