'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

export default function FragmentsSection() {
  // 1. Drawing Canvas State & High-DPI Resize (Clean Empty Canvas)
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // 2. Ambient Melodic Synth Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const loopTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 3. Minimalist Dot-Matrix Map Hover State
  const [hoveredCity, setHoveredCity] = useState<'dubai' | 'cairo' | 'gcc' | null>('dubai');

  // 4. Interactive Architecture Canvas Nodes (Draggable & Spawnable)
  const [archNodes, setArchNodes] = useState([
    { id: 'seo', label: 'Technical SEO', x: 18, y: 56 },
    { id: 'web', label: 'Next.js & Sanity', x: 175, y: 18 },
    { id: 'cloud', label: 'AWS & Python', x: 335, y: 56 },
  ]);
  const canvasBoxRef = useRef<HTMLDivElement | null>(null);

  const achievements = [
    { title: 'Ranked #1 Commercial UAE', desc: 'Outranked legacy competitors in Dubai.' },
    { title: '+595% GSC Impressions', desc: 'Scaled from 17.3K to 103K / month.' },
    { title: 'Next.js & Sanity Migration', desc: 'Engineered sub-second bilingual web stack.' },
    { title: 'AWS Cloud & S3/CloudFront', desc: 'Zero-touch media offloading & edge CDN.' },
    { title: 'Grade D → A Security', desc: 'Hardened all 6 HTTP headers & HSTS.' },
    { title: 'Python Indexing Automation', desc: 'Automated Google Search Console API workflows.' },
    { title: 'Google AI Citations', desc: 'Direct #1 mention in AI Overviews.' },
  ];

  // Setup crisp empty canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvasContainerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const container = canvasContainerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = container.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  };

  // Warm Melodic Ambient Synth (Fmaj7 -> Em7 -> Dm9 -> Cmaj9 Gentle Progression)
  const stopAudioEngine = () => {
    if (loopTimerRef.current) {
      clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => { });
      audioCtxRef.current = null;
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudioEngine();
      setIsPlaying(false);
    } else {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Warm Lowpass Filter for Soft Felt-Piano / Ambient Pad Feel
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.11, ctx.currentTime);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Dreamy Ambient Chord Progression (Hz)
      const chords = [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [164.81, 196.0, 246.94, 293.66], // Em7
        [146.83, 174.61, 220.0, 329.63], // Dm9
        [130.81, 196.0, 246.94, 293.66], // Cmaj9
      ];

      let step = 0;

      const playChord = (notes: number[]) => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
        const now = ctx.currentTime;

        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();

          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.14);

          // Soft Swell Attack & Long Release
          noteGain.gain.setValueAtTime(0.0001, now + idx * 0.14);
          noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.28 : 0.14, now + idx * 0.14 + 0.8);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

          osc.connect(noteGain);
          noteGain.connect(filter);

          osc.start(now + idx * 0.14);
          osc.stop(now + 3.5);
        });
      };

      playChord(chords[0]);
      loopTimerRef.current = setInterval(() => {
        step = (step + 1) % chords.length;
        playChord(chords[step]);
      }, 3200);

      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsed((prev) => (prev >= 180 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    return () => stopAudioEngine();
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const dotGridStyle = {
    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
    backgroundSize: '14px 14px',
  };

  return (
    <section className="w-full py-16 md:py-20 border-t border-zinc-900 bg-black text-white selection:bg-[#4f46e5] selection:text-white">
      <div className="w-full">

        {/* Section Heading */} 
        <FadeIn>
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-normal text-white/95">
              Fragments of me<span className="text-[#4f46e5]">.</span>
            </h2>
          </div>
        </FadeIn>

        {/* ============================================================ */}
        {/* ROW 1: EXACT REFERENCE BENTO LAYOUT (4 COLS + 8 COLS SPLIT)  */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

          {/* LEFT COLUMN (5 cols): Full-Height Experience Stream */}
          <FadeIn delay={0.06} className="lg:col-span-5 flex">
            <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between min-h-[390px]">
              <div className="relative h-[245px] rounded-lg border border-zinc-900/90 bg-black/60 px-3.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
                <div className="absolute top-0 bottom-0 left-6 w-px bg-zinc-800/80" />

                <motion.div
                  animate={{ y: ['0%', '-50%'] }}
                  transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                  className="space-y-3 py-2"
                >
                  {[...achievements, ...achievements].map((item, idx) => (
                    <div key={idx} className="relative flex items-center gap-3 pl-0.5">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#070708] border border-zinc-700 shrink-0 z-10" />
                      <div className="flex-1 p-2.5 rounded-md bg-[#0c0c0e] border border-zinc-800/70">
                        <div className="text-[13px] font-medium text-white/95 tracking-normal">{item.title}</div>
                        <div className="text-xs text-zinc-400 mt-1 tracking-normal">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="pt-5">
                <h3 className="text-[15px] md:text-base font-medium text-white/95 leading-snug tracking-normal">
                  3+ years leading technical search in UAE
                </h3>
                <p className="text-[13px] text-zinc-400 mt-2 leading-relaxed tracking-normal">
                  Scaling high-intent organic traffic, Core Web Vitals, and AI visibility across enterprise markets.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* RIGHT AREA (7 cols): 2 Rows Matching Reference */}
          <div className="lg:col-span-7 flex flex-col gap-4 justify-between">

            {/* TOP SUB-ROW: Drawing Pad (5 cols) + Compact Terminal Card (3 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-8 gap-4">

              {/* Drawing Canvas Card */}
              <FadeIn delay={0.12} className="sm:col-span-5 flex">
                <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between">
                  <div
                    ref={canvasContainerRef}
                    style={dotGridStyle}
                    className="relative w-full h-[145px] rounded-lg bg-black/80 border border-zinc-900 cursor-crosshair overflow-hidden"
                  >
                    <canvas
                      ref={canvasRef}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-full block touch-none"
                    />
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-[10px] font-mono transition-colors"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-[15px] md:text-base font-medium text-white/95 leading-snug tracking-normal">
                      I started in SEO
                    </h3>
                    <p className="text-[13px] text-zinc-400 mt-1.5 leading-relaxed tracking-normal">
                      I've mapped enough search journeys already, now it's your turn to sketch!
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Compact Terminal Card (Exact Monochrome Colors Like Reference) */}
              <FadeIn delay={0.18} className="sm:col-span-3 flex">
                <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between">
                  <div className="h-[145px] rounded-lg bg-black border border-zinc-900 overflow-hidden font-mono text-[10px] flex flex-col">
                    {/* macOS Dots */}
                    <div className="px-3 py-2 border-b border-zinc-900 flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-red-500/80" />
                      <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="p-3 space-y-1 leading-snug flex-1 flex flex-col justify-center overflow-hidden">
                      <div className="text-zinc-200 truncate"> pnpm ahmed@skills init</div>
                      <div className="text-zinc-400 truncate pt-0.5">✓ Loaded technical-seo.exe.</div>
                      <div className="text-zinc-400 truncate">✓ Built Next.js & Sanity.</div>
                      <div className="text-zinc-400 truncate">✓ Python Indexing API.</div>
                      <div className="text-zinc-200 pt-1 truncate">Success! Skills deployed.</div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-[15px] md:text-base font-medium text-white/95 leading-snug tracking-normal">
                      I used code
                    </h3>
                    <p className="text-[13px] text-zinc-400 mt-1.5 leading-relaxed tracking-normal">
                      Automating SEO with Python & AWS.
                    </p>
                  </div>
                </div>
              </FadeIn>

            </div>

            {/* BOTTOM SUB-ROW: Mindset (3 cols) + Wide Ambient Player (5 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-8 gap-4">

              {/* Mindset Card */}
              <FadeIn delay={0.22} className="sm:col-span-3 flex">
                <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col items-center justify-center text-center min-h-[135px]">
                  <div className="text-lg md:text-xl font-medium tracking-normal leading-snug">
                    <span className="text-zinc-600 block">thinker.</span>
                    <span className="text-zinc-400 block">optimizer.</span>
                    <span className="text-white block">builder.</span>
                  </div>
                </div>
              </FadeIn>

              {/* Wide Ambient Audio Player (Exact Reference Style) */}
              <FadeIn delay={0.26} className="sm:col-span-5 flex">
                <div className="w-full p-4 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between min-h-[145px]">

                  {/* Clean Atmospheric Banner (No Box/Text Inside) */}
                  <div className="relative h-16 w-full rounded-md overflow-hidden bg-gradient-to-r from-[#0b132b] via-[#1c2541] to-[#0f172a]">
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 25% 40%, rgba(79, 70, 229, 0.45), transparent 55%), radial-gradient(circle at 75% 60%, rgba(14, 165, 233, 0.3), transparent 50%)',
                      }}
                    />
                  </div>

                  {/* Track Title + Scrub Bar with White Dot + Play Button */}
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-white/95 truncate tracking-normal">
                        Nocturne in Cloud · Ambient Piano
                      </div>
                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="relative flex-1 h-[2px] bg-zinc-700 rounded-full flex items-center">
                          <div
                            style={{ width: `${(elapsed / 180) * 100}%` }}
                            className="h-full bg-white rounded-full transition-all duration-300"
                          />
                          {/* White Scrubber Dot like Reference */}
                          <span
                            style={{ left: `${(elapsed / 180) * 100}%` }}
                            className="w-2.5 h-2.5 rounded-full bg-white -ml-1 shadow transition-all duration-300"
                          />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-400 shrink-0">
                          {formatTime(elapsed)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={toggleAudio}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-10 h-10 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center justify-center shrink-0 transition-transform active:scale-95"
                    >
                      {isPlaying ? (
                        <span className="text-xs font-bold">❚❚</span>
                      ) : (
                        <span className="text-xs font-bold ml-0.5">▶</span>
                      )}
                    </button>
                  </div>

                </div>
              </FadeIn>

            </div>

          </div>

        </div>

        {/* ============================================================ */}
        {/* ROW 2: MINIMALIST VISUAL SHOWCASE                            */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch mt-4">

          {/* BOTTOM LEFT (4 cols): Minimalist Dot-Matrix Regional Map */}
          <FadeIn delay={0.1} className="lg:col-span-4 flex">
            <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between min-h-[260px]">
              <div className="relative w-full h-[155px] rounded-lg bg-black/80 border border-zinc-900 overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 260 140" className="w-full h-full opacity-90">
                  <defs>
                    <pattern id="mapDots" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                      <circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.16)" />
                    </pattern>
                  </defs>
                  <path
                    d="M25,35 Q65,25 95,40 T155,35 Q195,45 225,75 T195,115 Q145,120 105,100 T45,95 Q20,70 25,35 Z"
                    fill="url(#mapDots)"
                  />

                  <g onMouseEnter={() => setHoveredCity('cairo')} className="cursor-pointer">
                    <circle cx="88" cy="62" r="10" fill="transparent" />
                    <circle
                      cx="88"
                      cy="62"
                      r={hoveredCity === 'cairo' ? '4' : '2.5'}
                      fill={hoveredCity === 'cairo' ? '#4f46e5' : '#a1a1aa'}
                      className="transition-all duration-300"
                    />
                  </g>

                  <g onMouseEnter={() => setHoveredCity('gcc')} className="cursor-pointer">
                    <circle cx="136" cy="76" r="10" fill="transparent" />
                    <circle
                      cx="136"
                      cy="76"
                      r={hoveredCity === 'gcc' ? '4' : '2.5'}
                      fill={hoveredCity === 'gcc' ? '#4f46e5' : '#a1a1aa'}
                      className="transition-all duration-300"
                    />
                  </g>

                  <g onMouseEnter={() => setHoveredCity('dubai')} className="cursor-pointer">
                    <circle cx="168" cy="72" r="12" fill="transparent" />
                    <circle
                      cx="168"
                      cy="72"
                      r="8"
                      fill="rgba(79, 70, 229, 0.22)"
                      className="animate-ping"
                    />
                    <circle
                      cx="168"
                      cy="72"
                      r={hoveredCity === 'dubai' ? '4.5' : '3'}
                      fill="#4f46e5"
                      className="transition-all duration-300"
                    />
                  </g>
                </svg>

                <div className="absolute bottom-2 inset-x-3 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>
                    {hoveredCity === 'dubai' && 'Dubai, UAE • #1 SERP & +595% GSC'}
                    {hoveredCity === 'cairo' && 'Cairo, Egypt • +108% Search Scale'}
                    {hoveredCity === 'gcc' && 'GCC Edge • Sub-second Cloud Delivery'}
                  </span>
                  <span className="text-[#4f46e5]">●</span>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-[15px] md:text-base font-medium text-white/95 leading-snug tracking-normal">
                  Scaled across UAE & Egypt
                </h3>
                <p className="text-[13px] text-zinc-400 mt-1.5 leading-relaxed tracking-normal">
                  Driving regional organic growth & bilingual search authority across MENA.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* BOTTOM RIGHT (8 cols WIDE): Interactive Draggable Architecture Board */}
          <FadeIn delay={0.18} className="lg:col-span-8 flex">
            <div className="w-full p-5 rounded-xl bg-[#070708] border border-zinc-900 flex flex-col justify-between min-h-[260px]">
              <div
                style={dotGridStyle}
                className="relative w-full h-[175px] rounded-lg bg-black/90 border border-zinc-900 overflow-hidden select-none flex flex-col"
              >
                {/* Dedicated Top Toolbar (Zero Overlap with Canvas Below) */}
                <div className="px-3 py-2 border-b border-zinc-900/90 bg-[#0a0a0c]/95 flex items-center justify-between gap-2 z-20 shrink-0">
                  <div className="flex items-center gap-1">
                    {[
                      { id: 'seo', icon: '◈', title: 'SEO' },
                      { id: 'web', icon: '▢', title: 'Next.js' },
                      { id: 'cloud', icon: '△', title: 'AWS' },
                    ].map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() =>
                          setArchNodes((prev) =>
                            prev.map((n) =>
                              n.id === tool.id
                                ? { ...n, y: n.y > 45 ? 16 : 64 }
                                : n
                            )
                          )
                        }
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors flex items-center gap-1.5"
                      >
                        <span>{tool.icon}</span>
                        <span className="text-[10px]">{tool.title}</span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setArchNodes([
                        { id: 'seo', label: 'Technical SEO', x: 18, y: 56 },
                        { id: 'web', label: 'Next.js & Sanity',  x: 175, y: 18 },
                        { id: 'cloud', label: 'AWS & Python',  x: 335, y: 56 },
                      ])
                    }
                    className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    Reset
                  </button>
                </div>

                {/* Free Playable Canvas Area Below Toolbar */}
                <div ref={canvasBoxRef} className="relative flex-1 w-full overflow-hidden">
                  {archNodes.map((node, index) => (
                    <motion.div
                      key={node.id}
                      drag
                      dragConstraints={canvasBoxRef}
                      dragMomentum={false}
                      animate={{ x: node.x, y: node.y }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className="absolute top-0 left-0 z-10 cursor-grab active:cursor-grabbing"
                    >
                      <div className="px-2.5 py-1.5 rounded-md bg-[#0d0d10] border border-zinc-800 hover:border-[#4f46e5] shadow-lg flex items-center gap-2 transition-colors">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            index === 1 ? 'bg-[#4f46e5]' : 'bg-zinc-400'
                          }`}
                        />
                        <span className="text-[11px] font-mono text-zinc-200 whitespace-nowrap">
                          {node.label}
                        </span>
                        
                      </div>
                    </motion.div>
                  ))}

        
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-[15px] md:text-base font-medium text-white/95 leading-snug tracking-normal">
                  Hands-on systems builder
                </h3>
                <p className="text-[13px] text-zinc-400 mt-1.5 leading-relaxed tracking-normal">
                  Drag or tap any node above—connecting search architecture, modern web apps, and cloud automation directly.
                </p>
              </div>
            </div>
          </FadeIn>

        </div>

      </div>
    </section>
  );
}