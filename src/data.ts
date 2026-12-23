import { Service, Testimonial, BeforeAfterPair, CoverageArea } from "./types";

export const LOCALITY_INFO = {
  mainCity: "Desloge",
  state: "MO",
  name: "The Queens of Clean Missouri LLC",
  established: "September 1, 2023",
  slogan: "We don't cut corners - We clean them!",
  phone: "(573) 210-2852",
  email: "buckleyheather9@gmail.com",
  hours: "Mon - Sun: 8:00 AM - 4:00 PM",
  address: "Desloge, MO 63601",
  regions: ["St. Francois County", "Washington County", "Iron County", "Desloge", "Farmington", "Park Hills", "Bonne Terre", "Leadwood", "Potosi", "Ironton", "Caledonia"],
};

export const SERVICES: Service[] = [
  {
    id: "deep-clean",
    title: "First-Time Deep Cleaning",
    shortDescription: "Our meticulous luxury first-time deep clean. Scrubbing, sanitizing, and polishing every corner for a total reset.",
    description: "Our high-touch deep cleaning service designed specifically for first-time clients and homes needing a thorough reset. We scrub, sanitize, and polish every inch, targeting high-traffic areas, baseboards, vents, light fixtures, and neglected spaces using certified bio-based formulas.",
    basePrice: 189,
    durationMinutes: 180,
    keywords: ["Desloge deep home cleaning", "Eco-friendly house scrubbing Farmington", "Meticulous apartment clean Park Hills", "Local residential sanitizing St. Francois County"],
    localHeadings: [
      "Desloge's Premier Deep Home Revitalization",
      "Why Farmington Homeowners Trust Our Non-Toxic Deep Sanitize",
      "Expert Baseboard-to-Ceiling Interior Restoration in St. Francois County"
    ],
    features: [
      "Meticulous dusting of all hand-reachable fixtures, ledges, and vents",
      "Detail hand-wiping of doors, frames, baseboards, and trim work",
      "Full deep sanitization of kitchen appliance exteriors and microwaves",
      "Heavy scrub of tubs, showers, tile grout, basins, and chrome facets",
      "Dual-filter HEPA vacuuming of carpets and damp-mopping of hard floors",
      "Signature lavender or citrus eco-aromatherapy sanitizing finish"
    ],
    category: "residential"
  },
  {
    id: "maintenance-clean",
    title: "Routine Maintenance Cleaning",
    shortDescription: "Weekly, bi-weekly, or monthly scheduled upkeep to keep your Missouri home sanctuary flawlessly pristine.",
    description: "Ensure your home remains a pristine, stress-free sanctuary on a consistent basis. Our reliable, trained maids provide recurring weekly, bi-weekly, or monthly cleaning schedules, maintaining our gold standard of cleanliness with absolute punctuality.",
    basePrice: 129,
    durationMinutes: 120,
    keywords: ["Farmington recurring maid service", "Desloge weekly home upkeep", "Bonne Terre house cleaner near me", "St. Francois County housekeeping"],
    localHeadings: [
      "Flawless Maintenance Schedules for Bonne Terre & Park Hills",
      "Weekly & Bi-Weekly Housekeeping to Fit Your Busy Missouri Lifestyle",
      "Consistent Gold-Standard Cleanliness Every Single Visit"
    ],
    features: [
      "General surface dusting of furniture, shelving, and decorations",
      "Kitchen counter sanitizing, stove-top wiped down, and sink polished",
      "Bathroom disinfecting, custom glass shinning, and trash emptied",
      "Beds made beautifully and fresh linens refreshed (if left out)",
      "High-power vacuuming of rugs, carpets, and under approachable furniture",
      "Damp microfiber sweeping of hardwood as well as tile flooring"
    ],
    category: "residential"
  },
  {
    id: "move-clean",
    title: "Specialized Move-In / Move-Out Clean",
    shortDescription: "Zero-stress moving cleaning optimized for security deposit refunds and pristine new beginnings.",
    description: "Whether you are listing your St. Francois County home or preparing to secure your full security deposit refund, our professional team performs an intensive top-to-bottom turn-over clean. We clean inside appliances, cabinets, and tackle accumulated dust.",
    basePrice: 249,
    durationMinutes: 240,
    keywords: ["Desloge move out cleaning", "Park Hills security deposit cleaning", "Farmington move-in maid service", "Missouri rental turnover cleaners"],
    localHeadings: [
      "Park Hills & Desloge Security Deposit Recovery Experts",
      "Prepare Your Farmington Real Estate Listing for Top Dollar",
      "Complete Inside-Cabinet & Appliance Interior Detailing"
    ],
    features: [
      "Deep cleaning of oven interior, grills, racks, and warming drawer",
      "Refrigerator and freezer completely emptied, defrosted, and sanitized",
      "Inside/outside cabinet and drawer vacuuming and sanitization",
      "Intense removal of mineral build-up and soap scum in baths",
      "Window sills, tracks, and frames carefully dusted and shined",
      "Wall spot-cleaning to eliminate scuffs and door-handle smudges"
    ],
    category: "specialty"
  },
  {
    id: "presale-clean",
    title: "Pre-Sale Showroom Deep Clean",
    shortDescription: "Elite real estate prep & home staging cleaning designed to maximize buyer interest and offer value.",
    description: "Show off your home's potential. Our elite pre-sale deep cleaning focuses on high-impact visual spots, removing all smudges, making glass surfaces invisible, polishing metal finishes, and creating an ultra-clean air environment that signals excellent maintenance to prospective buyers.",
    basePrice: 239,
    durationMinutes: 210,
    keywords: ["St. Francois county real estate clean", "Farmington home staging cleaning", "Desloge pre-listing house prep", "Missouri sale-ready clean"],
    localHeadings: [
      "Capture Top Dollar in the Missouri Real Estate Market",
      "Eliminate Odors & Visually Stage Your Home's Surfaces",
      "Squeaky-Clean First Impressions for Open Houses & Showings"
    ],
    features: [
      "Intensive glass, mirror, and window polishing for light amplification",
      "Detail polishing of stainless steel, bronze, and copper hardware",
      "Elimination of deep odors using hospital-grade botanical neutralizers",
      "Floor high-buffing and wood conditioning to reveal luxury grain",
      "Exterior entryway and porch sweeping and cobweb sweep-downs",
      "Pristine details: light switches, doorbell buttons, and handrails sterilized"
    ],
    category: "specialty"
  },
  {
    id: "commercial-clean",
    title: "Luxury Commercial & Executive Office",
    shortDescription: "Eco-conscious commercial janitorial and office cleaning services for boutique brands and local businesses.",
    description: "Keep your modern office, boutique store, medical clinic, or local showroom feeling inspiring, hygienic, and highly professional. We offer tailored off-hours janitorial solutions utilizing medical-grade HEPA filters and non-disruptive, fully-insured cleaning staff.",
    basePrice: 299,
    durationMinutes: 180,
    keywords: ["Desloge business cleaning", "Farmington executive janitorial", "Office sanitization Park Hills", "Boutique space cleaners Missouri"],
    localHeadings: [
      "Executive Office & Corporate HQ Janitorial in Farmington",
      "Inspire Key Clients in Desloge with immaculate Boutique Cleanliness",
      "Sanitizing Shared Workspaces and Local Business Hubs Responsibly"
    ],
    features: [
      "Sanitization of dynamic desk surfaces, keyboard trays & task chairs",
      "Eco-friendly boardroom table polishing and leather conditioning",
      "High-traffic breakroom, kitchen & washroom disinfecting",
      "Conference room glass wall squeegee-wipe & track cleaning",
      "E-waste-safe dust-brushing of displays & cable hubs",
      "Industrial HEPA air air scrubbing + heavy trash/recycling removal"
    ],
    category: "commercial"
  },
  {
    id: "biohazard-clean",
    title: "Specially Outfitted Biohazard Clean",
    shortDescription: "Licensed, certified, and compassionate handling of sanitization, trauma, mold, and biological resets.",
    description: "Our specially trained and fully outfitted professionals handle biological matter, extreme grime, mold mitigation, and advanced viral disinfection with complete discretion, clinical safety, and OSHA-compliant methods. Licensed, bonded, and double-insured for absolute security.",
    basePrice: 399,
    durationMinutes: 300,
    keywords: ["Desloge biohazard cleanup", "Farmington trauma cleaning", "St. Francois County sanitizing service", "Emergency cleanup MO"],
    localHeadings: [
      "OSHA-Compliant Biohazard & Disinfection Experts",
      "Discreet and Professional Sanitizing Resets for Sensitive Situations",
      "Clinical Grade Deodorization & Hazard Removal in St. Francois County"
    ],
    features: [
      "OSHA-compliant personal protective equipment (PPE) utilization",
      "Clinical-grade EPA-registered disinfectant and virucidal treatment",
      "Discreet, respectful, and highly skilled emergency Response technicians",
      "Advanced thermal fogging and HEPA carbon filtration air scrubbing",
      "Safe, regulated disposal of biological contaminants & contaminated materials",
      "Comprehensive verification reporting of sanitized and safe surfaces"
    ],
    category: "specialty"
  },
  {
    id: "post-construction-clean",
    title: "Premium Post-Construction Detail",
    shortDescription: "Advanced fine-dust elimination, paint speck scraping, and sticker removal after remodels or builds.",
    description: "Whether you just finished a kitchen remodel in Farmington or a new luxury build in Desloge, our post-construction cleaning crew uses static dust-trappers and floor scrubbers to completely eradicate fine drywall dust, plaster, caulking residue, adhesive stickers, and paint splatters.",
    basePrice: 349,
    durationMinutes: 240,
    keywords: ["Farmington post renovation clean", "Desloge new construction cleaning", "St. Francois County builders clean", "Park Hills remodel detailing"],
    localHeadings: [
      "Eradicate Stubborn Drywall Fine Dust & Fibers",
      "Deep Detailing of Hardwoods, Windows, and Newly Set Grout",
      "Transition from Construction site to Complete Move-in Comfort"
    ],
    features: [
      "Eradication of fine silica and drywall dust from high ledges and ceilings",
      "Thorough detail vacuuming of drawer tracks, hinges, and light boxes",
      "Window pane paint speck and plaster residue scraping (interior/exterior)",
      "Removal of protective temporary plastic wrap, labels, and adhesives",
      "Polishing of newly installed tiles, faucets, backsplashes, and cabinets",
      "Air scrubber deployment to eliminate paint, lacquer, and sealant odors"
    ],
    category: "specialty"
  },
  {
    id: "carpet-upholstery-clean",
    title: "Deep Carpet & Upholstery Cleaning",
    shortDescription: "Eco-friendly deep extraction steam washing for carpets, area rugs, sofas, and luxury fabrics.",
    description: "Let the Queen's maids restore the original fibers of your carpets and couches. Our professional steam extraction machine uses natural citrus soil-breakers and biological odor-eaters to float away grease, wine stains, mud, pet accidental soils, and heavy allergens without leaving crunchy residues.",
    basePrice: 159,
    durationMinutes: 150,
    keywords: ["Farmington steam carpet cleaning", "Desloge sofa shampoo wash", "St. Francois upholstery restoration", "Eco carpet washing Park Hills"],
    localHeadings: [
      "Deep Hot-Water Soil Extraction that Dries Fast",
      "Non-Toxic Allergen Dust Mite Elimination",
      "Revitalize Sofas, Sectionals, and Fine Area Rugs with Care"
    ],
    features: [
      "Pre-treatment spray of high-traffic channels with organic citrus solvents",
      "Deep fiber agitation to release compressed soils & pet dander",
      "High-pressure clean-water steam extraction flush & heavy moisture lift",
      "PH-correct rinse to prevent fibers from turning yellow or feeling crunchy",
      "Upholstery detailing of pillows, armrests, and cushions with fabric guards",
      "Pet urine and biological scent neutralizing enzymes applied"
    ],
    category: "specialty"
  },
  {
    id: "window-detail",
    title: "Squeegee Pro Window Detailing",
    shortDescription: "Ultra-clear glass washing including track scraping, screen brushing, and streak-free view restoration.",
    description: "Let the light stream into your St. Francois County home! We don't just spray and wipe; we perform manual squeegee detailing using pure descaled water. We scrape paint/bug specks, vacuum out tracks, hand-wipe frames, and scrub window screen grids back to clarity.",
    basePrice: 119,
    durationMinutes: 120,
    keywords: ["Desloge glass window cleaner", "Farmington track cleaning", "Window screen wash Park Hills", "Streak free house window service"],
    localHeadings: [
      "Spot-Free Pure Water Hand Squeegee Craftsmanship",
      "Deep Track Scraping & Screen Scrub Washing Included",
      "Crystal Clear Transom, Skylight, and Sliding Door Detailing"
    ],
    features: [
      "Purified non-streaking water solution application to lift hard water minerals",
      "Hand razor-scraping of tree sap, bug spots, and paint specks",
      "Precision brass-channel squeegee wipe for streak-free panoramic views",
      "Track vacuuming, detailing, and pressure wash clearing",
      "Wet scrubbing and air spray drying of durable insect screens",
      "Frame wiping and cobweb dusting for a perfectly clean border look"
    ],
    category: "specialty"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-5",
    author: "Carolyn Mouser",
    rating: 5,
    text: "These ladies do a great job & I would definitely recommend them to anyone.",
    location: "Google Review",
    serviceType: "Cleaning Service",
    date: "May 24, 2026",
    verified: true
  },
  {
    id: "rev-6",
    author: "Angela Akins",
    rating: 5,
    text: "Heather and Tiffany always show up and show up on time! They are nonjudgmental, accepting of our fur kids, and great at what they do!! So glad I found them!",
    location: "Google Review",
    serviceType: "Cleaning Service",
    date: "May 17, 2026",
    verified: true
  },
  {
    id: "rev-7",
    author: "Carrie Brouillette",
    rating: 4,
    text: "Always punctual and my house aways smells so fresh and clean when they are done.",
    location: "Google Review",
    serviceType: "Cleaning Service",
    date: "May 17, 2026",
    verified: true
  },
  {
    id: "rev-8",
    author: "Rebekah Santhuff",
    rating: 5,
    text: "They are always on time, extremely detailed, and my house always looks and smells amazing afterwards! Couldn’t recommend them enough.",
    location: "Google Review",
    serviceType: "Cleaning Service",
    date: "May 10, 2026",
    verified: true
  },
  {
    id: "rev-9",
    author: "Lana Johnson Miller",
    rating: 5,
    text: "Fantastic work this narrow focus. Very intense cleaning and  will help with extra that you may have.",
    location: "Google Review",
    serviceType: "Cleaning Service",
    date: "May 10, 2026",
    verified: true
  }
];

