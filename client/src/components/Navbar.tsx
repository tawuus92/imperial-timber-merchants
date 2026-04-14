import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [{ href: "/", label: "Home" }, { href: "/reviews", label: "Reviews" }, { href: "/contact", label: "Contact" }];

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#111008]/95 backdrop-blur-md shadow-lg shadow-black/40" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/"><div className="flex flex-col leading-tight cursor-pointer"><span className="font-['Playfair_Display'] text-lg font-700 text-[#F0A030] tracking-wide">Imperial Timber Merchants</span><span className="font-['Lato'] text-xs text-[#F0A030]/60 tracking-[0.2em] uppercase">Builders & Plumbing Merchants · Manchester</span></div></Link>
          <nav className="hidden md:flex items-center gap-8">{navLinks.map(l => <Link key={l.href} href={l.href}><span className={`font-['Lato'] text-sm tracking-wider uppercase transition-colors duration-200 ${location===l.href?"text-[#F0A030]":"text-white/70 hover:text-[#F0A030]"}`}>{l.label}</span></Link>)}</nav>
          <a href="tel:01618721700" className="hidden md:flex items-center gap-2 bg-[#F0A030] hover:bg-[#F5B050] text-[#111008] font-['Lato'] font-700 text-sm px-4 py-2.5 rounded transition-all duration-200 hover:shadow-lg hover:shadow-[#F0A030]/20"><Phone size={14} />0161 872 1700</a>
          <button className="md:hidden text-white/80 hover:text-[#F0A030] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>
      {mobileOpen && <div className="md:hidden bg-[#111008]/98 backdrop-blur-md border-t border-[#F0A030]/20"><div className="px-4 py-6 space-y-4">{navLinks.map(l => <Link key={l.href} href={l.href}><div className={`block font-['Lato'] text-sm tracking-wider uppercase py-2 ${location===l.href?"text-[#F0A030]":"text-white/70"}`} onClick={() => setMobileOpen(false)}>{l.label}</div></Link>)}<a href="tel:01618721700" className="flex items-center gap-2 bg-[#F0A030] text-[#111008] font-['Lato'] font-700 text-sm px-4 py-3 rounded w-full justify-center mt-4"><Phone size={14} />0161 872 1700</a></div></div>}
    </header>
  );
}
