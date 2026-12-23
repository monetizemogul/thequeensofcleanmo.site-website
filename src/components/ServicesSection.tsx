import React, { useState } from "react";
import { Sparkles, Calendar, ChevronRight, Check, Award, ShieldAlert, Sparkle } from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";

interface ServicesSectionProps {
  onServiceSelect: (serviceId: string) => void;
}

export default function ServicesSection({ onServiceSelect }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>("deep-clean");

  const currentService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24 border-y border-stone-100" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="services-container">
        
        {/* Local SEO Optimized Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 lg:mb-16" id="services-header-intro">
          <span className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase block" id="services-subtag">
            Eco-Certified Cleaning Craftsmanship
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl" id="services-title">
            Flawless Cleaning Tailored to St. Francois, Washington, & Iron Counties
          </h2>
          <p className="font-sans text-stone-600 text-sm sm:text-base" id="services-description">
            Select one of our signature luxury services below to explore clear checklists, optimized local scopes of work, and instant flat-rate pricing calculations.
          </p>
        </div>

        {/* Tab & Showcase Inner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11" id="services-layout-grid">
          
          {/* Service Selection Tabs (Mobile: horizontal scroll bar, Desktop: stacked cards) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto pb-4 lg:pb-0 gap-3 no-scrollbar shrink-0" id="services-tabs-menu">
            {SERVICES.map((srv) => {
              const active = srv.id === activeServiceId;
              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveServiceId(srv.id)}
                  className={`flex items-center text-left min-w-[220px] lg:min-w-0 p-4 rounded-2xl transition-all border outline-none cursor-pointer duration-300 ${
                    active
                      ? "bg-brand-purple-600 border-brand-purple-600 text-white shadow-lg"
                      : "bg-stone-50 border-stone-200 hover:border-brand-purple-300 hover:bg-stone-100 text-neutral-800"
                  }`}
                  id={`service-tab-btn-${srv.id}`}
                >
                  <div className="flex-1" id={`tab-detail-${srv.id}`}>
                    <div className="flex items-center justify-between" id={`tab-top-${srv.id}`}>
                      <span className={`text-[10px] font-bold tracking-wider uppercase ${active ? "text-gold-200" : "text-brand-purple-600"}`}>
                        {srv.category}
                      </span>
                      {active && <Sparkle className="h-4.5 w-4.5 text-gold-300 animate-spin-slow" />}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold tracking-tight mt-1 leading-snug">
                      {srv.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Showcase Panel (SEO targeted structured copy) */}
          <div className="lg:col-span-8 bg-stone-50/50 rounded-3xl border border-stone-200/60 p-6 sm:p-10 shadow-xs" id="active-service-panel">
            <div className="space-y-8 animate-fade-in" key={currentService.id} id="showcase-content-animate">
              
              {/* Local Heading Carousel (Rotated/Featured based on current service) */}
              <div className="space-y-4" id="showcase-seo-headings">
                <span className="inline-block text-[11px] font-black tracking-widest text-emerald-custom-600 bg-emerald-custom-100/60 px-2.5 py-1 rounded-full uppercase">
                  GEO-Vetted Clean
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900">
                  {currentService.localHeadings[0]}
                </h3>
                <p className="font-sans text-neutral-600 text-sm sm:text-base leading-relaxed">
                  {currentService.description}
                </p>
              </div>

              {/* Service Features checklist */}
              <div className="space-y-4 border-t border-stone-200/70 pt-6" id="showcase-checklist">
                <h4 className="font-display text-xs font-bold text-neutral-800 uppercase tracking-widest flex items-center space-x-2">
                  <Award className="h-4 w-4 text-gold-500" />
                  <span>The Queens of Clean 150-Point Standard Checklist:</span>
                </h4>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="showcase-checklist-grid">
                  {currentService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-xs text-neutral-700" id={`checklist-item-${idx}`}>
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 font-extrabold text-[10px] mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic Action and Estimator Segment */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-stone-200/70 pt-6" id="showcase-pricing-bar">
                <div id="showcase-price-estimate" className="max-w-xs">
                  <span className="text-sm font-display font-bold text-neutral-900 block" id="showcase-custom-quote-title">
                    Custom Quote Per Job
                  </span>
                  <p className="text-[11px] text-stone-500 font-normal mt-0.5 leading-relaxed">
                    Pricing is customized individually based on frequency and your specific property's condition and scope.
                  </p>
                </div>

                <button
                  onClick={() => onServiceSelect(currentService.id)}
                  className="flex items-center justify-center space-x-2 bg-brand-purple-600 py-3.5 px-6 rounded-full text-xs font-bold tracking-wider text-white uppercase shadow-sm transition-all hover:bg-gold-500 cursor-pointer"
                  id="showcase-cta-btn"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Request Custom Quote</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* AEO Optimization Section (Displays exact search phrase pairings for voice assistant engines - essential for modern ranking optimization) */}
              <div className="bg-stone-100/70 rounded-2xl p-4 border border-stone-200/30 text-[11px]" id="aeo-optimization-details">
                <span className="font-bold text-neutral-600 uppercase tracking-wider block mb-2">
                  Voice Search & GEO-Relevance Signals:
                </span>
                <div className="flex flex-wrap gap-1.5" id="aeo-keywords-tags">
                  {currentService.keywords.map((kw, i) => (
                    <span key={i} className="bg-white border border-stone-200 font-sans text-neutral-500 px-2 py-0.5 rounded-full font-medium shadow-2xs">
                      📍 "{kw}"
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
