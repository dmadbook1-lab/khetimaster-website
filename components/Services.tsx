"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Users, Stethoscope, Tractor, Sprout } from "lucide-react";
import { services } from "./data";
import { Phone, Reveal } from "./ui";

const icons = { labour: Users, doctor: Stethoscope, machinery: Tractor, nursery: Sprout } as const;

export default function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section id="services" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-fresh/15 px-4 py-1.5 text-sm font-bold text-leaf">One app · Four services</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-pine sm:text-6xl">
            Farming, <span className="text-gradient-green">simplified.</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">Everything a farmer needs, from the field to the cattle shed — available near you, booked in a few taps.</p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.1} className="mt-12">
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2 rounded-3xl bg-white p-2 shadow-xl shadow-green-900/5 ring-1 ring-black/5 sm:grid-cols-4">
            {services.map((sv, i) => {
              const I = icons[sv.id];
              return (
                <button key={sv.id} onClick={() => setActive(i)} className={`relative flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-bold transition ${active === i ? "text-white" : "text-pine hover:bg-mist"}`}>
                  {active === i && <motion.span layoutId="tab" className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${sv.color}`} transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                  <span className="relative flex items-center gap-2"><I size={18} />{sv.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Showcase */}
        <div className="relative mt-10 overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-green-900/10 ring-1 ring-black/5">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative aspect-[2046/768] max-h-[420px] w-full overflow-hidden">
                <Image src={s.banner} alt={`${s.name} — KhetiMaster`} fill sizes="(max-width:1152px) 100vw, 1152px" className="object-cover" />
              </div>
              <div className="grid gap-8 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                <div>
                  <p className="font-display text-xl font-bold text-saffron">{s.marathi}</p>
                  <h3 className="font-display mt-1 text-3xl font-extrabold text-pine sm:text-4xl">{s.tagline}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink/70">{s.desc}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p, i) => (
                      <motion.li key={p} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 font-semibold text-pine">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fresh text-white"><Check size={14} strokeWidth={3} /></span>{p}
                      </motion.li>
                    ))}
                  </ul>
                  <a href="#download" className={`group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${s.color} px-7 py-4 font-bold text-white shadow-lg transition hover:scale-105`}>
                    {s.cta} <ArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={20} />
                  </a>
                </div>
                {s.phone && (
                  <div className="relative mx-auto w-56 lg:w-64">
                    <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-fresh/20 blur-3xl" />
                    <div className="floaty"><Phone src={s.phone} alt={`${s.name} app screen`} /></div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
