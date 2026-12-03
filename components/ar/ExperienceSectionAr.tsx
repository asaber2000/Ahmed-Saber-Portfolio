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
    badgeColor: 'text-[#4f46e5] border-[#4f46e5]/30 bg-[#4f46e5]/10',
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
      className="w-full py-24 border-t border-zinc-900 bg-black text-white selection:bg-[#4f46e5] selection:text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">

        {/* عنوان القسم */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20 text-right"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white/95">
            الخبرات العملية<span className="text-[#4f46e5]">.</span>
          </h2>
        </motion.div>

        {/* حاوية التايم لاين المركزي التفاعلي */}
        <div ref={containerRef} className="relative">

          {/* الخط العمودي الثابت في الخلفية */}
          <div className="absolute right-7 md:right-1/2 top-4 bottom-4 w-px bg-zinc-800/80 md:translate-x-1/2" />

          {/* شعاع التقدم الأبيض السادة مع السكرول */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute right-7 md:right-1/2 top-4 w-[1.5px] bg-white md:translate-x-1/2 origin-top z-10"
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
                  className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* مربع لوجو الشركة مباشرة على محور التايم لاين */}
                  <div className="absolute right-7 md:right-1/2 translate-x-1/2 top-[66px] md:top-4 z-20">
                    <div
                      className={`w-11 h-11 md:w-12 md:h-12 rounded-xl border border-zinc-800 overflow-hidden flex items-center justify-center text-xs font-medium shadow-md ${exp.logo ? 'bg-white p-1.5' : exp.badgeColor
                        }`}
                    >
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        exp.badgeText
                      )}
                    </div>
                  </div>

                  {/* بطاقة المسمى الوظيفي والمسؤوليات */}
                  <div
                    className={`order-2 md:order-1 pr-16 md:pr-0 w-full md:w-1/2 mt-3.5 md:mt-0 ${isEven ? 'md:pl-12' : 'md:pr-12'
                      }`}
                  >
                    <div className="group p-6 md:p-7 rounded-xl bg-[#050506] border border-zinc-900 hover:border-zinc-800 transition-all duration-300 text-right">
                      <h3 className="text-base sm:text-lg md:text-xl font-medium tracking-normal text-white leading-snug">
                        {exp.role}
                      </h3>

                      <ul className="mt-4 space-y-3 text-sm text-zinc-200/90 leading-relaxed tracking-normal list-none">
                        {exp.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-[1px] bg-zinc-400 mt-2 shrink-0" />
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
                                className="inline-flex items-center gap-1 text-xs font-medium tracking-normal text-zinc-300 hover:text-white transition-colors underline underline-offset-4"
                              >
                                <span>{item.label}</span>
                                <span>↖</span>
                              </a>
                            ) : (
                              <Link
                                key={lIdx}
                                href={item.href}
                                className="inline-flex items-center gap-1 text-xs font-medium tracking-normal text-zinc-300 hover:text-[#4f46e5] transition-colors underline underline-offset-4"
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

                 {/* اسم الشركة، الفترة والموقع (فوق البطاقة في الموبايل وبجانب المحور في الديسكتوب) */}
                  <div 
                    className={`order-1 md:order-2 pr-16 md:pr-0 w-full md:w-1/2 md:mt-3.5 ${
                      isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                    }`}
                  >
                    <div className={`flex flex-col ${!isEven ? 'md:items-end' : 'md:items-start'}`}>
                      <div dir="ltr" className="text-base sm:text-lg font-medium tracking-normal text-white">
                        {exp.company}
                      </div>
                      <div className="text-xs text-zinc-400 tracking-normal mt-0.5">
                        {exp.period}
                      </div>
                      <div className="text-xs text-zinc-500 tracking-normal mt-0.5">
                        {exp.location}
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