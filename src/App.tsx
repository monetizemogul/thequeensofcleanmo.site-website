import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import BeforeAfterGallery from "./components/BeforeAfterGallery";
import Testimonials from "./components/Testimonials";
import LocalSeoContent from "./components/LocalSeoContent";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import BookingWizard from "./components/BookingWizard";
import StickyCallButton from "./components/StickyCallButton";

// Page View Imports
import AboutPage from "./components/AboutPage";
import FaqPage from "./components/FaqPage";
import ContactPage from "./components/ContactPage";
import ServiceAreaPage from "./components/ServiceAreaPage";
import BlogPage from "./components/BlogPage";
import SEO from "./components/SEO";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("deep-clean");
  const [selectedCity, setSelectedCity] = useState<string>("Desloge");

  // Custom Router Page View state
  const [view, setView] = useState<{ page: "home" | "about" | "faqs" | "contact" | "service-area" | "blog"; subId?: string }>({ page: "home" });

  // Handle Hash Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#about" || hash === "#/about") {
        setView({ page: "about" });
        setActiveSection("about");
        window.scrollTo(0, 0);
      } else if (hash === "#faqs" || hash === "#/faqs") {
        setView({ page: "faqs" });
        setActiveSection("faqs");
        window.scrollTo(0, 0);
      } else if (hash === "#blog" || hash === "#/blog") {
        setView({ page: "blog" });
        setActiveSection("blog");
        window.scrollTo(0, 0);
      } else if (hash === "#contact" || hash === "#/contact") {
        setView({ page: "contact" });
        setActiveSection("contact");
        window.scrollTo(0, 0);
      } else if (hash.startsWith("#service-area/")) {
        const id = hash.replace("#service-area/", "");
        setView({ page: "service-area", subId: id });
        setActiveSection("coverage");
        window.scrollTo(0, 0);
      } else {
        setView({ page: "home" });
        if (hash) {
          const id = hash.replace("#", "");
          setActiveSection(id);
          
          // Delayed check to allow DOM mounting of sections
          setTimeout(() => {
            const el = document.getElementById(id);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 60);
        } else {
          setActiveSection("home");
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial evaluation
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update active navigation segment organically on scrolls (Only works when on home view)
  useEffect(() => {
    if (view.page !== "home") return;

    const sections = ["home", "services", "gallery", "testimonials", "coverage", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220; // offset for nav height
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [view.page]);

  // Handle Global Navigation triggers
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    
    if (sectionId === "about") {
      window.location.hash = "#about";
    } else if (sectionId === "faqs") {
      window.location.hash = "#faqs";
    } else if (sectionId === "blog") {
      window.location.hash = "#blog";
    } else if (sectionId === "contact") {
      window.location.hash = "#contact";
    } else if (sectionId === "home") {
      window.location.hash = "#";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Home sections click routing
      if (view.page !== "home") {
        window.location.hash = "#" + sectionId;
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        window.location.hash = "#" + sectionId;
      }
    }
  };

  // Launch pre-filled booking flow
  const handleLaunchBooking = (serviceId: string = "deep-clean", city: string = "Desloge") => {
    setSelectedServiceId(serviceId);
    setSelectedCity(city);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between" id="app-root-deck">
      
      {/* Sticky Universal Header Navigation */}
      <Navigation 
        onBookClick={() => handleLaunchBooking("deep-clean", "Desloge")}
        activeSection={activeSection}
        setActiveSection={handleNavClick}
      />

      <main className="flex-grow" id="app-main-content">
        
        {/* Dynamic Route View switcher */}
        {view.page === "home" && (
          <>
            <SEO 
              title="The Queen's of Clean | Premium Maid Service in St. Francois County, MO" 
              description="Top-rated property cleaning and maintenance across Farmington, Desloge, Park Hills, and Bonne Terre, Missouri. Experience royalty with eco-friendly deep cleans."
              jsonLd={{
                "@context": "https://schema.org",
                "@type": "HomeAndConstructionBusiness",
                "name": "The Queen's of Clean",
                "image": "https://thequeensofcleanmo.site/The_Queens_of_Clean_Logo.jpg",
                "description": "Premium eco-friendly maid and cleaning services in St. Francois County.",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Desloge",
                  "addressRegion": "MO",
                  "addressCountry": "US"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 37.8488,
                  "longitude": -90.5233
                },
                "url": "https://thequeensofcleanmo.site",
                "telephone": "+15732102852",
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.8",
                  "reviewCount": "148"
                },
                "areaServed": [
                  { "@type": "City", "name": "Farmington" },
                  { "@type": "City", "name": "Desloge" },
                  { "@type": "City", "name": "Park Hills" },
                  { "@type": "City", "name": "Bonne Terre" },
                  { "@type": "City", "name": "Leadwood" }
                ],
                "priceRange": "$$"
              }}
            />
            <Hero 
              onBookClick={() => handleLaunchBooking("deep-clean", "Desloge")}
              onExploreServices={() => handleNavClick("services")}
            />

            <ServicesSection 
              onServiceSelect={(srvId) => handleLaunchBooking(srvId, "Desloge")}
            />

            <BeforeAfterGallery />

            <Testimonials />

            <LocalSeoContent />

            <ContactForm />
          </>
        )}

        {view.page === "about" && (
          <>
            <SEO 
              title="About Us | The Queen's of Clean" 
              description="Learn about our story, fully vetted team, and the premium standard of stewardship we bring to homes across Missouri."
            />
            <AboutPage 
              onBookClick={() => handleLaunchBooking("deep-clean", "Desloge")}
              onNavClick={handleNavClick}
            />
          </>
        )}

        {view.page === "faqs" && (
          <>
            <SEO 
              title="Frequently Asked Questions | The Queen's of Clean" 
              description="Get answers to your questions about pricing, safety, green cleaning products, and what our satisfaction guarantee covers."
            />
            <FaqPage />
          </>
        )}

        {view.page === "blog" && (
          <>
            <SEO 
              title="Cleaning Tips & News | The Queen's of Clean Blog" 
              description="Expert home maintenance guides, eco-friendly cleaning advice, and localized tips for a pristine property in Missouri."
            />
            <BlogPage />
          </>
        )}

        {view.page === "contact" && (
          <>
            <SEO 
              title="Contact Us | The Queen's of Clean" 
              description="Reach out to book a service or ask a question. Get your professional house cleaning quote for Park Hills, Farmington, Bonne Terre, and beyond."
            />
            <ContactPage />
          </>
        )}

        {view.page === "service-area" && (
          <>
            <SEO 
              title={`Cleaning Services in ${view.subId ? view.subId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'St. Francois County'} | The Queen's of Clean`}
              description={`Discover localized pricing, real reviews, and exclusive online bookings for deep cleaning services in ${view.subId ? view.subId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'St. Francois County, MO'}.`}
              jsonLd={{
                "@context": "https://schema.org",
                "@type": "Service",
                "name": `Professional Cleaning Service in ${view.subId ? view.subId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'St. Francois County'}`,
                "provider": {
                  "@type": "HomeAndConstructionBusiness",
                  "name": "The Queen's of Clean"
                },
                "areaServed": {
                  "@type": "City",
                  "name": view.subId ? view.subId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'St. Francois County'
                },
                "description": `Top tier cleaning services targeted locally for ${view.subId ? view.subId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'your area'}.`,
                "serviceType": "House Cleaning"
              }}
            />
            <ServiceAreaPage 
              locationId={view.subId || "st-francois"}
              onBookClick={(cityName) => handleLaunchBooking("deep-clean", cityName || "Desloge")}
              onNavClick={handleNavClick}
            />
          </>
        )}

      </main>

      {/* Structured Semantic Footer */}
      <Footer 
        onNavClick={handleNavClick}
        onBookClick={() => handleLaunchBooking("deep-clean", "Desloge")}
      />

      {/* Interactive Global Booking Wizard Overlay */}
      {bookingOpen && (
        <BookingWizard 
          initialServiceId={selectedServiceId}
          initialCity={selectedCity}
          onClose={() => setBookingOpen(false)}
        />
      )}
      
      <StickyCallButton />

    </div>
  );
}
