import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { profileData } from '../data/profile';
import { projectsData, skillsData } from '../data/projects';
import { booksData } from '../data/publications';
import { educationData, leadershipData } from '../data/education';
import { venturesData } from '../data/ventures';

export const CvPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Digital Headquarters
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C]"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <div className="rounded-2xl border border-zinc-300/20 bg-white text-zinc-900 p-8 sm:p-12 shadow-2xl space-y-8">
        <header className="border-b border-zinc-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#050505]">
              {profileData.fullName}
            </h1>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9E7B22] mt-1">
              {profileData.brandTagline}
            </p>
          </div>
          <div className="text-xs text-zinc-600 space-y-0.5 sm:text-right">
            <p>{profileData.location}</p>
            <p>{profileData.whatsappNumber}</p>
            <p>{profileData.email}</p>
            <p>github.com/franklinemuyeku</p>
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505]">
            Profile
          </h2>
          <p className="text-sm text-zinc-700 leading-relaxed">{profileData.shortIntro}</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505] border-b border-zinc-200 pb-1">
            Education
          </h2>
          <div className="space-y-3">
            {educationData.map((edu) => (
              <div key={edu.institution} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <div>
                  <p className="font-semibold text-zinc-900">{edu.institution}</p>
                  <p className="text-zinc-700">{edu.programme}</p>
                  <p className="text-xs text-zinc-600">{edu.detail}</p>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">{edu.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505] border-b border-zinc-200 pb-1">
            Leadership
          </h2>
          {leadershipData.map((lead) => (
            <div key={lead.role + lead.organization} className="text-sm space-y-1">
              <div className="flex justify-between gap-2">
                <p className="font-semibold text-zinc-900">
                  {lead.role} — {lead.organization}
                </p>
                <span className="text-xs font-mono text-zinc-500">{lead.status}</span>
              </div>
              <p className="text-xs text-zinc-700">{lead.summary}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505] border-b border-zinc-200 pb-1">
            Technology Projects
          </h2>
          <div className="space-y-3">
            {projectsData.map((proj) => (
              <div key={proj.id} className="text-sm">
                <div className="flex justify-between gap-2">
                  <p className="font-semibold text-zinc-900">{proj.name}</p>
                  <span className="text-xs font-mono text-zinc-500">{proj.status}</span>
                </div>
                <p className="text-xs text-zinc-700 mt-0.5">{proj.shortSummary}</p>
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                  Stack: {proj.technologies.join(', ')}
                  {proj.liveUrl ? ` · Live: ${proj.liveUrl}` : ''}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505] border-b border-zinc-200 pb-1">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {skillsData.map((group) => (
              <div key={group.category}>
                <span className="font-semibold text-zinc-900">{group.category}: </span>
                <span className="text-zinc-700">{group.practised.join(', ')}</span>
                <span className="text-zinc-500">
                  {' '}
                  (Learning: {group.currentlyLearning.join(', ')})
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#050505] border-b border-zinc-200 pb-1">
            Publications & Creative Ventures
          </h2>
          <div className="text-xs text-zinc-700 space-y-1.5">
            <p>
              <span className="font-semibold text-zinc-900">Published Book: </span>
              {booksData[0].title} ({booksData[0].seriesOrSubtitle}) — {booksData[0].status}
            </p>
            {venturesData.map((v) => (
              <p key={v.id}>
                <span className="font-semibold text-zinc-900">{v.name} ({v.stage}): </span>
                {v.mission}
              </p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
