"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { Logo } from "./ui";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#voice", label: "Voice booking" },
  { href: "#providers", label: "Join us" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/95 py-2 pl-5 pr-2.5 ring-1 ring-black/5 backdrop-blur-xl transition-all duration-500 sm:pl-7 ${
          scrolled ? "shadow-[0_10px_40px_-10px_rgba(5,46,28,.3)]" : "shadow-[0_20px_50px_-15px_rgba(0,0,0,.35)]"
        }`}
      >
        <a href="#top" aria-label="KhetiMaster home" className="flex items-center transition-transform hover:scale-[1.03]"><Logo /></a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-pine transition hover:bg-fresh/15">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#download" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-fresh to-leaf px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-green-600/30 transition hover:scale-105 sm:inline-flex">
            <Download size={16} /> Get the App
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full text-pine md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.96 }} className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold text-pine hover:bg-mist">{l.label}</a>
            ))}
            <a href="#download" onClick={() => setOpen(false)} className="mt-2 block rounded-2xl bg-leaf px-4 py-3 text-center font-bold text-white">Get the App</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
