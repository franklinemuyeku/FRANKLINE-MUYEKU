import React from 'react';

type BadgeTone = 'gold' | 'champagne' | 'emerald' | 'zinc' | 'amber';

const TONE_MAP: Record<string, BadgeTone> = {
  Published: 'gold',
  Completed: 'emerald',
  'Completed & Verified': 'emerald',
  'Current Education': 'champagne',
  'Current Leadership Position': 'champagne',
  'Active Build': 'gold',
  'Developing Venture': 'gold',
  'In Development': 'amber',
  'Writing Project': 'amber',
  'In Progress / Study Track': 'zinc',
  'Concept & Architecture': 'zinc',
  'Vision & Concept in Development': 'zinc',
  Manuscripts: 'zinc',
  'Prototype / Concept': 'amber',
  'Placeholder Ready': 'zinc',
};

const STYLES: Record<BadgeTone, string> = {
  gold: 'bg-[#D4AF37]/15 text-[#F0D58C] border-[#D4AF37]/45',
  champagne: 'bg-[#F0D58C]/10 text-[#F0D58C] border-[#D4AF37]/35',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  zinc: 'bg-zinc-800/70 text-zinc-300 border-zinc-600/50',
};

export const StatusBadge: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => {
  const tone = TONE_MAP[label] ?? 'zinc';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${STYLES[tone]} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
      {label}
    </span>
  );
};
