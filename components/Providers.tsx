"use client";
import { motion } from "framer-motion";
import { ArrowRight, HardHat, Stethoscope, Tractor, Store } from "lucide-react";
import { Reveal } from "./ui";

const roles = [
  { i: HardHat, t: "Farm Worker", m: "कामगार म्हणून नोंदणी करा", d: "Get work near you, set your own rate.", g: "from-orange-500 to-amber-500" },
  { i: Stethoscope, t: "Doctor / Vet", m: "तुम्ही डॉक्टर आहात का?", d: "Reach farmers who need you. Join free.", g: "from-teal-500 to-emerald-600" },
  { i: Tractor, t: "Machinery Owner", m: "यंत्र मालक", d: "Rent out your tractor and tools.", g: "from-lime-500 to-green-600" },
  { i: Store, t: "Nursery Owner", m: "माझी रोपवाटिका", d: "Register your nursery and sell plants.", g: "from-green-500 to-emerald-700" },
];

export default function Providers() {
  return (
    <section id="providers" className="bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <span className="rounded-full bg-saffron/15 px-4 py-1.5 text-sm font-bold text-saffron">For service providers</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-pine sm:text-6xl">Grow your work <span className="text-gradient-green">with us.</span></h2>
          <p className="mt-5 text-lg text-ink/70">Whether you work the field, treat animals, rent machines or grow plants — KhetiMaster brings you steady customers. Registration is free.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.1}>
              <motion.a href="#download" whileHover={{ y: -10 }} className={`group relative block h-full overflow-hidden rounded-3xl bg-gradient-to-br ${r.g} p-7 text-white shadow-xl`}>
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 transition-transform duration-500 group-hover:scale-[2.2]" />
                <r.i size={36} className="relative" />
                <h3 className="font-display relative mt-10 text-2xl font-extrabold">{r.t}</h3>
                <p className="relative text-sm font-semibold text-white/85">{r.m}</p>
                <p className="relative mt-3 text-sm text-white/80">{r.d}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold">Join free <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
