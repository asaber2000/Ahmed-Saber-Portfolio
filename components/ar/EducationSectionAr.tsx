'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CredentialLink {
  label: string;
  url: string;
}

interface EducationItem {
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  credentials?: CredentialLink[];
  badge?: string;
}

// العمود الأول: الدرجة الأكاديمية + شهادات السيو، الجيو والأناليتكس (GA4)
const leftColumnItems: EducationItem[] = [
  {
    title: 'بكالوريوس التجارة (Bachelor of Commerce)',
    issuer: 'جامعة عين شمس — Ain Shams University',
    year: '2022',
    badge: 'شهادة جامعية',
  },
  {
    title: 'AI Search: Understanding and tracking visibility with SE Ranking’s toolkit',
    issuer: 'SE Ranking',
    year: '2026',
    credentialUrl: 'https://academy.seranking.com/en_gb/verifycertificate/?uuid=b3a0f9b1-c529-4fdb-9186-2125cd1b616d',
  },
  {
    title: 'Ahrefs Certified Marketing Platform',
    issuer: 'Ahrefs Academy',
    year: '2025',
    credentialUrl: 'https://ahrefs.com',
  },
  {
    title: 'Google Analytics 4 Certification (GA4)',
    issuer: 'Google Skillshop',
    year: '2024',
    credentialUrl: 'https://skillshop.credential.net/d21f0ac0-0c80-4472-a24e-c18b45fe669e#acc.BeYTDEGj',
  },
  {
    title: 'International & Local SEO Certification',
    issuer: 'SEMrush Academy',
    year: '2024',
    credentials: [
      {
        label: 'International SEO',
        url: 'https://static.semrush.com/academy/certificates/b44f3fff09/ahmed-saber_30.pdf',
      },
      {
        label: 'Local SEO',
        url: 'https://static.semrush.com/academy/certificates/451aaac495/ahmed-saber_1.pdf',
      },
    ],
  },
  {
    title: 'HubSpot Inbound SEO Specialist (I & II)',
    issuer: 'HubSpot Academy',
    year: '2024',
    credentialUrl: 'https://app-eu1.hubspot.com/academy/achievements/0643dlns/en/1/ahmed-saber-abdelmule/seo-ii',
  },
  {
    title: 'SE Ranking Certification Exam',
    issuer: 'SE Ranking',
    year: '2025',
    credentialUrl: 'https://academy.seranking.com/en_gb/verifycertificate/?uuid=229d14c4-22e5-446b-9364-10ee121a7ad0',
  },
];

// العمود الثاني: الكلاود من AWS وشهادات جوجل السحابية وبايثون
const rightColumnItems: EducationItem[] = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    badge: 'مسار تدريبي مكتمل',
  },
  {
    title: 'AWS SimuLearn - Cloud Practitioner Badge',
    issuer: 'Amazon Web Services (AWS) • Credly Verified',
    year: '2026',
    credentialUrl: 'https://www.credly.com/badges/ed1b017e-c533-4f5e-816f-b91bdfc6e5cc/linked_in_profile',
  },
  {
    title: 'Vertex AI: Model Evaluation & Deployments',
    issuer: 'Google Cloud Platform',
    year: '2025',
    credentialUrl: 'https://www.skills.google/public_profiles/e5e70a67-045a-4c1d-90fd-685ed6c31fb8/badges/19194635',
  },
  {
    title: 'Generative AI Operations on Cloud',
    issuer: 'Google Cloud Platform',
    year: '2025',
    credentialUrl: 'https://www.skills.google/public_profiles/e5e70a67-045a-4c1d-90fd-685ed6c31fb8/badges/18951729',
  },
  {
    title: 'Model Armor: Securing AI Deployments',
    issuer: 'Google Cloud Platform',
    year: '2025',
    credentialUrl: 'https://www.skills.google/public_profiles/e5e70a67-045a-4c1d-90fd-685ed6c31fb8/badges/19975928',
  },
  {
    title: 'Python for Scripting & Automation',
    issuer: 'Kaggle Verified',
    year: '2025',
    credentialUrl: 'https://www.kaggle.com/learn/certification/ahmedsaber909/python',
  },
];

export default function ArabicEducationSection() {
  const renderCredentialRow = (item: EducationItem, idx: number) => {
    const hasSingleLink = Boolean(item.credentialUrl && item.credentialUrl !== '#');
    const hasMultipleLinks = Boolean(item.credentials && item.credentials.length > 0);

    return (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
        className="group pb-5 border-b border-zinc-900/80 last:border-b-0 last:pb-0 flex items-start justify-between gap-4 text-right"
      >
        <div className="flex-1 min-w-0">
          {hasSingleLink ? (
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div dir="auto" className="text-[15px] sm:text-base md:text-[17px] font-medium tracking-normal text-white/95 group-hover:text-white transition-colors leading-snug text-right">
                {item.title}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs md:text-[13px] text-zinc-400 tracking-normal">
                <span dir="auto">{item.issuer}</span>
                <span>•</span>
                <span className="text-zinc-300 group-hover:text-white underline underline-offset-4 decoration-zinc-700 group-hover:decoration-white transition-colors">
                  عرض الشهادة ↖
                </span>
              </div>
            </a>
          ) : (
            <div>
              <div dir="auto" className="text-[15px] sm:text-base md:text-[17px] font-medium tracking-normal text-white/95 leading-snug text-right">
                {item.title}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs md:text-[13px] text-zinc-400 tracking-normal">
                <span dir="auto">{item.issuer}</span>

                {hasMultipleLinks &&
                  item.credentials!.map((cred, cIdx) => (
                    <React.Fragment key={cIdx}>
                      <span>•</span>
                      <a
                        href={cred.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-colors"
                      >
                        {cred.label} ↗
                      </a>
                    </React.Fragment>
                  ))}

                {!hasMultipleLinks && item.badge && (
                  <>
                    <span>•</span>
                    <span className="text-zinc-300">{item.badge}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="text-xs md:text-[13px] text-zinc-400 group-hover:text-zinc-300 tracking-normal transition-colors shrink-0 pt-0.5">
          {item.year}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="education"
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
          className="mb-12 md:mb-16 text-right"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white/95">
            التعليم والشهادات المعتمدة<span className="text-[#4f46e5]">.</span>
          </h2>
          <p className="text-[13px] md:text-sm text-zinc-400 mt-2 tracking-normal leading-relaxed">
            التأهيل الأكاديمي، والشهادات المعتمدة في الحوسبة السحابية من AWS و Google Cloud، وتحسين محركات البحث.
          </p>
        </motion.div>

        {/* شبكة العمودين */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          
          {/* العمود 01: التأهيل الأكاديمي والسيو و GEO */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-xs font-medium tracking-normal text-[#4f46e5] pb-3 border-b border-zinc-800 flex items-center justify-between gap-3"
            >
              <span>01 / الدراسة الجامعية، السيو و GEO</span>
              <span className="text-zinc-400 shrink-0">7 شهادات</span>
            </motion.div>
            
            <div className="space-y-5">
              {leftColumnItems.map((item, idx) => renderCredentialRow(item, idx))}
            </div>
          </div>

          {/* العمود 02: الحوسبة السحابية والأتمتة */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-xs font-medium tracking-normal text-zinc-300 pb-3 border-b border-zinc-800 flex items-center justify-between gap-3"
            >
              <span>02 / الحوسبة السحابية والأتمتة</span>
              <span className="text-zinc-400 shrink-0">6 شهادات</span>
            </motion.div>
            
            <div className="space-y-5">
              {rightColumnItems.map((item, idx) => renderCredentialRow(item, idx))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}