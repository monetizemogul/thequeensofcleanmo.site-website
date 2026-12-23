import React from "react";
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2, Trophy, Clock, Leaf } from "lucide-react";
import { LOCALITY_INFO } from "../data";

interface AboutPageProps {
  onBookClick: () => void;
  onNavClick: (page: string) => void;
}

export default function AboutPage({ onBookClick, onNavClick }: AboutPageProps) {
  return (
    <div className="bg-stone-50 min-h-screen py-12 md:py-20" id="about-us-page">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="about-header">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 border border-brand-purple-100 px-3 py-1 text-xs font-bold text-brand-purple-700 uppercase tracking-wide">
            <Sparkles className="h-3 w-3 text-gold-500" />
            <span>Our Royalty & Mission</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl" id="about-title">
            The Royalty Standard of Missouri Cleaning
          </h1>
          <p className="font-sans text-stone-600 text-lg leading-relaxed">
            Established on <strong className="text-neutral-800">{LOCALITY_INFO.established}</strong>, we came together with a clear purpose: to take the stress of home upkeep away and replace it with pristine, breathing sanctuary environments. We don't just dust; we polish, sanitize, and care for your home with royal detail.
          </p>
        </div>

        {/* Core Narrative & Slogan Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-stone-200/60 rounded-3xl p-8 md:p-12 shadow-xs mb-16" id="narrative-section">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-script text-4xl text-brand-purple-600 block leading-none">
              "We don't cut corners - We clean them!"
            </span>
            <h2 className="font-display text-2.5xl font-bold tracking-tight text-neutral-900">
              Behind the Crown: Our Devotion to Pure Environments
            </h2>
            <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
              At <strong className="text-neutral-800">The Queens of Clean Missouri LLC</strong>, we believe that a clean home is a foundational pillar of mental clarity and family peace. Managing work, family, and social obligations shouldn't mean sacrificing a healthy, dust-free household.
            </p>
            <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
              Based in Desloge, Missouri, we recruit, background-check, and rigorously train local folks who share our obsession with high standards. By pairing biodegradable, non-toxic plant-based formulas with medical-grade multi-tier HEPA filtration systems, we lift allergens and bacteria away on every visit, leaving a fresh, natural essence.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-stone-700 text-sm font-semibold">
                <CheckCircle2 className="h-5 w-5 text-emerald-custom-500 shrink-0" />
                <span>100% Non-Toxic Formulas</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700 text-sm font-semibold">
                <CheckCircle2 className="h-5 w-5 text-emerald-custom-500 shrink-0" />
                <span>Double-Insured, Bonded & Licensed</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700 text-sm font-semibold">
                <CheckCircle2 className="h-5 w-5 text-emerald-custom-500 shrink-0" />
                <span>HEPA Dual-Filter Filtration</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative" id="about-visual">
            <div className="aspect-square rounded-2xl bg-gradient-to-tr from-brand-purple-900 to-royal-dark p-8 flex flex-col justify-between text-white relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-gold-400/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-brand-purple-500/20 rounded-full blur-2xl" />
              
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <Trophy className="h-6 w-6 text-gold-300" />
              </div>
              
              <div className="relative z-10 space-y-4">
                <p className="font-display text-2xl font-extrabold text-gold-300">
                  Established Sept 1, 2023
                </p>
                <p className="font-sans text-xs text-stone-200 leading-relaxed">
                  Proudly serving St. Francois, Washington, and Iron counties. Rooted in premium quality, local community values, and absolute reliability.
                </p>
                <div className="border-t border-white/10 pt-4 flex gap-4 text-xs text-gold-300 font-bold tracking-wider uppercase">
                  <div>
                    <p className="text-white text-lg">100%</p>
                    <p className="text-[9px]">Satisfaction Guarantee</p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-white text-lg">Local</p>
                    <p className="text-[9px]">Muck-Free Dispatch</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our 4 Noble Royal Guarantees */}
        <div className="mb-16 space-y-8" id="royal-guarantees">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-900">
              Our Noble Pillars of Cleanliness
            </h3>
            <p className="font-sans text-stone-500 text-sm">
              We govern our sweeps with an unyielding code of trust, meticulous safety, and sparkling brilliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white border border-stone-200/50 rounded-2xl p-6 space-y-4 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="h-10 w-10 text-brand-purple-600 bg-brand-purple-50 rounded-lg flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold text-neutral-900">Ironclad Trusted Staff</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                Every team member undergoes an extensive identity search, background checks, and professional training. We only send trustworthy queens to handle your precious belongings.
              </p>
            </div>

            <div className="bg-white border border-stone-200/50 rounded-2xl p-6 space-y-4 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="h-10 w-10 text-emerald-custom-600 bg-emerald-custom-50 rounded-lg flex items-center justify-center">
                <Leaf className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold text-neutral-900">Eco & Family Friendly</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                Zero synthetic fuming chemicals. We exclusively utilize green, organic plant-derived detergents that are highly toxic to grime but completely safe for your toddlers and pets.
              </p>
            </div>

            <div className="bg-white border border-stone-200/50 rounded-2xl p-6 space-y-4 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="h-10 w-10 text-gold-600 bg-gold-50 rounded-lg flex items-center justify-center">
                <Award className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold text-neutral-900">We Don’t Cut Corners</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                From ceiling fans and baseboards to detailed outlet sills, our maids obey an extensive 55-point checklist before signing off on any sweep. No dust stays behind under our crown.
              </p>
            </div>

            <div className="bg-white border border-stone-200/50 rounded-2xl p-6 space-y-4 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="h-10 w-10 text-brand-purple-600 bg-brand-purple-50 rounded-lg flex items-center justify-center">
                <Heart className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold text-neutral-900">100% Satisfaction</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                If any area fails to meet your standard, notify us within 24 hours. We will deploy our specialists to re-sweep that spot at absolutely zero additional charge to you.
              </p>
            </div>

          </div>
        </div>

        {/* Call to action panel */}
        <div className="bg-neutral-900 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-lg" id="about-cta">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-40 h-40 bg-brand-purple-500/10 rounded-full blur-xl" />
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-40 h-40 bg-gold-500/10 rounded-full blur-xl" />

          <div className="space-y-3 relative z-10 text-center md:text-left max-w-xl">
            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to Breathe Clean Air?
            </h3>
            <p className="font-sans text-sm text-neutral-300 leading-relaxed">
              Book your initial deep clean or regular upkeep sweep with Missouri's premium eco-cleaning team today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full md:w-auto shrink-0 justify-center">
            <button
              onClick={onBookClick}
              className="px-6 py-3 rounded-full bg-brand-purple-600 hover:bg-gold-500 transition-colors font-sans text-sm font-semibold tracking-wide text-white uppercase text-center"
            >
              Get Instant Quote
            </button>
            <button
              onClick={() => {
                window.location.hash = "#contact";
              }}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors font-sans text-sm font-semibold tracking-wide text-white uppercase text-center"
            >
              Contact Us
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
