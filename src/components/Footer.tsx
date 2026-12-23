import React from "react";
import { Sparkles, MapPin, Phone, Mail, FileText, ArrowUp, Facebook, Instagram } from "lucide-react";
import { LOCALITY_INFO, SERVICES } from "../data";

interface FooterProps {
  onNavClick: (id: string) => void;
  onBookClick: () => void;
}

export default function Footer({ onNavClick, onBookClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-900 text-stone-300 border-t border-neutral-800" id="main-footer">
      
      {/* Sitemaps indexing column group */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16" id="footer-top-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-11" id="footer-cols">
          
          {/* Brand profile segment */}
          <div className="md:col-span-5 space-y-4" id="fc-branding">
            <div className="flex items-center space-x-2.5" id="footer-logo">
              <div className="flex h-12 w-auto items-center justify-center overflow-hidden bg-white rounded-md p-1">
                <img 
                  src="/The_Queens_of_Clean_Logo.jpg" 
                  alt="The Queens of Clean Missouri LLC" 
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                The Queens of Clean Missouri LLC
              </span>
            </div>

            <p className="font-sans text-xs text-neutral-400 leading-relaxed max-w-sm">
              We provide the gold standard of organic residential and commercial cleaning across St. Francois, Washington, and Iron Counties, with options to travel further depending on the job. Established on September 1, 2023.
            </p>

            <div className="text-[11px] text-zinc-500 space-y-1 block font-sans" id="footer-licensing">
              <span className="block">The Queens of Clean Missouri LLC • Established Sept 1, 2023</span>
              <span className="block">Missouri Registered Business • <span className="text-emerald-custom-400 font-semibold">Fully Licensed, Bonded & Insured</span></span>
            </div>

            <div className="flex items-center space-x-4 pt-2" id="footer-socials">
              <a 
                href="https://www.facebook.com/profile.php?id=61551840322699" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-400 hover:text-gold-400 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.tiktok.com/@beautifulsavagemamaheather" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-400 hover:text-gold-400 transition-colors flex items-center justify-center h-5 w-5"
                aria-label="Follow us on TikTok"
                title="TikTok - @beautifulsavagemamaheather"
              >
                <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.89-4.59c.28 0 .55.04.81.11V9.32A6.32 6.32 0 0 0 5 13.91a6.34 6.34 0 0 0 10.86 4.46V7.63a8.36 8.36 0 0 0 3.73 1.15V5.33a4.7 4.7 0 0 1-3.42-1.74Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Sitemap Links */}
          <div className="grid grid-cols-2 gap-6 md:col-span-4" id="fc-sitemaps">
            
            <div className="space-y-3" id="fs-navigation">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Company</h3>
              <ul className="space-y-2 text-xs" id="nav-sitemap-list">
                {[
                  { id: "home", label: "Home Base" },
                  { id: "services", label: "Signature Services" },
                  { id: "about", label: "About Us" },
                  { id: "faqs", label: "FAQs" },
                  { id: "blog", label: "Blog" },
                  { id: "coverage", label: "Service AreaMap" },
                  { id: "contact", label: "Contact Us" },
                ].map((item) => (
                  <li key={item.id} id={`f-link-li-${item.id}`}>
                    <button
                      onClick={() => onNavClick(item.id)}
                      className="hover:text-gold-400 transition-colors cursor-pointer text-left"
                      id={`f-link-${item.id}`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3" id="fs-services">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Eco Services</h3>
              <ul className="space-y-2 text-xs" id="services-sitemap-list">
                {SERVICES.map((srv) => (
                  <li key={srv.id} id={`f-srv-li-${srv.id}`}>
                    <button
                      onClick={() => {
                        onNavClick("services");
                        // We also trigger booking with specific service if needed
                      }}
                      className="hover:text-gold-400 transition-colors cursor-pointer text-left truncate max-w-[140px]"
                      id={`f-srv-link-${srv.id}`}
                    >
                      {srv.title}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    onClick={onBookClick}
                    className="text-gold-400 hover:text-white font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    ★ Book Consultation
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Direct Address & Contact Details */}
          <div className="md:col-span-3 space-y-4" id="fc-contacts">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Missouri HQ Office</h3>
            <ul className="space-y-2.5 text-xs text-stone-400" id="hq-footer-fields">
              <li className="flex items-start space-x-2.5" id="f-addr">
                <MapPin className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="leading-snug">{LOCALITY_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-2.5" id="f-phone">
                <Phone className="h-4 w-4 text-gold-500 shrink-0" />
                <a href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`} className="hover:text-white">
                  {LOCALITY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5" id="f-mail">
                <Mail className="h-4 w-4 text-gold-500 shrink-0" />
                <a href={`mailto:${LOCALITY_INFO.email}`} className="hover:text-white truncate">
                  {LOCALITY_INFO.email}
                </a>
              </li>
              <li className="text-[11px] text-zinc-500 leading-tight block font-sans" id="f-hours">
                {LOCALITY_INFO.hours}
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Dynamic Bottom Legal Bar */}
      <div className="border-t border-neutral-800 bg-neutral-950 px-4 py-6 sm:px-6 lg:px-8 text-neutral-500 text-[11px]" id="footer-bottom-legal">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4" id="legal-bar-elements">
          
          <div className="text-center sm:text-left" id="legal-copy-details">
            <span>&copy; {currentYear} {LOCALITY_INFO.name}. All rights reserved under local state guidelines.</span>
            <span className="block sm:inline sm:ml-2 text-zinc-600">
              Developed following modern SEO/AEO-Vetted Voice schema standards for organic Missouri rankings.
            </span>
          </div>

          <div className="flex items-center space-x-4" id="legal-actions">
            <span className="hover:text-stone-300 transition-colors cursor-pointer" id="privacy-trigger">Privacy & Safety Code</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer" id="terms-trigger">Eco Liability Terms</span>
            <button
              onClick={handleScrollTop}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-stone-300 hover:bg-gold-500 hover:text-white transition-colors cursor-pointer"
              aria-label="Scroll to top of screen"
              id="scroll-top-btn"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
