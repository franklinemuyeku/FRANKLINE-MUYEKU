import React from 'react';
import { Award, BadgeCheck, BookOpenCheck, GraduationCap, MessageSquareQuote, Users } from 'lucide-react';
import {
  awardsAndRecognitionData,
  certificationsData,
  educationData,
  leadershipData,
} from '../data/education';
import { recommendationsPlaceholders } from '../data/research';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';

export const EducationLeadershipPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Academic Background */}
      <section>
        <SectionHeader
          index="05"
          eyebrow="Education, Leadership & Achievements"
          title="Academic Record & Community Leadership"
          subtitle="Structured for university lecturers, scholarship committees, internship panels, and research collaborators."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F0D58C]">
                  <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                  {edu.level}
                </span>
                <StatusBadge label={edu.status} />
              </div>

              <div>
                <h3 className="font-editorial text-2xl font-bold text-white">{edu.institution}</h3>
                <p className="text-sm font-semibold text-[#D4AF37] mt-1">{edu.programme}</p>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{edu.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <Users className="h-4 w-4" />
          Leadership & Student Initiatives
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-8">
          Building Peer & Technical Communities
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {leadershipData.map((lead) => (
            <div
              key={lead.role + lead.organization}
              className="rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-white">{lead.role}</h3>
                  <p className="text-sm text-[#F0D58C] font-medium">{lead.organization}</p>
                </div>
                <StatusBadge label={lead.status} />
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{lead.summary}</p>

              <ul className="space-y-2 pt-2 border-t border-zinc-800 text-sm text-zinc-300">
                {lead.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <BadgeCheck className="h-4 w-4" />
          Certifications & Technical Training
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-white mb-3">
          Verified Credentials & Study Tracks
        </h2>
        <p className="text-sm text-zinc-400 mb-8 max-w-2xl">
          Certificates are marked as completed only once earned and paired with an issuing
          institution and official verification link.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificationsData.map((cert) => (
            <div
              key={cert.title}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#F0D58C]">
                    {cert.category}
                  </span>
                  <StatusBadge label={cert.status} />
                </div>
                <h3 className="font-sans text-base font-semibold text-white">{cert.title}</h3>
                <p className="text-xs text-[#D4AF37]">{cert.issuer}</p>
                <p className="text-xs text-zinc-300 leading-relaxed">{cert.note}</p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 text-xs font-mono text-zinc-500">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F0D58C] hover:underline"
                  >
                    Verify Credential →
                  </a>
                ) : (
                  'Verification link added upon completion'
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards & Recommendations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <Award className="h-4 w-4" />
            Awards & Milestones
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
            Verifiable Recognition
          </h2>

          <div className="space-y-4">
            {awardsAndRecognitionData.map((award) => (
              <div
                key={award.title}
                className="rounded-xl border border-zinc-800 bg-[#121215] p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono text-[#F0D58C]">{award.context}</span>
                  <BookOpenCheck className="h-4 w-4 text-zinc-500" />
                </div>
                <h3 className="font-sans text-base font-semibold text-white">{award.title}</h3>
                <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">{award.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations / Testimonials */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F0D58C]">
            <MessageSquareQuote className="h-4 w-4 text-[#D4AF37]" />
            Recommendations & Endorsements
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
            From Mentors & Collaborators
          </h2>

          <div className="space-y-4">
            {recommendationsPlaceholders.map((rec) => (
              <div
                key={rec.author}
                className="rounded-xl border border-dashed border-zinc-700 bg-[#121215]/60 p-5 space-y-3"
              >
                <p className="text-sm italic text-zinc-300 leading-relaxed">“{rec.quote}”</p>
                <div className="text-xs">
                  <p className="font-semibold text-white">{rec.author}</p>
                  <p className="text-zinc-400">{rec.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
