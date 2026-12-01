"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mic, ShieldCheck, MapPin, Wallet } from "lucide-react";
import { useRef } from "react";
import { Leaf, Phone } from "./ui";

const words = ["Labour", "Doctors", "Machinery", "Plants"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const bg = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section ref={ref} id="top" className="grain relative isolate overflow-hidden bg-forest pb-24 pt-32 text-white sm:pt-40 lg:pb-36">
      <motion.div style={{ y: bg }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,#15803d_0%,transparent_55%),radial-gradient(ellipse_at_90%_60%,#166534_0%,transparent_50%),linear-gradient(180deg,#052e1c,#0a4a2e)]" />
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-lime/20 blur-[120px]" />
        <div className="absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-saffron/15 blur-[140px]" />
        <Leaf className="sway absolute left-[4%] top-24 h-28 w-20 text-fresh/25" />
        <Leaf className="sway absolute right-[6%] bottom-32 h-36 w-24 rotate-45 text-lime/20" style={{ animationDelay: "-3s" }} />
        <Leaf className="sway absolute left-[46%] top-12 h-16 w-12 -rotate-12 text-sun/20" style={{ animationDelay: "-5s" }} />
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5"><span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" /></span>
            खेती का स्मार्ट साथी · Your smart farming partner
          </motion.div>

          <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            {["Everything", "your farm"].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.span className="text-gradient block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>needs, one tap away.</motion.span>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Hire trusted <b className="text-white">farm labour</b>, book <b className="text-white">veterinary doctors</b>, rent <b className="text-white">tractors &amp; machinery</b> and order healthy <b className="text-white">nursery plants</b> — in minutes, even with your voice.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#download" className="group shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sun to-lime px-7 py-4 font-bold text-forest shadow-xl shadow-lime/30 transition hover:scale-105">
              Download the App <ArrowRight className="transition group-hover:translate-x-1" size={20} />
            </a>
            <a href="#voice" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-4 font-semibold ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20">
              <Mic size={18} /> Try voice booking
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/80">
            {[[ShieldCheck, "Verified providers"], [Wallet, "Transparent rates"], [MapPin, "Always nearby"]].map(([Icon, t]) => {
              const I = Icon as typeof ShieldCheck;
              return <span key={t as string} className="inline-flex items-center gap-2"><I size={18} className="text-lime" />{t as string}</span>;
            })}
          </motion.div>

          <div className="mt-8 h-9 overflow-hidden text-xl font-semibold text-white/90">
            <span className="mr-2 text-white/60">Book</span>
            <span className="relative inline-block h-9 w-40 align-top">
              <span className="absolute inset-0 flex flex-col [animation:none]">
                <motion.span className="flex flex-col" animate={{ y: ["0%", "0%", "-25%", "-25%", "-50%", "-50%", "-75%", "-75%", "0%"] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}>
                  {words.map((w) => <span key={w} className="h-9 text-gradient">{w}</span>)}
                </motion.span>
              </span>
            </span>
          </div>
        </div>

        {/* Phones */}
        <div className="relative mx-auto h-[560px] w-full max-w-md sm:h-[640px]">
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/30 blur-[90px]" />
          <motion.div style={{ y: y2 }} className="absolute left-0 top-16 w-[44%]">
            <div className="floaty" style={{ ["--r" as string]: "-8deg", animationDelay: "-2s" }}><Phone src="/img/app-doctor.jpg" alt="KhetiMaster doctor booking screen" className="-rotate-[8deg]" /></div>
          </motion.div>
          <motion.div style={{ y: y1 }} className="absolute left-1/2 top-0 z-20 w-[52%] -translate-x-1/2">
            <div className="floaty"><Phone src="/img/app-labour.jpg" alt="KhetiMaster labour booking screen" priority /></div>
          </motion.div>
          <motion.div style={{ y: y3 }} className="absolute right-0 top-24 w-[44%]">
            <div className="floaty" style={{ ["--r" as string]: "8deg", animationDelay: "-4s" }}><Phone src="/img/app-nursery.jpg" alt="KhetiMaster nursery screen" className="rotate-[8deg]" /></div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, type: "spring" }} className="floaty absolute -left-2 bottom-20 z-30 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-2xl sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-100 text-leaf"><ShieldCheck size={20} /></span>
            <div><p className="text-xs text-ink/60">Booking confirmed</p><p className="text-sm font-bold">5 labourers · Tomorrow</p></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, type: "spring" }} className="floaty absolute -right-2 top-4 z-30 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-ink shadow-2xl sm:-right-6" style={{ animationDelay: "-3s" }}>
            <Mic className="text-saffron" size={18} /><span className="text-sm font-bold">आवाजाने बुक करा</span>
          </motion.div>
        </div>
      </div>

      <svg className="absolute inset-x-0 bottom-[-1px] h-16 w-full text-mist sm:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
        <path d="M0 100V50C240 100 480 0 720 40C960 80 1200 10 1440 60V100Z" fill="currentColor" />
      </svg>
    </section>
  );
}
