'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import NavbarAr from '@/components/ar/NavbarAr';
import FooterAr from '@/components/ar/FooterAr';

const getImgSrc = (name: string) => {
  if (!name) return '';
  const cleanPath = name.startsWith('/') ? name : `/${name}`;
  return encodeURI(cleanPath);
};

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

function CinemaProofCardAr({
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
      className={`p-5 sm:p-7 rounded-3xl bg-[#0a0a0c] border ${borderHighlight} shadow-2xl transition-colors space-y-4 text-right`}
    >
      {/* شريط المعلومات العلوي */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`px-3 py-1 rounded-full border text-[11px] font-medium tracking-normal ${badgeStyles[badgeColor]}`}
          >
            {badge}
          </span>
          {metricRight && (
            <span dir="ltr" className="text-xs font-medium text-zinc-300">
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

      {/* عرض الصورة بكامل العرض مع أيقونة التكبير داخل الصورة والشريط السفلي */}
      <div
        onClick={() => onOpenZoom(getImgSrc(imgName))}
        className="w-full rounded-2xl overflow-hidden border border-zinc-800/90 bg-zinc-950 cursor-zoom-in group shadow-xl"
      >
        <div className="relative">
          <span
            title="معاينة التقرير بدقة كاملة"
            className="absolute bottom-2.5 left-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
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

export default function ArabicSeoCaseStudies() {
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
    <div
      dir="rtl"
      className="min-h-screen bg-black text-white font-sans selection:bg-[#4f46e5] selection:text-white"
    >
      <NavbarAr />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-28 text-right">
        {/* رابط العودة */}
        <Link
          href="/ar"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors mb-8"
        >
          <span>→</span>
          <span>العودة إلى الرئيسية</span>
        </Link>

        {/* العنوان الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-normal text-white leading-tight">
            السيو التقني والظهور في محركات الذكاء الاصطناعي (GEO)<span className="text-[#4f46e5]">.</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-300/90 mt-3 max-w-2xl leading-relaxed">
            تدقيق تقني موثق، تسريع الأداء لأقل من ثانية، صدارة النتائج التجارية في الإمارات، وظهور مرجعي في Google AI Overviews.
          </p>
        </motion.div>

        {/* أزرار التبديل بين دراسات الحالة */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: luxuryEase }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#0c0c0e] border border-zinc-900 mb-14 max-w-2xl"
        >
          <button
            onClick={() => setActiveTab('nokhada')}
            className={`py-3 px-5 rounded-xl text-xs sm:text-sm font-medium tracking-normal transition-all ${
              activeTab === 'nokhada'
                ? 'bg-zinc-900 text-white border border-zinc-700/80 shadow-lg'
                : 'text-zinc-300 hover:text-zinc-200'
            }`}
          >
            01. مصنع بيت النوخذة للخيام (الإمارات والسعودية)
          </button>

          <button
            onClick={() => setActiveTab('lloyds')}
            className={`py-3 px-5 rounded-xl text-xs sm:text-sm font-medium tracking-normal transition-all ${
              activeTab === 'lloyds'
                ? 'bg-zinc-900 text-white border border-zinc-700/80 shadow-lg'
                : 'text-zinc-300 hover:text-zinc-200'
            }`}
          >
            02. لويدز بريتش للفحوصات الهندسية (مصر)
          </button>
        </motion.div>

        {/* ========================================================= */}
        {/* التبويب الأول: بيت النوخذة للخيام والمظلات                 */}
        {/* ========================================================= */}
        {activeTab === 'nokhada' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="space-y-24"
          >
            {/* بطاقة نظرة عامة + 8 مؤشرات رئيسية */}
            <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl bg-gradient-to-b from-[#111116] via-[#0a0a0d] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.22)] space-y-7 overflow-hidden">
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/50 to-transparent" />

              <div>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-indigo-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
                  دراسة حالة رئيسية • ريادة السوق في الإمارات والسعودية
                </span>
                <h2 className="text-2xl md:text-3xl font-medium tracking-normal text-white mt-2">
                  بيت النوخذة للخيام والمظلات القماشية
                </h2>
                <p className="text-sm text-zinc-300/85 mt-2 leading-relaxed max-w-3xl">
                  خبرة تصنيع تمتد لأكثر من 30 عاماً في الإمارات. تطوير شامل لسرعة Core Web Vitals، ومضاعفة ظهور Search Console ستة أضعاف، وتحصين ترويسات الأمان، وصدارة نتائج الذكاء الاصطناعي.
                </p>
              </div>

              {/* 8 مؤشرات رئيسية موحّدة (صفين × 4 خانات) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-2">
                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium text-zinc-300">سرعة LCP</span>
                    <span dir="ltr" className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">-82%</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    4.9s → 889ms
                  </div>
                  <div dir="ltr" className="text-[11px] text-zinc-300 mt-1.5 text-right">
                    Grade E (36%) → Grade A (93%)
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">مرات الظهور</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">6 أضعاف</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    +595%
                  </div>
                  <div dir="ltr" className="text-[13px] text-zinc-300 mt-1.5 text-right">
                    17.3K → 103K / Month
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">متوسط الترتيب</span>
                    <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 px-2 py-0.5 rounded-md">الصفحة 1</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    21 → 8.5
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    موثق في Search Console
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">أمان HTTP</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">محصّن</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    Grade D → A
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    تأمين الترويسات الستة بالكامل
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">مستخدمو GA4</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">نشط</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    +239%
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    9.3 آلاف مستخدم • فوق المتوسط
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">الروابط الخلفية</span>
                    <span className="text-[11px] font-medium text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded-md">503 رابط</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    +374.6%
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    نمو موثق عبر Mangools
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">نتائج الإمارات</span>
                    <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">صدارة</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    Rank #1
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    Google.ae و Bing Sitelinks
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-medium text-zinc-300">AI Overviews</span>
                    <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 px-2 py-0.5 rounded-md">GEO</span>
                  </div>
                  <div dir="ltr" className="text-lg sm:text-2xl font-semibold tracking-tight text-white text-right">
                    #1 Cited
                  </div>
                  <div className="text-[13px] text-zinc-300 mt-1.5">
                    مرجع أول بالعربي والإنجليزي
                  </div>
                </div>
              </div>
            </div>

            {/* ===================================================== */}
            {/* المرحلة 01: السرعة والأداء أولاً (قبل -> بعد)         */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  المرحلة 01 / هندسة السرعة ومؤشرات Core Web Vitals
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  طفرة سرعة الأداء: تقليص وقت التحميل من 4.9 ثانية إلى 889 مللي ثانية
                </h3>
                <p className="text-xs md:text-sm text-zinc-300 mt-2 max-w-3xl leading-relaxed">
                  معالجة الملفات المعطلة للعرض، وضغط أكواد CSS الحرجة لتحقيق تحميل في أقل من ثانية على الهواتف.
                </p>
              </div>

              <div className="space-y-10">
                <CinemaProofCardAr
                  badge="● قبل التحسين • فحص السرعة الأولي"
                  badgeColor="red"
                  metricRight="GTmetrix Grade E (36%) • 4.9s LCP"
                  title="بطء التحميل عند استلام الموقع (4.9 ثانية LCP)"
                  subtitle="ملفات JavaScript و CSS غير المضغوطة تسببت في تأخير عرض المحتوى وارتفاع معدل الارتداد على الهواتف."
                  imgName="seo/gtmetrix-before.webp"
                  alt="تقرير GTmetrix قبل التحسين"
                  footerLeft="وقت التحميل: 4.9 ثانية"
                  footerCenter="التقييم الأولي: 36% (Grade E)"
                  footerRight="معدل ارتداد مرتفع على الهواتف"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بعد التحسين • قفزة في سرعة الأداء"
                  badgeColor="emerald"
                  metricRight="GTmetrix Grade A (93%) • 889ms LCP"
                  title="نتيجة التدخل الهندسي: الوصول إلى Grade A (93%) وتحميل في أقل من ثانية (889ms)"
                  subtitle="ضغط ملفات CSS الحرجة، تفعيل التحميل الكسول للصور والوسائط، وتحسين مؤشرات Core Web Vitals لتقليص وقت العرض من 4.9 ثانية إلى 889 مللي ثانية."
                  imgName="seo/gtmetrix-baitalnokhada-after.webp"
                  alt="تقرير GTmetrix بعد التحسين"
                  footerLeft="تقليص التحميل إلى 889ms (-82%)"
                  footerCenter="ارتفاع التقييم إلى 93% (Grade A)"
                  footerRight="TBT: 48ms • CLS: 0"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* المرحلة 02: تضاعف الترافيك (GSC, GA4, SEMrush, Mangools) */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  المرحلة 02 / تضاعف الزيارات العضوية والظهور
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  6 أضعاف نمو في البحث: إثباتات Google Search Console و GA4 و SEMrush
                </h3>
                <p className="text-xs md:text-sm text-zinc-300 mt-2 max-w-3xl leading-relaxed">
                  بيانات موثقة توضح رحلة النمو من الصفحة الثالثة في يونيو 2024 إلى أكثر من 103,000 ظهور شهري و9.3 آلاف مستخدم نشط في GA4.
                </p>
              </div>

              <div className="space-y-10">
                <CinemaProofCardAr
                  badge="● قبل التحسين • يونيو 2024"
                  badgeColor="red"
                  metricRight="17.3K Impr • Avg Pos 21"
                  title="تقرير Google Search Console عند استلام الموقع (يونيو 2024)"
                  subtitle="عند استلام الدومين كانت الكلمات التجارية للخيام والمظلات متأخرة في الصفحة الثالثة مع معدل نقر منخفض."
                  imgName="seo/search-console-jun-2024.jpg"
                  alt="Search Console يونيو 2024 قبل التحسين"
                  footerLeft="إجمالي النقرات: 384"
                  footerCenter="17,300 ظهور • نسبة النقر: 2.2%"
                  footerRight="متوسط الترتيب: 21 (الصفحة 3)"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بعد التحسين • آخر 28 يوماً"
                  badgeColor="emerald"
                  metricRight="103K Impr (+595%) • Avg Pos 8.5"
                  title="تقرير Google Search Console: تضاعف الظهور 6 أضعاف والوصول للصفحة الأولى"
                  subtitle="إعادة هيكلة الصفحات باللغتين، بناء البيانات المنظمة (Schema)، وتحسين الصفحات التجارية دفعت متوسط الترتيب مباشرة للصفحة الأولى."
                  imgName="seo/GSC-last28-baitalnokhada.webp"
                  alt="Search Console آخر 28 يوماً بعد التحسين"
                  footerLeft="إجمالي النقرات: 701 (+82.5%)"
                  footerCenter="103,000 ظهور (+595%)"
                  footerRight="متوسط الترتيب: 8.5 (الصفحة 1)"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● موثق عبر Google Analytics 4"
                  badgeColor="emerald"
                  metricRight="9.3K Active Users (+239%)"
                  title="تحليلات Google Analytics 4: 9.3 آلاف مستخدم نشط"
                  subtitle="تجاوز متوسط أداء القطاع الصناعي مع ارتفاع مدة تصفح المواصفات الهندسية وطلبات عروض الأسعار المباشرة."
                  imgName="seo/GA4.jpg"
                  alt="تقرير GA4"
                  footerLeft="المستخدمون النشطون: 9,300"
                  footerCenter="معدل النمو: +239%"
                  footerRight="تجاوز متوسط القطاع"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بعد التحسين • طفرة الزيارات في SEMrush"
                  badgeColor="emerald"
                  metricRight="935+ زيارة شهرية • ذروة ~1.3K"
                  title="انفجار الزيارات العضوية في SEMrush: تعويض الإعلانات المدفوعة بالنمو الطبيعي"
                  subtitle="الاستحواذ على الكلمات البحثية عالية القيمة لتأجير وتصنيع الخيام والهناجر، مما ضاعف الزيارات المجانية وقلل الاعتماد على الإعلانات المدفوعة."
                  imgName="seo/organic-traffic-semruch-before.jpg"
                  alt="طفرة الزيارات العضوية في SEMrush"
                  footerLeft="ذروة الزيارات العضوية: ~1.3K"
                  footerCenter="تقليل الاعتماد على الإعلانات"
                  footerRight="زيارات تجارية عالية الجودة"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بعد التحسين • SEMrush"
                  badgeColor="emerald"
                  metricRight="Top 3 & Top 10 Dominance"
                  title="توسع الكلمات المفتاحية العضوية في SEMrush"
                  subtitle="قفزة كبيرة في عدد الكلمات المصنفة ضمن المراكز الثلاثة الأولى والعشرة الأولى في أسواق الخليج."
                  imgName="seo/organic-keywords-semruch.jpg"
                  alt="كلمات SEMrush"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بناء الموثوقية الخارجية (Off-Page SEO)"
                  badgeColor="amber"
                  metricRight="+374.6% Backlinks • 503 Active"
                  title="نمو الروابط الخلفية (+374.6%) الموثق عبر Mangools"
                  subtitle="بناء شبكة روابط خلفية نظيفة وعالية الموثوقية في الأدلة التجارية والمنصات الصناعية بالمنطقة."
                  imgName="seo/mangools-backlinks-bait.jpg"
                  alt="الروابط الخلفية في Mangools"
                  footerLeft="503 رابط خلفي نشط"
                  footerCenter="نمو بنسبة +374.6%"
                  footerRight="ملف روابط نظيف 100%"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* المرحلة 03: تحصين الأمان (قبل -> بعد)                  */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  المرحلة 03 / تحصين البنية التحتية والأمان
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  ترقية ترويسات الأمان HTTP Security Headers: من Grade D إلى Grade A
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCardAr
                  badge="● قبل التحسين • ثغرات الترويسات"
                  badgeColor="red"
                  metricRight="Security Headers Grade D"
                  title="غياب بروتوكولات الحماية عند الفحص الأولي"
                  subtitle="عدم تفعيل HSTS وغياب ترويسات X-Frame و Content-Type، مما يضعف ثقة المتصفحات ومحركات البحث."
                  imgName="seo/3http-headers.webp"
                  alt="ترويسات HTTP قبل التحسين"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● بعد التحسين • بنية محصّنة"
                  badgeColor="emerald"
                  metricRight="Security Headers Grade A Verified"
                  title="تأمين ترويسات الاستجابة بالكامل (Grade A)"
                  subtitle="تفعيل جميع بروتوكولات الحماية الستة: Content-Security-Policy و Permissions-Policy و Strict-Transport-Security (HSTS) و X-Frame-Options و Referrer-Policy و X-Content-Type-Options."
                  imgName="seo/Security-headers-baitalnokhada.webp"
                  alt="ترويسات HTTP بعد التحسين"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* المرحلة 04: تصدر المركز الأول #1 (SERP)               */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  المرحلة 04 / تصدر نتائج البحث (SERP)
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  المركز الأول (#1) في الكلمات التجارية الأعلى بحثاً في الإمارات (عربي وإنجليزي)
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCardAr
                  badge="● متتبع الترتيب • صدارة الكلمات العربية"
                  badgeColor="emerald"
                  metricRight="Verified #1"
                  title="جدول ترتيب الكلمات المفتاحية العربية: المركز #1 في الإمارات"
                  subtitle="تصدر الكلمات التجارية الأعلى بحثاً لتأجير وتصنيع الخيام الهرمية وخيام الفعاليات والمعارض."
                  imgName="rank1.jpg"
                  alt="جدول ترتيب الكلمات العربية"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● متتبع الترتيب • صدارة الكلمات الإنجليزية"
                  badgeColor="emerald"
                  metricRight="Verified #1"
                  title="جدول ترتيب الكلمات المفتاحية الإنجليزية: المركز #1 في الإمارات"
                  subtitle="الحفاظ على المركز الأول للكلمات التجارية الخاصة بتوريد وتأجير الخيام والهناجر."
                  imgName="Rank1-(2).jpg"
                  alt="جدول ترتيب الكلمات الإنجليزية"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● إثبات حي من Google.ae"
                  badgeColor="emerald"
                  metricRight="#1 Organic Result"
                  title='نتيجة بحث حية في Google.ae: "Tent Rental Company in Dubai"'
                  subtitle="الاستحواذ على المركز الأول عضوياً متفوقاً على المنصات الإعلانية والأدلة المنافسة."
                  imgName="tent-rental-company-in-dubai.jpg"
                  alt="نتيجة جوجل دبي"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● إثبات حي من Google.ae"
                  badgeColor="emerald"
                  metricRight="#1 Organic Result"
                  title='نتيجة بحث حية في Google.ae: "Tent Rental Company in UAE"'
                  subtitle="تصدر نتائج البحث على مستوى دولة الإمارات بالكامل لخدمات تصنيع وتأجير الخيام."
                  imgName="Tent-Rental-Company-in-UAE.jpg"
                  alt="نتيجة جوجل الإمارات"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● إثبات حي من Microsoft Bing"
                  badgeColor="emerald"
                  metricRight="#1 + Full Sitelinks"
                  title="محرك بحث Microsoft Bing: المركز الأول مع الروابط الفرعية الكاملة"
                  subtitle="ظهور متكامل يغطي الجزء العلوي من الصفحة مع روابط الأقسام المباشرة لزيادة التحويلات."
                  imgName="tent-rental-bing.jpg"
                  alt="نتيجة بحث Bing"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>

            {/* ===================================================== */}
            {/* المرحلة 05: الظهور في الذكاء الاصطناعي (GEO)          */}
            {/* ===================================================== */}
            <section className="space-y-8">
              <div className="border-b border-zinc-800 pb-5">
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  المرحلة 05 / الظهور في محركات الذكاء الاصطناعي (GEO)
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white">
                  الاستشهاد المباشر بالعلامة التجارية في Google AI Overviews
                </h3>
              </div>

              <div className="space-y-10">
                <CinemaProofCardAr
                  badge="● Google AI Overview (GEO)"
                  badgeColor="pink"
                  metricRight="المصدر المرجعي #1"
                  title='عبارة البحث: "الخيمة الهرمية في دبي"'
                  subtitle="يستخلص محرك Google AI مواصفات المنتج من الموقع كمرجع أساسي مع عرض الصور والروابط المباشرة."
                  imgName="الخيمة-الهرمية-في-دبيai.jpg"
                  alt="ظهور الخيمة الهرمية في Google AI"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● الموثوقية في الإجابات التوليدية"
                  badgeColor="pink"
                  metricRight="ترشيح مباشر للعلامة"
                  title='عبارة البحث: "افضل خيام في الامارات؟"'
                  subtitle="تصدر التوصيات الذكية مع إبراز خبرة الشركة الممتدة لأكثر من 26 عاماً وجودة التصنيع."
                  imgName="افضل-خيام-في-الإمارات.jpg"
                  alt="أفضل خيام في الإمارات AI"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● البحث التوليدي باللغة الإنجليزية"
                  badgeColor="pink"
                  metricRight="مصدر معتمد"
                  title='عبارة البحث: "Tent Rental in Dubai"'
                  subtitle="هيكلة البيانات المنظمة (Schema Markup) دفعت نموذج Google التوليدي للاعتماد على بيانات الشركة كمصدر موثوق."
                  imgName="tent rental in dubai google ai.png"
                  alt="ظهور Google AI بالإنجليزية"
                  onOpenZoom={openLightbox}
                />

                <CinemaProofCardAr
                  badge="● السيطرة على نتائج البحث التجارية"
                  badgeColor="emerald"
                  metricRight="ظهور متعدد العناصر"
                  title='عبارة البحث: "خيام معارض اورجانيك"'
                  subtitle="الاستحواذ المتزامن على شريط الصور، الخرائط، والنتائج العضوية الأولى في الجزء العلوي من الصفحة."
                  imgName="خيام معارض اورجانيك.jpg"
                  alt="خيام معارض اورجانيك"
                  onOpenZoom={openLightbox}
                />
              </div>
            </section>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* التبويب الثاني: لويدز بريتش مصر (Lloyds British Egypt)    */}
        {/* ========================================================= */}
        {activeTab === 'lloyds' && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="space-y-12 md:space-y-16"
          >
            {/* 1. القسم التمهيدي واستعراض الإثباتات */}
            <div className="relative p-6 sm:p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#111116] via-[#09090b] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.2)] overflow-hidden">
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/50 to-transparent" />

              <div className="space-y-5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/25 text-indigo-300 text-[11px] sm:text-xs font-medium tracking-normal">
                    دراسة حالة 02 • تدقيق Google Search Console
                  </span>
                  <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-medium tracking-normal">
                    فحص واعتماد معدات الرفع الصناعية (B2B)
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white leading-snug">
                  مضاعفة الظهور العضوي لخدمات فحص واعتماد معدات الرفع الهندسية
                </h2>

                <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed max-w-3xl">
                  إعادة بناء حضور محركات البحث لأبرز جهة معتمدة لفحص معدات الرفع في مصر، عبر حل مشكلات الزحف التقنية، وتنظيف الصفحات المكررة غير المفيدة، واستقطاب طلبات عروض الأسعار (RFPs) من كبرى الشركات الصناعية.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>موثق عبر Google Search Console</span>
                  </div>
                  <span className="hidden sm:inline text-zinc-600">•</span>
                  <span>النطاق الجغرافي: القاهرة الكبرى وموانئ قناة السويس</span>
                  <span className="hidden sm:inline text-zinc-600">•</span>
                  <span className="text-emerald-400 font-medium">تنظيف شامل لمسارات الزحف بنسبة 100%</span>
                </div>
              </div>

              {/* الصور بالحجم الكامل ومتتالية */}
              <div className="mt-10 md:mt-12 space-y-10 md:space-y-12">

                {/* الصورة 1: نمو 6 أشهر في Google Search Console */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 text-xs text-zinc-300 border-b border-zinc-800">
                    <span>
                      Google Search Console: قفزة النقرات ومرات الظهور خلال 6 أشهر (+108% نمو في الظهور)
                    </span>
                    <button
                      type="button"
                      onClick={() => openLightbox(getImgSrc('last 6th vs. previos 6th.jpg'))}
                      className="self-start sm:self-auto text-indigo-300 hover:text-white underline underline-offset-4 transition-colors shrink-0"
                    >
                      معاينة التقرير الكامل ↖
                    </button>
                  </div>

                  <div
                    onClick={() => openLightbox(getImgSrc('last 6th vs. previos 6th.jpg'))}
                    className="w-full mt-4 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in group shadow-2xl"
                  >
                    <div className="relative">
                      <span
                        title="معاينة التقرير بدقة كاملة"
                        className="absolute bottom-2.5 left-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>

                      <img
                        src={getImgSrc('last 6th vs. previos 6th.jpg')}
                        alt="مقارنة 6 أشهر في Google Search Console لشركة لويدز بريتش مصر"
                        className="w-full h-auto block object-contain group-hover:scale-[1.005] transition-transform duration-500"
                      />
                    </div>

                    <div className="px-4 sm:px-5 py-3 bg-zinc-950 border-t border-zinc-800">
                      <span dir="ltr" className="text-xs text-zinc-200 leading-relaxed inline-block">
                        Clicks: 2.62K → 4.87K (+85.9%) • Impressions: 108K → 225K (+108.3%) • Avg Pos: 22.3 → 17.9
                      </span>
                    </div>
                  </div>
                </div>

                {/* الصورة 2: مؤشر الأداء والظهور */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 text-xs text-zinc-300 border-b border-zinc-800">
                    <span>
                      منحنى نمو الظهور والأداء في نتائج البحث (+413.93% نمو في مؤشر الأداء)
                    </span>
                    <button
                      type="button"
                      onClick={() => openLightbox(getImgSrc('performance ( last period).webp'))}
                      className="self-start sm:self-auto text-indigo-300 hover:text-white underline underline-offset-4 transition-colors shrink-0"
                    >
                      معاينة التقرير الكامل ↖
                    </button>
                  </div>

                  <div
                    onClick={() => openLightbox(getImgSrc('performance ( last period).webp'))}
                    className="w-full mt-4 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in group shadow-2xl"
                  >
                    <div className="relative">
                      <span
                        title="معاينة التقرير بدقة كاملة"
                        className="absolute bottom-2.5 left-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>

                      <img
                        src={getImgSrc('performance ( last period).webp')}
                        alt="مؤشر الأداء والظهور لشركة لويدز بريتش مصر"
                        className="w-full h-auto block object-contain group-hover:scale-[1.005] transition-transform duration-500"
                      />
                    </div>

                    <div className="px-4 sm:px-5 py-3 bg-zinc-950 border-t border-zinc-800">
                      <span dir="ltr" className="text-xs text-zinc-200 leading-relaxed inline-block">
                        Performance Index: 17.83/100 (+413.93%) • Visibility Index: 5.39/100 (+232.43%)
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 2. الأقسام التحليلية التفصيلية */}
            <div className="p-6 sm:p-8 md:p-12 rounded-3xl bg-[#09090b] border border-zinc-800/80 space-y-10 md:space-y-12">
              {/* القسم 1: سياق العمل */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-3 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium text-zinc-400">
                  01 / طبيعة الشركة والسوق المستهدف
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  مرجعية هندسية معتمدة للفحوصات غير الإتلافية (NDT) والسلامة الصناعية
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
                  تعمل شركة لويدز بريتش مصر كهيئة هندسية معتمدة تقدم اختبارات التحميل، واعتماد الحاويات البحرية، والفحوصات غير الإتلافية (NDT)، والتدريب المتخصص على السلامة. يعتمد نمو أعمال الشركة على الوصول المباشر لمديري المشتريات والمشاريع في شركات البترول، الترسانات البحرية، والمصانع الكبرى عندما يبحثون عن جهات اعتماد موثوقة في جوجل.
                </p>
              </motion.div>

              {/* القسم 2: التحدي */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-3 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium text-red-400/90">
                  02 / التحدي ونقطة البداية
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  تراجع ظهور صفحات الخدمات الرئيسية في نتائج البحث الأولى
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
                  عند مراجعة تقارير Google Search Console و Mangools في البداية، كان متوسط ترتيب الموقع متأخراً عند المركز 22.3 (في الصفحة الثالثة من جوجل). صفحات الخدمات الأساسية للشركة—مثل فحص واختبار المعدات الثقيلة واعتمادات السلامة الصناعية—كانت بعيدة عن أنظار مديري المشتريات بسبب تكرار عناوين الصفحات، ضعف الربط الداخلي بين الأقسام، وعدم توافق محتوى الصفحات مع الكلمات التي يبحث بها العملاء فعلياً.
                </p>
              </motion.div>

              {/* القسم 3: محاور الحل */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-5 pb-10 border-b border-zinc-900"
              >
                <div className="text-xs font-medium text-zinc-400">
                  03 / خطة العمل والتحسينات المنفذة
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  تنظيف الفهرسة، إعادة صياغة الصفحات، وتقوية الربط الداخلي
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-2">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">1. معالجة الروابط المكررة وأخطاء الفهرسة</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      حصر الروابط المتشابهة وتوحيدها باستخدام وسوم Canonical، مع إغلاق الصفحات المكسورة وتحديث خريطة الموقع (XML Sitemap) في Google Search Console.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">2. تحسين عناوين ووصف صفحات الخدمات</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      إعادة كتابة العناوين الرئيسية (Titles & H1) والوصف التعريفي لكل خدمة بحيث تطابق الكلمات التجارية التي يبحث بها مسؤولو الشركات والمصانع.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">3. إضافة البيانات المنظمة (Schema Markup)</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      ربط صفحات الخدمات بأكواد JSON-LD واضحة تعرّف محركات البحث بطبيعة نشاط الشركة، فروعها، واعتمادات السلامة التي تقدمها.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                    <div className="text-sm sm:text-base font-medium text-white mb-2">4. تقوية الربط الداخلي واستهداف المناطق الصناعية</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      بناء روابط داخلية منظمة توجه قوة الموقع نحو الصفحات الأهم، مع إبراز تواجد الشركة في المدن الصناعية الكبرى مثل العاشر من رمضان والسادات والإسكندرية والسويس.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* القسم 4: المنهجيات والأدوات المطبقة */}
              <div className="space-y-4 pb-10 border-b border-zinc-900">
                <div className="text-xs font-medium text-zinc-400">
                  04 / المنهجيات والأدوات التقنية المطبقة
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'تدقيق Google Search Console',
                    'تحسين ميزانية الزحف',
                    'إعادة هيكلة Canonical',
                    'الخرائط الدلالية لقطاع B2B',
                    'بيانات JSON-LD المنظمة',
                    'هندسة Core Web Vitals',
                    'تحسين استعلامات القطاع الصناعي',
                    'توزيع قوة الروابط الداخلية',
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

              {/* القسم 5: النتائج والأثر المحقق */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-5"
              >
                <div className="text-xs font-medium text-zinc-400">
                  05 / النتائج المحققة ومؤشرات النمو
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-normal text-white">
                  جودة الزيارات واستقرار الفهرسة في محركات البحث
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-2">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">مرات الظهور (6 أشهر)</span>
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">تضاعف 2x</span>
                    </div>
                    <div dir="ltr" className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-right">
                      +108.3%
                    </div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      ارتفاع مرات الظهور من 108K إلى 225K خلال 6 أشهر، مع تقدم متوسط ترتيب الموقع من المركز 22.3 إلى 17.9.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">مؤشر الأداء العام</span>
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">موثق</span>
                    </div>
                    <div dir="ltr" className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-right">
                      +413.9%
                    </div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      صعود مستمر في مؤشر الأداء (17.83/100) ومؤشر الظهور في نتائج البحث (+232.4%) للكلمات التجارية الخاصة بالقطاع.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0d0d10] border border-zinc-800/90">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-300">النقرات العضوية</span>
                      <span className="text-[11px] font-medium text-indigo-300 bg-[#4f46e5]/15 border border-[#4f46e5]/25 px-2 py-0.5 rounded-md">عملاء B2B</span>
                    </div>
                    <div dir="ltr" className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-right">
                      +85.9%
                    </div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      تضاعف الزيارات المجانية من 2.62K إلى 4.87K نقرة خلال 6 أشهر من شركات المقاولات والمصانع الباحثة عن خدمات الفحص.
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-xs text-zinc-400">
                  تم التحقق من جميع المؤشرات عبر سجلات التغطية ومرات الظهور في Google Search Console وتقارير الفحص التقني.
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

      </main>

      {/* عارض الصور المكبرة التفاعلي (LIGHTBOX WITH ZOOM) */}
      {lightboxImg && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md"
        >
          {/* شريط أدوات التكبير */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-7xl flex items-center justify-between mb-4 px-4 py-2.5 rounded-2xl bg-zinc-900/95 border border-zinc-800"
          >
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                disabled={zoomLevel <= 1}
                className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-medium text-white"
              >
                - تصغير
              </button>
              <span dir="ltr" className="px-2.5 text-xs font-medium text-emerald-400">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                disabled={zoomLevel >= 2.5}
                className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-medium text-white"
              >
                + تكبير
              </button>
              {zoomLevel > 1 && (
                <button
                  onClick={() => setZoomLevel(1)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-300"
                >
                  إعادة ضبط
                </button>
              )}
            </div>

            <button
              onClick={closeLightbox}
              className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium"
            >
              إغلاق ✕
            </button>
          </div>

          {/* حاوية التمرير والتكبير */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-7xl max-h-[84vh] w-full overflow-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-3 flex items-center justify-center"
          >
            <img
              src={lightboxImg}
              alt="معاينة التقرير بدقة كاملة"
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

      <FooterAr />
    </div>
  );
}