import { Counter, Reveal } from "./ui";

const stats = [
  { to: 4, suffix: "", label: "Farm services in one app" },
  { to: 0, suffix: "", prefix: "₹", label: "Booking fee for farmers" },
  { to: 0, suffix: "", label: "Middlemen between you & providers" },
  { to: 2, suffix: "", label: "Languages — Marathi & English" },
];

export default function Stats() {
  return (
    <section className="px-5 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-4 rounded-[2.5rem] bg-gradient-to-br from-pine to-forest p-8 text-white shadow-2xl shadow-green-900/20 sm:grid-cols-2 sm:p-12 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center">
            <p className="font-display text-6xl font-extrabold text-gradient"><Counter to={s.to} suffix={s.suffix} prefix={s.prefix} /></p>
            <p className="mt-2 text-sm font-medium text-white/70">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
