import { Link } from "wouter";
import { Phone, MapPin, Clock, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A0800] border-t border-[#F0A030]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="font-['Playfair_Display'] text-xl font-600 text-[#F0A030] mb-1">Imperial Timber Merchants</div>
            <div className="font-['Lato'] text-xs text-[#F0A030]/50 tracking-[0.2em] uppercase mb-4">Builders & Plumbing Merchants</div>
            <p className="font-['Lato'] text-sm text-white/50 leading-relaxed max-w-xs">Manchester's trusted source for timber, building materials, and plumbing supplies.</p>
            <div className="flex items-center gap-1.5 mt-4">{[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-[#F0A030] text-[#F0A030]" />)}<span className="font-['Lato'] text-sm text-white/60 ml-1">3.9 · 87 Google Reviews</span></div>
          </div>
          <div>
            <h4 className="font-['Playfair_Display'] text-sm text-[#F0A030] tracking-widest uppercase mb-4">Navigation</h4>
            <ul className="space-y-2">{[{href:"/",label:"Home"},{href:"/reviews",label:"Reviews"},{href:"/contact",label:"Contact"}].map(l => <li key={l.href}><Link href={l.href}><span className="font-['Lato'] text-sm text-white/50 hover:text-[#F0A030] transition-colors">{l.label}</span></Link></li>)}</ul>
          </div>
          <div>
            <h4 className="font-['Playfair_Display'] text-sm text-[#F0A030] tracking-widest uppercase mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="tel:01618721700" className="flex items-center gap-3 text-white/60 hover:text-[#F0A030] transition-colors group"><Phone size={15} className="text-[#F0A030]/60 group-hover:text-[#F0A030]" /><span className="font-['Lato'] text-sm">0161 872 1700</span></a>
              <div className="flex items-start gap-3 text-white/50"><MapPin size={15} className="text-[#F0A030]/60 mt-0.5 shrink-0" /><span className="font-['Lato'] text-sm leading-relaxed">Stretford Rd, Hulme<br />Manchester M15 5GE</span></div>
              <div className="flex items-start gap-3 text-white/50"><Clock size={15} className="text-[#F0A030]/60 mt-0.5 shrink-0" /><span className="font-['Lato'] text-sm">Mon–Fri: 7am–5pm · Sat: 7am–1pm</span></div>
            </div>
          </div>
        </div>
        <div className="accent-divider mt-10 mb-6" />
        <p className="font-['Lato'] text-xs text-white/30 text-center">© {new Date().getFullYear()} Imperial Timber Merchants. All rights reserved.</p>
      </div>
    </footer>
  );
}
