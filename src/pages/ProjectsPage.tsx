import React from 'react';
import { ArrowUpRight, CheckCircle2, Code2, Cpu, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { projectsData, skillsData } from '../data/projects';
import { SectionHeader } from '../components/SectionHeader';
import { StatusBadge } from '../components/StatusBadge';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <section>
        <SectionHeader
          index="02"
          eyebrow="Technology & Software Development"
          title="Systems, Platforms & AI Concepts"
          subtitle="Every project lists the problem it solves, my direct role, technology stack, honest development status, and key engineering takeaways."
        />

        <div className="space-y-8">
          {projectsData.map((project, idx) => (
            <article
              key={project.id}
              className="rounded-2xl border border-zinc-800 bg-[#121215] overflow-hidden shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Case Study Details */}
                <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#D4AF37]">
                        PROJECT 0{idx + 1}
                      </span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-xs font-mono text-zinc-300">{project.category}</span>
                    </div>
                    <StatusBadge label={project.status} />
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-zinc-300 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-1.5">
                        Problem It Solves
                      </p>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {project.problemSolved}
                      </p>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#F0D58C] mb-1.5">
                        My Role & What I Learned
                      </p>
                      <p className="text-xs font-semibold text-white mb-1">{project.role}</p>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {project.lessonsLearned}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                      Core Capabilities & Architecture
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-zinc-300">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-700 bg-[#0A0A0B] px-2.5 py-1 text-xs font-mono text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#050505] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-[#D4AF37]/60 hover:text-white transition-colors"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                        GitHub Profile
                        <ArrowUpRight className="h-3 w-3" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open Live Portal
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Screenshot / Demo Slot */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-zinc-800 bg-[#0B0B0D] p-6 flex flex-col justify-between">
                  <div className="rounded-xl border border-dashed border-zinc-700 bg-[#050505] p-5 flex-1 flex flex-col justify-center items-center text-center min-h-[220px]">
                    <Layers className="h-9 w-9 text-[#D4AF37]/85 mb-3" />
                    <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-1">
                      {project.liveUrl ? 'Live Application' : 'Visual Demo Slot'}
                    </p>
                    <p className="text-sm font-medium text-white">{project.name}</p>
                    <p className="text-xs text-zinc-400 mt-1">{project.previewLabel}</p>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D58C] hover:underline"
                      >
                        Launch DeKUT Portal
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="text-[11px] text-zinc-500 mt-4">
                        [Add UI screenshots or demo video as build progresses]
                      </p>
                    )}
                  </div>

                  <div className="mt-4 text-xs text-zinc-400 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                      Stack verified
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">{project.status}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNICAL SKILLS MATRIX */}
      <section>
        <SectionHeader
          eyebrow="Technical Capabilities"
          title="Practised Skills vs. Currently Learning"
          subtitle="Transparency matters: technologies I can actively build with and explain are separated from subjects I am currently studying."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-zinc-800 bg-[#121215] p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Cpu className="h-4 w-4 text-[#D4AF37]" />
                  <h3 className="font-sans text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-1.5">
                      Practised / Applied
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.practised.map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-xs text-emerald-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#F0D58C] mb-1.5">
                      Currently Learning
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.currentlyLearning.map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2.5 py-1 text-xs text-[#F0D58C]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
