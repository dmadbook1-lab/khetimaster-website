"use client";
import { motion } from "framer-motion";
import { ShieldCheck, MapPin, Wallet, Clock, Mic, Truck } from "lucide-react";
import { Reveal } from "./ui";

const feats = [
  { i: ShieldCheck, t: "Verified providers", d: "Every worker, doctor, owner and nursery goes through profile verification.", c: "bg-emerald-100 text-emerald-700" },
  { i: Wallet, t: "Fair & transparent rates", d: "See prices upfront. No hidden charges, no haggling through agents.", c: "bg-amber-100 text-amber-700" },
  { i: MapPin, t: "Find providers nearby", d: "Map-based search shows who is available around your village right now.", c: "bg-sky-100 text-sky-700" },
  { i: Clock, t: "Quick booking", d: "Short on time? Book same-day or schedule days ahead in a few taps.", c: "bg-lime-100 text-lime-700" },
  { i: Mic, t: "Voice-first", d: "Speak in Marathi and let the app do the typing for you.", c: "bg-orange-100 text-orange-700" },
  { i: Truck, t: "Delivery & COD", d: "Plants delivered to your door, free above ₹500 with cash on delivery.", c: "bg-teal-100 text-teal-700" },
];

export default function Features() {
  return (
    <section className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-pine sm:text-6xl">Built for the <span className="text-gradient-green">farmer first.</span></h2>
          <p className="mt-5 text-lg text-ink/70">विश्वासाई नेटवर्क, योग्य दर, कमी कालावधी — trust, fair pricing and speed in every booking.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {feats.map((f, i) => (
            <Reveal key={f.t} delay={(i % 3) * 0.1}>
              <motion.div whileHover={{ y: -8, rotate: -0.6 }} className="group h-full rounded-3xl bg-white p-7 shadow-lg shadow-green-900/5 ring-1 ring-black/5 transition-shadow hover:shadow-2xl hover:shadow-green-900/10">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl transition group-hover:scale-110 group-hover:rotate-6 ${f.c}`}><f.i size={26} /></div>
                <h3 className="font-display mt-5 text-xl font-bold text-pine">{f.t}</h3>
                <p className="mt-2 leading-relaxed text-ink/65">{f.d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
