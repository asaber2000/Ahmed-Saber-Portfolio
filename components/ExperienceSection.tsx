'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ExperienceLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ExperienceItem {
  company: string;
  logo?: string;
  badgeText: string;
  badgeColor: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  links?: ExperienceLink[];
}

const experiences: ExperienceItem[] = [
  {
    company: 'Bait Al Nokhada Tents',
    logo: '/logos/bait-al-nokhadaa.webp',
    badgeText: 'BN',
    badgeColor: 'text-[#ff2e7e] border-[#ff2e7e]/30 bg-[#ff2e7e]/10',
    role: 'SEO & Web Engineering Specialist',
    period: '2024 — Present',
    location: 'Dubai / Abu Dhabi, UAE',
    highlights: [
      'Spearheading technical SEO architecture, Next.js web integrations, and entity schema graphs.',
      'Secured #1 commercial rankings across high-intent UAE B2B search terms and captured Google AI Overviews.',
      'Automated indexing pipelines using Python & Google Cloud APIs, cutting crawl latency to <24h.',
      'Hardened HTTP security response headers from Grade D to A, preventing clickjacking and asset vulnerabilities.',
    ],
    links: [
      { label: 'Case Study', href: '/seo' },
      { label: 'Live Site', href: 'https://baitalnokhada.com', external: true },
    ],
  },
  {
    company: 'Lloyds British Egypt',
    logo: '/logos/lloyds-british-egypt.webp',
    badgeText: 'LB',
    badgeColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    role: 'Technical SEO Specialist',
    period: '2023 — 2024',
    location: 'Cairo, Egypt',
    highlights: [
      'Executed full-scale technical site audits for lifting equipment engineering & industrial inspection services.',
      'Optimized local map pack and regional search visibility for high-conversion enterprise B2B inquiries.',
      'Eliminated crawl errors, canonical duplicates, and render-blocking scripts across core service portals.',
    ],
    links: [
      { label: 'Audit Proof', href: '/seo' },
    ],
  },
  {
    company: 'Inspire Design Solution',
    logo: '/logos/inspire-design-solution.webp',
    badgeText: 'ID',
    badgeColor: 'text-zinc-300 border-zinc-700 bg-zinc-900',
    role: 'Marketing & Digital Specialist',
    period: '2022 — 2023',
    location: 'Giza, Egypt',
    highlights: [
      'Formulated cross-channel digital marketing campaigns and organic social reach strategies.',
      'Analyzed user conversion funnels and implemented actionable tracking events via web analytics.',
      'Collaborated on brand positioning and multi-platform promotional growth.',
    ],
  },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      className="w-full py-24 border-t border-zinc-900 bg-black text-white selection:bg-[#ff2e7e] selection:text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            Experience<span className="text-[#ff2e7e]">.</span>
          </h2>
        </motion.div>

        {/* Central Interactive Timeline Container */}
        <div ref={containerRef} className="relative">
          
          {/* Background Static Vertical Line (Fixed visible color) */}
          <div className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[1px] bg-zinc-800 md:-translate-x-1/2" />

          {/* Animated Scroll Progress Beam on Timeline */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-5 md:left-1/2 top-2 w-[1.5px] bg-gradient-to-b from-[#ff2e7e] via-white to-[#ff2e7e] md:-translate-x-1/2 origin-top z-10"
          />

          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-black border-2 border-[#ff2e7e] shadow-[0_0_12px_rgba(255,46,126,0.75)]" />
                  </div>

                  {/* Role & Responsibilities Card (Framed like Diego's sleek card) */}
                  <div
                    className={`pl-14 md:pl-0 w-full md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="group p-6 md:p-7 rounded-2xl bg-[#09090b] border border-zinc-900 hover:border-zinc-800 transition-all duration-300 shadow-lg">
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-zinc-100">
                        {exp.role}
                      </h3>

                      <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-zinc-400 leading-relaxed font-sans list-none">
                        {exp.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="text-[#ff2e7e] mt-1.5 text-[10px] shrink-0">●</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Action / Proof Links (Matching Diego's Apple Store / Case Study links) */}
                      {exp.links && exp.links.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center gap-4">
                          {exp.links.map((item, lIdx) =>
                            item.external ? (
                              <a
                                key={lIdx}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
                              >
                                <span>{item.label}</span>
                                <span>↗</span>
                              </a>
                            ) : (
                              <Link
                                key={lIdx}
                                href={item.href}
                                className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-[#ff2e7e] transition-colors underline underline-offset-4"
                              >
                                <span>{item.label}</span>
                                <span>↗</span>
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Company Emblem, Name, Period & Location */}
                  <div
                    className={`pl-14 md:pl-0 w-full md:w-1/2 mt-4 md:mt-3 ${
                      isEven ? 'md:pl-12 md:text-left' : 'md:pr-12 md:text-right'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-3.5 ${
                        !isEven ? 'md:flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {/* Square Company Logo / Monogram Badge */}
                      <div
                        className={`w-12 h-12 rounded-xl border overflow-hidden flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                          exp.logo ? 'bg-zinc-950 border-zinc-800 p-1.5' : exp.badgeColor
                        }`}
                      >
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          exp.badgeText
                        )}
                      </div>

                      <div className={`flex flex-col ${!isEven ? 'md:items-end' : 'md:items-start'}`}>
                        <div className="text-lg md:text-xl font-bold text-white tracking-tight">
                          {exp.company}
                        </div>
                        <div className="text-xs font-mono text-zinc-400 mt-0.5">
                          {exp.period}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-600 mt-0.5">
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}