export const BEFORE_AFTER_GALLERY: BeforeAfterPair[] = [
  {
    id: "gl-1",
    title: "Gourmet Kitchen Burner Detailing",
    description: "Heavy stove burnt-on grease, carbon scaling, and stove dial smudges completely cleared using natural citrus solvents and fine micro-abrasive scrubs, leaving a high-shine chrome reflective finish.",
    beforeImg: "/the_queens_of_clean_kitchen_before.jpg", 
    afterImg: "/the_queens_of_clean_kitchen_after.jpg",
    category: "Kitchen Detail"
  },
  {
    id: "gl-2",
    title: "Ensuite Toilet Detail & Sanitization",
    description: "Stubborn hard water rings, severe porcelain scaling, and base grime completely removed using deep-penetrating professional descalers, restoring a bright white, fully sanitized finish.",
    beforeImg: "/the_queens_of_clean_bathroom_before.jpg",
    afterImg: "/the_queens_of_clean_bathroom_after.jpg",
    category: "Bathroom Detail"
  },
  {
    id: "gl-3",
    title: "Executive Conference Room Revival",
    description: "Post-summit clean including dust film removal from screens, pristine boardroom glass partition window polishing, carpet tracking steam extraction, and cedar leather desk conditioning.",
    beforeImg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    category: "Commercial Detail"
  }
];

