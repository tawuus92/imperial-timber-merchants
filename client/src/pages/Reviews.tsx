import { Star, ExternalLink, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const allReviews = [
  { name: "Dave Thornton", rating: 5, time: "2 months ago", text: "Been coming here for years. Always have what I need in stock and the staff know their stuff. Best timber merchant in Manchester." },
  { name: "Sarah Malik", rating: 4, time: "3 months ago", text: "Good range of plumbing supplies and helpful staff. Prices are competitive and they usually have everything I need in stock." },
  { name: "Mike Brennan", rating: 5, time: "4 months ago", text: "Excellent service. Cut timber to size for me and it was perfect. Will definitely be back for my next project." },
  { name: "Tony Clarke", rating: 4, time: "5 months ago", text: "Solid builders merchant. Good stock, fair prices, and the staff are helpful. A bit busy at peak times but worth the wait." },
  { name: "Janet Whitfield", rating: 5, time: "6 months ago", text: "Very helpful team. Needed some unusual plumbing fittings and they had them in stock. Saved me a lot of time." },
  { name: "Paul Griffiths", rating: 3, time: "7 months ago", text: "Good selection of materials. Can get busy but the staff do their best. Prices are reasonable for the area." },
  { name: "Karen Sutton", rating: 5, time: "8 months ago", text: "Always my first port of call for timber. Competitive prices and they cut to size which saves me a lot of time on site." },
  { name: "James Nolan", rating: 4, time: "9 months ago", text: "Reliable merchant with good stock. Staff are knowledgeable and helpful. Would recommend to any tradesperson in Manchester." },
  { name: "Linda Foster", rating: 5, time: "10 months ago", text: "Excellent range of building materials. Everything I needed for a full bathroom renovation was in stock. Great service." },
  { name: "Alan Morris", rating: 4, time: "a year ago", text: "Good place for trade supplies. Prices are fair and the team are always willing to help find what you need." },
  { name: "Christine Barlow", rating: 3, time: "a year ago", text: "Decent merchant. Stock is usually good but can be limited on some specialist items. Staff are helpful though." },
  { name: "Gary Thornton", rating: 5, time: "a year ago", text: "Been using Imperial for over 10 years. Reliable, well-stocked, and the staff know their products. Highly recommend." },
];

export default function Reviews() {
  return (
    <div className="min-h-screen bg-[#111008] text-white">
      <Navbar />
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111008] to-[#0A0800]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-['Lato'] text-xs text-[#F0A030] tracking-[0.25em] uppercase mb-3">Trusted in Manchester Since 1985</p>
          <h1 className="font-['Playfair_Display'] text-4xl lg:text-5xl font-700 leading-tight mb-4">Reviews & Trust</h1>
          <p className="font-['Lato'] text-white/60 text-lg max-w-xl mx-auto mb-8">87 Google reviews from trade and retail customers across Manchester.</p>
          <div className="flex items-center justify-center gap-1.5 mb-6">{[1,2,3,4].map(i => <Star key={i} size={22} className="fill-[#F0A030] text-[#F0A030]" />)}<Star size={22} className="text-[#F0A030]/30" /></div>
          <a href="https://www.google.com/maps/search/Imperial+Timber+Merchants+Manchester" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#F0A030]/30 hover:border-[#F0A030] text-white/60 hover:text-[#F0A030] font-['Lato'] text-sm px-5 py-2.5 rounded transition-all duration-200"><ExternalLink size={13} />View on Google Maps</a>
        </div>
      </section>
      <section className="bg-[#0A0800] border-y border-[#F0A030]/15 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#F0A030]/15">
            {[{value:"3.9",label:"Average Rating",sub:"out of 5.0"},{value:"87",label:"Google Reviews",sub:"trade & retail"},{value:"1985",label:"Established",sub:"40+ years serving MCR"},{value:"Same Day",label:"Collection",sub:"most items in stock"}].map((s,i) => (
              <div key={i} className="text-center px-6">
                <div className="font-['Playfair_Display'] text-3xl lg:text-4xl text-accent-gradient font-700 mb-0.5">{s.value}</div>
                <div className="font-['Lato'] text-sm text-white/70 font-700">{s.label}</div>
                <div className="font-['Lato'] text-xs text-white/35 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Quote size={36} className="text-[#F0A030]/30 mx-auto mb-6" />
          <blockquote className="font-['Playfair_Display'] text-xl lg:text-2xl italic text-white/80 leading-relaxed mb-6">"Been coming here for years. Always have what I need in stock and the staff know their stuff. Best timber merchant in Manchester."</blockquote>
          <div className="font-['Lato'] text-sm text-[#F0A030]">— Dave Thornton, Google Review</div>
        </div>
      </section>
      <div className="accent-divider max-w-5xl mx-auto" />
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Playfair_Display'] text-2xl font-700 mb-10 text-center">All Customer Reviews</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allReviews.map((r, i) => (
              <div key={i} className="bg-[#181208] border border-[#F0A030]/10 hover:border-[#F0A030]/25 p-5 rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/40">
                <div className="flex items-start justify-between mb-3"><div className="font-['Playfair_Display'] text-sm font-600 text-white">{r.name}</div><div className="flex gap-0.5 shrink-0 ml-2">{[1,2,3,4,5].map(j => <Star key={j} size={10} className={j <= r.rating ? "fill-[#F0A030] text-[#F0A030]" : "text-[#F0A030]/30"} />)}</div></div>
                <p className="font-['Lato'] text-sm text-white/60 leading-relaxed mb-3">"{r.text}"</p>
                <div className="font-['Lato'] text-xs text-white/25">{r.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0A0800] border-t border-[#F0A030]/15 py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-700 mb-4">Visit Us in Hulme</h2>
          <p className="font-['Lato'] text-white/55 mb-6">Mon–Fri: 7am–5pm · Saturday: 7am–1pm</p>
          <a href="tel:01618721700" className="inline-flex items-center gap-2 bg-[#F0A030] hover:bg-[#F5B050] text-[#111008] font-['Lato'] font-700 text-base px-8 py-3.5 rounded transition-all duration-200 hover:shadow-xl hover:shadow-[#F0A030]/25">Call 0161 872 1700</a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
