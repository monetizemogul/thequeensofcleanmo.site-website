import React from "react";
import { Sparkles, ShieldCheck, CheckCircle2, ChevronRight, Trophy } from "lucide-react";
import { LOCALITY_INFO } from "../data";

interface HeroProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onBookClick, onExploreServices }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-stone-50 py-16 sm:py-24 lg:py-28" id="home">
      
      {/* Structural background highlights for a warm premium feel */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true" id="hero-bg-blur-top">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-linear-to-tr from-gold-300 to-emerald-custom-100 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" 
          style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="hero-main-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center" id="hero-grid">
          
          {/* Hero Statement (SEO, AEO Optimized) */}
          <div className="lg:col-span-7 space-y-8" id="hero-content">
            
            {/* Top Badge: Trust & Award */}
            <div className="inline-flex items-center space-x-2 rounded-full border border-brand-purple-100 bg-brand-purple-50/60 p-1.5 pr-4 shadow-xs" id="hero-award-badge">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-custom-100 text-emerald-custom-600">
                <Trophy className="h-3.5 w-3.5" />
              </span>
              <span className="font-sans text-[11px] font-bold tracking-wide text-brand-purple-800 uppercase">
                Voted Best Cleaners • Serving St. Francois, Washington, & Iron Counties
              </span>
            </div>

            {/* SEO Keyword Heavy Heading & Subtext */}
            <div className="space-y-4">
              <span className="font-script text-3.5xl sm:text-4.5xl text-brand-purple-600 block leading-none mb-1">
                "We don't cut corners - We clean them!"
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl" id="hero-h1">
                Let Missouri's Premium <span className="text-brand-purple-600 inline-block">Queens of Clean</span> Restore Your Peace of Mind.
              </h1>
              
              <p className="font-sans text-base leading-relaxed text-neutral-600 sm:text-lg max-w-xl" id="hero-p">
                Experience premium, bespoke cleaning services across <strong className="text-neutral-900">St. Francois, Washington, and Iron Counties</strong> (with options to travel further depending on the job). We pair toxic-free biodegradable formulas with white-glove meticulous detailing to render your space a sparkling sanctuary.
              </p>
            </div>

            {/* Immediate Action CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4" id="hero-cta-group">
              <button
                onClick={onBookClick}
                className="flex justify-center items-center space-x-2.5 rounded-full bg-brand-purple-600 px-8 py-4 text-sm font-bold tracking-wide text-white uppercase shadow-md transition-all duration-300 hover:bg-gold-500 hover:shadow-lg hover:shadow-brand-purple-500/10 active:scale-95 cursor-pointer"
                id="hero-primary-book-btn"
              >
                <span>Instantly Calculate Estimate</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="flex items-center justify-center space-x-2 rounded-full border border-stone-200 bg-white px-8 py-4 text-sm font-bold text-neutral-800 transition-all hover:bg-stone-50 hover:border-brand-purple-300 cursor-pointer"
                id="hero-secondary-explore-btn"
              >
                <span>View Luxury Services</span>
              </button>
            </div>

            {/* Premium Trust Certifications (Direct SEO trust signals) */}
            <div className="border-t border-stone-200/80 pt-6 grid grid-cols-2 gap-y-4 gap-x-6 sm:grid-cols-3" id="hero-trust-metrics">
              <div className="flex items-start space-x-2" id="trust-ins">
                <ShieldCheck className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-neutral-900 uppercase tracking-wider">Fully Insured & Bonded</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">$2M liability premium protection</p>
                </div>
              </div>

              <div className="flex items-start space-x-2" id="trust-eco">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-neutral-900 uppercase tracking-wider">100% Non-Toxic Green</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Infant & pet safe, zero residue</p>
                </div>
              </div>

              <div className="flex items-start space-x-2 col-span-2 sm:col-span-1" id="trust-vetted">
                <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-neutral-900 uppercase tracking-wider">Background Cleared</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Elite, referenced team-members</p>
                </div>
              </div>
            </div>

          </div>

          {/* Luxury Graphic / Card Showcase */}
          <div className="lg:col-span-5 relative" id="hero-visual-panel">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none" id="hero-cards-stack">
              
              {/* Main Decorative Image Wrapper with beautiful gradient outline */}
              <div className="aspect-4/5 w-full overflow-hidden rounded-3xl bg-neutral-200 shadow-2xl ring-1 ring-stone-900/10" id="hero-img-container">
                <img 
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
                  alt="Sparkling clean interior kitchen and living area by The Queens of Clean" 
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                  id="hero-showcase-img"
                />
              </div>

              {/* Float Widget 1: Immediate trust rating */}
              <div className="absolute top-6 -left-6 rounded-2xl bg-white p-4 shadow-xl border border-stone-100/60 max-w-[200px] hidden sm:block animate-bounce-slow" id="float-badge-1">
                <div className="flex items-center space-x-1.5" id="float-badge-1-stars">
                  {"★".repeat(5).split("").map((s, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                  <span className="text-xs font-black text-neutral-800">5.0</span>
                </div>
                <p className="text-[11px] text-neutral-600 mt-1 font-sans leading-tight">
                  "Simply pristine! My master bath sparkles like a five-star hotel."
                </p>
                <p className="text-[9px] font-bold text-neutral-400 mt-0.5">— Genevieve, Farmington</p>
              </div>

              {/* Float Widget 2: Eco statement */}
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-emerald-custom-100 p-4 shadow-lg max-w-[190px] border border-emerald-custom-600/15 hidden sm:block" id="float-badge-2">
                <div className="flex items-center space-x-2" id="float-badge-2-title">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-custom-600 text-white font-black text-xs">
                    ✓
                  </span>
                  <span className="text-xs font-bold text-emerald-custom-600 uppercase tracking-wider">Pure Botanical</span>
                </div>
                <p className="text-[10px] text-emerald-custom-600 font-medium leading-normal mt-1 text-left">
                  We formulate our own aromatherapy sprays with wild thyme, rosemary, and premium cedarwood.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true" id="hero-bg-blur-bottom">
        <div 
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 bg-linear-to-tr from-gold-100 to-emerald-custom-100 opacity-25 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}
        />
      </div>

    </section>
  );
}
