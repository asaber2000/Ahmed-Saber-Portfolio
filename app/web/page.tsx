'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const getImgSrc = (name: string) => encodeURI(`/${name}`);

interface ProjectShowcase {
  id: string;
  tag: string;
  title: string;
  category: string;
  status: string;
  liveUrl?: string;
  description: string;
  architecturePoints: string[];
  stack: string[];
  imagePath: string;
  imageCaption: string;
}

const webProjects: ProjectShowcase[] = [
  {
    id: 'nokhada-rebuild',
    tag: 'FULL-STACK REBUILD & CLOUD MIGRATION',
    title: 'Bait Al Nokhada Enterprise Web Platform (baitalnokhada.com)',
    category: 'Bilingual Next.js, Sanity CMS & AWS Cloud Architecture',
    status: 'Live in Production',
    liveUrl: 'https://baitalnokhada.com',
    description:
      'Built from scratch using React, Next.js, and Sanity Headless CMS to replace a slow legacy site with a modern bilingual (AR/EN) platform. Deployed on Vercel with AWS S3 & CloudFront media delivery, achieving top GTmetrix speeds and a zero-loss GoDaddy DNS migration from Kinsta that preserved 25+ years of SEO authority.',
    architecturePoints: [
      'Scratch-Coded Bilingual Architecture: Organized modular folder structure (/app, /ar, /components, /components-ar) with smooth modern animations and clean reusable UI components.',
      'Hybrid Cloud & CDN Media Delivery: Hosted on Vercel Edge and connected to AWS S3 + CloudFront CDN for videos/static assets, paired with Sanity CDN for CMS-managed images.',
      'No-Code Sanity Headless CMS (/Admin): Built a complete content studio allowing teams to publish and manage Articles, Products, Solutions, and Projects in Arabic & English without touching code.',
      'Zero-Loss DNS & SEO Migration (GoDaddy & Kinsta): Migrated all data, dynamic sitemaps, and redirects, switching GoDaddy DNS from Kinsta to Vercel while protecting 25 years of SEO authority and rankings.',
      'Blazing GTmetrix & Core Web Vitals Speed: Eliminated legacy server bottlenecks, delivering near-instant page loads and fluid user experience across desktop and mobile.'
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Sanity Headless CMS',
      'Vercel',
      'AWS S3 & CloudFront',
      'Framer Motion',
      'GoDaddy DNS'
    ],
    imagePath: 'ahmed-webp/Bait-al-nokhada-site-en.webp',
    imageCaption: 'Bait Al Nokhada Live Bilingual Platform (baitalnokhada.com) & Sanity CMS Architecture'
  },
  {
    id: 'high-velocity-landings',
    tag: 'B2B LEAD-GEN & AD CAMPAIGN ENGINE',
    title: 'Bait Al Nokhada Solutions Landing Page (tents.baitalnokhada.com)',
    category: 'Subdomain Next.js App, Ad Tracking & Conversion Funnel',
    status: 'Live in Production',
    liveUrl: 'https://tents.baitalnokhada.com',
    description:
      'Engineered a standalone, conversion-focused landing page on a dedicated subdomain (tents.baitalnokhada.com) via GoDaddy CNAME DNS linked to Vercel. Built with Next.js App Router, TypeScript, and Tailwind CSS, it combines interactive solution tickers, a featured mega-projects showcase (GITEX, Gulfood, Netflix), multi-channel CTAs (WhatsApp, direct call, server-side quote API), and custom LinkedIn & OpenAI ad conversion trackers.',
    architecturePoints: [
      'Subdomain & DNS Isolation: Configured GoDaddy CNAME DNS records pointing tents.baitalnokhada.com to Vercel Edge, isolating paid ad traffic from the main corporate site.',
      'Custom Ad Attribution (LinkedIn & OpenAI): Built dedicated client tracking components (LinkedInPageView & OpenAIPageView) to measure B2B ad campaign conversions accurately.',
      'Server-Side Lead Capture (/app/api): Developed Next.js API routes powering the Get Free Quote form alongside instant WhatsApp Widget and direct phone CTAs.',
      'Interactive UI & Mega-Project Showcase: Built smooth Framer Motion & CSS marquees (SolutionsTicker) and an interactive case-study slider highlighting covered area, location, and delivery metrics.',
      'Technical SEO Ready: Implemented programmatic sitemap.ts, robots.ts, custom font optimization (fonts.ts), and sub-second mobile load speeds.'
    ],
    stack: [
      'Next.js App Router',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Next.js API Routes',
      'Vercel',
      'GoDaddy CNAME DNS',
      'LinkedIn & OpenAI Tracking',
      'Framer Motion'
    ],
    imagePath: 'ahmed-webp/tents-landing-page.webp',
    imageCaption: 'Bait Al Nokhada Solutions Campaign Landing Page (tents.baitalnokhada.com)'
  },
  
  {
    id: 'sales-centers-platform',
    tag: 'PROPTECH & REAL ESTATE LEAD ENGINE',
    title: 'Real Estate Sales Centers Landing Page (sales-centers.baitalnokhada.com)',
    category: 'Subdomain Next.js App, Interactive Showcase & REST API Lead Funnel',
    status: 'Live in Production',
    liveUrl: 'https://sales-centers.baitalnokhada.com',
    description:
      'Engineered a dedicated B2B landing page targeting real estate developers and trade centers on sales-centers.baitalnokhada.com via GoDaddy CNAME DNS connected to Vercel. Built with Next.js App Router, TypeScript, and Tailwind CSS, featuring a full-bleed video hero, interactive multi-tab developer showcases (Amaal × Mansory, Imtiaz, Al Marwan) with technical spec breakdowns, and a server-side REST API quote & site-layout funnel.',
    architecturePoints: [
      'Subdomain & DNS Architecture: Linked sales-centers.baitalnokhada.com to Vercel Edge via GoDaddy CNAME DNS records for isolated real-estate ad campaign routing.',
      'Interactive Developer Project Tabs & Galleries: Built dynamic tabbed showcases with multi-image carousels, thumbnail navigation, and live technical specs (covered area, glazing, HVAC, and structural finishes).',
      'Server-Side REST API Lead Funnel (/api/contact): Created a custom Next.js API route handling B2B developer inquiries (SalesCentersLeadForm) with instant RFP email, direct engineer call, and WhatsApp widget CTAs.',
      'Modular Component Architecture & SSR: Structured clean, maintainable React components (SalesCentersHero, NewDesign, SalesCentersWhatsAppWidget) with programmatic sitemap.ts and robots.ts SEO files.'
    ],
    stack: [
      'Next.js App Router',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'REST API (/api/contact)',
      'Server-Side Rendering (SSR)',
      'Vercel',
      'GoDaddy CNAME DNS',
      'Responsive Web Design'
    ],
    imagePath: 'ahmed-webp/sales-centers-landing-page.webp',
    imageCaption: 'Real Estate Sales Centers Landing Page (sales-centers.baitalnokhada.com)'
  },
  {
    id: 'mirage-heights-wordpress',
    tag: 'BILINGUAL WORDPRESS & PROPTECH',
    title: 'Mirage Heights Real Estate Portal (mirage-heights.com)',
    category: 'Custom WordPress, Elementor Template Kit & Rank Math SEO',
    status: 'Live in Production',
    liveUrl: 'https://mirage-heights.com',
    description:
      'Built a complete bilingual (Arabic RTL & English LTR) real estate brokerage website from scratch for Mirage Heights in Dubai & Abu Dhabi. Hosted on Bluehost with SSL/HTTPS and Google Workspace DNS, the platform combines the lightweight Astra theme, Elementor with Envato Template Kits, Polylang multi-language routing with hreflang tags, and full Rank Math Schema & SEO architecture.',
    architecturePoints: [
      'Bilingual Localization (Polylang + Hreflang): Engineered seamless Arabic (/ar/) RTL and English LTR experiences with automated hreflang tags for regional UAE search indexing.',
      'Property Listing & Detail Architecture: Designed dedicated For Sale, For Rent, and Off-Plan project hubs featuring interactive maps, floor/handover specs, amenities, and FAQ accordions.',
      'Rank Math SEO & Structured Schema: Configured Rank Math with Organization & Sitelinks Search Box schemas, clean permalinks, and Google Analytics tracking via MonsterInsights.',
      'Bluehost Infrastructure & Lead Channels: Deployed on Bluehost with Let’s Encrypt SSL, SPF/DMARC email authentication, custom CSS/JS refinements, and floating WhatsApp lead capture.'
    ],
    stack: [
      'WordPress',
      'Astra Theme',
      'Elementor & Envato Kit',
      'Polylang (AR/EN)',
      'Rank Math SEO',
      'Schema Markup',
      'Bluehost & SSL',
      'MonsterInsights',
      'WhatsApp Integration'
    ],
    imagePath: 'ahmed-webp/mirage-heights-site.webp',
    imageCaption: 'Mirage Heights UAE Real Estate Platform (mirage-heights.com)'
  },
  {
    id: 'personal-portfolio-platform',
    tag: 'INTERACTIVE PORTFOLIO & PERSONAL BRAND',
    title: 'Ahmed Saber Bilingual Engineering Portfolio',
    category: 'Next.js App Router, Interactive UI Physics & Web Audio API',
    status: 'Live in Production',
    liveUrl: '/',
    description:
      'Designed and engineered my personal bilingual (Arabic RTL & English LTR) engineering portfolio from scratch using Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion. Built as a monochrome dark-mode showcase uniting Technical SEO & GEO evidence, full-stack web architecture, and AWS cloud infrastructure with bespoke interactive micro-experiences.',
    architecturePoints: [
      'Full Bilingual Architecture (EN / AR RTL): Engineered parallel App Router routes (/ and /ar) with synchronized layouts, unified typography (Inter & IBM Plex Sans Arabic), and direction-aware components.',
      'Interactive Physics & Web Audio Synth: Built a draggable system-architecture canvas (Fragments) and a browser-native ambient piano synthesizer using the Web Audio API with zero external audio files.',
      'Smart Minimax Footer Game & Custom Lightboxes: Programmed an unbeatable Minimax Tic-Tac-Toe AI widget in the footer alongside full-resolution zoomable evidence lightboxes for SEO and cloud case studies.',
      'Multi-Domain Evidence Hub: Structured dedicated interactive case-study views for Search Intelligence (/seo), Web Engineering (/web), and AWS Cloud Architecture (/cloud) with fast Vercel Edge delivery.'
    ],
    stack: [
      'Next.js App Router',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Web Audio API',
      'Minimax AI',
      'Bilingual RTL/LTR',
      'Vercel'
    ],
    imagePath: 'ahmed-webp/Ahmed-Saber-dev-en.webp',
    imageCaption: 'Ahmed Saber Bilingual Engineering Portfolio Platform'
  },
];

