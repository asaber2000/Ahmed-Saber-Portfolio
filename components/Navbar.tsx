'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // تحويل المسار الحالي تلقائياً إلى النسخة العربية
  const arabicPath = pathname === '/' ? '/ar' : `/ar${pathname}`;

  return (
    <header className="w-full bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 md:px-16 h-16 flex items-center justify-between gap-2">
        
        {/* Minimalist Overlapping Squares Mark (No Text) */}
        <Link
          href="/"
          aria-label="Ahmed Saber Home"
          className="group relative w-6 h-6 flex items-center justify-center"
        >
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-[3px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 bg-[#4f46e5] rounded-[3px] shadow-sm transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* Navigation Links + Language Switcher */}
        <nav className="flex items-center gap-4 sm:gap-5 md:gap-6 text-xs md:text-sm font-medium tracking-normal text-zinc-400">
          <Link
            href="/"
            className={`whitespace-nowrap transition-colors ${pathname === '/' ? 'text-white' : 'hover:text-white'}`}
          >
            HOME
          </Link>
          <Link
            href="/seo"
            className={`whitespace-nowrap transition-colors ${pathname === '/seo' ? 'text-white' : 'hover:text-white'}`}
          >
            SEO & GEO
          </Link>
          <Link
            href="/web"
            className={`whitespace-nowrap transition-colors ${pathname === '/web' ? 'text-white' : 'hover:text-white'}`}
          >
            WEB
          </Link>
          <Link
            href="/cloud"
            className={`whitespace-nowrap transition-colors ${pathname === '/cloud' ? 'text-white' : 'hover:text-white'}`}
          >
            CLOUD
          </Link>

          {/* Divider */}
          <span className="h-3.5 w-px bg-zinc-800" />

          {/* Smart Language Switcher */}
          <Link
            href={arabicPath}
            aria-label="التبديل إلى اللغة العربية"
            className="px-2.5 py-1 rounded-md bg-zinc-900/90 hover:bg-[#4f46e5] border border-zinc-800 hover:border-[#4f46e5] text-zinc-300 hover:text-white text-xs font-medium tracking-normal transition-all shrink-0"
          >
            عربي
          </Link>
        </nav>

      </div>
    </header>
  );
}