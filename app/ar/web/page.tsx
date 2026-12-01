'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
    title: 'منصة بيت النوخذة المؤسسية للويب (baitalnokhada.com)',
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
    imagePath: 'ahmed/baitalnokhada-site.jpeg',
    imageCaption: 'منصة بيت النوخذة ثنائية اللغة (baitalnokhada.com) ومعمارية Sanity CMS'
  },
  {
    id: 'high-velocity-landings',
    tag: 'محرك استقطاب عملاء B2B والحملات الإعلانية',
    title: 'صفحة هبوط حلول بيت النوخذة (tents.baitalnokhada.com)',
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
    imagePath: 'ahmed/tents-landing-page.jpeg',
    imageCaption: 'صفحة هبوط حملات حلول بيت النوخذة (tents.baitalnokhada.com)'
  },
  {
    id: 'sales-centers-platform',
    tag: 'تقنيات العقارات ومحرك استقطاب المطورين (PropTech)',
    title: 'صفحة هبوط مراكز المبيعات العقارية (sales-centers.baitalnokhada.com)',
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
    imagePath: 'ahmed/sales-centers-landing-page.png',
    imageCaption: 'صفحة هبوط مراكز المبيعات العقارية (sales-centers.baitalnokhada.com)'
  },
  {
    id: 'mirage-heights-wordpress',
    tag: 'بوابة عقارية ثنائية اللغة على WordPress',
    title: 'منصة ميراج هايتس العقارية (mirage-heights.com)',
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
    imagePath: 'ahmed/mirage-heights-site.png',
    imageCaption: 'منصة ميراج هايتس العقارية في الإمارات (mirage-heights.com)'
  }
];

