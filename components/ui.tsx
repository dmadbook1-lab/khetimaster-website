"use client";
import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const h = size === "lg" ? 64 : 46;
  return (
    <span className={`inline-flex items-center transition-all ${light ? "rounded-full bg-white px-4 py-1.5 shadow-lg" : ""}`}>
      <Image src="/logo.png" alt="KhetiMaster — खेती का स्मार्ट साथी" width={570} height={189} style={{ height: h, width: "auto" }} priority />
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 40, className = "", x = 0 }: { children: React.ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative rounded-[2.6rem] bg-black p-[7px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/20 ${className}`}>
      <div className="absolute left-1/2 top-2.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative aspect-[718/1600] overflow-hidden rounded-[2.2rem] bg-white">
        <Image src={src} alt={alt} fill sizes="(max-width:768px) 60vw, 320px" className="object-cover" priority={priority} />
      </div>
    </div>
  );
}

export function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const sp = useSpring(mv, { duration: 2200, bounce: 0 });
  const inView = useInView(ref, { once: true });
  useEffect(() => { if (inView) mv.set(to); }, [inView, mv, to]);
  useEffect(() => sp.on("change", (v) => { if (ref.current) ref.current.textContent = prefix + Math.round(v).toLocaleString("en-IN") + suffix; }), [sp, prefix, suffix]);
  return <span ref={ref}>{prefix}0{suffix}</span>;
}

export function Leaf({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 140" className={className} style={style} aria-hidden>
      <path d="M50 4C90 30 100 80 50 136C0 80 10 30 50 4Z" fill="currentColor" />
      <path d="M50 20V130M50 60L28 42M50 85L74 62M50 105L30 90" stroke="rgba(0,0,0,.18)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