export const COVERAGE_AREAS: CoverageArea[] = [
  { city: "Desloge", state: "MO", region: "St. Francois County • Lead Belt Hub", zipCodes: ["63601", "63636"], commercialFocus: true },
  { city: "Farmington", state: "MO", region: "St. Francois County • Medical District", zipCodes: ["63640"], commercialFocus: true },
  { city: "Potosi", state: "MO", region: "Washington County • Historic Seat", zipCodes: ["63664"], commercialFocus: false },
  { city: "Ironton", state: "MO", region: "Iron County • Arcadia Valley Hub", zipCodes: ["63650"], commercialFocus: false },
  { city: "Park Hills", state: "MO", region: "St. Francois County • Flat River Area", zipCodes: ["63601"], commercialFocus: true },
  { city: "Bonne Terre", state: "MO", region: "St. Francois County • Northern District", zipCodes: ["63628"], commercialFocus: false },
  { city: "Leadwood", state: "MO", region: "St. Francois County • West County Hub", zipCodes: ["63653"], commercialFocus: false },
  { city: "Caledonia", state: "MO", region: "Washington / Iron Border Area", zipCodes: ["63631"], commercialFocus: false }
];

export const FAQS = [
  {
    question: "Do you use eco-friendly and pet-safe products?",
    answer: "Absolutely! We exclusively use green-certified, plant-derived, biodegradable cleaning formulas, together with therapeutic aromatherapy oils. Our vacuums use dual-stage HEPA filters to capture 99.97% of dander, dust, and pollen, ensuring total respiratory comfort for infants, cats, dogs, and family members with allergies."
  },
  {
    question: "Do I need to be home for the cleaning?",
    answer: "No, most premium clients choose to provide a digital keypad lock code, lockbox combination, or coordinate key pick-up. Rest assured, all of our cleaning professionals are fully licensed, bonded, insured, and underwent strict background screens so your Missouri home sanctuary is in safe, trusted hands."
  },
  {
    question: "How are your cleaning services priced?",
    answer: "Our pricing is highly customized to each unique property because we believe every home has specific layout, footprint, and maintenance requirements. By sharing your property size, room counts, and routine cleaning needs via our Quote request, we coordinate with you to propose a precise, transparent flat-rate amount configured exactly for your job."
  },
  {
    question: "Which counties and cities in Missouri do you service?",
    answer: "We proudly service St. Francois County, Washington County, and Iron County Missouri! We are also completely open to traveling further outside our standard service region depending on the service scope or job requirements (e.g., custom estate cleanups, larger commercial projects, or deep resets). For projects outside our main counties, please contact us directly."
  }
];
