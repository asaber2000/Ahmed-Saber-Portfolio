'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ArabicNavbar() {
  const pathname = usePathname();

  // تحويل المسار العربي الحالي تلقائياً إلى النسخة الإنجليزية
  const englishPath = pathname === '/ar' ? '/' : pathname.replace(/^\/ar/, '') || '/';

  return (
    <header
      dir="rtl"
      className="w-full bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 h-16 flex items-center justify-between gap-2">
        
        {/* أيقونة المربعين المتداخلين (بدون نص) */}
        <Link
          href="/ar"
          aria-label="أحمد صابر - الرئيسية"
          className="group relative w-6 h-6 shrink-0 flex items-center justify-center"
        >
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-[3px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 bg-[#4f46e5] rounded-[3px] shadow-sm transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* روابط التنقل + زر التبديل للإنجليزية */}
        <nav className="flex items-center gap-3.5 sm:gap-5 md:gap-6 text-xs md:text-sm font-medium tracking-normal text-zinc-400">
          <Link
            href="/ar"
            className={`whitespace-nowrap transition-colors ${
              pathname === '/ar' ? 'text-white' : 'hover:text-white'
            }`}
          >
            الرئيسية
          </Link>
          <Link
            href="/ar/seo"
            className={`whitespace-nowrap transition-colors ${
              pathname === '/ar/seo' ? 'text-white' : 'hover:text-white'
            }`}
          >
            <span className="sm:hidden">السيو (SEO)</span>
            <span className="hidden sm:inline">تحسين البحث (SEO & GEO)</span>
          </Link>
          <Link
            href="/ar/web"
            className={`whitespace-nowrap transition-colors ${
              pathname === '/ar/web' ? 'text-white' : 'hover:text-white'
            }`}
          >
            <span className="sm:hidden">الويب</span>
            <span className="hidden sm:inline">تطوير الويب</span>
          </Link>
          <Link
            href="/ar/cloud"
            className={`whitespace-nowrap transition-colors ${
              pathname === '/ar/cloud' ? 'text-white' : 'hover:text-white'
            }`}
          >
            <span className="sm:hidden">السحابة</span>
            <span className="hidden sm:inline">الحوسبة السحابية</span>
          </Link>

          {/* فاصل */}
          <span className="h-3.5 w-px bg-zinc-800 shrink-0" />

          {/* زر التبديل الذكي للغة الإنجليزية */}
          <Link
            href={englishPath}
            aria-label="Switch to English"
            className="px-2.5 py-1 rounded-md bg-zinc-900/90 hover:bg-[#4f46e5] border border-zinc-800 hover:border-[#4f46e5] text-zinc-300 hover:text-white text-xs font-medium tracking-normal transition-all shrink-0"
          >
            EN
          </Link>
        </nav>

      </div>
    </header>
  );
}