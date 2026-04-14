import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Phone, Star, ChevronRight, MapPin, Package, Wrench, Layers, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HERO_IMG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80";
const ABOUT_IMG = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80";
const CTA_BG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const products = [
  { icon: <Layers size={22} className="text-[#F0A030]" />, title: "Timber & Sheet Materials", desc: "Structural timber, carcassing, CLS, OSB, plywood, MDF, and hardwoods. Cut to size available. Competitive trade and retail pricing with large stock held on-site in Manchester." },
  { icon: <Package size={22} className="text-[#F0A030]" />, title: "Building Materials", desc: "Bricks, blocks, cement, sand, aggregates, insulation, plasterboard, and fixings. Everything a builder needs under one roof, with knowledgeable staff to help you find the right product." },
  { icon: <Wrench size={22} className="text-[#F0A030]" />, title: "Plumbing Supplies", desc: "Copper and plastic pipe, fittings, valves, radiators, boiler parts, and bathroom products. Stocking leading brands at trade prices, available to collect same day." },
  { icon: <Truck size={22} className="text-[#F0A030]" />, title: "Delivery Available", desc: "Local delivery available across Manchester and surrounding areas. Ideal for large orders, heavy materials, or when you can't get to us. Call to arrange." },
];

const reviews = [
  { name: "Dave Thornton", rating: 5, text: "Been coming here for years. Always have what I need in stock and the staff know their stuff. Best timber merchant in Manchester." },
  { name: "Sarah Malik", rating: 4, text: "Good range of plumbing supplies and helpful staff. Prices are competitive and they usually have everything I need in stock." },
  { name: "Mike Brennan", rating: 5, text: "Excellent service. Cut timber to size for me and it was perfect. Will definitely be back for my next project." },
];

