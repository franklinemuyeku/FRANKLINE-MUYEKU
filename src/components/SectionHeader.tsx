import React from 'react';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment} mb-10`}>
      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        {index && (
          <span className="font-mono text-xs font-medium tracking-widest text-[#D4AF37] border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-2 py-0.5 rounded">
            {index}
          </span>
        )}
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
