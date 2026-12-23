import React from "react";
import { MapPin, Shield, CheckCircle2, ChevronRight, Sparkles, Phone, Mail, Clock, Calendar, Compass, ArrowLeft } from "lucide-react";
import { LOCALITY_INFO, SERVICES } from "../data";

interface ServiceAreaPageProps {
  locationId: string;
  onBookClick: (city?: string) => void;
  onNavClick: (page: string) => void;
}

interface LocationDetails {
  name: string;
  type: "county" | "city";
  parentRegion: string;
  zipCodes: string[];
  headline: string;
  description: string;
  localHighlight: string;
  pointsOfInterest: string[];
  localKeywords: string[];
}

export default function ServiceAreaPage({ locationId, onBookClick, onNavClick }: ServiceAreaPageProps) {
  
  // Clean location id
  const slug = locationId.toLowerCase().trim();

  const locationRegistry: Record<string, LocationDetails> = {
    "st-francois": {
      name: "St. Francois County",
      type: "county",
      parentRegion: "Missouri Grand Lead Belt Region",
      zipCodes: ["63601", "63640", "63628", "63653", "63636"],
      headline: "The Premium Standard of Non-Toxic Cleaning in St. Francois County",
      description: "As our primary headquarters district, St. Francois County holds a special place in our hearts. From residential family estates in Farmington to local commercial storefronts and health suites in Desloge, we dispatch our elite maids daily to deliver pure, deep sanitization resets. Let our local team restore your quiet tranquility.",
      localHighlight: "Standard Flat-Rate Dispatch • Full Service Available in Desloge, Farmington, Park Hills, Bonne Terre, and Leadwood.",
      pointsOfInterest: [
        "Desloge Business districts & Residential communities",
        "Farmington medical offices & residential developments",
        "Park Hills Flat River neighborhood deep resets",
        "Bonne Terre mine district and Northern Gateway blocks"
      ],
      localKeywords: [
        "St. Francois County certified home cleaners",
        "Farmington MO organic maid service",
        "Desloge premier house scrub",
        "Park Hills executive commercial sweep"
      ]
    },
    "washington": {
      name: "Washington County",
      type: "county",
      parentRegion: "Eastern Missouri Foothills",
      zipCodes: ["63664", "63631"],
      headline: "Eco-Friendly Home & Commercial Sweeping in Washington County",
      description: "We proudly cross our border to serve Washington County with the exact same white-glove quality standards. Homeowners in Potosi and the peaceful Caledonia valley count on our licensed, fully insured queens to keep historic homes and modern countryside sanctuaries completely allergen-free.",
      localHighlight: "Standard Flat-Rate Dispatch • Serving Potosi, Caledonia, and surrounding historic blocks.",
      pointsOfInterest: [
        "Potosi historic county seat residential cleaning",
        "Caledonia historic district home polishing & staging",
        "Caledonia valley countryside estate deep cleans",
        "Washington County local commercial janitorial sweep"
      ],
      localKeywords: [
        "Potosi MO trustworthy house cleaners",
        "Caledonia Missouri historic home deep sweep",
        "Washington County green disinfection solutions",
        "Rural Missouri flat-rate estate cleaner"
      ]
    },
    "iron": {
      name: "Iron County",
      type: "county",
      parentRegion: "South-Central Missouri Ozarks",
      zipCodes: ["63650", "63631"],
      headline: "High-Touch Royal Sweeps & Deep Cleans in Iron County, MO",
      description: "Tucked inside the stunning Arcadia Valley, Iron County deserves a premium cleaning service that values excellence. We coordinate recurring maintenance programs and large-scale move-in deep resets throughout Ironton, Caledonia, and surrounding recreation blocks. Let us wipe the dust of the valley away.",
      localHighlight: "Direct Route Dispatch • Serving Ironton, Arcadia Valley, and border communities.",
      pointsOfInterest: [
        "Ironton residential estates & historic homes",
        "Arcadia Valley seasonal cabin & retreat deep sweeps",
        "Iron County local medical, retail, and office cleaning",
        "Caledonia border properties top-to-bottom sanitizing"
      ],
      localKeywords: [
        "Ironton MO premium cabin cleaners",
        "Arcadia Valley deep cleaning technicians",
        "Iron County Missouri eco-friendly housekeepers",
        "South-Central MO move-out clean specialty"
      ]
    },
    "desloge": {
      name: "Desloge",
      type: "city",
      parentRegion: "St. Francois County, MO",
      zipCodes: ["63601", "63636"],
      headline: "Home Base Quality: Desloge's Premier Residential & Commercial Cleaners",
      description: "As the physical home of The Queens of Clean Missouri LLC, Desloge property owners benefit from immediate priority dispatch! Our maids utilize hospital-grade HEPA backpack filtration and organic plant formulas to keep local family houses, boutique storefronts, and offices on North Desloge Drive completely immaculate.",
      localHighlight: "Immediate HQ Dispatch • Ground zero for priority same-day scheduling requests.",
      pointsOfInterest: [
        "North Desloge Drive business offices & medical suites",
        "Desloge city public blocks and historical family residences",
        "Saint Francois County recreation district support",
        "Local apartments, single-story homes, and executive offices"
      ],
      localKeywords: [
        "Desloge MO certified house cleaning",
        "North Desloge Drive commercial janitorial",
        "Desloge move out deep cleanup near me",
        "Best rated maids in Desloge Missouri"
      ]
    },
    "farmington": {
      name: "Farmington",
      type: "city",
      parentRegion: "St. Francois County, MO (County Seat)",
      zipCodes: ["63640"],
      headline: "White-Glove Elite Housekeeping & Office Cleaning in Farmington, MO",
      description: "Farmington's outstanding residential growth and bustling medical center demand a cleaning team with unwavering standards. We deliver recurring maintenance sweeps and rigorous move-in detailing for busy medical professionals, active retirees, and growing families across Farmington.",
      localHighlight: "Preferred Dispatch Tier • Highly optimized weekly and bi-weekly routes.",
      pointsOfInterest: [
        "Farmington medical district healthcare & office suites",
        "Farmington regional residential developments",
        "Showroom estate pre-sale staging deep sweeps",
        "Farmington historic downtown boutique commercial spaces"
      ],
      localKeywords: [
        "Farmington MO premium housekeeping",
        "Farmington medical office sanitation service",
        "Bi-weekly recurring maids Farmington MO",
        "Farmington real estate staging deep clean"
      ]
    },
    "potosi": {
      name: "Potosi",
      type: "city",
      parentRegion: "Washington County, MO (County Seat)",
      zipCodes: ["63664"],
      headline: "Custom Estate & Commercial Detailing in Potosi, MO",
      description: "Historic properties in Potosi require a gentle, non-abrasive approach to surface care. We bring custom-formulated biodegradable detergents that safely clean wood millwork, historic tiling, and delicate crown molding without harsh synthetic fumes. Keep your Potosi home entirely fresh.",
      localHighlight: "West-District Route Dispatch • Flat-rate pricing with fully pre-authorized travel.",
      pointsOfInterest: [
        "Potosi historic residences & timber-frame properties",
        "Washington County local administrative and corporate suites",
        "Potosi commercial retail spaces deep detailing",
        "Potosi suburban family homes deep cleaning"
      ],
      localKeywords: [
        "Potosi Missouri eco-clean maids",
        "Potosi historic home delicate wood cleaning",
        "Washington County MO janitorial contractors",
        "Potosi move-in maid checklist"
      ]
    },
    "ironton": {
      name: "Ironton",
      type: "city",
      parentRegion: "Iron County, MO (County Seat)",
      zipCodes: ["63650"],
      headline: "Arcadia Valley's Premier Cleaning Agency - Ironton, MO",
      description: "Enjoy more of Ironton's majestic outdoor beauties and spend less time pushing a vacuum! Our Clean Queens maintain the highest standards of cleanliness, polishing glass, removing heavy pollen, and dual-filtering air so that you come home to a fresh-scented Ozark retreat.",
      localHighlight: "South-Valley Route Dispatch • Preloaded scheduling options for local homes.",
      pointsOfInterest: [
        "Historic Ironton masonry homes & bungalows",
        "Arcadia Valley cabins & short-term resort sweeps",
        "Ironton local commercial storefronts and clinics",
        "Iron County historic district residential deep reset"
      ],
      localKeywords: [
        "Ironton MO cabin detail cleaning",
        "Arcadia Valley vacation rental turnover",
        "Ironton Missouri eco-friendly housekeepers",
        "Ironton commercial office cleaning"
      ]
    },
    "park-hills": {
      name: "Park Hills",
      type: "city",
      parentRegion: "St. Francois County, MO",
      zipCodes: ["63601"],
      headline: "Flat River & Park Hills Meticulous House Cleaning Services",
      description: "Formed around Flat River, Elvins, and Leadington, Park Hills demands dynamic, detail-driven cleaning. We tackle accumulated mining dust and pollen using our dual-HEPA filtration backpacks, ensuring a truly allergen-free environment for local families.",
      localHighlight: "Central-St. Francois Dispatch • Direct route alignment for daily sweeps.",
      pointsOfInterest: [
        "Flat River, Elvins, and Leadington commercial blocks",
        "Park Hills historic mining district cottages & estates",
        "Local schools, clinics, and administrative offices",
        "Move-out apartment resets for Park Hills tenants"
      ],
      localKeywords: [
        "Park Hills MO house deep clean",
        "Flat River Missouri organic housekeeping",
        "Park Hills move-out cleaning checklist",
        "Allergen reduction vacuuming Park Hills MO"
      ]
    },
    "bonne-terre": {
      name: "Bonne Terre",
      type: "city",
      parentRegion: "St. Francois County, MO",
      zipCodes: ["63628"],
      headline: "Eco-Friendly Maid Service & Janitorial in Bonne Terre, MO",
      description: "As the northern gate to the Lead Belt, Bonne Terre properties receive professional, timely cleaning from our certified crew. From historical main street gems to beautiful modern properties, we clean ceiling fans, baseboards, and oven interiors returning your peace of mind.",
      localHighlight: "Northern-Gateway Dispatch • Structured daily routes for timely schedules.",
      pointsOfInterest: [
        "Historic Bonne Terre Mine district tourist facilities & hubs",
        "Northern corridor commercial spaces & workshops",
        "Bonne Terre multi-family and single-family homes",
        "Move-out security deposit restoration sweeps"
      ],
      localKeywords: [
        "Bonne Terre MO move out cleaners",
        "Bonne Terre eco-conscious office sweeping",
        "Best rated housekeepers near me Bonne Terre",
        "Bonne Terre deep home sanitizing"
      ]
    },
    "leadwood": {
      name: "Leadwood",
      type: "city",
      parentRegion: "St. Francois County, MO",
      zipCodes: ["63653"],
      headline: "West County Trust: Premium Cleaning Crews in Leadwood, MO",
      description: "The hardworking community of Leadwood can rely on our double-insured, bonded maids to tackle heavy mud, dust, and grime. We provide customizable checklists tailored to rural property needs, maintaining a spotless look with biodegradable care.",
      localHighlight: "West-St. Francois Dispatch • Dedicated rural route scheduling.",
      pointsOfInterest: [
        "Leadwood residential blocks and deep country estates",
        "Leadwood local businesses and workshop janitorial",
        "Rural farm property seasonal deep cleaning resets",
        "Leadwood exit/entry move-in apartment detailing"
      ],
      localKeywords: [
        "Leadwood MO housekeeping agency",
        "Leadwood Missouri deep sanitizing service",
        "West St. Francois County rural cleaning solutions",
        "Leadwood local maid ratings"
      ]
    },
    "caledonia": {
      name: "Caledonia",
      type: "city",
      parentRegion: "Washington / Iron County Border, MO",
      zipCodes: ["63631"],
      headline: "Bespoke Antique Home & Country Estate Polishing in Caledonia, MO",
      description: "With its deep historical charm, Caledonia requires premium custodians who understand wood conditioning, brass polishing, and historical mold/allergen mitigation. We bring pure non-acidic citrus oils to feed antique fibers while scrubbing dust away.",
      localHighlight: "Valley-Corridor Dispatch • Custom scheduling for deep historic resets.",
      pointsOfInterest: [
        "Caledonia historic district retail shops & boutiques",
        "Historic Caledonia properties and farmsteads",
        "Caledonia valley scenic cabins & holiday homes",
        "Border country estates post-restoration detail"
      ],
      localKeywords: [
        "Caledonia MO antique furniture cleaning",
        "Caledonia history district home polishing",
        "Caledonia Missouri vacation cabin turnover",
        "Rural Ozark premium housekeeping Caledonia"
      ]
    },
    "belgrade": {
      name: "Belgrade",
      type: "city",
      parentRegion: "Washington County, MO",
      zipCodes: ["63622"],
      headline: "Premium Cleaning Services in Belgrade, MO",
      description: "Belgrade property owners can rely on our skilled maids for thorough, eco-friendly cleaning. We ensure your home is pristine with our detailed, custom-tailored cleaning solutions.",
      localHighlight: "Belgrade Route Dispatch • Dedicated service for local homes.",
      pointsOfInterest: [
        "Belgrade residential properties",
        "Community and local area homes",
        "Washington County rural property cleaning"
      ],
      localKeywords: [
        "Belgrade MO house cleaning",
        "Belgrade Missouri maid service",
        "Washington County cleaning services"
      ]
    },
    "arcadia": {
      name: "Arcadia",
      type: "city",
      parentRegion: "Iron County, MO",
      zipCodes: ["63621"],
      headline: "Quality Maid Service in Arcadia, MO",
      description: "Enjoy your time in the Arcadia Valley while we take care of your cleaning needs. Our professional, reliable crew provides top-tier cleaning services for homes in Arcadia.",
      localHighlight: "Arcadia Valley Dispatch • Timely, dependable scheduling.",
      pointsOfInterest: [
        "Arcadia residential estates",
        "Arcadia Valley cabin and home cleaning",
        "Iron County regional service"
      ],
      localKeywords: [
        "Arcadia MO maid service",
        "Arcadia Missouri house cleaning",
        "Arcadia Valley cleaning experts"
      ]
    },
    "belleview": {
      name: "Belleview",
      type: "city",
      parentRegion: "Iron County, MO",
      zipCodes: ["63623"],
      headline: "Professional Cleaning in Belleview, MO",
      description: "Keep your Belleview home fresh and clean with our dedicated cleaning services. We bring our premium, eco-friendly approach to residents throughout the Belleview area.",
      localHighlight: "Belleview Route Dispatch • Customizable cleaning plans.",
      pointsOfInterest: [
        "Belleview rural and estate properties",
        "Iron County local service area",
        "Custom home cleaning for Belleview residents"
      ],
      localKeywords: [
        "Belleview MO housekeeping",
        "Belleview Missouri professional cleaning",
        "Iron County residential cleaning"
      ]
    },
    "pilot-knob": {
      name: "Pilot Knob",
      type: "city",
      parentRegion: "Iron County, MO",
      zipCodes: ["63663"],
      headline: "Professional Cleaning in Pilot Knob, MO",
      description: "Keep your Pilot Knob home immaculate with our expert cleaning services. We bring our premium, eco-friendly approach to residents throughout the Pilot Knob area and Arcadia Valley.",
      localHighlight: "Pilot Knob Route Dispatch • Dedicated, timely service.",
      pointsOfInterest: [
        "Pilot Knob residential properties",
        "Arcadia Valley proximity",
        "Iron County local service area",
        "Custom home cleaning for Pilot Knob residents"
      ],
      localKeywords: [
        "Pilot Knob MO housekeeping",
        "Pilot Knob Missouri professional cleaning",
        "Iron County residential cleaning"
      ]
    }
  };

  // Safe fallback if slug does not exist
  const location = locationRegistry[slug] || locationRegistry["st-francois"];

  return (
    <div className="bg-stone-50 min-h-screen py-12 md:py-16" id={`loc-page-${slug}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back Link Nav */}
        <div className="mb-8" id="loc-back-btn-box">
          <button
            onClick={() => {
              window.location.hash = "#coverage";
            }}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-neutral-500 hover:text-brand-purple-600 uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>View All Coverage Map Areas</span>
          </button>
        </div>

        {/* Location Hero Header */}
        <div className="bg-white border border-stone-200/60 rounded-3xl p-8 sm:p-12 shadow-xs mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="loc-hero">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 border border-brand-purple-100 px-3 py-1 text-[10px] sm:text-xs font-bold text-brand-purple-700 uppercase tracking-wider">
              <MapPin className="h-3.5 w-3.5 text-gold-500" />
              <span>{location.parentRegion}</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4.5xl leading-tight" id="loc-title">
              {location.name} Professional Cleaning Services
            </h1>
            <p className="font-sans text-neutral-600 text-sm sm:text-base leading-relaxed max-w-2xl" id="loc-desc">
              {location.description}
            </p>
            
            <div className="bg-stone-50 border border-stone-200/50 rounded-xl p-4 text-xs font-sans text-stone-600 leading-relaxed max-w-xl">
              <strong>Local Highlight:</strong> {location.localHighlight}
            </div>
          </div>

          <div className="lg:col-span-4" id="loc-hero-booking-cta">
            <div className="bg-gradient-to-tr from-brand-purple-900 to-royal-dark text-white rounded-2xl p-6 space-y-6 text-center shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 bg-gold-400/10 rounded-full blur-xl" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold text-gold-300 tracking-widest uppercase block">Immediate Eligibility</span>
                <p className="font-display text-xl font-extrabold text-white">Need a Clean in {location.name}?</p>
                <p className="text-stone-300 font-sans text-xs leading-relaxed">
                  Get a fixed-rate quote and book online in 2 minutes.
                </p>
              </div>

              <div className="relative z-10 space-y-3">
                <button
                  onClick={() => onBookClick(location.name)}
                  className="w-full py-3 rounded-full bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  Book Sweep in {location.name}
                </button>
                <a
                  href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`}
                  className="block text-xs font-sans text-stone-300 hover:text-white transition-colors"
                >
                  Call {LOCALITY_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Local Dispatch Points */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12" id="loc-details-row">
          
          <div className="lg:col-span-7 bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6" id="loc-specific-checklist">
            <h3 className="font-display text-lg font-bold text-neutral-900 border-b border-stone-100 pb-4">
              Our Specific Points of Service Focus in {location.name}
            </h3>
            <p className="font-sans text-stone-600 text-xs sm:text-sm">
              Our professional crews handle every sweep in the area with strict care. We are fully equipped with localized route coordination to keep scheduling dependable:
            </p>

            <ul className="space-y-4" id="loc-checklist-items">
              {location.pointsOfInterest.map((poi, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-0.5 h-5 w-5 rounded-full bg-emerald-custom-50 text-emerald-custom-600 flex items-center justify-center shrink-0 shadow-2xs">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span className="font-sans text-xs sm:text-sm text-neutral-800 leading-normal">{poi}</span>
                </li>
              ))}
            </ul>

            <div className="bg-brand-purple-50/50 border border-brand-purple-100 rounded-2xl p-4 text-xs font-sans text-brand-purple-800 leading-relaxed">
              <strong>Friendly travel reminder:</strong> Do you live just outside the official municipal limits of {location.name}? Don't worry! We are 100% willing and fully able to travel <strong className="text-zinc-950 font-semibold">further depending on the size and custom scope of the job</strong>. Get in touch with our office directly for coordinates!
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6" id="loc-sidebar">
            
            {/* Eligible Zips Block */}
            <div className="bg-white border border-stone-200/60 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-display text-base font-bold text-neutral-900 flex items-center gap-2">
                <Compass className="h-5 w-5 text-gold-500" />
                <span>Standard Zip Coordinates</span>
              </h3>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                We coordinate standard flat-rate dispatches across the following ZIP codes in our primary {location.name} scheduling grid:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {location.zipCodes.map((zip) => (
                  <span key={zip} className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 font-mono text-xs font-semibold">
                    {zip}
                  </span>
                ))}
              </div>
              <p className="text-[10.5px] font-sans text-stone-400">
                Don't see your zip code listed? Contact our concierge desk for a custom coordinate dispatch pre-clearance.
              </p>
            </div>

            {/* Our Signature Options Pre-Check */}
            <div className="bg-white border border-stone-200/60 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-display text-base font-bold text-neutral-900">
                Available Signature Sweep Packages
              </h3>
              <div className="space-y-2.5">
                {SERVICES.map((srv) => (
                  <div key={srv.id} className="flex items-center justify-between text-xs py-2 border-b border-stone-50 last:border-b-0">
                    <span className="font-sans font-semibold text-neutral-800">{srv.title}</span>
                    <span className="font-sans text-stone-500 font-semibold">Custom Pricing</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Localized SEO Schema Keywords Showcase footer block */}
        <div className="bg-stone-100 rounded-2xl p-6 text-center space-y-3 border border-stone-200/40" id="loc-seo-keywords-card">
          <span className="text-[9px] font-bold text-stone-400 tracking-wider uppercase block">Regional SEO Indexing Tags</span>
          <div className="flex flex-wrap gap-3 justify-center">
            {location.localKeywords.map((key, idx) => (
              <span key={idx} className="font-sans text-[11px] text-stone-500 italic block">
                • {key}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