export default function ArabicWebEngineeringPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-black text-white selection:bg-[#ff2e7e] selection:text-white"
      style={{ fontFamily: 'var(--font-cairo), sans-serif' }}
    >
      <NavbarAr />

      <main className="max-w-5xl mx-auto px-6 md:px-8 pt-12 pb-28 text-right">
        
        {/* رابط العودة */}
        <Link
          href="/ar"
          className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition-colors mb-10"
        >
          <span>→</span>
          <span>العودة إلى الرئيسية</span>
        </Link>

        {/* 1. القسم التمهيدي: تطوير الويب الواقعي وهندسة السيو */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: luxuryEase }}
          className="relative p-8 md:p-14 rounded-3xl bg-gradient-to-b from-[#0e0e12] via-[#09090b] to-black border border-zinc-850 shadow-2xl mb-20 overflow-hidden"
        >
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#ff2e7e]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#ff2e7e]/15 border border-[#ff2e7e]/30 text-[#ff2e7e] text-xs font-semibold">
                تطوير الويب وهندسة السيو التقني
              </span>
              <span className="px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs">
                متعدد اللغات • فائق السرعة • مصمم لرفع التحويلات
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              بناء المواقع العصرية وصفحات الهبوط عالية التحويل
            </h1>

            <div className="space-y-4 text-sm md:text-base text-zinc-300 leading-relaxed font-normal max-w-3xl">
              <p>
                بصفتي مهندس سيو يبني المنصات من الأساس، لا أكتفي بتحسين المواقع القائمة فحسب — بل أصممها وأبرمجها وأطلقها من الصفر. سواء كان المشروع يحتاج إلى تطبيق ويب حديث مبرمج بالكامل أو موقع WordPress سريع وقابل للتوسع، أتولى تنفيذ البناء كاملاً بكود نظيف، ودعم كامل للغتين العربية والإنجليزية، وجاهزية تامة لمحركات البحث منذ اليوم الأول.
              </p>
              <p className="text-zinc-400 text-xs md:text-sm">
                تعتمد خبرتي العملية على مسارين رئيسيين حسب أهداف المشروع وسرعة الإطلاق: بناء منصات متكاملة باستخدام React و Next.js مربوطة بنظام Sanity Headless CMS ومنشورة على Vercel، أو تطوير مواقع WordPress احترافية متعددة اللغات باستخدام مجموعات القوالب والتخصيصات البرمجية مع ضبط سيو Rank Math بالكامل — إلى جانب تصميم صفحات هبوط عالية التأثير بكلتا التقنيتين.
              </p>
            </div>

            {/* 3 ركائز رئيسية */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-850 space-y-1.5">
                <div className="text-xs font-semibold text-[#ff2e7e]">01 / التقنيات الحديثة</div>
                <div className="text-sm font-bold text-white">Next.js و React و Sanity CMS</div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  منصات ويب متكاملة ثنائية اللغة مبنية بـ React و Next.js و Node.js ونظام Sanity CMS المنفصل، ومنشورة على Vercel لسرعة عالمية فورية.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-850 space-y-1.5">
                <div className="text-xs font-semibold text-emerald-400">02 / ووردبريس والسيو</div>
                <div className="text-sm font-bold text-white">بناء مواقع WordPress مخصصة</div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  مواقع WordPress متكاملة متعددة اللغات مبنية بمجموعات القوالب وتعديلات CSS/JS/PHP مخصصة مع تهيئة Rank Math للسيو التقني.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-850 space-y-1.5">
                <div className="text-xs font-semibold text-amber-400">03 / محركات التحويل</div>
                <div className="text-sm font-bold text-white">صفحات هبوط عالية التأثير</div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  صفحات هبوط سريعة وجذابة للحملات الإعلانية مبنية بـ Next.js أو WordPress لتعظيم عائد الإعلانات واستقطاب العملاء المحتملين.
                </p>
              </div>
            </div>

            {/* شريط التقنيات الأساسية */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-400 border-t border-zinc-850">
              <span className="text-zinc-500">التقنيات الأساسية:</span>
              {['React & Next.js', 'Node.js', 'Sanity Headless CMS', 'Vercel', 'WordPress & Template Kits', 'Rank Math SEO', 'عربي / إنجليزي (AR/EN)'].map(
                (item, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-[11px]"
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
                className="p-6 md:p-8 rounded-3xl bg-[#0a0a0c] border border-zinc-850 hover:border-zinc-700/80 transition-all shadow-xl"
              >
                {/* شبكة العرض الرئيسية من عمودين */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* اليمين: العنوان، الملخص، التقنيات والأزرار (7 أعمدة) */}
                  <div className="lg:col-span-7 space-y-5">
                    {/* التصنيف والحالة */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="font-mono text-[#ff2e7e] font-bold">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-zinc-600">/</span>
                      <span className="text-[#ff2e7e] font-semibold">{project.tag}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px]">
                        ● {project.status}
                      </span>
                    </div>

                    {/* العنوان */}
                    <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                      {project.title}
                    </h2>

                    {/* الوصف الموجز */}
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* التقنيات المستخدمة */}
                    <div dir="ltr" className="flex flex-wrap justify-end gap-1.5 pt-1">
                      {project.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800/80 text-[11px] font-mono text-zinc-300"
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
                          className="px-4 py-2 rounded-xl bg-white text-black hover:bg-[#ff2e7e] hover:text-white text-xs font-bold transition-all inline-flex items-center gap-1.5"
                        >
                          <span>معاينة حية للموقع</span>
                          <span>↖</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 transition-colors"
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
                      <img
                        src={getImgSrc(project.imagePath)}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = getImgSrc('vercel.jpg');
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 rounded-full bg-black/85 border border-zinc-700 text-[11px] text-white">
                          تكبير الصورة ⤢
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* تفاصيل البنية المعمارية القابلة للطي */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.45, ease: luxuryEase }}
                    className="mt-6 pt-6 border-t border-zinc-850"
                  >
                    <div className="text-xs font-bold text-[#ff2e7e] mb-3">
                      أبرز نقاط البنية المعمارية والترحيل السحابي
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.architecturePoints.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-900 text-xs text-zinc-300 leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-[#ff2e7e] font-bold">•</span>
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