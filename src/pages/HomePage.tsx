import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  FileText,
  Film,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { booksData } from '../data/publications';
import { venturesData } from '../data/ventures';
import { journeyTimelineData } from '../data/education';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';
import { BookCoverCard } from '../components/BookCoverCard';

export const HomePage: React.FC = () => {
  const featuredBook = booksData[0];

  return (
    <div className="bg-executive-grid">
      {/* HERO — 10-Second Identity */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Identity & Intro */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#F0D58C]">
                  <MapPin className="h-3.5 w-3.5" />
                  {profileData.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                  BSc Data Science & Analytics · DeKUT
                </span>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4AF37] mb-2">
                  {profileData.brandTagline}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                  {profileData.fullName}
                </h1>
                <p className="mt-4 text-xl sm:text-2xl font-medium text-zinc-200 leading-snug">
                  {profileData.headline}
                </p>
                <p className="mt-1.5 text-sm font-mono uppercase tracking-[0.16em] text-[#F0D58C]">
                  {profileData.subHeadline}
                </p>
              </div>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                {profileData.shortIntro}
              </p>

              {/* Principal Areas of Interest */}
              <div className="flex flex-wrap gap-2 pt-1">
                {profileData.principalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-zinc-800 bg-[#121215] px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors shadow-lg shadow-[#D4AF37]/10"
                >
                  Contact Frankline
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/cv"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-[#121215] px-5 py-3 text-sm font-medium text-white hover:border-[#D4AF37]/60 transition-colors"
                >
                  <FileText className="h-4 w-4 text-[#D4AF37]" />
                  View / Download CV
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F0D58C] hover:text-white px-2 py-2"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
                <span className="font-mono uppercase tracking-wider text-zinc-500">Profiles:</span>
                {profileData.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 hover:text-[#F0D58C] transition-colors"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 text-[#D4AF37]/80" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Executive Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm rounded-2xl border border-[#D4AF37]/40 bg-[#121215] p-4 shadow-2xl shadow-black/80">
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-white">
                  <img
                    src={profileData.portraitPath}
                    alt="Frankline Muyeku executive portrait"
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-sm font-semibold text-white">{profileData.fullName}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {profileData.portraitCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREDIBILITY STRIP */}
      <section className="border-b border-zinc-800/80 bg-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
              <div className="flex items-center justify-between mb-3">
                <GraduationCap className="h-5 w-5 text-[#D4AF37]" />
                <StatusBadge label="Current Education" />
              </div>
              <h3 className="font-sans text-base font-semibold text-white">BSc Data Science & Analytics</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Dedan Kimathi University of Technology · Alumni of Lenana School (KCSE B+)
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
              <div className="flex items-center justify-between mb-3">
                <Terminal className="h-5 w-5 text-[#D4AF37]" />
                <StatusBadge label="Current Leadership Position" />
              </div>
              <h3 className="font-sans text-base font-semibold text-white">Vice President, DSA Club</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Co-established the Data Science & Analytics Club at DeKUT to grow peer learning.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
              <div className="flex items-center justify-between mb-3">
                <BookOpen className="h-5 w-5 text-[#D4AF37]" />
                <StatusBadge label="Published" />
              </div>
              <h3 className="font-sans text-base font-semibold text-white">The Weight of Secrets</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Published Author · Book One of the Guilt vs Betrayal series, available on Amazon.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
              <div className="flex items-center justify-between mb-3">
                <Film className="h-5 w-5 text-[#D4AF37]" />
                <StatusBadge label="Developing Venture" />
              </div>
              <h3 className="font-sans text-base font-semibold text-white">Andrade & Alaric Lior</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Creative production & entertainment vision alongside Frank AI and software builds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TECHNOLOGY PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="02"
            eyebrow="Technology & Engineering"
            title="Selected Software & AI Builds"
            subtitle="From the live DeKUT Data Science Portal to AI-assisted filmmaking and multi-tenant housing systems—each tagged honestly by current build status."
          />
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F0D58C] hover:text-white mb-10 shrink-0"
          >
            View all projects & skills
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121215] p-6 hover:border-[#D4AF37]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F0D58C]">
                    <Code2 className="h-4 w-4 text-[#D4AF37]" />
                    {project.category}
                  </span>
                  <StatusBadge label={project.status} />
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-white group-hover:text-[#F0D58C] transition-colors">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  {project.shortSummary}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#0A0A0B] border border-zinc-800 px-2.5 py-1 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#F0D58C]"
                  >
                    Open Live Portal
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-zinc-400">{project.role}</span>
                )}
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-[#F0D58C]"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURED PUBLICATION & CREATIVE VENTURES */}
      <section className="border-y border-zinc-800/80 bg-[#0B0B0D] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Featured Book */}
            <div className="lg:col-span-6 rounded-2xl border border-[#D4AF37]/35 bg-[#121215] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row gap-7 items-center sm:items-start">
                <BookCoverCard book={featuredBook} />
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge label={featuredBook.status} />
                    <span className="text-xs font-mono text-zinc-400">
                      {featuredBook.seriesOrSubtitle}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                    {featuredBook.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {featuredBook.synopsis}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={featuredBook.purchaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
                    >
                      Amazon Author Store
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      to="/publications"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-[#D4AF37]/60 hover:text-white"
                    >
                      All Books
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative Ventures Summary */}
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                index="04"
                eyebrow="Film, Entertainment & Entrepreneurship"
                title="Creative Ventures & Vision"
                subtitle="Distinguishing active creative production work from long-term entertainment ecosystem ambitions."
              />

              <div className="space-y-4">
                {venturesData.map((venture) => (
                  <div
                    key={venture.id}
                    className="rounded-xl border border-zinc-800 bg-[#121215] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="font-editorial text-xl font-semibold text-white">
                        {venture.name}
                      </h4>
                      <StatusBadge label={venture.stage} />
                    </div>
                    {venture.motto && (
                      <p className="text-xs italic text-[#F0D58C] mb-2">
                        “{venture.motto}”
                      </p>
                    )}
                    <p className="text-sm text-zinc-300 leading-relaxed">{venture.mission}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/creative"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F0D58C] hover:text-white pt-1"
              >
                Explore Film & Creative Ventures
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MY JOURNEY TIMELINE SNAPSHOT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="01"
            eyebrow="Progression & Philosophy"
            title="My Journey So Far"
            subtitle="“I believe innovation begins with curiosity, grows through knowledge and becomes meaningful when ideas are transformed into solutions that make a difference.”"
          />
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F0D58C] hover:text-white mb-10 shrink-0"
          >
            Read full story & gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {journeyTimelineData.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-[#D4AF37]">
                    0{idx + 1} · {step.phase.toUpperCase()}
                  </span>
                  <span className="text-zinc-400">{step.category}</span>
                </div>
                <h3 className="font-editorial text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LET'S CONNECT CTA */}
      <section className="border-t border-zinc-800/80 bg-gradient-to-b from-[#0B0B0D] to-[#050505] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D4AF37]">
            07 · Collaborations & Enquiries
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-white">
            Let’s connect.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Open to conversations with university lecturers, scholarship committees, software teams,
            publishers, film collaborators, and strategic partners.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
            >
              Contact Frankline
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={profileData.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-[#121215] px-6 py-3.5 text-sm font-medium text-white hover:border-[#D4AF37]/60 transition-colors"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
