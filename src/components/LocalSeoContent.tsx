import React, { useState, useEffect } from "react";
import { MapPin, Search, CheckCircle2, Trees, ShieldAlert, Sparkles, AlertCircle, ChevronRight, Landmark } from "lucide-react";
import { COVERAGE_AREAS, LOCALITY_INFO } from "../data";

export default function LocalSeoContent() {
  const [searchZip, setSearchZip] = useState<string>("");
  const [eligibilityResult, setEligibilityResult] = useState<{
    status: "eligible" | "out-of-range" | "idle";
    message: string;
    city?: string;
  }>({ status: "idle", message: "" });

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const zip = searchZip.trim();
    if (!zip) return;

    // Check if zip exists in coverage area arrays
    const matchedArea = COVERAGE_AREAS.find((area) =>
      area.zipCodes.includes(zip)
    );

    if (matchedArea) {
      setEligibilityResult({
        status: "eligible",
        city: matchedArea.city,
        message: `Excellent! Zip code ${zip} is in our premium coverage zone for ${matchedArea.city}, MO. You qualify for instant flat-rate dispatch with no travel fees!`
      });
      // Optionally link to the service area page after 1.5 seconds
      setTimeout(() => {
        window.location.hash = `#service-area/${matchedArea.city.toLowerCase()}`;
      }, 1500);
    } else {
      setEligibilityResult({
        status: "out-of-range",
        message: `Currently, ${zip} falls just outside our standard service boundary. Call our dispatch managers at ${LOCALITY_INFO.phone} to coordinate custom out-of-boundary travel.`
      });
    }
  };

  // Inject structural LocalBusiness SEO schema on mounting to follow SEO & AEO optimization best practices
  useEffect(() => {
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "name": "The Queens of Clean Missouri LLC",
      "image": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format",
      "@id": "https://thequeensofcleanmo.site/#organization",
      "url": "https://thequeensofcleanmo.site",
      "telephone": LOCALITY_INFO.phone,
      "email": LOCALITY_INFO.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": LOCALITY_INFO.address.split(",")[0],
        "addressLocality": LOCALITY_INFO.mainCity,
        "addressRegion": LOCALITY_INFO.state,
        "postalCode": "63601",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 37.8642,
        "longitude": -90.5218
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "16:00"
      },
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61551840322699",
        "https://www.tiktok.com/@beautifulsavagemamaheather"
      ],
      "priceRange": "$$"
    };

    const scriptId = "queensofclean-jsonld-schema";
    let existingScript = document.getElementById(scriptId);

    if (existingScript) {
      existingScript.innerHTML = JSON.stringify(schemaMarkup);
    } else {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.innerHTML = JSON.stringify(schemaMarkup);
      document.head.appendChild(script);
    }

    return () => {
      // Clean up injected markup on unmount
      const script = document.getElementById(scriptId);
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <section className="bg-stone-55 py-14 sm:py-20 lg:py-24" id="coverage">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="coverage-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-11 items-center" id="coverage-layout-grid">
          
          {/* Left Block: Search & Check Eligibility (AEO/SEO interactive widget) */}
          <div className="lg:col-span-6 space-y-6" id="coverage-search-block">
            <span className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase block" id="coverage-subhead">
              Check Local Availability
            </span>
            <h2 className="font-display text-2.5xl min-[400px]:text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl" id="coverage-main-title">
              Our Multi-County Missouri Footprint
            </h2>
            <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed" id="coverage-p">
              We proudly service <strong className="text-neutral-900">St. Francois, Washington, and Iron Counties</strong> with flat-rate dispatch. We are also fully equipped and happy to travel <strong className="text-neutral-900">further depending on the size and scope of the job</strong>! Enter your Missouri postal zip code below to check standard eligibility or get custom coordination details.
            </p>

            {/* ZIP validator form */}
            <form onSubmit={handleZipCheck} className="relative mt-8 max-w-md" id="zip-eligibility-form">
              <div className="flex items-center border border-neutral-300 rounded-full overflow-hidden bg-white shadow-xs focus-within:ring-2 focus-within:ring-gold-500/20 focus-within:border-gold-500 transition-all">
                <div className="pl-4 text-stone-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Enter 5-digit MO zip code"
                  value={searchZip}
                  onChange={(e) => setSearchZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  className="w-full p-4 pl-3 text-sm font-semibold text-neutral-800 placeholder-neutral-400 focus:outline-hidden"
                  id="target-zip-input"
                />
                <button
                  type="submit"
                  className="flex items-center space-x-1.5 bg-brand-purple-600 text-white font-sans text-xs font-black px-6 py-4 rounded-r-full hover:bg-gold-500 transition-colors uppercase cursor-pointer"
                  id="zip-search-btn"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Check</span>
                </button>
              </div>
            </form>

            {/* Checker response banner */}
            {eligibilityResult.status !== "idle" && (
              <div 
                className={`rounded-2xl p-4 text-xs font-semibold leading-relaxed transition-all duration-300 max-w-md ${
                  eligibilityResult.status === "eligible"
                    ? "bg-emerald-50 text-emerald-800 border-2 border-emerald-custom-600/25"
                    : "bg-amber-50 text-amber-900 border-2 border-amber-600/20"
                }`}
                id="checker-status-banner"
              >
                <div className="flex space-x-2.5 items-start">
                  <div className="mt-0.5">
                    {eligibilityResult.status === "eligible" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-custom-600 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p>{eligibilityResult.message}</p>
                    {eligibilityResult.status === "eligible" && (
                      <span className="block text-[10px] mt-1 text-emerald-600 uppercase font-black tracking-wider">
                        ★ Dispatch Code Pre-Cleared
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Botanical Safety values */}
            <div className="space-y-4 border-t border-stone-200/80 pt-6 max-w-md" id="coverage-botanicals">
              <h3 className="font-display text-xs font-black text-neutral-800 uppercase tracking-widest flex items-center gap-2">
                <Trees className="h-4 w-4 text-emerald-custom-600" />
                <span>The Queens of Clean Eco-Stewardship Pledge:</span>
              </h3>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                We offset 100% of our team’s St. Francois County travel carbon emissions through investments in local Missouri environmental stewardship programs, ensuring your pristine property is matched by a cleaner, healthier local ecosystem.
              </p>
            </div>

          </div>

          {/* Right Block: Active Directory Table (GEO/SEO heavy matrix) */}
          <div className="lg:col-span-6" id="coverage-matrix-block">
            <div className="bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6" id="coverage-matrix-card">
              
              <div className="flex items-center justify-between border-b border-stone-100 pb-4" id="matrix-header">
                <div>
                  <h3 className="font-display text-base font-extrabold text-neutral-900">Official Regional Coverage</h3>
                  <p className="text-[11px] text-stone-400 font-sans mt-0.5">St. Francois, Washington, and Iron County Schedule</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-custom-600 animate-ping" />
              </div>

              {/* Primary Counties Selectors */}
              <div className="space-y-2" id="matrix-counties">
                <span className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-widest block">
                  Select Your County Page:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "st-francois", label: "St. Francois" },
                    { id: "washington", label: "Washington" },
                    { id: "iron", label: "Iron County" }
                  ].map((ct) => (
                    <button
                      key={ct.id}
                      onClick={() => {
                        window.location.hash = `#service-area/${ct.id}`;
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-brand-purple-50/50 hover:bg-brand-purple-600 hover:text-white text-brand-purple-700 font-sans text-xs font-bold rounded-xl border border-brand-purple-100 transition-colors cursor-pointer text-center"
                    >
                      <Landmark className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{ct.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Elegant Table/Feed of Cities and serviced zip lists */}
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-2 no-scrollbar" id="matrix-scroll-rail">
                <span className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-widest block mb-1">
                  Select Your Municipality Page:
                </span>
                {COVERAGE_AREAS.map((area) => (
                  <button 
                    key={area.city} 
                    onClick={() => {
                      window.location.hash = `#service-area/${area.city.toLowerCase()}`;
                    }}
                    className="w-full flex justify-between items-center py-2 px-3 border border-stone-100 bg-stone-50/40 hover:bg-brand-purple-50 hover:border-brand-purple-100 group rounded-xl text-xs text-stone-700 transition-all cursor-pointer text-left"
                    id={`matrix-row-${area.city}`}
                  >
                    <div>
                      <strong className="text-neutral-900 group-hover:text-brand-purple-700 font-display text-xs.5 flex items-center gap-1 transition-colors">
                        {area.city}, {area.state}
                        <ChevronRight className="h-3 w-3 text-gold-500 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </strong>
                      <span className="block text-[9.5px] text-neutral-400 font-sans tracking-wide">{area.region}</span>
                    </div>
                    
                    <div className="text-right" id={`matrix-row-right-${area.city}`}>
                      <span className="font-mono text-[9px] bg-white border border-stone-100 px-2 py-1 rounded text-stone-500 font-bold block max-w-[120px] truncate">
                        {area.zipCodes.slice(0, 3).join(", ")}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Voice search keyword booster (Footer snippet within card) */}
              <div className="bg-stone-50 rounded-2xl p-4 text-[10px] text-stone-400 leading-normal" id="voice-keywords-booster">
                <span className="font-bold text-neutral-600 block mb-1">Assisted Voice search commands:</span>
                "Find a local deep cleaner in Desloge MO," "Show ratings for non-toxic maid services in Farmington," "Commercial sanitizing services near me in Park Hills."
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
