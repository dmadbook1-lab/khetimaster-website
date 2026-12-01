import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-leaf/10 bg-white px-5 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink/60">खेती का स्मार्ट साथी — Labour, Doctors, Machinery & Nursery.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-pine">
          <a href="#services" className="hover:text-leaf">Services</a>
          <a href="#how" className="hover:text-leaf">How it works</a>
          <a href="#providers" className="hover:text-leaf">Join us</a>
          <a href="#faq" className="hover:text-leaf">FAQ</a>
        </nav>
        <p className="text-sm text-ink/50">© 2026 KhetiMaster. All rights reserved.</p>
      </div>
    </footer>
  );
}
