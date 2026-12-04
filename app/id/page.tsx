'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowUpRight, MapPin, CheckCircle2, UserPlus, Mail, Phone } from 'lucide-react';

export default function DigitalIdPage() {
  const cardRef = useRef<HTMLDivElement>(null);

  // تحميل ملف جهة الاتصال (.vcf) ليحفظه الـ HR في موبايله بضغطة واحدة
  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Saber;Ahmed;;;',
      'FN:Ahmed Saber',
      'TITLE:Technical SEO, Web & Cloud Engineer',
      'TEL;TYPE=CELL,VOICE:+971543474869',
      'EMAIL;TYPE=PREF,INTERNET:ahmedssaabber22@gmail.com',
      'URL:https://ahmed-saber.dev',
      'URL;type=LINKEDIN:https://www.linkedin.com/in/ahmedsaber-seo/',
      'URL;type=GITHUB:https://github.com/asaber2000',
      'ADR;TYPE=WORK:;;Dubai;;UAE',
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Ahmed-Saber.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-10 selection:bg-[#4f46e5] selection:text-white">
      {/* Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[340px] h-[340px] rounded-full bg-[#4f46e5]/15 blur-[120px]" />
      </div>

      {/* Digital ID Badge */}
      <div
        ref={cardRef}
        className="relative z-10 w-full max-w-[360px] rounded-[28px] bg-zinc-950/90 border border-zinc-800/90 shadow-[0_24px_80px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(255,255,255,0.1)] overflow-hidden"
      >
        {/* Top Lanyard Slot & Header */}
        <div className="pt-5 pb-4 px-6 border-b border-zinc-900 flex flex-col items-center">
          {/* Lanyard Hole */}
          <div className="w-12 h-1.5 rounded-full bg-zinc-800 mb-5 shadow-inner" />

          <div className="w-full flex items-center justify-between">
            {/* Overlapping Squares Logo */}
            <div className="relative w-6 h-6 flex items-center justify-center">
              <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-[3px]" />
              <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 bg-[#4f46e5] rounded-[3px]" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to Opportunities
            </span>
          </div>
        </div>

        {/* Profile Info */}
        <div className="px-6 pt-6 pb-5 flex flex-col items-center text-center">
          <div className="relative w-24 h-24 rounded-full p-0.5 bg-gradient-to-b from-[#4f46e5] to-zinc-800 mb-4 shadow-lg">
            <img
              src="/ahmed/Ahmed-Saber-Engineer.png"
              alt="Ahmed Saber"
              className="w-full h-full object-cover object-top rounded-full bg-black grayscale contrast-125"
            />
            <span
              title="Verified Portfolio"
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-black flex items-center justify-center"
            >
              <CheckCircle2 className="w-4 h-4 text-[#4f46e5]" />
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white">
            Ahmed Saber
          </h1>
          <p className="text-xs font-medium text-zinc-400 mt-1">
            Technical SEO, Web & Cloud Engineer
          </p>

          <div className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 mt-2">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>Dubai, United Arab Emirates</span>
          </div>

          {/* Core Stack Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
            {['SEO & GEO', 'Next.js', 'AWS Cloud', 'Python'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Perforated Divider */}
        <div className="relative flex items-center justify-between px-2">
          <span className="w-4 h-4 -ml-4 rounded-full bg-black border-r border-zinc-800" />
          <div className="w-full border-t border-dashed border-zinc-800" />
          <span className="w-4 h-4 -mr-4 rounded-full bg-black border-l border-zinc-800" />
        </div>

        {/* QR Code Section */}
        <div className="px-6 py-6 bg-zinc-950 flex flex-col items-center">
          <div className="p-3.5 rounded-2xl bg-white shadow-[0_0_40px_rgba(79,70,229,0.22)]">
            <QRCodeSVG
              value="https://ahmed-saber.dev"
              size={168}
              bgColor="#ffffff"
              fgColor="#09090b"
              level="H"
            />
          </div>

          <p className="text-xs font-mono text-zinc-300 mt-3.5 tracking-wide">
            ahmed-saber.dev
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Scan camera to view live portfolio & case studies
          </p>
        </div>

        {/* Action Buttons & Direct Contact */}
        <div className="px-6 pb-6 flex flex-col gap-2.5">
          {/* Quick Direct Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-zinc-400 pb-1">
            <a
              href="tel:+971543474869"
              className="inline-flex items-center gap-1 hover:text-white transition-colors shrink-0"
            >
              <Phone className="w-3 h-3 text-[#4f46e5]" />
              <span dir="ltr">+971 54 347 4869</span>
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href="mailto:ahmedssaabber22@gmail.com"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-[#4f46e5] shrink-0" />
              <span>ahmedssaabber22@gmail.com</span>
            </a>
          </div>

          <button
            onClick={handleDownloadVCard}
            className="w-full py-2.5 px-4 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Save Contact (.vcf)</span>
          </button>

          <div className="grid grid-cols-3 gap-2">
            <Link
              href="/"
              className="py-2 px-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://www.linkedin.com/in/ahmedsaber-seo/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/asaber2000"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Helper Hint */}
      <p className="relative z-10 text-[11px] text-zinc-500 mt-5 text-center max-w-xs leading-relaxed">
        Tip: Take a screenshot of this badge to set it as your iPhone Lock Screen for instant scanning without internet.
      </p>
    </main>
  );
}