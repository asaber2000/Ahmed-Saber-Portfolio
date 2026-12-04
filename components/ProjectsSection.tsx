'use client';

import React from 'react';
import Link from 'next/link';
import FadeIn from './FadeIn';

const getImgSrc = (name: string) => encodeURI(`/${name}`);

export default function ProjectsSection() {
  return (
    <section id="seo" className="w-full py-16 border-t border-zinc-900 scroll-mt-10">
      
      {/* Section Header — Minimalist Monochrome + Single Accent Dot */}
      <FadeIn>
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white/95 mt-1">
              Domains & Work<span className="text-[#4f46e5]">.</span>
            </h2>
          </div>
        </div>
      </FadeIn>

      <div className="space-y-5">
        
        {/* 1. PRIMARY COMBINED CARD: Technical SEO & GEO */}
        <FadeIn delay={0.08}>
          <Link
            href="/seo"
            className="group relative flex flex-col md:flex-row items-stretch justify-between gap-6 p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300"
          >
            {/* Preview Image (Left on Desktop like reference, Bottom on Mobile) */}
            <div className="order-2 md:order-1 w-full md:w-72 lg:w-80 self-center rounded-lg overflow-hidden border border-zinc-800/80 bg-[#0d0d10] shrink-0 relative">
              <img
                src={getImgSrc('seo/GSC-last28-baitalnokhada.webp')}
                alt="Google Search Console +595% Growth Proof"
                className="w-full h-auto object-contain brightness-95 contrast-105 group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
              <span className="absolute bottom-1.5 left-2.5 text-[10px] font-mono text-zinc-200">
                +595% GSC Impressions
              </span>
            </div>

            {/* Content (Right on Desktop, Top on Mobile) */}
            <div className="order-1 md:order-2 flex-1 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1.5">
                      Production Case Studies
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-medium tracking-normal text-white/95 leading-snug">
                      Technical SEO & Generative Engine Optimization (GEO)
                    </h3>
                  </div>

                  {/* Clean Thin Arrow (Matches Reference) */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↗
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal max-w-2xl">
                  Verified client growth: Bait Al Nokhada (UAE #1 SERP rankings, +595% GSC impressions, Grade A speed & security) and Lloyds British Egypt (+108% 6-month search scale).
                </p>
              </div>
              
              {/* Subtle Monochrome Tags */}
              <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-zinc-900/90 text-[11px] font-mono text-zinc-400">
                <span className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800/80 text-zinc-300">
                  Bait Al Nokhada (UAE)
                </span>
                <span className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800/80 text-zinc-300">
                  Lloyds British (Egypt)
                </span>
              </div>
            </div>
          </Link>
        </FadeIn>

        {/* 2. ENGINEERING & CLOUD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Card: Web Engineering */}
          <FadeIn delay={0.14} className="flex">
            <Link
              href="/web"
              className="w-full group relative flex flex-col justify-between p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1.5">
                      End-to-End Web Builds
                    </span>
                    <h3 className="text-base sm:text-lg md:text-xl font-medium tracking-normal text-white/95 leading-snug">
                      Web Engineering & CMS Architecture
                    </h3>
                  </div>

                  {/* Clean Thin Arrow */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↗
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal">
                  Complete website engineering across two tracks: modern custom builds with Next.js, TypeScript & Sanity Headless CMS, and production WordPress architectures (such as Mirage Heights) optimized for speed and SEO.
                </p>

                {/* Preview Image */}
                <div className="mt-5 aspect-[16/9] w-full rounded-lg overflow-hidden border border-zinc-800/80 bg-black relative">
                  <img
                    src={getImgSrc('ahmed-webp/Bait-al-nokhada-site-en.webp')}
                    alt="Bait Al Nokhada Next.js & Sanity CMS Platform"
                    className="w-full h-full object-cover object-top brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center gap-2.5 text-xs font-mono text-zinc-300">
                <span>Next.js</span>
                <span>•</span>
                <span>TypeScript</span>
                <span>•</span>
                <span>Sanity CMS</span>
                <span>•</span>
                <span>WordPress</span>
              </div>
            </Link>
          </FadeIn>

          {/* Card: Cloud & Automation */}
          <FadeIn delay={0.22} className="flex">
            <Link
              href="/cloud"
              className="w-full group relative flex flex-col justify-between p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300"
            >
              <div> 
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1.5">
                      Systems & Automation
                    </span>
                   <h3 className="text-base sm:text-lg md:text-xl font-medium tracking-normal text-white/95 leading-snug">
                      Cloud Architecture & Automation
                    </h3>
                  </div>

                  {/* Clean Thin Arrow */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↗
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal">
                  Hands-on AWS cloud deployments and automation workflows: EC2, S3, CloudFront CDN, RDS separation, and Python Google Indexing API pipelines.
                </p>

                {/* Preview Image */}
                <div className="mt-5 aspect-[16/9] w-full rounded-lg overflow-hidden border border-zinc-800/80 bg-black relative">
                  <img
                    src={getImgSrc('AWS Serverless Architecture The Zero-Touch Data Pipeline/STREAMLIT8.webp')}
                    alt="AWS Serverless Cloud Data Pipeline Dashboard"
                    className="w-full h-full object-cover object-top brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center gap-2.5 text-xs font-mono text-zinc-300">
                <span>AWS Cloud</span>
                <span>•</span>
                <span>Python APIs</span>
                <span>•</span>
                <span>Automation</span>
              </div>
            </Link>
          </FadeIn>

        </div>

      </div>

    </section>
  );
}