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
    tag: 'إعادة بناء شاملة وهجرة سحابية (Full-Stack Rebuild)',
    title: 'موقع بيت النوخذة',
    category: 'معمارية Next.js ثنائية اللغة، Sanity CMS وسحابة AWS',
    status: 'يعمل في بيئة الإنتاج',
    liveUrl: 'https://baitalnokhada.com',
    description:
      'بنيت المنصة من الصفر باستخدام React و Next.js ونظام إدارة المحتوى المنفصل Sanity Headless CMS لاستبدال الموقع القديم البطيء بمنصة عصرية ثنائية اللغة (عربي / إنجليزي). نُشرت على شبكة Vercel مع توزيع الوسائط عبر AWS S3 و CloudFront، محققة أعلى سرعات GTmetrix مع نقل نطاق GoDaddy DNS من استضافة Kinsta دون فقدان أي ترتيب أو سلطة سيو ممتدة لأكثر من 25 عاماً.',
    architecturePoints: [
      'بنية برمجية ثنائية اللغة من الصفر: تقسيم نظيف للمجلدات (/app, /ar, /components) مع حركات انسيابية حديثة ومكونات واجهة مستخدم قابلة لإعادة الاستخدام.',
      'توزيع سحابي هجين للوسائط (Hybrid Cloud & CDN): الاستضافة على Vercel Edge مع ربط AWS S3 و CloudFront CDN للفيديوهات والملفات الثابتة، إلى جانب Sanity CDN لصور المحتوى.',
      'لوحة تحكم Sanity Headless CMS بدون كود (/Admin): بناء استوديو محتوى متكامل يتيح للفريق نشر وإدارة المقالات والمنتجات والحلول والمشاريع بالعربية والإنجليزية دون الحاجة لتعديل الكود.',
      'نقل DNS وسيو صفري الخسائر (GoDaddy & Kinsta): ترحيل كامل البيانات وخرائط الموقع الديناميكية (Sitemaps) وإعادة التوجيهات، وتحويل سجلات GoDaddy DNS إلى Vercel مع الحفاظ على 25 عاماً من قوة النطاق.',
      'سرعة فائقة على GTmetrix و Core Web Vitals: القضاء التام على بطء الخادم القديم وتحقيق تحميل شبه لحظي وتجربة تصفح سلسة على الهواتف وأجهزة الكمبيوتر.'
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
    imagePath: 'ahmed-webp/Bait-al-nokhada-site-ar.webp',
    imageCaption: 'منصة بيت النوخذة ثنائية اللغة (baitalnokhada.com) ومعمارية Sanity CMS'
  },
  {
    id: 'high-velocity-landings',
    tag: 'محرك استقطاب عملاء B2B والحملات الإعلانية',
    title: 'صفحة هبوط حلول بيت النوخذة',
    category: 'تطبيق Next.js على نطاق فرعي، تتبع الإعلانات ومسار التحويل',
    status: 'يعمل في بيئة الإنتاج',
    liveUrl: 'https://tents.baitalnokhada.com',
    description:
      'طورت صفحة هبوط مستقلة وموجهة لرفع معدل التحويل على نطاق فرعي مخصص (tents.baitalnokhada.com) عبر ربط سجلات GoDaddy CNAME DNS بشبكة Vercel. بُنيت باستخدام Next.js App Router و TypeScript و Tailwind CSS، وتجمع بين شريط الحلول التفاعلي، واستعراض المشاريع الكبرى (جيتكس، جلفود، نتفليكس)، وقنوات تواصل متعددة (واتساب، اتصال مباشر، وواجهة برمجية لطلبات الأسعار) مع تتبع مخصص لإعلانات LinkedIn و OpenAI.',
    architecturePoints: [
      'عزل النطاق الفرعي وسجلات DNS: ضبط سجلات GoDaddy CNAME DNS لتوجيه tents.baitalnokhada.com إلى Vercel Edge، مما يفصل زيارات الحملات الإعلانية عن الموقع الرئيسي للشركة.',
      'تتبع مخصص لمصادر الإعلانات (LinkedIn & OpenAI): برمجة مكونات تتبع مخصصة (LinkedInPageView و OpenAIPageView) لقياس تحويلات حملات B2B الإعلانية بدقة.',
      'استقبال طلبات العملاء من الخادم (/app/api): تطوير مسارات Next.js API لتشغيل نموذج طلب عرض السعر المجاني جنباً إلى جنب مع زر واتساب الفوري والاتصال المباشر.',
      'واجهة تفاعلية وعرض المشاريع العملاقة: بناء أشرطة حركة ناعمة بـ Framer Motion وعارض دراسات حالة تفاعلي يوضح المساحات المغطاة والمواقع ومعدلات التسليم.',
      'جاهزية السيو التقني: تضمين ملفات sitemap.ts و robots.ts البرمجية، وتحسين الخطوط، وتحقيق سرعة تحميل أقل من ثانية على الهواتف.'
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
    imageCaption: 'صفحة هبوط حملات حلول بيت النوخذة '
  },
  {
    id: 'sales-centers-platform',
    tag: 'تقنيات العقارات ومحرك استقطاب المطورين (PropTech)',
    title: 'صفحة هبوط مراكز المبيعات العقارية ',
    category: 'تطبيق Next.js على نطاق فرعي، معرض تفاعلي ومسار REST API',
    status: 'يعمل في بيئة الإنتاج',
    liveUrl: 'https://sales-centers.baitalnokhada.com',
    description:
      'صممت وبرمجت صفحة هبوط B2B مخصصة تستهدف المطورين العقاريين ومراكز التجارة على النطاق الفرعي sales-centers.baitalnokhada.com عبر ربط GoDaddy CNAME DNS بشبكة Vercel. مبنية بـ Next.js App Router و TypeScript و Tailwind CSS، وتضم واجهة فيديو كاملة العرض، ومعارض مشاريع تفاعلية متعددة التبويبات (Amaal × Mansory، امتياز، المروان) مع المواصفات الفنية، ونظام REST API لاستقبال طلبات المخططات وعروض الأسعار.',
    architecturePoints: [
      'معمارية النطاق الفرعي و DNS: ربط sales-centers.baitalnokhada.com بشبكة Vercel Edge عبر سجلات GoDaddy CNAME DNS لتوجيه حملات القطاع العقاري باستقلالية تامة.',
      'تبويبات ومعارض مشاريع المطورين التفاعلية: بناء عروض مشاريع ديناميكية مع ألبومات صور متعددة والتنقل المصغر واستعراض المواصفات الهندسية الحية (المساحة، الواجهات الزجاجية، التكييف، والتشطيبات).',
      'مسار استقبال الطلبات عبر REST API (/api/contact): تطوير مسار API مخصص لمعالجة استفسارات المطورين العقاريين وإرسال طلبات عروض الأسعار فوراً مع أزرار الاتصال المباشر وواتساب.',
      'هيكلة مكونات نظيفة وتصيير الخادم (SSR): تنظيم مكونات React قابلة للصيانة مع توليد ملفات sitemap.ts و robots.ts برمجياً.'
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
    imageCaption: 'صفحة هبوط مراكز المبيعات العقارية '
  },
  {
    id: 'mirage-heights-wordpress',
    tag: 'بوابة عقارية ثنائية اللغة على WordPress',
    title: 'منصة ميراج هايتس العقارية ',
    category: 'تطوير WordPress مخصص، Elementor Template Kit وسيو Rank Math',
    status: 'يعمل في بيئة الإنتاج',
    liveUrl: 'https://mirage-heights.com',
    description:
      'بنيت موقع وساطة عقارية متكاملاً ثنائي اللغة (العربية RTL والإنجليزية LTR) من الصفر لشركة Mirage Heights في دبي وأبوظبي. يعمل الموقع على استضافة Bluehost مع شهادة SSL/HTTPS وربط Google Workspace DNS، ويجمع بين قالب Astra خفيف الوزن و Elementor مع مجموعات قوالب احترافية، ونظام تعدد اللغات Polylang مع وسوم hreflang، وإعداد كامل للسيو والبيانات المنظمة عبر Rank Math.',
    architecturePoints: [
      'التعريب الكامل وتعدد اللغات (Polylang + Hreflang): هندسة تجربة سلسة باللغتين العربية (RTL) والإنجليزية (LTR) مع وسوم hreflang التلقائية للأرشفة الإقليمية في الإمارات.',
      'هيكلة قوائم وتفاصيل العقارات: تصميم أقسام مخصصة للعقارات المعروضة للبيع، للإيجار، والمشاريع قيد الإنشاء مع خرائط تفاعلية ومواصفات المساحات والتسليم والمرافق.',
      'إعداد Rank Math SEO والبيانات المنظمة (Schema): تهيئة Rank Math مع مخططات Organization و Sitelinks Search Box، وروابط دائمة نظيفة، وتتبع Google Analytics عبر MonsterInsights.',
      'البنية التحتية على Bluehost وقنوات التواصل: النشر على Bluehost مع تشفير Let’s Encrypt SSL، وتوثيق البريد SPF/DMARC، وتخصيصات CSS/JS مع زر واتساب عائم لاقتناص العملاء.'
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
    imageCaption: 'منصة ميراج هايتس العقارية في الإمارات'
  },
  {
    id: 'personal-portfolio-platform',
    tag: 'بورتفوليو تفاعلي وهوية رقمية شخصية',
    title: 'منصة أحمد صابر الشخصية (Bilingual Engineering Portfolio)',
    category: 'Next.js App Router، واجهات تفاعلية فيزيائية و Web Audio API',
    status: 'يعمل في بيئة الإنتاج',
    liveUrl: '/ar',
    description:
      'صممت وبرمجت موقعي الشخصي ثنائي اللغة (العربية RTL والإنجليزية LTR) من الصفر باستخدام Next.js App Router و TypeScript و Tailwind CSS و Framer Motion. صُمم الموقع بهوية أحادية اللون داكنة تجمع بين دراسات حالة السيو والذكاء الاصطناعي (GEO)، وهندسة الويب المتكاملة، والبنية السحابية على AWS مع تجارب تفاعلية مبرمجة خصيصاً.',
    architecturePoints: [
      'معمارية ثنائية اللغة بالكامل (EN / AR RTL): هندسة مسارات متوازية في App Router (/ و /ar) بتخطيطات متطابقة، وخطوط موحدة (Inter و IBM Plex Sans Arabic)، ومكونات تتكيف مع اتجاه الصفحة.',
      'فيزياء تفاعلية ومولّد صوتي بـ Web Audio API: برمجة لوحة معمارية قابلة للسحب (Fragments) ومولّد موسيقى بيانو هادئة يعمل مباشرة عبر متصفح الويب بدون أي ملفات صوتية خارجية.',
      'لعبة Minimax الذكية ومعارض التكبير عالية الدقة: تطوير لعبة X-O في الفوتر بخوارزمية Minimax الذكية، إلى جانب عارض صور تفاعلي بدقة كاملة لمعاينة تقارير السيو والسحابة.',
      'مركز متكامل لدراسات الحالة: تنظيم صفحات متخصصة لاستعراض نتائج السيو والذكاء الاصطناعي (/seo)، وتطوير الويب (/web)، وهندسة سحابة AWS (/cloud) بأداء فائق على Vercel.'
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
    imagePath: 'ahmed-webp/Ahmed-Saber-dev-ar.webp',
    imageCaption: 'منصة أحمد صابر الشخصية لهندسة السيو والويب والسحابة'
  },
];

export default function ArabicWebEngineeringPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-black text-white font-sans selection:bg-[#4f46e5] selection:text-white"
    >
      <NavbarAr />

      <main className="max-w-5xl mx-auto px-6 md:px-8 pt-12 pb-28 text-right">
        
        {/* رابط العودة */}
        <Link
          href="/ar"
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors mb-10"
        >
          <span>→</span>
          <span>العودة إلى الرئيسية</span>
        </Link>

        {/* 1. COMPACT & VISUAL HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: luxuryEase }}
          className="relative p-6 sm:p-8 md:p-11 rounded-3xl bg-gradient-to-b from-[#121218] via-[#0a0a0d] to-[#070709] border border-zinc-800/90 shadow-[0_0_50px_-20px_rgba(79,70,229,0.22)] mb-14 md:mb-16 overflow-hidden"
        >
          {/* لمسة إضاءة علوية خفيفة */}
          <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#4f46e5]/60 to-transparent" />
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#4f46e5]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-6">
            {/* Top Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/25 text-indigo-300 text-[11px] sm:text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
                تطوير الويب وهندسة السيو التقني
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-medium">
                مواقع ثنائية اللغة (AR / EN)
              </span>
            </div>

            {/* Concise Headline & 2-Line Summary */}
            <div className="max-w-3xl space-y-3">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-normal text-white leading-tight">
                منصات ويب وصفحات هبوط صممتها وبرمجتها من الصفر<span className="text-[#4f46e5]">.</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed">
                من منصات <span className="text-white font-medium">Next.js و Sanity CMS</span> المتكاملة إلى مواقع <span className="text-white font-medium">WordPress</span> المخصصة — مبنية من الصفر لسرعة تحميل فائقة، وأرشفة ثنائية اللغة، وتحويل الزوار إلى عملاء.
              </p>
            </div>

            {/* 3 Compact Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-indigo-300">01 / تطوير متكامل</span>
                  <span dir="ltr" className="text-[10px] text-zinc-400">Vercel Edge</span>
                </div>
                <div className="text-sm font-medium text-white">Next.js و React و Sanity</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  منصات مخصصة ثنائية اللغة مع لوحة تحكم منفصلة وتوزيع سحابي CDN.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-emerald-400">02 / إدارة محتوى وسيو</span>
                  <span dir="ltr" className="text-[10px] text-zinc-400">Rank Math</span>
                </div>
                <div className="text-sm font-medium text-white">مواقع WordPress مخصصة</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  بناء متعدد اللغات بتخصيصات برمجية نظيفة وهيكلة Schema والسيو التقني.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-zinc-300">03 / حملات إعلانية</span>
                  <span dir="ltr" className="text-[10px] text-zinc-400">Ad Funnels</span>
                </div>
                <div className="text-sm font-medium text-white">صفحات هبوط عالية التحويل</div>
                <p className="text-[11px] text-zinc-300/90 mt-1 leading-relaxed">
                  صفحات مستقلة سريعة مع تتبع دقيق لمصادر الإعلانات ونماذج API.
                </p>
              </div>
            </div>

            {/* Compact Tech Strip */}
            <div dir="ltr" className="pt-3 flex flex-wrap justify-end items-center gap-1.5 border-t border-zinc-800/80">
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

        {/* 2. معرض مشاريع تطوير الويب */}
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
                {/* شبكة العرض الرئيسية من عمودين */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* اليمين: العنوان، الملخص، التقنيات والأزرار (7 أعمدة) */}
                  <div className="lg:col-span-7 space-y-4">
                    {/* التصنيف والحالة */}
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

                    {/* العنوان */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-normal text-white leading-snug">
                      {project.title}
                    </h2>

                    {/* الوصف الموجز */}
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* التقنيات المستخدمة */}
                    <div dir="ltr" className="flex flex-wrap justify-end gap-1.5 pt-1">
                      {project.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* أزرار المعاينة والتفاصيل */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-white text-black hover:bg-[#4f46e5] hover:text-white text-xs font-medium tracking-normal transition-all inline-flex items-center gap-1.5"
                        >
                          <span>معاينة حية للموقع</span>
                          <span>↖</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium tracking-normal text-zinc-200 hover:text-white transition-colors"
                      >
                        {isExpanded ? 'إخفاء تفاصيل البنية المعمارية −' : 'تفاصيل البنية المعمارية والترحيل +'}
                      </button>
                    </div>
                  </div>

                  {/* اليسار: صورة معاينة المشروع (5 أعمدة) */}
                  <div className="lg:col-span-5">
                    <div
                      onClick={() => setLightboxImg(getImgSrc(project.imagePath))}
                      className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in shadow-lg"
                    >
                      <span
                        title="تكبير الصورة"
                        className="absolute bottom-2.5 left-2.5 z-10 w-7 h-7 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 text-zinc-200 group-hover:text-white group-hover:border-[#4f46e5] flex items-center justify-center transition-colors shadow-md"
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

                {/* تفاصيل البنية المعمارية القابلة للطي */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.45, ease: luxuryEase }}
                    className="mt-6 pt-6 border-t border-zinc-800/80"
                  >
                    <div className="text-xs font-medium text-zinc-400 mb-3">
                      أبرز نقاط البنية المعمارية والترحيل السحابي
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

      {/* عارض الصور المكبرة (LIGHTBOX) */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img src={lightboxImg} alt="معاينة مكبرة للمشروع" className="max-w-full max-h-full object-contain" />
          </div>
          <span className="absolute top-6 left-8 text-zinc-400 text-sm">اضغط في أي مكان للإغلاق ✕</span>
        </div>
      )}

      <FooterAr />
    </div>
  );
}