"use client";
import { motion } from "framer-motion";
import { Mic, Languages, Zap } from "lucide-react";
import { Reveal } from "./ui";

const bars = Array.from({ length: 32 }, (_, i) => i);

export default function Voice() {
  return (
    <section id="voice" className="grain relative overflow-hidden bg-forest px-5 py-24 text-white sm:px-6 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#15803d_0%,transparent_60%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-lime ring-1 ring-white/20">आवाजाने बुक करा</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">Don't type. <span className="text-gradient">Just speak.</span></h2>
          <p className="mt-5 max-w-lg text-lg text-white/75">Built for every farmer. Tap the mic, say what you need in Marathi, and KhetiMaster books it for you — no reading, no typing, no confusion.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[[Languages, "Speaks Marathi", "Natural, local language understanding"], [Zap, "Booked in seconds", "From voice to confirmed request"]].map(([I, t, d]) => {
              const Icon = I as typeof Mic;
              return (
                <div key={t as string} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
                  <Icon className="text-lime" />
                  <p className="mt-3 font-bold">{t as string}</p>
                  <p className="text-sm text-white/60">{d as string}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-leaf/40 to-pine/60 p-8 ring-1 ring-white/15 backdrop-blur-xl sm:p-10">
            <div className="flex justify-center">
              <div className="relative grid h-28 w-28 place-items-center">
                <span className="pulse-ring absolute inset-0 rounded-full bg-lime/40" />
                <span className="pulse-ring absolute inset-0 rounded-full bg-lime/40" style={{ animationDelay: "1.1s" }} />
                <div className="relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-sun to-lime text-forest shadow-2xl"><Mic size={40} /></div>
              </div>
            </div>
            <div className="mt-8 flex h-16 items-center justify-center gap-1">
              {bars.map((b) => (
                <span key={b} className="wave-bar w-1.5 rounded-full bg-lime" style={{ height: `${30 + ((b * 37) % 70)}%`, animationDelay: `${(b % 8) * 0.12}s` }} />
              ))}
            </div>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-8 rounded-2xl bg-white/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-lime">You said</p>
              <p className="mt-1 text-lg font-semibold">“उद्या माझ्या शेतात ५ मजूर हवेत”</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="mt-3 rounded-2xl bg-white p-4 text-ink">
              <p className="text-xs font-semibold uppercase tracking-wider text-leaf">KhetiMaster</p>
              <p className="mt-1 font-bold">✓ 5 labourers found nearby · Request sent</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
