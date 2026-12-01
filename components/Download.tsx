"use client";
import { motion } from "framer-motion";
import { Play, Apple } from "lucide-react";
import { Leaf, Phone, Reveal } from "./ui";

export default function Download() {
  return (
    <section id="download" className="px-5 pb-24 sm:px-6">
      <Reveal>
        <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-gradient-to-br from-leaf via-pine to-forest px-8 pt-14 text-white sm:px-14 lg:pt-0">
          <Leaf className="sway absolute -left-6 top-10 h-40 w-28 text-lime/20" />
          <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-sun/20 blur-[100px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="pb-14 lg:py-20">
              <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">Your farm's smart partner is <span className="text-gradient">one tap away.</span></h2>
              <p className="mt-5 max-w-lg text-lg text-white/80">Download KhetiMaster and book labour, doctors, machinery and plants today. खेती का स्मार्ट साथी.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#" className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-ink shadow-xl">
                  <Play className="fill-leaf text-leaf" /><span className="text-left leading-tight"><span className="block text-[11px] font-semibold uppercase text-ink/60">Get it on</span><span className="block text-lg font-extrabold">Google Play</span></span>
                </motion.a>
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#" className="inline-flex items-center gap-3 rounded-2xl bg-black px-6 py-3.5 shadow-xl ring-1 ring-white/20">
                  <Apple /><span className="text-left leading-tight"><span className="block text-[11px] font-semibold uppercase text-white/60">Coming soon on</span><span className="block text-lg font-extrabold">App Store</span></span>
                </motion.a>
              </div>
            </div>
            <div className="relative mx-auto w-60 translate-y-8 sm:w-72 lg:translate-y-16">
              <div className="floaty"><Phone src="/img/app-nursery.jpg" alt="KhetiMaster app" /></div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
