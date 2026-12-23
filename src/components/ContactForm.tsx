import React, { useState } from "react";
import { Mail, Phone, Clock, Send, CheckCircle2, User, HelpCircle, MapPin } from "lucide-react";
import { LOCALITY_INFO } from "../data";

export default function ContactForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [interest, setInterest] = useState<string>("general");
  const [message, setMessage] = useState<string>("");
  
  const [loading, setLoading] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    
    // Quick validation checks
    if (!name.trim()) {
      setErrorText("Name is required.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorText("A valid email address is required.");
      return;
    }
    if (!message.trim()) {
      setErrorText("Please write a short message or request.");
      return;
    }

    setLoading(true);

    // Simulate speedy, lightweight API dispatch
    setTimeout(() => {
      const mockContactSubmission = {
        id: `MSG-${Date.now()}`,
        name,
        email,
        phone,
        interest,
        message,
        createdAt: new Date().toISOString()
      };

      // client-side local persistence
      try {
        const existing = JSON.parse(localStorage.getItem("queensofclean_inquires") || "[]");
        existing.push(mockContactSubmission);
        localStorage.setItem("queensofclean_inquires", JSON.stringify(existing));
      } catch (err) {
        console.error("Local persistence fail:", err);
      }

      setLoading(false);
      setSubmitted(true);
      
      // Reset inputs
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 900);
  };

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="contact-container">
        
        {/* Contact Layout Splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-grid">
          
          {/* Left Panel: Direct details, hours & customer concierge channels */}
          <div className="lg:col-span-5 space-y-8" id="contact-details-panel">
            <div className="space-y-4" id="contact-intro">
              <span className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase block" id="contact-sub">
                Prestige Concierge Desk
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl" id="contact-title">
                Have a Custom Estate or Complicated Request?
              </h2>
              <p className="font-sans text-neutral-600 text-sm sm:text-base leading-relaxed" id="contact-p">
                Speak directly with our concierge team. Whether you manage a premium office property in Desloge or a spacious home in Farmington, we design custom routines that fit perfectly.
              </p>
            </div>

            {/* List of communication vectors */}
            <div className="space-y-6 pt-2" id="concierge-cards-list">
              
              {/* Phone Line Card */}
              <a 
                href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`}
                className="flex items-start space-x-4 bg-stone-50 hover:bg-neutral-900 group p-4 rounded-2xl border border-stone-200/50 transition-all cursor-pointer"
                id="contact-ch-phone"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-white shadow-xs group-hover:bg-gold-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xs font-extrabold text-stone-400 group-hover:text-gold-200 uppercase tracking-widest">
                    Direct Concierge Hotline
                  </h3>
                  <strong className="text-sm font-sans font-bold text-neutral-900 group-hover:text-white block mt-0.5">
                    {LOCALITY_INFO.phone}
                  </strong>
                  <p className="text-[11px] text-stone-500 group-hover:text-zinc-300 mt-0.5">
                    Immediate dispatch guidance & custom quotes.
                  </p>
                </div>
              </a>

              {/* Email Line Card */}
              <a 
                href={`mailto:${LOCALITY_INFO.email}`}
                className="flex items-start space-x-4 bg-stone-50 hover:bg-neutral-900 group p-4 rounded-2xl border border-stone-200/50 transition-all cursor-pointer"
                id="contact-ch-email"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-white shadow-xs group-hover:bg-gold-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xs font-extrabold text-stone-400 group-hover:text-gold-200 uppercase tracking-widest">
                    Corporate correspondence
                  </h3>
                  <strong className="text-sm font-sans font-bold text-neutral-900 group-hover:text-white block mt-0.5">
                    {LOCALITY_INFO.email}
                  </strong>
                  <p className="text-[11px] text-stone-500 group-hover:text-zinc-300 mt-0.5">
                    Typically returned within 1 operational hour.
                  </p>
                </div>
              </a>

              {/* Business Location & Hours */}
              <div className="flex items-start space-x-4 bg-stone-50 p-4 rounded-2xl border border-stone-200/50" id="contact-ch-meta">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-white shadow-xs">
                  <Clock className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-display text-xs font-extrabold text-stone-400 uppercase tracking-widest">
                    Concierge Hours & HQ
                  </h3>
                  <p className="text-xs.5 font-sans font-semibold text-neutral-950 mt-1">
                    {LOCALITY_INFO.hours}
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5 leading-snug flex items-center gap-1">
                    <MapPin className="h-3 w-3 inline text-gold-600 shrink-0" />
                    <span>{LOCALITY_INFO.address}</span>
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel: Interactive Validation Contact Form */}
          <div className="lg:col-span-7" id="contact-form-panel">
            <div className="bg-stone-50/50 border border-stone-200/60 rounded-3xl p-6 sm:p-10 shadow-xs" id="contact-form-card">
              
              {submitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-in" id="contact-submitted-state">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-custom-600" id="msg-submitted-checkmark">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-neutral-900">Your Inquiry is on Her Throne!</h3>
                  <p className="font-sans text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been saved. A certified Queen's of Clean concierge will contact you by phone or email within today's business slots to coordinates your custom walk-through.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2.5 bg-brand-purple-600 hover:bg-gold-500 text-white rounded-full text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                    id="reset-form-btn"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5" id="concierge-inquiry-form">
                  
                  {errorText && (
                    <div className="bg-red-50 text-red-800 p-3.5 rounded-xl border border-red-150 text-xs font-medium flex items-center gap-2" id="contact-error-marker">
                      <HelpCircle className="h-4.5 w-4.5 text-red-500 shrink-0" />
                      <span>{errorText}</span>
                    </div>
                  )}

                  {/* Name field */}
                  <div className="space-y-1.5" id="ct-field-name">
                    <label htmlFor="ct-name" className="text-xs font-bold text-neutral-700 uppercase tracking-wider block">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        id="ct-name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 focus:outline-hidden"
                        placeholder="Genevieve Kennedy"
                      />
                    </div>
                  </div>

                  {/* Dual fields: email & phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="ct-fields-details">
                    <div className="space-y-1.5" id="ct-field-email">
                      <label htmlFor="ct-email" className="text-xs font-bold text-neutral-700 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        id="ct-email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 focus:outline-hidden"
                        placeholder="you@domain.com"
                      />
                    </div>
                    
                    <div className="space-y-1.5" id="ct-field-phone">
                      <label htmlFor="ct-phone" className="text-xs font-bold text-neutral-700 uppercase tracking-wider block">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        id="ct-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 focus:outline-hidden"
                        placeholder="(573) 210-2852"
                      />
                    </div>
                  </div>

                  {/* Select Service Interest category */}
                  <div className="space-y-1.5" id="ct-field-interest">
                    <label htmlFor="ct-interest" className="text-xs font-bold text-neutral-700 uppercase tracking-wider block">Purpose of Inquiry</label>
                    <select
                      id="ct-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 focus:outline-hidden"
                    >
                      <option value="general">General Cleaning Information</option>
                      <option value="estate">Bespoke Estate Maintenance & Large Homes</option>
                      <option value="commercial">Commercial Janitorial & Executive Space</option>
                      <option value="partnership">Partner or Vendor Opportunity</option>
                    </select>
                  </div>

                  {/* Message textarea */}
                  <div className="space-y-1.5" id="ct-field-message">
                    <label htmlFor="ct-message" className="text-xs font-bold text-neutral-700 uppercase tracking-wider block">Your message</label>
                    <textarea
                      id="ct-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 focus:outline-hidden"
                      placeholder="Please detail your location, property sizing parameters, and any special timing constraints..."
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex cursor-pointer justify-center items-center space-x-2 rounded-xl bg-brand-purple-600 py-4 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-gold-500 disabled:opacity-60 disabled:cursor-not-allowed"
                    id="contact-submit-btn"
                  >
                    {loading ? (
                      <span className="animate-pulse">Consulting dispatchers...</span>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Dispatch Concierge Request</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
