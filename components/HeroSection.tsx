'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function HeroSection() {
  const [time, setTime] = useState<string>('');

  // Subtle Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 22 });

  const imageX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const orbitX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const orbitY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Live UAE Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Dubai',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[94vh] bg-black text-white flex flex-col justify-between px-6 md:px-16 pt-8 pb-12 overflow-hidden selection:bg-[#4f46e5] selection:text-white"
    >
      {/* Subtle Ambient Starfield / Dust Particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 18% 24%, rgba(255,255,255,0.45) 0, transparent 100%), radial-gradient(1px 1px at 78% 18%, rgba(255,255,255,0.35) 0, transparent 100%), radial-gradient(1px 1px at 84% 62%, rgba(255,255,255,0.3) 0, transparent 100%), radial-gradient(1px 1px at 26% 74%, rgba(255,255,255,0.25) 0, transparent 100%), radial-gradient(1.5px 1.5px at 62% 32%, rgba(255,255,255,0.25) 0, transparent 100%)',
        }}
      />

      {/* Top Bar: Location & Local Time */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75, ease: luxuryEase }}
        className="w-full flex justify-between items-center z-20 text-[11px] sm:text-xs md:text-sm text-zinc-400 tracking-normal"
      >
        <div className="hidden sm:block">
          <span className="text-zinc-600">portfolio /</span> ahmedsaber.dev
        </div>
        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2">
          <span>Based in Dubai, UAE</span>
          <span className="hidden sm:inline text-zinc-600">•</span>
          <span className="text-zinc-200">{time || '11:21 AM'}</span>
        </div>
      </motion.div>

      {/* Center Stage */}
      <div className="relative my-auto w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center select-none pt-8 sm:pt-16 pb-6 sm:pb-8">
        
        {/* Free-Floating Cursor Badge (Smooth Arc Around Right Side of Portrait) */}
        <motion.div
          style={{ x: orbitX, y: orbitY }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.55, ease: luxuryEase }}
          className="hidden sm:block absolute top-0 right-[26%] md:right-[30%] pointer-events-none z-30"
        >
          {/* Smooth Curved Arc Path: Top-Center -> Wide Right -> Down Beside Text -> Smooth Return */}
          <motion.div
            animate={{
              x: [-25, 45, 78, 52, 78, 45, -25],
              y: [-10, 28, 95, 165, 95, 28, -10],
            }}
            transition={{
              repeat: Infinity,
              duration: 11,
              ease: 'easeInOut',
            }}
            className="flex items-start gap-1"
          >
            <svg
              className="w-3.5 h-3.5 text-[#4f46e5] -mt-2 fill-current drop-shadow"
              viewBox="0 0 24 24"
            >
              <path d="M13.6 21.8L8.2 16.4l-4.2 4.2V2.8l17.8 8.6-6.6 2.4 4.8 5.6-6.4 2.4z" />
            </svg>
            <span className="px-2.5 py-0.5 rounded bg-[#4f46e5] text-white text-[11px] font-mono font-semibold tracking-wide shadow-lg shadow-[#4f46e5]/30">
              Ahmed
            </span>
          </motion.div>
        </motion.div>

        {/* Mobile Fallback Floating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.65, ease: luxuryEase }}
          className="sm:hidden absolute top-10 right-8 z-30"
        >
          <motion.div
            animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            className="flex items-start gap-1"
          >
            <svg className="w-3 h-3 text-[#4f46e5] -mt-1.5 fill-current" viewBox="0 0 24 24">
              <path d="M13.6 21.8L8.2 16.4l-4.2 4.2V2.8l17.8 8.6-6.6 2.4 4.8 5.6-6.4 2.4z" />
            </svg>
            <span className="px-2 py-0.5 rounded bg-[#4f46e5] text-white text-[10px] font-mono font-semibold">
              Ahmed
            </span>
          </motion.div>
        </motion.div>

        {/* Portrait Container: Pure Black Background + Full Face + Subtle Faded Torso */}
        <div className="relative w-80 sm:w-[420px] md:w-[500px] h-[380px] sm:h-[480px] md:h-[580px] -mb-44 sm:-mb-56 md:-mb-72 z-0 flex items-center justify-center">
          <motion.div
            style={{ x: imageX, y: imageY }}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.05, ease: luxuryEase }}
            className="relative w-full h-full mix-blend-lighten filter grayscale contrast-[1.35] brightness-[0.92]"
          >
            <img
              src="/ahmed-webp/Ahmed-Saber-Engineer.webp"
              alt="Ahmed Saber"
              className="w-full h-full object-contain object-top pointer-events-none"
              style={{
                maskImage:
                  'radial-gradient(ellipse 68% 78% at 50% 44%, black 42%, rgba(0,0,0,0.42) 66%, transparent 88%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 78% at 50% 44%, black 42%, rgba(0,0,0,0.42) 66%, transparent 88%)',
              }}
            />

            {/* تظليل ناعم جداً يهدّي سطوع القميص فقط بدون ما يخفيه */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, transparent 48%, rgba(0,0,0,0.35) 68%, rgba(0,0,0,0.75) 90%, #000000 100%)',
              }}
            />
          </motion.div>
        </div>

        {/* Staggered Masked Typography Reveal */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="overflow-hidden pb-1">
            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: luxuryEase }}
              className="text-[16.5vw] sm:text-8xl md:text-[136px] lg:text-[152px] font-bold tracking-tighter leading-[0.95] whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white from-45% via-zinc-300 via-72% to-zinc-600 drop-shadow-2xl"
            >
              Hi there
            </motion.h1>
          </div>

          <div className="overflow-hidden pb-2 mt-1 md:mt-2">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38, ease: luxuryEase }}
              className="text-[14.8vw] sm:text-8xl md:text-[136px] lg:text-[152px] font-bold tracking-tighter leading-[0.95] whitespace-nowrap text-zinc-100 drop-shadow-2xl"
            >
              I am Ahmed
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.72, ease: 'backOut' }}
                className="inline-block text-[#4f46e5]"
              >
                .
              </motion.span>
            </motion.h1>  
          </div>
        </div>

      </div>

      {/* Bottom Subtext Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.82, ease: luxuryEase }}
        className="w-full flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 z-20 pt-6 sm:pt-8 pb-4 sm:pb-0 border-t border-zinc-900/80 text-xs md:text-sm text-zinc-400 tracking-normal text-center sm:text-left"
      >
        <div>
          Scaling search visibility & systems since <span className="text-zinc-200 font-mono">2023</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-2.5">
          <span>Technical SEO, Web & Cloud Engineer</span>
          <span className="hidden sm:inline text-zinc-700">•</span>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/ahmed-saber909/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#4f46e5] transition-colors underline underline-offset-4 font-medium"
            >
              لينكد ان ↗
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href="#seo"
              className="text-white hover:text-[#4f46e5] transition-colors underline underline-offset-4 font-medium"
            >
              Explore Proof ↓
            </a>
          </div>
        </div>
      </motion.div>

    </section>
  );
}