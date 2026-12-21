import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, FileText, Mail, MessageCircle, ShieldCheck, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';

const ENQUIRY_TYPES = [
  'Technology & Software Development',
  'Academic & Research Collaboration',
  'Publishing & Literary Work',
  'Film & Entertainment',
  'Business Partnerships',
] as const;

export const ContactPage: React.FC = () => {
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(`[${enquiryType}] Enquiry from ${name || 'Visitor'}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nOrganization: ${organization || 'N/A'}\nReply Email: ${email}\nCategory: ${enquiryType}\n\n${message}`
  );
  const mailtoHref = `mailto:${profileData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  const whatsappText = encodeURIComponent(
    `Hello Frankline, I'm ${name || 'reaching out'} (${enquiryType}). ${message}`
  );
  const whatsappComposeHref = `${profileData.whatsappHref}?text=${whatsappText}`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader
        index="07"
        eyebrow="Contact & Professional Networking"
        title="Let’s Connect"
        subtitle="Select the enquiry track that best fits your conversation—whether software engineering, academic research, publishing, film production, or venture partnerships."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#121215] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-5">
              <CheckCircle2 className="h-12 w-12 text-[#D4AF37] mx-auto" />
              <h3 className="font-editorial text-2xl font-bold text-white">
                Enquiry Ready to Send
              </h3>
              <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                Send your prepared message directly via WhatsApp or open your email client.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={whatsappComposeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-[#0B0B0D] px-5 py-2.5 text-sm font-medium text-white hover:border-[#D4AF37]/60"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg border border-zinc-800 px-4 py-2.5 text-sm text-zinc-400 hover:text-white"
                >
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-2.5">
                  Enquiry Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEnquiryType(type)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors text-left ${
                        enquiryType === type
                          ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                          : 'border border-zinc-700 bg-[#0B0B0D] text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-zinc-700 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full rounded-lg border border-zinc-700 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-org" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Institution / Company / Publication (Optional)
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="University, company, studio, or publisher"
                  className="w-full rounded-lg border border-zinc-700 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Share details about your ${enquiryType.toLowerCase()} enquiry...`}
                  className="w-full rounded-lg border border-zinc-700 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C] transition-colors"
              >
                <Send className="h-4 w-4" />
                Prepare Enquiry
              </button>
            </form>
          )}
        </div>

        {/* Direct Channels & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-white">
              Direct Channels
            </h3>
            <div className="space-y-3 text-sm">
              <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                  WhatsApp Direct
                </p>
                <a
                  href={profileData.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-medium text-white hover:text-[#F0D58C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                  {profileData.whatsappNumber}
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                  Professional Email
                </p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-medium text-white hover:text-[#F0D58C]"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  {profileData.email}
                </a>
                {profileData.emailIsPlaceholder && (
                  <p className="text-[11px] text-zinc-500 mt-1">
                    [Placeholder email — update in src/data/profile.ts]
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-4 space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#F0D58C]">
                  Social, Developer & Author Profiles
                </p>
                {profileData.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-zinc-300 hover:text-white py-1"
                  >
                    <span>{s.label}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400">
                      {s.handle}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <Link
              to="/cv"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-[#050505] px-4 py-3 text-sm font-medium text-white hover:border-[#D4AF37]/60 transition-colors"
            >
              <FileText className="h-4 w-4 text-[#D4AF37]" />
              Open Printable CV / Résumé
            </Link>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-5 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-400 leading-relaxed">
              <p className="font-semibold text-zinc-200 mb-1">Privacy & Security Practice</p>
              Residential addresses and private identification documents are intentionally excluded
              from public pages.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
