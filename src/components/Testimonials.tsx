import React from "react";
import { Star, ShieldCheck, UserCheck, MessageSquare } from "lucide-react";
import { TESTIMONIALS } from "../data";
import ReviewForm from "./ReviewForm";

export default function Testimonials() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24 border-b border-stone-200/60" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="testimonials-container">
        
        {/* Testimonials Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16" id="testimonials-header">
          <span className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase block" id="testimonials-badge">
            The Gold standard of Missouri Stewardship
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl" id="testimonials-title">
            What Discerning Neighbors Say About Our Royalty
          </h2>
          <p className="font-sans text-neutral-600 text-sm sm:text-base" id="testimonials-subtext">
            From estate owners in Farmington to local storefronts in Desloge, our meticulous eco-cleaning routines leave a lasting impression of purity and peace.
          </p>
        </div>

        {/* Global Local Rating Summary Grid */}
        <div className="bg-stone-50 border border-stone-200/50 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mb-12 items-center" id="testimonials-rating-bar">
          <div className="space-y-1" id="rating-item-google">
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-widest">Google Business</span>
            <div className="flex justify-center space-x-1" id="rating-stars-google">
              {"★".repeat(5).split("").map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
            </div>
            <strong className="text-lg font-display text-neutral-900 block font-extrabold">4.8 / 5.0 Rating</strong>
            <p className="text-[10px] text-zinc-400 font-medium">Verified by 148 independent Missouri reviews</p>
          </div>
          
          <div className="sm:border-x border-stone-200/80 px-4 space-y-1" id="rating-item-yelp">
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-widest">Yelp Premium</span>
            <div className="flex justify-center space-x-1" id="rating-stars-yelp">
              {"★".repeat(5).split("").map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
            </div>
            <strong className="text-lg font-display text-neutral-900 block font-extrabold">4.8 / 5.0 Rating</strong>
            <p className="text-[10px] text-zinc-400 font-medium">Acknowledged for prompt arrival & non-toxic safety</p>
          </div>

          <div className="space-y-1" id="rating-item-safety">
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-widest">Stewardship guarantee</span>
            <div className="flex justify-center text-gold-600 mb-1" id="rating-symbol-safety">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <strong className="text-xs font-bold text-emerald-custom-600 uppercase tracking-widest block">Licensed • Bonded • Insured</strong>
            <p className="text-[10px] text-zinc-400 font-medium">$2 Million Liability Policy & background checks completed</p>
          </div>
        </div>

        {/* Customer Feedbacks Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" id="testimonials-feedback-grid">
          {TESTIMONIALS.map((rev) => (
            <div 
              key={rev.id} 
              className="flex flex-col justify-between bg-stone-50/50 hover:bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/60 shadow-2xs hover:shadow-md transition-all duration-300"
              id={`review-card-${rev.id}`}
            >
              
              <div className="space-y-4" id={`review-card-top-${rev.id}`}>
                {/* Score & Category Tag */}
                <div className="flex items-center justify-between" id={`review-card-stars-row-${rev.id}`}>
                  <div className="flex space-x-1" id={`review-stars-${rev.id}`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-gold-600 uppercase bg-gold-100/40 px-2.5 py-1 rounded-full">
                    {rev.serviceType}
                  </span>
                </div>

                {/* Main feedback text */}
                <p className="font-sans text-sm leading-relaxed text-neutral-700 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author and localized region */}
              <div className="border-t border-stone-200/60 pt-5 mt-6 flex items-center justify-between" id={`review-card-author-row-${rev.id}`}>
                <div className="flex items-center space-x-3" id={`review-author-detail-${rev.id}`}>
                  <div className="h-9 w-9 bg-neutral-900 rounded-full flex items-center justify-center font-display text-white font-bold text-sm">
                    {rev.author[0]}
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-neutral-900">{rev.author}</h4>
                    <span className="text-[10px] text-stone-500 font-medium">{rev.location}</span>
                  </div>
                </div>

                {rev.verified && (
                  <div className="flex items-center space-x-1 text-emerald-600 text-[10px] font-bold uppercase tracking-wider bg-emerald-custom-100 px-2.5 py-1 rounded-full" id={`review-verified-${rev.id}`}>
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Verified neighbor</span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        <ReviewForm />
      </div>
    </section>
  );
}
