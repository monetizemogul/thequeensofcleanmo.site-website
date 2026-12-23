import React, { useState } from "react";
import { Sparkles, Menu, X, Phone, Calendar } from "lucide-react";
import { LOCALITY_INFO } from "../data";

interface NavigationProps {
  onBookClick: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navigation({ onBookClick, activeSection, setActiveSection }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Our Services" },
    { id: "about", label: "About Us" },
    { id: "faqs", label: "FAQs" },
    { id: "blog", label: "Blog" },
    { id: "coverage", label: "Service Area" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/80 backdrop-blur-md" id="app-header">
      {/* Dynamic Top Promotional Bar integrated inside sticky header to prevent layout overlaps and alignment mismatch */}
      <div className="bg-neutral-900 border-b border-neutral-800 text-white px-4 py-2 text-center" id="promo-announcement-bar">
        <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-wider flex items-center justify-center gap-1.5 uppercase">
          <Sparkles className="h-4 w-4 text-gold-400 animate-pulse shrink-0" />
          <span>ST. FRANCOIS COUNTY EXCLUSIVE: SAVE 15% ON RECURRING ECO-CLEANING!</span>
        </p>
      </div>

      <div className="mx-auto flex min-h-16 py-2 md:py-0 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div 
          className="flex cursor-pointer items-center space-x-2.5 transition-opacity hover:opacity-90"
          onClick={() => handleNavClick("home")}
          id="brand-logo-container"
        >
          <div className="flex h-12 sm:h-16 w-auto items-center justify-center overflow-hidden" id="brand-badge">
            <img 
              src="/The_Queens_of_Clean_Logo.jpg" 
              alt="The Queens of Clean Missouri LLC" 
              className="h-full w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm min-[400px]:text-base sm:text-lg md:text-xl font-bold tracking-tight text-neutral-900">
              The Queens of Clean Missouri LLC
            </span>
            <span className="font-sans text-[9px] min-[400px]:text-[10px] sm:text-xs font-semibold tracking-wider text-gold-600 uppercase">
              We don't cut corners - We clean them!
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navItems.map((item) => (
            <button
               key={item.id}
               onClick={() => handleNavClick(item.id)}
               className={`font-sans text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                activeSection === item.id
                  ? "text-brand-purple-600 font-semibold"
                  : "text-neutral-500 hover:text-brand-purple-600"
              }`}
               id={`nav-link-${item.id}`}
             >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-brand-purple-500" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTA & Phone Button */}
        <div className="hidden lg:flex items-center space-x-5" id="nav-cta-group">
          <a
            href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`}
            className="flex items-center space-x-2 text-sm font-medium text-neutral-600 hover:text-brand-purple-600 transition-colors"
            id="nav-phone-link"
          >
            <Phone className="h-4 w-4 text-emerald-custom-500" />
            <span>{LOCALITY_INFO.phone}</span>
          </a>
          
          <button
            onClick={onBookClick}
            className="flex cursor-pointer items-center space-x-2 rounded-full bg-brand-purple-600 px-[1.15rem] py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-all duration-300 hover:bg-gold-500 hover:shadow-md hover:shadow-brand-purple-500/15 active:scale-95"
            id="nav-cta-book-btn"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Online</span>
          </button>
        </div>

        {/* Unified Mobile Actions (Always Visible on Mobile Screen) */}
        <div className="flex items-center space-x-3 md:hidden" id="mobile-action-container">
          <button
            onClick={onBookClick}
            className="flex items-center space-x-1.5 rounded-full bg-brand-purple-600 px-3.5 py-2 text-xs font-semibold text-white tracking-wide uppercase shadow-sm transition-colors hover:bg-brand-purple-700"
            id="mobile-immediate-book-btn"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book</span>
          </button>

          {/* Toggle Drawer Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full p-2 text-neutral-600 hover:bg-stone-100 hover:text-neutral-900 focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-drawer-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 top-[100px] z-40 bg-zinc-900/30 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          id="mobile-overlay"
        />
      )}

      {/* Mobile Menu Drawer Panel */}
      <div
        className={`fixed top-[100px] right-0 z-40 h-[calc(100vh-100px)] w-4/5 max-w-sm border-l border-stone-200 bg-white p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="mobile-menu-drawer"
      >
        <div className="flex flex-col h-full justify-between" id="mobile-menu-content-wrapper">
          
          <div className="space-y-6">
            <span className="block font-sans text-xs font-bold tracking-widest text-neutral-400 uppercase">
              Main Menu
            </span>
            <nav className="flex flex-col space-y-4" id="drawer-nav">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-lg py-2.5 px-3 text-left font-sans text-base font-semibold tracking-tight transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "bg-brand-purple-50 text-brand-purple-700"
                      : "text-neutral-600 hover:bg-stone-50 hover:text-neutral-900"
                  }`}
                  id={`drawer-link-${item.id}`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-purple-600" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-stone-100 pt-6">
            <a
              href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`}
              className="flex items-center justify-center space-x-3 rounded-lg border border-neutral-200 bg-white py-3 font-sans text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
              id="drawer-phone-link"
            >
              <Phone className="h-4 w-4 text-emerald-custom-500" />
              <span>{LOCALITY_INFO.phone}</span>
            </a>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full flex cursor-pointer items-center justify-center space-x-2 rounded-lg bg-brand-purple-600 py-3.5 font-sans text-sm font-bold tracking-wider text-white uppercase shadow-md hover:bg-brand-purple-700 transition-colors"
              id="drawer-book-btn"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Appointment</span>
            </button>
            
            <div className="text-center text-[10px] text-neutral-400" id="drawer-footer-text">
              {LOCALITY_INFO.hours}
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
