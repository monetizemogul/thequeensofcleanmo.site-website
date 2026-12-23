import React, { useState } from "react";
import { Mail, Phone, Clock, Send, CheckCircle2, User, HelpCircle, MapPin, Building, ShieldCheck, HelpCircleIcon } from "lucide-react";
import { LOCALITY_INFO } from "../data";

export default function ContactPage() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [interest, setInterest] = useState<string>("general");
  const [county, setCounty] = useState<string>("st-francois");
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
        county,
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
    <div className="bg-stone-50 min-h-screen py-12 md:py-20" id="contact-full-page">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="contact-page-header">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 border border-brand-purple-100 px-3 py-1 text-xs font-bold text-brand-purple-700 uppercase tracking-wide">
            <Building className="h-3.5 w-3.5 text-gold-500" />
            <span>HQ Correspondence</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
            Contact Our Executive Desk
          </h1>
          <p className="font-sans text-stone-600 text-lg leading-relaxed">
            Have a custom estate, commercial suite, specialty biohazard reset, or traveling travel request? Let's arrange a bespoke cleaning schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-page-grid">
          
          {/* Left Panel: Direct Channels & Map */}
          <div className="lg:col-span-5 space-y-8" id="contact-channels-panel">
            
            <div className="bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <h2 className="font-display text-xl font-bold text-neutral-900 border-b border-stone-100 pb-4">
                Our Missouri Offices & Desk
              </h2>

              <ul className="space-y-5 text-sm text-stone-600" id="contact-card-options">
                
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 bg-brand-purple-50 text-brand-purple-600 rounded-xl flex items-center justify-center">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-extrabold text-stone-400 uppercase tracking-widest">
                      Telephone Hotline
                    </h3>
                    <a href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`} className="hover:text-brand-purple-600 font-bold font-sans text-neutral-900 text-base block mt-0.5">
                      {LOCALITY_INFO.phone}
                    </a>
                    <p className="text-[11.5px] text-stone-500 mt-0.5">Direct client scheduling line.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 bg-emerald-custom-50 text-emerald-custom-600 rounded-xl flex items-center justify-center">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-extrabold text-stone-400 uppercase tracking-widest">
                      Corporate Electronic Mail
                    </h3>
                    <a href={`mailto:${LOCALITY_INFO.email}`} className="hover:text-emerald-custom-600 font-bold font-sans text-neutral-900 text-base block mt-0.5 break-all">
                      {LOCALITY_INFO.email}
                    </a>
                    <p className="text-[11.5px] text-stone-500 mt-0.5">Returned within 1 office hour.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 bg-gold-50 text-gold-600 rounded-xl flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-extrabold text-stone-400 uppercase tracking-widest">
                      Headquarters Address
                    </h3>
                    <p className="font-bold font-sans text-neutral-900 text-sm mt-0.5">
                      {LOCALITY_INFO.address}
                    </p>
                    <p className="text-[11.5px] text-stone-500 mt-0.5">Physical office, Desloge, MO 63601.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 bg-stone-100 text-neutral-700 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-extrabold text-stone-400 uppercase tracking-widest">
                      Consultation Desk Hours
                    </h3>
                    <p className="font-bold font-sans text-neutral-950 text-sm mt-0.5 leading-snug">
                      {LOCALITY_INFO.hours}
                    </p>
                    <p className="text-[11.5px] text-stone-500 mt-0.5">Online booking operates 24/7/365.</p>
                  </div>
                </li>

              </ul>
            </div>

            {/* Travel Scope Notice Card */}
            <div className="bg-neutral-950 border border-neutral-800 text-stone-300 rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gold-400" />
                <span>Our Broad Travel Mandate</span>
              </h3>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                While our primary flat-rate sweep crew dispatches inside St. Francois, Washington, and Iron counties, we are fully equipped, licensed, and ready to travel further across neighboring Missouri districts!
              </p>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                If you have a historic estate, a multi-office janitorial project, post-reconstruction deep detail, or seasonal rentals, simply outline your request below, and we will tailor custom freight and rate packages to dispatch our queens to your location.
              </p>
            </div>

          </div>

          {/* Right Panel: Beautiful Form Submission Card */}
          <div className="lg:col-span-7" id="submit-inquiry-box">
            <div className="bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-10 shadow-xs">
              
              {submitted ? (
                <div className="text-center py-12 space-y-6" id="contact-page-success">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-custom-100 text-emerald-custom-600 animate-bounce">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-neutral-900">Inquiry Received with Honor!</h3>
                    <p className="font-sans text-stone-600 text-sm max-w-md mx-auto">
                      Thank you for contacting The Queens of Clean Missouri LLC. Our dispatch concierge has cataloged your details and will call or email you within 60 minutes to finalize arrangements!
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 transition-colors font-sans text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Send Another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <h3 className="font-display text-xl font-bold text-neutral-900 border-b border-stone-100 pb-4">
                    Send An Electronic Inquiry
                  </h3>

                  {errorText && (
                    <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-xs font-sans text-red-600">
                      {errorText}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Your Noble Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Megan Stroup"
                          className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g., student@domain.com"
                          className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Telephone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g., (573) 210-2852"
                          className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Target County Region</label>
                      <select
                        value={county}
                        onChange={(e) => setCounty(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 px-3 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                      >
                        <option value="st-francois">St. Francois County, MO</option>
                        <option value="washington">Washington County, MO</option>
                        <option value="iron">Iron County, MO</option>
                        <option value="beyond">Other Missouri District (Long-Range)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Service Scope Focus</label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 px-3 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                    >
                      <option value="general">General Cleaning & Scheduling Questions</option>
                      <option value="deep">First-Time Intensive Deep Sweep</option>
                      <option value="recurring">Routine Maintenance Upkeeps</option>
                      <option value="commercial">Boutique Office or Janitorial Contract</option>
                      <option value="biohazard">Trauma, Biohazard, or Extreme Mold reset</option>
                      <option value="large-travel">Long-Range travel consultation</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">Your Message / Request *</label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="Outline any key details, square footage estimate, bedroom parameters, target dates, or custom travel specifications here..."
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 px-4 text-sm font-sans focus:border-brand-purple-500 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-brand-purple-600 hover:bg-gold-500 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-xs transition-colors"
                  >
                    {loading ? (
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Deliver Safe Electronic Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