export default function WebEngineeringPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);  
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#4f46e5] selection:text-white">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 md:px-8 pt-12 pb-28">
        
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors mb-10"
        >
          ← BACK TO HOME
        </Link>

        {/* 1. COMPACT & VISUAL HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: luxuryEase }}
          className="relative p-6 sm:p-8 md:p-11 rounded-3xl bg-gradient-to-b from-[#121218] via-[#0a0a0d] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.22)] mb-14 md:mb-16 overflow-hidden"
        >
          {/* لمسة إضاءة علوية خفيفة + شبكة خلفية ناعمة */}
          <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/60 to-transparent" />
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#4f46e5]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-6">
            {/* Top Status Pill */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/25 text-indigo-300 text-[11px] sm:text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
                Web Engineering & Technical SEO
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-medium">
                AR / EN Bilingual Builds
              </span>
            </div>

            {/* Concise Headline & 2-Line Summary */}
            <div className="max-w-3xl space-y-3">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-normal text-white leading-tight">
                Websites & Landing Pages I Designed & Engineered from Scratch<span className="text-[#4f46e5]">.</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed">
                From full-stack <span className="text-white font-medium">Next.js & Sanity CMS</span> platforms to custom <span className="text-white font-medium">WordPress</span> builds—engineered from day one for sub-second speed, bilingual SEO, and lead conversion.
              </p>
            </div>

            {/* 3 Compact Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-indigo-300">01 / Full-Stack</span>
                  <span className="text-[10px] text-zinc-400">Vercel Edge</span>
                </div>
                <div className="text-sm font-medium text-white">Next.js, React & Sanity</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  Custom bilingual platforms with headless CMS and cloud CDN delivery.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-emerald-400">02 / CMS & SEO</span>
                  <span className="text-[10px] text-zinc-400">Rank Math</span>
                </div>
                <div className="text-sm font-medium text-white">Tailored WordPress</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  Multi-language builds with custom code, schema, and clean SEO structure.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-zinc-300">03 / Lead-Gen</span>
                  <span className="text-[10px] text-zinc-400">Ad Funnels</span>
                </div>
                <div className="text-sm font-medium text-white">Campaign Landings</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  High-converting subdomain pages with ad attribution & API lead forms.
                </p>
              </div>
            </div>

            {/* Compact Tech Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80">
              {['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'WordPress', 'Vercel', 'AWS S3 & CloudFront'].map(
                (item, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-zinc-900/80 border border-zinc-800/90 text-zinc-300 text-[11px] font-medium"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.section>

        {/* 2. THE SHOWCASE OF WEB PROJECTS (CLEAN, MINIMAL & SCANNABLE) */}
        <section className="space-y-12">
          {webProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: index * 0.08, ease: luxuryEase }}
                className="p-5 sm:p-7 md:p-8 rounded-3xl bg-[#0a0a0c] border border-zinc-800/90 hover:border-zinc-700 transition-all shadow-xl"
              >
                {/* MAIN 2-COLUMN CLEAN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* LEFT: Title, Concise Summary, Stack & Actions (7 Cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    {/* Tag & Status */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      <span className="text-indigo-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-zinc-600">/</span>
                      <span className="text-zinc-300 tracking-normal">{project.tag}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px]">
                        ● {project.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-normal text-white leading-snug">
                      {project.title}
                    </h2>

                    {/* Clean, Readable Summary */}
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Compact Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-white text-black hover:bg-[#4f46e5] hover:text-white text-xs font-medium tracking-normal transition-all inline-flex items-center gap-1.5"
                        >
                          <span>Live Preview</span>
                          <span>↗</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium tracking-normal text-zinc-200 hover:text-white transition-colors"
                      >
                        {isExpanded ? 'Hide Architecture Details −' : 'Architecture & Migration Details +'}
                      </button>
                    </div>
                  </div>

                  {/* RIGHT: Clean Compact Preview Image (5 Cols) */}
                  <div className="lg:col-span-5">
                    <div
                      onClick={() => setLightboxImg(getImgSrc(project.imagePath))}
                      className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in shadow-lg"
                    >
                      <span
                        title="Enlarge Preview"
                        className="absolute bottom-2.5 right-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>

                      <img
                        src={getImgSrc(project.imagePath)}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = getImgSrc('vercel.jpg');
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* COLLAPSIBLE ARCHITECTURE DETAILS */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.45, ease: luxuryEase }}
                    className="mt-6 pt-6 border-t border-zinc-800/80"
                  >
                    <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-3">
                      Key Architecture & Migration Highlights
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.architecturePoints.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300 leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-indigo-400 font-medium">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.article>
            );
          })}
        </section>
      </main>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img src={lightboxImg} alt="Enlarged Project Preview" className="max-w-full max-h-full object-contain" />
          </div>
          <span className="absolute top-6 right-8 text-zinc-400 font-mono text-sm">Click anywhere to close ✕</span>
        </div>
      )}

      <Footer />
    </div>
  );
}