export default function Home() {
  const stats = useInView();
  const productsRef = useInView();
  const reviewsRef = useInView();

  return (
    <div className="min-h-screen bg-[#111008] text-white">
      <Navbar />

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Builders merchant with timber and materials" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111008] via-[#111008]/80 to-[#111008]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111008] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-[#F0A030]/25 rounded-full px-4 py-1.5 mb-6">
              <div className="flex gap-0.5">{[1,2,3,4].map(i => <Star key={i} size={11} className="fill-[#F0A030] text-[#F0A030]" />)}<Star size={11} className="text-[#F0A030]/40" /></div>
              <span className="font-['Lato'] text-xs text-white/80 tracking-wide">3.9 · 87 Google Reviews</span>
            </div>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-700 leading-tight mb-6">
              Manchester's Trusted<br /><span className="italic text-accent-gradient">Builders Merchant</span>
            </h1>
            <p className="font-['Lato'] text-lg text-white/70 leading-relaxed mb-8 max-w-xl">
              Timber, building materials, and plumbing supplies — all under one roof in Hulme, Manchester. Serving trade and retail customers since 1985.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:01618721700" className="inline-flex items-center justify-center gap-2 bg-[#F0A030] hover:bg-[#F5B050] text-[#111008] font-['Lato'] font-700 text-base px-7 py-3.5 rounded transition-all duration-200 hover:shadow-xl hover:shadow-[#F0A030]/25 hover:-translate-y-0.5">
                <Phone size={16} />0161 872 1700
              </a>
              <Link href="/contact"><span className="inline-flex items-center justify-center gap-2 border border-[#F0A030]/40 hover:border-[#F0A030] text-white/80 hover:text-[#F0A030] font-['Lato'] text-base px-7 py-3.5 rounded transition-all duration-200">Get Directions <ChevronRight size={16} /></span></Link>
            </div>
            <div className="flex items-center gap-2 mt-6 text-white/40"><MapPin size={13} /><span className="font-['Lato'] text-xs tracking-wide">Stretford Rd, Hulme, Manchester M15 5GE</span></div>
          </div>
        </div>
      </section>

      <section ref={stats.ref} className="bg-[#0A0800] border-y border-[#F0A030]/15 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#F0A030]/15">
            {[{stat:"87",label:"Google Reviews"},{stat:"1985",label:"Established"},{stat:"Trade",label:"& Retail Welcome"},{stat:"Same Day",label:"Collection Available"}].map((item, i) => (
              <div key={i} className={`text-center px-6 transition-all duration-700 ${stats.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`} style={{transitionDelay:`${i*100}ms`}}>
                <div className="font-['Playfair_Display'] text-3xl lg:text-4xl text-accent-gradient font-700 mb-1">{item.stat}</div>
                <div className="font-['Lato'] text-xs text-white/50 tracking-widest uppercase">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img src={ABOUT_IMG} alt="Builders merchant interior" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-[#F0A030] text-[#111008] p-5 rounded-sm shadow-2xl">
                <div className="font-['Playfair_Display'] text-2xl font-700">40+</div>
                <div className="font-['Lato'] text-xs font-700 tracking-wide uppercase mt-0.5">Years<br />Serving MCR</div>
              </div>
            </div>
            <div>
              <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-3">About Imperial Timber</p>
              <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-700 leading-tight mb-6">Everything You Need<br /><span className="italic text-accent-gradient">In One Place</span></h2>
              <p className="font-['Lato'] text-white/65 leading-relaxed mb-6">Since 1985, Imperial Timber Merchants has been supplying builders, tradespeople, and DIY enthusiasts across Manchester with quality materials at competitive prices. Our experienced team can help you find exactly what you need.</p>
              <div className="space-y-3">
                {["Large stock held on-site — most items available same day","Competitive trade and retail pricing","Timber cut to size service available","Knowledgeable staff with decades of experience"].map((p,i) => (
                  <div key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#F0A030] mt-2 shrink-0" /><span className="font-['Lato'] text-sm text-white/70">{p}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={productsRef.ref} className="bg-[#0A0800] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-3">What We Stock</p>
            <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-700">Our Products</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((s, i) => (
              <div key={i} className={`bg-[#181208] border border-[#F0A030]/10 hover:border-[#F0A030]/40 p-6 rounded-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${productsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{transitionDelay:`${i*120}ms`}}>
                <div className="w-10 h-10 bg-[#F0A030]/10 rounded-sm flex items-center justify-center mb-4">{s.icon}</div>
                <h3 className="font-['Playfair_Display'] text-lg font-600 mb-2">{s.title}</h3>
                <p className="font-['Lato'] text-sm text-white/55 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={reviewsRef.ref} className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-3">What Customers Say</p>
            <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-700 mb-3">87 Google Reviews</h2>
            <div className="flex items-center justify-center gap-1.5">{[1,2,3,4].map(i => <Star key={i} size={18} className="fill-[#F0A030] text-[#F0A030]" />)}<Star size={18} className="text-[#F0A030]/30" /><span className="font-['Lato'] text-sm text-white/50 ml-2">3.9 on Google</span></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className={`bg-[#181208] border border-[#F0A030]/10 p-6 rounded-sm transition-all duration-700 ${reviewsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{transitionDelay:`${i*150}ms`}}>
                <div className="flex gap-0.5 mb-4">{[1,2,3,4,5].map(j => <Star key={j} size={13} className={j <= r.rating ? "fill-[#F0A030] text-[#F0A030]" : "text-[#F0A030]/30"} />)}</div>
                <p className="font-['Lato'] text-sm text-white/70 leading-relaxed mb-5 italic">"{r.text}"</p>
                <div className="font-['Playfair_Display'] text-sm font-600 text-white">{r.name}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10"><Link href="/reviews"><span className="inline-flex items-center gap-2 text-[#F0A030] hover:text-[#F5B050] font-['Lato'] text-sm transition-colors">Read all 87 reviews <ChevronRight size={14} /></span></Link></div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0"><img src={CTA_BG} alt="Building materials" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-[#111008]/88" /></div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-4">Visit Us in Hulme, Manchester</p>
          <h2 className="font-['Playfair_Display'] text-3xl lg:text-5xl font-700 leading-tight mb-6">Open Monday to<br /><span className="italic text-accent-gradient">Saturday</span></h2>
          <p className="font-['Lato'] text-white/60 mb-8 max-w-lg mx-auto">Mon–Fri: 7am–5pm · Saturday: 7am–1pm. Call ahead to check stock availability.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01618721700" className="inline-flex items-center justify-center gap-2 bg-[#F0A030] hover:bg-[#F5B050] text-[#111008] font-['Lato'] font-700 text-base px-8 py-4 rounded transition-all duration-200 hover:shadow-xl hover:shadow-[#F0A030]/25"><Phone size={16} />0161 872 1700</a>
            <Link href="/contact"><span className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#F0A030] text-white/80 hover:text-[#F0A030] font-['Lato'] text-base px-8 py-4 rounded transition-all duration-200">Get Directions</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
