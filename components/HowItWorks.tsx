"use client";
import { motion } from "framer-motion";
import { Search, CalendarCheck, PhoneCall, ThumbsUp } from "lucide-react";
import { Reveal } from "./ui";

const steps = [
  { icon: Search, t: "Search or speak", d: "Pick a service or just say what you need in Marathi. We find the best providers near your farm." },
  { icon: CalendarCheck, t: "Send a booking", d: "Choose the date, quantity and work type. See transparent rates before you confirm." },
  { icon: PhoneCall, t: "Provider accepts", d: "Phone numbers are shared only after acceptance — safe, private and spam-free." },
  { icon: ThumbsUp, t: "Get the work done", d: "Labour arrives, the doctor visits, machines roll in or plants get delivered. Rate & repeat!" },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <span className="rounded-full bg-saffron/15 px-4 py-1.5 text-sm font-bold text-saffron">How it works</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-pine sm:text-6xl">From need to done in <span className="text-gradient-green">four steps.</span></h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-12 hidden h-0.5 md:block">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} className="h-full origin-left bg-gradient-to-r from-fresh via-lime to-saffron" />
          </div>
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.15}>
              <motion.div whileHover={{ y: -8 }} className="relative h-full rounded-3xl bg-mist p-7 ring-1 ring-leaf/10">
                <div className="relative -mt-14 mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-fresh to-leaf text-white shadow-lg shadow-green-600/30">
                  <s.icon size={26} />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-sun text-xs font-extrabold text-forest">{i + 1}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-pine">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{s.d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
