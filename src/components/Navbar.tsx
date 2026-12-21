import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import { profileData } from '../data/profile';

const NAV_ITEMS = [
  { num: '01', label: 'About Me', to: '/about' },
  { num: '02', label: 'Technology & Projects', to: '/projects' },
  { num: '03', label: 'Publications', to: '/publications' },
  { num: '04', label: 'Film & Creative', to: '/creative' },
  { num: '05', label: 'Education & Leadership', to: '/education' },
  { num: '06', label: 'Blog & Research', to: '/research' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-zinc-800/90 bg-[#050505]/92 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex flex-col focus:outline-none"
          >
            <span className="font-editorial text-lg sm:text-xl font-bold tracking-wide text-white group-hover:text-[#F0D58C] transition-colors">
              {profileData.fullName.toUpperCase()}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D4AF37]">
              {profileData.brandTagline}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-[#F0D58C]' : 'text-zinc-300 hover:text-white'
                  }`
                }
              >
                <span className="font-mono text-[11px] text-[#D4AF37]/85">{item.num}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/cv"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#111113] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-[#D4AF37]/60 hover:text-white transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-[#D4AF37]" />
              CV
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors shadow-sm"
            >
              Contact Frankline
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-zinc-700 p-2 text-zinc-200 hover:border-[#D4AF37]/60 hover:text-white"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-zinc-800 bg-[#0B0B0D] px-4 py-5 sm:px-6">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-zinc-900 text-[#F0D58C]' : 'text-zinc-200 hover:bg-zinc-900/70'
                }`
              }
            >
              <span className="font-mono text-xs text-[#D4AF37]">00</span>
              Home Overview
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-zinc-900 text-[#F0D58C]' : 'text-zinc-200 hover:bg-zinc-900/70'
                  }`
                }
              >
                <span className="font-mono text-xs text-[#D4AF37]">{item.num}</span>
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-zinc-800 flex flex-col sm:flex-row gap-3">
              <Link
                to="/cv"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-[#D4AF37]/60"
              >
                <FileText className="h-4 w-4 text-[#D4AF37]" />
                View / Print CV
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C]"
              >
                Contact Frankline
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
