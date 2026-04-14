import { Phone, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#111008] text-white">
      <Navbar />
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111008] to-[#0A0800]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-3">Find Us</p>
          <h1 className="font-['Playfair_Display'] text-4xl lg:text-5xl font-700 leading-tight mb-4">Visit or Call Us</h1>
          <p className="font-['Lato'] text-white/60 text-lg max-w-xl mx-auto">We're open Monday to Saturday. Call ahead to check stock availability.</p>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <a href="tel:01618721700" className="flex items-center gap-4 bg-[#F0A030] hover:bg-[#F5B050] text-[#111008] p-6 rounded-sm transition-all duration-200 hover:shadow-xl hover:shadow-[#F0A030]/25">
              <div className="w-14 h-14 bg-[#111008]/15 rounded-sm flex items-center justify-center shrink-0"><Phone size={26} className="text-[#111008]" /></div>
              <div><div className="font-['Lato'] text-xs font-700 tracking-widest uppercase text-[#111008]/60 mb-0.5">Phone</div><div className="font-['Playfair_Display'] text-2xl font-700 text-[#111008]">0161 872 1700</div></div>
            </a>
            <div className="flex items-center gap-4 bg-[#181208] border border-[#F0A030]/15 p-6 rounded-sm">
              <div className="w-14 h-14 bg-[#F0A030]/10 rounded-sm flex items-center justify-center shrink-0"><Clock size={26} className="text-[#F0A030]" /></div>
              <div>
                <div className="font-['Lato'] text-xs text-white/40 tracking-widest uppercase mb-1">Opening Hours</div>
                <div className="font-['Lato'] text-sm text-white/80 leading-relaxed">Mon–Fri: 7:00am – 5:00pm<br />Saturday: 7:00am – 1:00pm<br /><span className="text-white/40">Sunday: Closed</span></div>
              </div>
            </div>
          </div>
          <div className="bg-[#181208] border border-[#F0A030]/15 rounded-sm p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#F0A030]/10 rounded-sm flex items-center justify-center shrink-0 mt-0.5"><MapPin size={22} className="text-[#F0A030]" /></div>
              <div>
                <div className="font-['Lato'] text-xs text-white/40 tracking-widest uppercase mb-2">Address</div>
                <div className="font-['Playfair_Display'] text-xl font-600 text-white mb-1">Stretford Road, Hulme</div>
                <div className="font-['Lato'] text-sm text-white/60">Manchester M15 5GE</div>
                <a href="https://maps.google.com/?q=Stretford+Rd+Hulme+Manchester+M15+5GE" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#F0A030] hover:text-[#F5B050] font-['Lato'] text-sm mt-3 transition-colors">Get Directions on Google Maps →</a>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {["Timber & Sheet Materials","Building Materials","Plumbing Supplies","Insulation & Plasterboard","Fixings & Fasteners","Aggregates & Cement"].map((item, i) => (
              <div key={i} className="bg-[#181208] border border-[#F0A030]/10 p-4 rounded-sm">
                <div className="w-2 h-2 rounded-full bg-[#F0A030] mb-3" />
                <div className="font-['Lato'] text-sm text-white/70">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0A0800] border-t border-[#F0A030]/15 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-700 mb-4">Serving Manchester & Surrounding Areas</h2>
          <p className="font-['Lato'] text-white/55 max-w-2xl mx-auto mb-6">Conveniently located in Hulme, we serve customers from across Greater Manchester including Salford, Trafford, Wythenshawe, and beyond.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Hulme","Manchester City","Salford","Trafford","Stretford","Wythenshawe","Didsbury","Chorlton","Levenshulme","Gorton"].map(area => (
              <span key={area} className="font-['Lato'] text-xs text-white/50 border border-[#F0A030]/15 px-3 py-1.5 rounded-sm">{area}</span>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
