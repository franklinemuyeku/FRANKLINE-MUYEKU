import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-zinc-800/90 bg-[#050505] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-editorial text-2xl font-bold text-white">
                {profileData.fullName}
              </p>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#D4AF37] mt-1">
                {profileData.brandTagline}
              </p>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              {profileData.subHeadline} Building at the intersection of artificial intelligence,
              data science, software engineering, literature, and entrepreneurship.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                {profileData.location}
              </span>
              <a
                href={profileData.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F0D58C] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                WhatsApp: {profileData.whatsappNumber}
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                {profileData.email}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Headquarters
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-[#F0D58C] transition-colors">00 · Home Overview</Link></li>
              <li><Link to="/about" className="hover:text-[#F0D58C] transition-colors">01 · About Me & Journey</Link></li>
              <li><Link to="/projects" className="hover:text-[#F0D58C] transition-colors">02 · Technology & Projects</Link></li>
              <li><Link to="/publications" className="hover:text-[#F0D58C] transition-colors">03 · Writing & Publications</Link></li>
              <li><Link to="/creative" className="hover:text-[#F0D58C] transition-colors">04 · Film & Creative Ventures</Link></li>
              <li><Link to="/education" className="hover:text-[#F0D58C] transition-colors">05 · Education & Leadership</Link></li>
              <li><Link to="/research" className="hover:text-[#F0D58C] transition-colors">06 · Blog & Research</Link></li>
            </ul>
          </div>

          {/* Socials & Enquiries */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Connect & Credentials
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {profileData.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F0D58C] transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                </li>
              ))}
              <li className="sm:col-span-2 pt-2">
                <Link
                  to="/cv"
                  className="inline-flex items-center gap-1.5 text-[#F0D58C] hover:text-white font-medium"
                >
                  Open Printable CV / Résumé
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {year} {profileData.fullName}. All rights reserved.</p>
          <p>
            Built as one central personal brand — distinguishing active achievements, ongoing studies, and future ventures.
          </p>
        </div>
      </div>
    </footer>
  );
};
