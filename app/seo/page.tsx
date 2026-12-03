'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// دالة لمعالجة المسافات والحروف في مسار الصورة لتظهر بدون أي خطأ 404
const getImgSrc = (name: string) => encodeURI(`/${name}`);

interface ProofBlockProps {
  badge: string;
  badgeColor?: 'red' | 'emerald' | 'pink' | 'amber';
  title: string;
  subtitle?: string;
  metricRight?: string;
  imgName: string;
  alt: string;
  footerLeft?: string;
  footerCenter?: string;
  footerRight?: string;
  onOpenZoom: (src: string) => void;
}

function CinemaProofCard({
  badge,
  badgeColor = 'emerald',
  title,
  subtitle,
  metricRight,
  imgName,
  alt,
  footerLeft,
  footerCenter,
  footerRight,
  onOpenZoom,
}: ProofBlockProps) {
  const badgeStyles = {
    red: 'bg-red-500/10 border-red-500/20 text-red-400/90',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400/90',
    pink: 'bg-[#4f46e5]/10 border-[#4f46e5]/25 text-indigo-300',
    amber: 'bg-zinc-800/80 border-zinc-700/80 text-zinc-300',
  };

  const borderHighlight = 'border-zinc-800/80 hover:border-zinc-700';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`p-5 sm:p-7 rounded-3xl bg-[#0a0a0c] border ${borderHighlight} shadow-2xl transition-colors space-y-4`}
    >
      {/* Top Info Bar (Clean Title & Subtitle without interruption) */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`px-3 py-1 rounded-full border text-[11px] font-medium tracking-normal ${badgeStyles[badgeColor]}`}
          >
            {badge}
          </span>
          {metricRight && (
            <span className="text-xs font-medium text-zinc-300">
              {metricRight}
            </span>
          )}
        </div>

        <h4 className="text-lg sm:text-xl md:text-2xl font-medium tracking-normal text-white leading-snug">
          {title}
        </h4>

        {subtitle && (
          <p className="text-xs md:text-sm text-zinc-300 max-w-4xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* FULL-WIDTH SCREENSHOT WITH ZOOM ICON INSIDE IMAGE & BOTTOM CAPTION */}
      <div
        onClick={() => onOpenZoom(getImgSrc(imgName))}
        className="w-full rounded-2xl overflow-hidden border border-zinc-800/90 bg-zinc-950 cursor-zoom-in group shadow-xl"
      >
        {/* حاوية الصورة فقط عشان الأيقونة تفضل جوه الصورة */}
        <div className="relative">
          <span
            title="Inspect Full HD"
            className="absolute bottom-2.5 right-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>

          <img
            src={getImgSrc(imgName)}
            alt={alt}
            className="w-full h-auto block object-contain group-hover:scale-[1.005] transition-transform duration-300"
          />
        </div>

        {(footerLeft || footerCenter || footerRight) && (
          <div className="px-4 sm:px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs text-zinc-200">
            {footerLeft && <span>{footerLeft}</span>}
            {footerCenter && (
              <span className="text-emerald-400 font-medium">{footerCenter}</span>
            )}
            {footerRight && (
              <span className="text-zinc-300 font-medium">{footerRight}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function SeoCaseStudies() {
  const [activeTab, setActiveTab] = useState<'nokhada' | 'lloyds'>('nokhada');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const openLightbox = (src: string) => {
    setZoomLevel(1);
    setLightboxImg(src);
  };

  const closeLightbox = () => {
    setLightboxImg(null);
    setZoomLevel(1);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#4f46e5] selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-28">

        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition-colors mb-8"
        >
          ← BACK TO HOME
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-normal text-white">
            Search Intelligence & GEO<span className="text-[#4f46e5]">.</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-300/90 mt-3 max-w-2xl leading-relaxed">
            Verified technical audits, sub-second speed engineering, #1 UAE commercial rankings, and AI Overview citations.
          </p>
        </motion.div>

        {/* 2 Main Companies Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: luxuryEase }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#0c0c0e] border border-zinc-900 mb-14 max-w-2xl"
        >
          <button
            onClick={() => setActiveTab('nokhada')}
            className={`py-3 px-5 rounded-xl text-xs sm:text-sm font-medium tracking-normal transition-all ${activeTab === 'nokhada'
                ? 'bg-zinc-900 text-white border border-zinc-700/80 shadow-lg'
                : 'text-zinc-300 hover:text-zinc-200'
              }`}
          >
            01. Bait Al Nokhada (UAE & KSA)
          </button>

          <button
            onClick={() => setActiveTab('lloyds')}
            className={`py-3 px-5 rounded-xl text-xs sm:text-sm font-medium tracking-normal transition-all ${activeTab === 'lloyds'
                ? 'bg-zinc-900 text-white border border-zinc-700/80 shadow-lg'
                : 'text-zinc-300 hover:text-zinc-200'
              }`}
          >
            02. Lloyds British (Egypt)
          </button>
        </motion.div>


        {/* ========================================================= */}
        {/* TAB 1: BAIT AL NOKHADA (FULL-WIDTH CINEMA CASE STUDY)     */}
        {/* ========================================================= */}
        {activeTab === 'nokhada' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="space-y-24"
          >

            {/* Overview & 8 Executive KPIs */}
            <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl bg-gradient-to-b from-[#111116] via-[#0a0a0d] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.22)] space-y-7 overflow-hidden">
              {/* لمسة إضاءة علوية خفيفة */}
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/50 to-transparent" />

              <div>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-indigo-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
                  Flagship Case Study • UAE Market Leader
                </span>
                <h2 className="text-2xl md:text-3xl font-medium tracking-normal text-white mt-2">
                  Bait Al Nokhada Tents & Fabric Shades
                </h2>
                <p className="text-sm text-zinc-300/85 mt-2 leading-relaxed max-w-3xl">
                  30+ years manufacturing leader in the UAE. Full Core Web Vitals speed overhaul, 6x GSC organic growth, HTTP security hardening, and #1 AI search citations.
                </p>
              </div>

              {/* 8 Clean Monochrome KPIs with Subtle Accent Pills */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-2">
                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">LCP Speed</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">-82%</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">4.9s → 889ms</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">Grade E (36%) → Grade A (93%)</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">Impressions</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">6x</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">+595%</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">17.3K → 103K / Month</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">Avg Position</span>
                    <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 px-2 py-0.5 rounded-md">Page 1</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">21 → 8.5</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">GSC Verified Avg Rank</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">HTTP Security</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">Hardened</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">Grade D → A</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">All 6 Headers Secured</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">GA4 Users</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">Active</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">+239%</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">9.3K Users • Beat Median</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">Backlinks</span>
                    <span className="text-[11px] font-medium text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded-md">503 Links</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">+374.6%</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">Mangools Verified Growth</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">UAE SERPs</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">Top Spot</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">Rank #1</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">Google.ae & Bing Sitelinks</div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">AI Overviews</span>
                    <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 px-2 py-0.5 rounded-md">GEO</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white">#1 Cited</div>
                  <div className="text-[11px] text-zinc-300 mt-1.5">Arabic & English Answers</div>
                </div>
              </div>
            </div>

            {/* ===================================================== */}
            {/* PHASE 01: SPEED & PERFORMANCE FIRST (BEFORE -> AFTER) */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                  Phase 01 / Core Web Vitals & Speed Engineering
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  Speed Transformation: Cutting Load Time from 4.9s to 889ms
                </h3>
                <p className="text-xs md:text-sm text-zinc-300 mt-2 max-w-3xl">
                  Eliminated render-blocking scripts and optimized critical CSS for sub-second mobile loading.
                </p>
              </div>

              <div className="space-y-10">
                <CinemaProofCard
                  badge="● BEFORE • BASELINE SPEED AUDIT"
                  badgeColor="red"
                  metricRight="GTmetrix Grade E (36%) • 4.9s Sluggish LCP"
                  title="Initial Performance Bottleneck on Arrival"
                  subtitle="Heavy unoptimized scripts and render-blocking resources caused severe mobile bounce rates and slow Googlebot rendering."
                  imgName="seo/gtmetrix-before.webp"
                  alt="GTmetrix Before"
                  footerLeft="LCP: 4.9 Seconds"
                  footerCenter="Performance Score: 36% (Grade E)"
                  footerRight="High Mobile Bounce Risk"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● AFTER • SPEED OPTIMIZATION VERIFIED"
                  badgeColor="emerald"
                  metricRight="GTmetrix Grade A (93%) • LCP Cut to 889ms"
                  title="Post-Engineering Performance Breakthrough: Grade A (93%)"
                  subtitle="Optimized critical CSS delivery, deferred non-essential JavaScript, and lazy-loaded off-screen media—slashing Largest Contentful Paint from 4.9s down to 889ms (sub-second load)."
                  imgName="seo/gtmetrix-baitalnokhada-after.webp"
                  alt="GTmetrix After"
                  footerLeft="LCP Cut to 889ms (-82%)"
                  footerCenter="Performance Upgraded to 93% (Grade A)"
                  footerRight="TBT: 48ms • CLS: 0"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* PHASE 02: TRAFFIC EXPLOSION (GSC, GA4, SEMRUSH, ETC.) */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                  Phase 02 / Organic Traffic & Visibility Explosion
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  6x Search Growth: Google Search Console, GA4 & SEMrush Proof
                </h3>
                <p className="text-xs md:text-sm text-zinc-300 mt-2 max-w-3xl">
                  Verified growth from Page 3 baseline in June 2024 to 103K+ monthly impressions and 9.3K active GA4 users.
                </p>
              </div>

              <div className="space-y-10">
                {/* 1. GSC BEFORE (June 2024) */}
                <CinemaProofCard
                  badge="● BEFORE • JUNE 2024 BASELINE"
                  badgeColor="red"
                  metricRight="17.3K Impressions • Avg Position 21 (Page 3)"
                  title="Google Search Console on Arrival (June 2024)"
                  subtitle="When taking over the domain, commercial tent and shade keywords were buried on Page 3 with low click-through rates."
                  imgName="seo/search-console-jun-2024.jpg"
                  alt="Search Console June 2024 Before"
                  footerLeft="Total Clicks: 384"
                  footerCenter="17,300 Impressions • Avg CTR: 2.2%"
                  footerRight="Avg Position: 21 (Page 3)"
                  onOpenZoom={openLightbox}
                />

                {/* 2. GSC AFTER (Last 28 Days) */}
                <CinemaProofCard
                  badge="● AFTER • SCALED MARKET AUTHORITY"
                  badgeColor="emerald"
                  metricRight="103K Impressions (+595%) • Avg Position 8.5 (Page 1)"
                  title="Google Search Console: 6x Impressions Surge & Page 1 Breakthrough"
                  subtitle="Restructured bilingual site architecture, schema graphs, and commercial landing pages propelled average ranking straight onto Page 1."
                  imgName="seo/GSC-last28-baitalnokhada.webp"
                  alt="Search Console Last 28 Days After"
                  footerLeft="Total Clicks: 701 (+82.5%)"
                  footerCenter="103,000 Impressions (+595%)"
                  footerRight="Avg Position: 8.5 (Page 1)"
                  onOpenZoom={openLightbox}
                />

                {/* 4. GA4 ACTIVE USERS */}
                <CinemaProofCard
                  badge="● GOOGLE ANALYTICS 4 VERIFIED"
                  badgeColor="emerald"
                  metricRight="9.3K Active Users (+239%) • Outperformed Industry Median"
                  title="GA4 Engagement & User Acquisition Growth"
                  subtitle="High-intent B2B buyers spending longer durations exploring product specifications and requesting commercial quotes."
                  imgName="seo/GA4.jpg"
                  alt="GA4 Report"
                  footerLeft="Active Users: 9,300"
                  footerCenter="Growth Rate: +239%"
                  footerRight="Above Manufacturing Benchmark"
                  onOpenZoom={openLightbox}
                />

                {/* 5. SEMRUSH ORGANIC TRAFFIC SURGE */}
                <CinemaProofCard
                  badge="● AFTER • SEMRUSH ORGANIC TRAFFIC SURGE"
                  badgeColor="emerald"
                  metricRight="935+ Monthly Organic Visits • Peak ~1.3K"
                  title="SEMrush Organic Traffic Breakout: Replacing Paid Spend with Organic Growth"
                  subtitle="Captured high-ticket commercial queries for exhibition tents, storage hangars, and event structures—scaling organic traffic while reducing reliance on paid ads."
                  imgName="seo/organic-traffic-semruch-before.jpg"
                  alt="SEMrush Organic Traffic Growth"
                  footerLeft="Organic Traffic Surge: ~1.3K Peak"
                  footerCenter="Zero Paid Ad Dependency"
                  footerRight="High-Intent GCC Traffic"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● AFTER • SEMRUSH KEYWORD SURGE"
                  badgeColor="emerald"
                  metricRight="Top 3 & Top 10 Commercial Dominance"
                  title="SEMrush Organic Keywords Expansion"
                  subtitle="Massive breakout across transactional tent manufacturing, rental, and shade structure keywords in the GCC."
                  imgName="seo/organic-keywords-semruch.jpg"
                  alt="SEMrush Keywords After"
                  onOpenZoom={openLightbox}
                />

                {/* 6. MANGOOLS BACKLINKS */}
                <CinemaProofCard
                  badge="● OFF-PAGE AUTHORITY"
                  badgeColor="amber"
                  metricRight="+374.6% Backlinks Growth • 503 Active Referring Links"
                  title="Mangools Backlink Profile Expansion"
                  subtitle="Built a clean, high-authority regional directory and industry citation profile reinforcing domain trust."
                  imgName="seo/mangools-backlinks-bait.jpg"
                  alt="Mangools Backlinks Growth"
                  footerLeft="503 Active Backlinks"
                  footerCenter="+374.6% Authority Growth"
                  footerRight="Clean White-Hat Profile"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* PHASE 03: SECURITY HEADERS HARDENING (BEFORE -> AFTER) */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                  Phase 03 / Technical Security Hardening
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  HTTP Security Headers Upgrade: Grade D → Grade A
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCard
                  badge="● BEFORE • SECURITY VULNERABILITIES"
                  badgeColor="red"
                  metricRight="Security Headers Grade D"
                  title="Missing Protection Headers on Initial Audit"
                  subtitle="Zero HSTS enforcement, missing X-Frame-Options and Content-Type protections exposed the corporate domain to clickjacking and MIME-sniffing risks."
                  imgName="seo/3http-headers.webp"
                  alt="Security Headers Before"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● AFTER • HARDENED INFRASTRUCTURE"
                  badgeColor="emerald"
                  metricRight="Security Headers Grade A Verified"
                  title="Enterprise HTTP Security Response Headers Deployed (Grade A)"
                  subtitle="Configured Content-Security-Policy (CSP), Permissions-Policy, Strict-Transport-Security (HSTS), X-Frame-Options, Referrer-Policy, and X-Content-Type-Options at the server edge."
                  imgName="seo/Security-headers-baitalnokhada.webp"
                  alt="Security Headers After"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* PHASE 04: VERIFIED #1 POSITIONS IN SERP               */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                  Phase 04 / SERP Domination
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  Verified Rank #1 Across Commercial UAE Keywords (Arabic & English)
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCard
                  badge="● RANK TRACKER • ARABIC DOMINANCE"
                  badgeColor="emerald"
                  metricRight="Verified Position #1"
                  title="Arabic Commercial Keywords: #1 Rankings Across UAE"
                  subtitle="Dominating high-intent Arabic queries for exhibition tents, pyramid tents, and tent rentals in Dubai and Abu Dhabi."
                  imgName="rank1.jpg"
                  alt="Rank 1 Arabic Keywords Table"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● RANK TRACKER • ENGLISH DOMINANCE"
                  badgeColor="emerald"
                  metricRight="Verified Position #1"
                  title="English Commercial Keywords: #1 Rankings Across UAE"
                  subtitle="Holding #1 positions for B2B tent suppliers, hangar rentals, and event structure keywords."
                  imgName="Rank1-(2).jpg"
                  alt="Rank 1 English Keywords Table"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● LIVE GOOGLE.AE SERP PROOF"
                  badgeColor="emerald"
                  metricRight="#1 Organic Result"
                  title='Google.ae Live Result: "Tent Rental Company in Dubai"'
                  subtitle="Capturing the #1 organic position above directory aggregators and paid competitors."
                  imgName="tent-rental-company-in-dubai.jpg"
                  alt="Google.ae Tent Rental Company in Dubai"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● LIVE GOOGLE.AE SERP PROOF"
                  badgeColor="emerald"
                  metricRight="#1 Organic Result"
                  title='Google.ae Live Result: "Tent Suppliers & Rental in UAE"'
                  subtitle="National UAE search dominance for commercial tent manufacturing and supply."
                  imgName="Tent-Rental-Company-in-UAE.jpg"
                  alt="Google.ae Tent Rental Company in UAE"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● MICROSOFT BING SERP PROOF"
                  badgeColor="emerald"
                  metricRight="#1 Result + Full Sitelinks"
                  title="Microsoft Bing: #1 Position with Expanded Brand Sitelinks"
                  subtitle="Full above-the-fold ownership with structured sitelinks driving direct enterprise inquiries."
                  imgName="tent-rental-bing.jpg"
                  alt="Bing Search Full Sitelinks"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* PHASE 05: GENERATIVE ENGINE OPTIMIZATION (AI)         */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                  Phase 05 / Generative Engine Optimization (GEO & AIO)
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  Direct #1 Citations in Google AI Overviews & Answer Engines
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCard
                  badge="● GOOGLE AI OVERVIEW (GEO)"
                  badgeColor="pink"
                  metricRight="Featured Source #1"
                  title='AI Query: "الخيمة الهرمية في دبي"'
                  subtitle="Google AI extracts Bait Al Nokhada specifications as the primary reference model with direct image links."
                  imgName="الخيمة-الهرمية-في-دبيai.jpg"
                  alt="AI Overview Pyramid Tent Dubai"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● CONVERSATIONAL AI AUTHORITY"
                  badgeColor="pink"
                  metricRight="#1 Brand Recommendation"
                  title='AI Query: "افضل خيام في الامارات؟"'
                  subtitle="Recommended at the top of conversational AI answers, validating 26+ years of manufacturing heritage."
                  imgName="افضل-خيام-في-الإمارات.jpg"
                  alt="AI Overview Best Tents in UAE"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● ENGLISH AI OVERVIEW"
                  badgeColor="pink"
                  metricRight="Definitive Cited Source"
                  title='AI Query: "Tent Rental in Dubai"'
                  subtitle="Structured JSON-LD entity schema engineered Google's generative model to cite brand specifications directly."
                  imgName="tent rental in dubai google ai.png"
                  alt="Google AI Tent Rental in Dubai"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCard
                  badge="● MULTI-SNIPPET ORGANIC DOMINANCE"
                  badgeColor="emerald"
                  metricRight="Carousel + Maps + #1 Organic"
                  title='Commercial Query: "خيام معارض اورجانيك"'
                  subtitle="Capturing image carousels, local map packs, and #1 organic results simultaneously above the fold."
                  imgName="خيام معارض اورجانيك.jpg"
                  alt="Organic Exhibition Tents SERP"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

          </motion.div>
        )}

       {/* ========================================================= */}
        {/* TAB 2: LLOYDS BRITISH EGYPT                               */}
        {/* ========================================================= */}
        {activeTab === 'lloyds' && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="space-y-12 md:space-y-16"
          >
            
            {/* 1. TOP HERO SECTION */}
            <div className="relative p-6 sm:p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#111116] via-[#09090b] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.2)] overflow-hidden">
              
              {/* لمسة إضاءة علوية خفيفة */}
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/50 to-transparent" />

              <div className="space-y-5 max-w-4xl">
                
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/25 text-indigo-300 text-[11px] sm:text-xs font-medium tracking-normal">
                    Case Study 02 • Google Search Console Audit
                  </span>
                  <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-medium tracking-normal">
                    Industrial B2B Lifting Safety
                  </span>
                </div>

                {/* Main Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white leading-snug">
                  Statutory Lifting Equipment Inspection & Organic Search Revival
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed max-w-3xl">
                  Re-engineering search discoverability for Egypt's leading accredited lifting inspection body. Resolving technical crawl debt, index bloat, and capturing enterprise RFPs via Google Search Console optimization.
                </p>

                {/* Live Quick KPI Pills */}
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Google Search Console Verified</span>
                  </div>
                  <span className="hidden sm:inline text-zinc-600">•</span>
                  <span>Coverage: Greater Cairo & Suez Canal Ports</span>
                  <span className="hidden sm:inline text-zinc-600">•</span>
                  <span className="text-emerald-400 font-medium">100% Crawl Sanitization</span>
                </div>

              </div>

              {/* ALL FULL-WIDTH SCREENSHOTS STACKED */}
              <div className="mt-10 md:mt-12 space-y-10 md:space-y-12">

                {/* Image 1: Google Search Console 6-Month Growth */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 text-xs text-zinc-300 border-b border-zinc-800">
                    <span>
                      Google Search Console: 6-Month Organic Clicks & Impressions Surge (+108% Impressions)
                    </span>
                    <button
                      type="button"
                      onClick={() => openLightbox(getImgSrc('last 6th vs. previos 6th.jpg'))}
                      className="self-start sm:self-auto text-indigo-300 hover:text-white underline underline-offset-4 transition-colors shrink-0"
                    >
                      Inspect Full HD ↗
                    </button>
                  </div>

                  <div
                    onClick={() => openLightbox(getImgSrc('last 6th vs. previos 6th.jpg'))}
                    className="w-full mt-4 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in group shadow-2xl"
                  >
                    <img
                      src={getImgSrc('last 6th vs. previos 6th.jpg')}
                      alt="Lloyds British Google Search Console 6-Month Comparison"
                      className="w-full h-auto block object-contain group-hover:scale-[1.005] transition-transform duration-500"
                    />
                    <div className="px-4 sm:px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex flex-wrap justify-between items-center gap-2">
                      <span className="text-xs text-zinc-200 leading-relaxed">
                        Clicks: 2.62K → 4.87K (+85.9%) • Impressions: 108K → 225K (+108.3%) • Avg Pos: 22.3 → 17.9
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image 2: Performance Index & Visibility Index */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 text-xs text-zinc-300 border-b border-zinc-800">
                    <span>
                      SERP Visibility & Performance Index Trajectory (+413.93% Performance Growth)
                    </span>
                    <button
                      type="button"
                      onClick={() => openLightbox(getImgSrc('performance ( last period).webp'))}
                      className="self-start sm:self-auto text-indigo-300 hover:text-white underline underline-offset-4 transition-colors shrink-0"
                    >
                      Inspect Full HD ↗
                    </button>
                  </div>

                  <div
                    onClick={() => openLightbox(getImgSrc('performance ( last period).webp'))}
                    className="w-full mt-4 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in group shadow-2xl"
                  >
                    <img
                      src={getImgSrc('performance ( last period).webp')}
                      alt="Lloyds British Performance Index and Visibility"
                      className="w-full h-auto block object-contain group-hover:scale-[1.005] transition-transform duration-500"
                    />
                    <div className="px-4 sm:px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex flex-wrap justify-between items-center gap-2">
                      <span className="text-xs text-zinc-200 leading-relaxed">
                        Performance Index: 17.83/100 (+413.93%) • Visibility Index: 5.39/100 (+232.43%)
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* 2. THE 5 EDITORIAL SECTIONS */}
            <div className="p-6 sm:p-8 md:p-12 rounded-3xl bg-[#09090b] border border-zinc-800/80 space-y-10 md:space-y-12">
              
              {/* SECTION 1: ABOUT */}
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-3 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  01 / Enterprise Context
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  Statutory Engineering & NDT Testing Authority
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
                  Lloyds British Egypt operates as an accredited engineering authority providing proof-load testing, offshore container certification, nondestructive testing (NDT), and specialized safety training. The company relies fundamentally on Google Search Console to capture enterprise procurement leads from multinational petroleum companies, maritime shipyards, and heavy manufacturing hubs.
                </p>
              </motion.div>

              {/* SECTION 2: THE CHALLENGE */}
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-3 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-red-400/90">
                  02 / The Challenge & Baseline
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  Low Page-1 Visibility for Core Commercial Inspection Services
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
                  Initial Google Search Console and Mangools reports showed the site sitting at an average position of 22.3 (Page 3 on Google). Core commercial service pages—such as heavy lifting equipment testing, crane inspections, and safety certifications—were hidden from procurement managers due to duplicate page titles, weak internal linking between service categories, and poorly aligned search terms.
                </p>
              </motion.div>

              {/* SECTION 3: WORK PILLARS */}
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-5 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  03 / Action Plan & Technical Execution
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  Index Cleanup, Page Optimization & Internal Link Architecture
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-2">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">1. Duplicate URL & Index Cleanup</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Consolidated duplicate URL parameters using strict canonical tags, cleaned up broken links, and submitted a streamlined XML sitemap to Google Search Console.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">2. Service Page Titles & Meta Alignment</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Rewrote page titles (Titles & H1s) and meta descriptions across core inspection pages to match the exact commercial queries used by B2B buyers and factory managers.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">3. Structured Data (Schema Markup)</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Implemented clean JSON-LD schema markup defining the company's accredited inspection services, safety standards, and testing branches for search engines.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">4. Internal Linking & Industrial Hub Targeting</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Built structured internal links to pass authority to high-value service pages while strengthening regional search relevance across 10th of Ramadan, Sadat City, Alexandria, and Suez.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* SECTION 4: APPLIED MODULES TAGS */}
              <div className="space-y-4 pb-10 border-b border-zinc-900">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  04 / Technical Stack & Frameworks
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Google Search Console Audit',
                    'Crawl Budget Optimization',
                    'Canonical Restructuring',
                    'B2B Topical Mapping',
                    'JSON-LD Schema Markup',
                    'Core Web Vitals Engineering',
                    'Industrial Query Optimization',
                    'Internal Equity Flow',
                  ].map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-xl bg-[#0d0d10] border border-zinc-800 text-xs font-medium text-zinc-200 hover:border-zinc-600 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* SECTION 5: PERFORMANCE IMPACT & GSC METRICS */}
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-5"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  05 / Validated Outcomes & Metrics
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  Measurable Traffic Quality & Indexing Authority
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-2">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">6-Month Impressions</span>
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">2x Surge</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">+108.3%</div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      Expanded search impressions from 108K to 225K while improving average position from 22.3 to 17.9.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">Performance Index</span>
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">Verified</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">+413.9%</div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      Verified climb in Mangools Performance Index (17.83/100) and Visibility Index (+232.4%) across B2B inspection terms.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">Organic Clicks</span>
                      <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 border border-[#4f46e5]/25 px-2 py-0.5 rounded-md">B2B Leads</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">+85.9%</div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      Nearly doubled qualified organic clicks from 2.62K to 4.87K within a 6-month comparison window.
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-xs text-zinc-400">
                  Performance verified via Google Search Console impressions tracking and technical audit crawl diagnostic records.
                </div>
              </motion.div>

            </div>

          </motion.div>
        )}

      </main>

      {/* INTERACTIVE ZOOM LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md"
        >
          {/* Top Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-7xl flex items-center justify-between mb-4 px-4 py-2.5 rounded-2xl bg-zinc-900/95 border border-zinc-800"
          >
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                disabled={zoomLevel <= 1}
                className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-mono text-white"
              >
                - Zoom Out
              </button>
              <span className="px-2.5 text-xs font-mono text-emerald-400 font-bold">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                disabled={zoomLevel >= 2.5}
                className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-mono text-white"
              >
                + Zoom In
              </button>
              {zoomLevel > 1 && (
                <button
                  onClick={() => setZoomLevel(1)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-300"
                >
                  Reset
                </button>
              )}
            </div>

            <button
              onClick={closeLightbox}
              className="px-4 py-1.5 rounded-lg bg-[#4f46e5] hover:bg-[#e0246d] text-white font-mono text-xs font-bold"
            >
              Close ✕
            </button>
          </div>

          {/* Scrollable Zoom Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-7xl max-h-[84vh] w-full overflow-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-3 flex items-center justify-center"
          >
            <img
              src={lightboxImg}
              alt="Enlarged Proof"
              onClick={() => setZoomLevel((z) => (z === 1 ? 1.75 : 1))}
              style={{
                width: `${zoomLevel * 100}%`,
                maxWidth: zoomLevel === 1 ? '100%' : 'none',
              }}
              className="h-auto object-contain transition-all duration-200 cursor-zoom-in"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
