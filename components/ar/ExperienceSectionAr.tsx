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
    role: 'أخصائي السيو التقني وهندسة الويب (SEO & Web Engineering)',
    period: '2024 — الحاضر',
    location: 'دبي / أبوظبي، الإمارات العربية المتحدة',
    highlights: [
      'قيادة البنية التقنية للسيو، وتطوير ودمج منصات Next.js، وبناء مخططات البيانات المهيكلة (Entity Schema Graphs).',
      'تصدّر المركز الأول تجارياً في كلمات البحث عالية القيمة في الإمارات والظهور كمرجع في Google AI Overviews.',
      'أتمتة مسارات الأرشفة باستخدام Python و Google Cloud APIs لتقليص زمن الزحف إلى أقل من 24 ساعة.',
      'رفع تقييم أمان ترويسات HTTP من Grade D إلى A وحماية الموقع من ثغرات Clickjacking والأصول.',
    ],
    links: [
      { label: 'دراسة الحالة', href: '/ar/seo' },
      { label: 'الموقع الرسمي', href: 'https://baitalnokhada.com', external: true },
    ],
  },
  {
    company: 'Lloyds British Egypt',
    logo: '/logos/lloyds-british-egypt.webp',
    badgeText: 'LB',
    badgeColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    role: 'أخصائي السيو التقني (Technical SEO Specialist)',
    period: '2023 — 2024',
    location: 'القاهرة، مصر',
    highlights: [
      'تنفيذ تدقيق تقني شامل لموقع خدمات الفحص الهندسي ومعدات الرفع الصناعية.',
      'تحسين الظهور في نتائج البحث المحلية والإقليمية لرفع استفسارات الشركات الكبرى (B2B).',
      'معالجة أخطاء الزحف، وتكرار الروابط القانونية (Canonicals)، والسكربتات المعطلة للعرض في الصفحات الأساسية.',
    ],
    links: [
      { label: 'إثبات التدقيق', href: '/ar/seo' },
    ],
  },
  {
    company: 'Inspire Design Solution',
    logo: '/logos/inspire-design-solution.webp',
    badgeText: 'ID',
    badgeColor: 'text-zinc-300 border-zinc-700 bg-zinc-900',
    role: 'أخصائي التسويق والمنصات الرقمية (Marketing & Digital Specialist)',
    period: '2022 — 2023',
    location: 'الجيزة، مصر',
    highlights: [
      'صياغة وتنفيذ حملات التسويق الرقمي متعددة القنوات واستراتيجيات الوصول العضوي.',
      'تحليل مسارات تحويل المستخدمين وتفعيل تتبع الأحداث والأهداف عبر أدوات التحليلات.',
      'المساهمة في بناء الهوية الرقمية وتوسيع الانتشار الترويجي عبر المنصات.',
    ],
  },
];

export default function ArabicExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      dir="rtl"
      className="w-full py-24 border-t border-zinc-900 bg-black text-white selection:bg-[#ff2e7e] selection:text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* عنوان القسم */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-right"
        >
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            الخبرات العملية<span className="text-[#ff2e7e]">.</span>
          </h2>
        </motion.div>

        {/* حاوية التايم لاين المركزي التفاعلي */}
        <div ref={containerRef} className="relative">
          
          {/* الخط العمودي الثابت في الخلفية */}
          <div className="absolute right-5 md:right-1/2 top-2 bottom-2 w-[1px] bg-zinc-800 md:translate-x-1/2" />

          {/* شعاع التقدم المتحرك مع السكرول */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute right-5 md:right-1/2 top-2 w-[1.5px] bg-gradient-to-b from-[#ff2e7e] via-white to-[#ff2e7e] md:translate-x-1/2 origin-top z-10"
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
                  {/* نقطة الارتكاز على التايم لاين */}
                  <div className="absolute right-5 md:right-1/2 translate-x-1/2 top-6 z-20 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-black border-2 border-[#ff2e7e] shadow-[0_0_12px_rgba(255,46,126,0.75)]" />
                  </div>

                  {/* بطاقة المسمى الوظيفي والمسؤوليات */}
                  <div
                    className={`pr-14 md:pr-0 w-full md:w-1/2 ${
                      isEven ? 'md:pl-12' : 'md:pr-12'
                    }`}
                  >
                    <div className="group p-6 md:p-7 rounded-2xl bg-[#09090b] border border-zinc-900 hover:border-zinc-800 transition-all duration-300 shadow-lg text-right">
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-zinc-100">
                        {exp.role}
                      </h3>

                      <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-zinc-400 leading-relaxed list-none">
                        {exp.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="text-[#ff2e7e] mt-1.5 text-[10px] shrink-0">●</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* روابط الإثبات والموقع */}
                      {exp.links && exp.links.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center gap-4">
                          {exp.links.map((item, lIdx) =>
                            item.external ? (
                              <a
                                key={lIdx}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
                              >
                                <span>{item.label}</span>
                                <span>↖</span>
                              </a>
                            ) : (
                              <Link
                                key={lIdx}
                                href={item.href}
                                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-[#ff2e7e] transition-colors underline underline-offset-4"
                              >
                                <span>{item.label}</span>
                                <span>↖</span>
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* شعار الشركة، الاسم، الفترة والموقع */}
                  <div
                    className={`pr-14 md:pr-0 w-full md:w-1/2 mt-4 md:mt-3 ${
                      isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-3.5 ${
                        !isEven ? 'md:flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {/* مربع لوجو الشركة */}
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
                        <div dir="ltr" className="text-lg md:text-xl font-bold text-white tracking-tight">
                          {exp.company}
                        </div>
                        <div className="text-xs font-mono text-zinc-400 mt-0.5">
                          {exp.period}
                        </div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">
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