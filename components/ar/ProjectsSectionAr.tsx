'use client';

import React from 'react';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

const getImgSrc = (name: string) => encodeURI(`/${name}`);

export default function ArabicProjectsSection() {
  return (
    <section id="seo" dir="rtl" className="w-full py-16 border-t border-zinc-900 scroll-mt-10">
      
      {/* عنوان القسم — تصميم هادئ مع نقطة اللون المؤسسي فقط */}
      <FadeIn>
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-right">
          <div>
            <span className="text-xs font-medium text-zinc-400 tracking-normal">
              مسارات التخصص • اضغط على أي بطاقة لاستعراض التفاصيل
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white/95 mt-1">
              تخصصاتي وأعمالي<span className="text-[#4f46e5]">.</span>
            </h2>
          </div>
          <p className="text-xs text-zinc-400 tracking-normal">
            اختر المجال للاطلاع على النتائج الموثقة والبنية التقنية
          </p>
        </div>
      </FadeIn>

      <div className="space-y-5">
        
        {/* 1. البطاقة الرئيسية: السيو التقني وتحسين محركات الذكاء الاصطناعي */}
        <FadeIn delay={0.08}>
          <Link
            href="/ar/seo"
            className="group relative flex flex-col md:flex-row items-stretch justify-between gap-6 p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300"
          >
            {/* صورة المعاينة الحقيقية (على اليمين في الديسكتوب وأسفل النص في الموبايل) */}
            <div className="order-2 md:order-1 w-full md:w-72 lg:w-80 self-center rounded-lg overflow-hidden border border-zinc-800/80 bg-[#0d0d10] shrink-0 relative">
              <img
                src={getImgSrc('seo/GSC-last28-baitalnokhada.webp')}
                alt="إثبات نمو الظهور +595% في Google Search Console"
                className="w-full h-auto object-contain brightness-95 contrast-105 group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
              <span dir="ltr" className="absolute bottom-1.5 right-2.5 text-[10px] font-mono text-zinc-200">
                +595% GSC Impressions
              </span>
            </div>

            {/* المحتوى النصي */}
            <div className="order-1 md:order-2 flex-1 flex flex-col justify-between text-right">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-medium text-zinc-400 block mb-1.5 tracking-normal">
                      دراسات حالة ونتائج موثقة
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-medium tracking-normal text-white/95 leading-snug">
                      تحسين محركات البحث التقني (SEO) والظهور في الذكاء الاصطناعي (GEO)
                    </h3>
                  </div>

                  {/* سهم الدخول الرفيع والواضح */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↖
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal max-w-2xl">
                  نتائج حقيقية لعملاء فعليين: تصدّر المركز الأول في الإمارات لشركة بيت النوخذة (+595% نمو الظهور وتقييم Grade A للسرعة والأمان)، ومضاعفة الزيارات بنسبة +108% لشركة Lloyds British في مصر.
                </p>
              </div>
              
              {/* شارات الشركات */}
              <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-zinc-900/90 text-xs text-zinc-300 tracking-normal">
                <span className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800/80 text-zinc-300">
                  بيت النوخذة (الإمارات)
                </span>
                <span className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800/80 text-zinc-300">
                  Lloyds British (مصر)
                </span>
              </div>
            </div>
          </Link>
        </FadeIn>

        {/* 2. شبكة هندسة الويب والحوسبة السحابية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* بطاقة: هندسة وتطوير المواقع */}
          <FadeIn delay={0.14} className="flex">
            <Link
              href="/ar/web"
              className="w-full group relative flex flex-col justify-between p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300 text-right"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-medium text-zinc-400 block mb-1.5 tracking-normal">
                      بناء مواقع متكاملة
                    </span>
                    <h3 className="text-base sm:text-lg md:text-xl font-medium tracking-normal text-white/95 leading-snug">
                      هندسة المواقع وأنظمة إدارة المحتوى (Web & CMS)
                    </h3>
                  </div>

                  {/* سهم الدخول الرفيع والواضح */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↖
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal">
                  تنفيذ المواقع بالكامل عبر مسارين: التطوير البرمجي الحديث باستخدام Next.js و TypeScript و Sanity CMS، وبناء مواقع WordPress الاحترافية (مثل مشروع Mirage Heights) المهيأة للسرعة والسيو.
                </p>

                {/* صورة معاينة الموقع */}
                <div className="mt-5 aspect-[16/9] w-full rounded-lg overflow-hidden border border-zinc-800/80 bg-black relative">
                  <img
                    src={getImgSrc('ahmed-webp/Bait-al-nokhada-site-ar.webp')}
                    alt="منصة بيت النوخذة المبنية بتقنيات Next.js و Sanity CMS"
                    className="w-full h-full object-cover object-top brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>

              <div dir="ltr" className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center justify-end gap-2.5 text-xs font-mono text-zinc-300">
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

          {/* بطاقة: البنية السحابية والأتمتة */}
          <FadeIn delay={0.22} className="flex">
            <Link
              href="/ar/cloud"
              className="w-full group relative flex flex-col justify-between p-6 md:p-7 rounded-xl bg-[#070708] border border-zinc-900 hover:border-zinc-700 hover:bg-[#0b0b0d] transition-all duration-300 text-right"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-medium text-zinc-400 block mb-1.5 tracking-normal">
                      أنظمة سحابية وأتمتة
                    </span>
                    <h3 className="text-base sm:text-lg md:text-xl font-medium tracking-normal text-white/95 leading-snug">
                      هندسة الحوسبة السحابية والأتمتة (Cloud)
                    </h3>
                  </div>

                  {/* سهم الدخول الرفيع والواضح */}
                  <span className="text-2xl font-light text-zinc-400 group-hover:text-white transform group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 leading-none pt-1">
                    ↖
                  </span>
                </div>

                <p className="text-[13px] md:text-sm text-zinc-400 mt-2 leading-relaxed tracking-normal">
                  نشر وإدارة البنية السحابية على AWS (خوادم EC2، تخزين S3، شبكة CloudFront، وفصل قواعد بيانات RDS) وبناء أدوات الأرشفة الآلية عبر Python و Google Indexing API.
                </p>

                {/* صورة معاينة البنية السحابية */}
                <div className="mt-5 aspect-[16/9] w-full rounded-lg overflow-hidden border border-zinc-800/80 bg-black relative">
                  <img
                    src={getImgSrc('AWS Serverless Architecture The Zero-Touch Data Pipeline/STREAMLIT8.webp')}
                    alt="لوحة بيانات خط الأنابيب السحابي على AWS"
                    className="w-full h-full object-cover object-top brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>

              <div dir="ltr" className="mt-5 pt-4 border-t border-zinc-900/90 flex flex-wrap items-center justify-end gap-2.5 text-xs font-mono text-zinc-300">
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