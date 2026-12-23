import React from "react";
import { Sparkles, MessageSquare, ExternalLink, X, CheckCircle } from "lucide-react";

interface BookingWizardProps {
  initialServiceId?: string;
  initialCity?: string;
  onClose: () => void;
}

export default function BookingWizard({ onClose }: BookingWizardProps) {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-neutral-900/60 animate-fade-in" 
      id="booking-wizard-overlay"
    >
      <div 
        className="relative max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-100 p-8 text-center animate-scale-up" 
        id="booking-card-container"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 h-8 w-8 rounded-full border border-stone-100 hover:bg-stone-50 flex items-center justify-center text-zinc-400 hover:text-neutral-700 transition-colors cursor-pointer"
          aria-label="Close Booking Dialog"
          id="booking-close-trigger"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Brand/Service Badge */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 mb-5 shadow-xs" id="booking-brand-badge">
          <svg className="h-8 w-8 text-[#0084FF] fill-current" viewBox="0 0 24 24" aria-hidden="true" id="messenger-vector-icon">
            <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.92 1.45 5.51 3.73 7.18.19.14.3.36.3.59l-.02 1.83c-.01.49.46.87.94.7l2.06-.75c.19-.07.39-.06.57.02 1.05.47 2.22.73 3.42.73 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1.14 12.18-2.22-2.37-4.34 2.37c-.37.2-.81-.19-.65-.57l2.42-5.48c.11-.25.39-.4.67-.37l2.22 2.37 4.34-2.37c.37-.2.81.19.65.57l-2.42 5.48c-.11.25-.39.4-.67.37Z" />
          </svg>
        </div>

        {/* Content Details */}
        <div className="space-y-3 mb-8" id="booking-text-block">
          <div className="flex items-center justify-center space-x-1.5 text-indigo-700 text-[10px] font-extrabold uppercase tracking-widest" id="booking-sub-header">
            <Sparkles className="h-3 w-3 text-gold-500" />
            <span>Premium Booking Experience</span>
          </div>
          <h3 className="font-display text-2xl font-black text-neutral-900 leading-tight" id="booking-main-title">
            Book Instantly via Facebook
          </h3>
          <p className="font-sans text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto" id="booking-lead-desc">
            We customize flat-rate pricing individually for every property in Missouri to guarantee total fairness. Message our dispatch managers directly on Facebook to choose your schedule in seconds!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3.5" id="booking-triggers">
          {/* Facebook Messenger Action */}
          <a
            href="https://m.me/61551840322699"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 bg-[#0084FF] hover:bg-[#0072db] text-white text-xs font-bold tracking-wider uppercase rounded-2xl shadow-md shadow-[#0084ff]/10 hover:shadow-[#0084ff]/25 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
            id="book-via-messenger"
          >
            <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.92 1.45 5.51 3.73 7.18.19.14.3.36.3.59l-.02 1.83c-.01.49.46.87.94.7l2.06-.75c.19-.07.39-.06.57.02 1.05.47 2.22.73 3.42.73 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1.14 12.18-2.22-2.37-4.34 2.37c-.37.2-.81-.19-.65-.57l2.42-5.48c.11-.25.39-.4.67-.37l2.22 2.37 4.34-2.37c.37-.2.81.19.65.57l-2.42 5.48c-.11.25-.39.4-.67.37Z" />
            </svg>
            <span>Message US on Messenger</span>
          </a>

          {/* Facebook Profile Page Action */}
          <a
            href="https://www.facebook.com/profile.php?id=61551840322699"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold tracking-wider uppercase rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
            id="book-via-facebook-page"
          >
            <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>Visit Facebook Page</span>
          </a>
        </div>

        {/* Footer Guarantee details */}
        <div className="border-t border-stone-100/80 pt-5 mt-6 flex items-start space-x-2 text-left" id="booking-guarantee-block">
          <CheckCircle className="h-4.5 w-4.5 text-gold-500 shrink-0 mt-0.5" />
          <p className="font-sans text-[10px] text-neutral-450 leading-normal" id="booking-guarantee-text">
            <strong>Stewardship Guarantee:</strong> Licensed, bonded, insured, and thoroughly background checked. We provide the gold standard of organic residential and commercial cleaning across Missouri.
          </p>
        </div>
      </div>
    </div>
  );
}
