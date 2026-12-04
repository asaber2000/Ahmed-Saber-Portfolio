'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ArabicNavbar() {
  const pathname = usePathname();

  // تحويل المسار العربي الحالي تلقائياً إلى النسخة الإنجليزية
  const englishPath = pathname === '/ar' ? '/' : pathname.replace(/^\/ar/, '') || '/';

  const navLinks = [
    { href: '/ar', mobileLabel: 'الرئيسية', desktopLabel: 'الرئيسية' },
    { href: '/ar/seo', mobileLabel: 'السيو (SEO)', desktopLabel: 'السيو (SEO & GEO)' },
    { href: '/ar/web', mobileLabel: 'الويب', desktopLabel: 'تطوير الويب' },
    { href: '/ar/cloud', mobileLabel: 'السحابة', desktopLabel: 'السحابة (AWS)' },
  ];

  return (
    <header dir="rtl" className="sticky top-4 z-50 px-4 flex justify-center">
      <nav className="flex items-center gap-1.5 sm:gap-2 md:gap-3 w-fit px-3.5 md:px-5 py-2 md:py-2.5 rounded-full bg-zinc-950/85 backdrop-blur-xl border border-zinc-800/90 shadow-[0_10px_30px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
        
        {/* أيقونة المربعين المتداخلين */}
        <Link
          href="/ar"
          aria-label="أحمد صابر - الرئيسية"
          className="group relative w-6 h-6 ms-1.5 me-2 md:ms-2 md:me-3 shrink-0 flex items-center justify-center"
        >
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-[3px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 bg-[#4f46e5] rounded-[3px] shadow-sm transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* روابط التنقل في المنتصف */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 md:px-4 py-1.5 rounded-full text-xs md:text-[13px] font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="md:hidden">{link.mobileLabel}</span>
                <span className="hidden md:inline">{link.desktopLabel}</span>
              </Link>
            );
          })}
        </div>

        {/* زر التبديل للإنجليزية */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <span className="h-4 w-px bg-zinc-800" />
          <Link
            href={englishPath}
            aria-label="Switch to English"
            dir="ltr"
            className="px-3 md:px-3.5 py-1.5 rounded-full text-xs md:text-[13px] font-medium text-indigo-300 hover:text-white hover:bg-[#4f46e5]/20 transition-all whitespace-nowrap"
          >
            EN
          </Link>
        </div>

      </nav>
    </header>
  );
}