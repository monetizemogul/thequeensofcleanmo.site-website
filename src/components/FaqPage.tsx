import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquareDot, DollarSign, ShieldQuestion, HelpCircleIcon } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: "booking" | "safety" | "travel" | "policies";
}

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "booking" | "safety" | "travel" | "policies">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      category: "booking",
      question: "How does your transparent pricing model work?",
      answer: "We believe in direct, upfront honesty! Our booking system evaluates your home's parameters (approximate square footage, number of bedroom chambers, bathrooms) and selected routine frequency (weekly, bi-weekly, monthly) to render an immediate, custom, flat-rate quote. There are zero hidden fees, travel surcharges, or mysterious fuel offsets. The fee we display is exactly what gets billed."
    },
    {
      category: "policies",
      question: "What is your satisfaction guarantee policy?",
      answer: "We stand entirely under the crown of perfection! If any corner, board, or window frame in our designated sweep falls short of your standards, notify our desk within 24 hours of completion. We will deploy our elite specialists on a priority dispatch to scrub and perfect those spots back to mirror clarity, completely free of charge. Your absolute contentment is our highest decree."
    },
    {
      category: "safety",
      question: "Are your eco-cleaning agents safe for toddlers and family pets?",
      answer: "Absolutely! We strictly forbid standard synthetic high-fuming solvents, artificial bleach, or heavy-acid formulas. Our fleet utilizes certified plant-based and biodegradable detergents made of rosemary, lavender extracts, citrus acids, and pure tea tree antiseptics. They carry excellent virus-disinfecting power while remaining 100% hazard-free and mild around curious pets, toddlers, and individuals suffering from respiratory allergies."
    },
    {
      category: "booking",
      question: "What preparation instructions should I follow before the queens arrive?",
      answer: "To ensure we utilize our time on meticulous baseboard-to-ceiling sanitization, we kindly request clients secure loose objects, small trinkets, clothing piles, and highly sensitive business papers before our arrival. This allows our maids to concentrate on raw scrubbing, detail dusting, and deep sanitization instead of organizing personal clutter."
    },
    {
      category: "safety",
      question: "Are your Clean Queens fully insured and background checked?",
      answer: "Security and peace of mind are non-negotiable. Every team member undergoes a rigorous background examination, reference analysis, and character evaluation. Additionally, we carry double-insurance policies (full general commercial liability up to $2,000,000) and comprehensive employee bonding. Your family, property, and heirlooms are in the safest, most professional hands."
    },
    {
      category: "travel",
      question: "What are your traveling boundaries and long-distance options?",
      answer: "Our standard flat-rate dispatch territory surrounds St. Francois, Washington, and Iron counties in Missouri (including Desloge, Farmington, Potosi, Ironton, Bonne Terre, Park Hills, and Caledonia). However, we are fully equipped and happy to travel further outside our standard county lines depending entirely on the custom scope or scale of the job (such as massive estate deep resets, boutique commercial spaces, or new development hand-overs). Call our desk directly to arrange custom long-range schedules."
    },
    {
      category: "policies",
      question: "What is your scheduling cancellation or rescheduling policy?",
      answer: "We plan our dispatch paths meticulously to respect our workers' schedules. If you need to skip, pause, or reschedule an upcoming sweep, we request at least a 24-hour advance warning. Cancellations within less than 24 hours of the scheduled time slot may incur a flat late-notice fee to compensate our crew for lost dispatch hours."
    },
    {
      category: "booking",
      question: "Do I have to be present inside the home during the cleaning?",
      answer: "No, most premium clients prefer to go about their workday, complete grocery errands, or spend time with family while we restore their home. You hook up a lockbox key code, leave a key with the desk, or authorize garage entries. Your home will be kept strictly secured, and we lock up tightly behind our exit."
    },
    {
      category: "safety",
      question: "What filtration equipment do your team members use?",
      answer: "To ensure absolute indoor air purity, we equip our staff with modern medical-grade multi-tier HEPA filtration backpack vacuums. Rather than recirculating fine airborne allergens like pet dander, mold spores, and micro-dust into your workspace or bedroom airflow, our filtration captures 99.97% of fine particulates down to 0.3 microns, scrubbing the ambient atmosphere completely pure."
    }
  ];

  const filteredFaqs = activeCategory === "all" 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "booking", label: "Rates & Booking" },
    { id: "safety", label: "Purity & Human Safety" },
    { id: "travel", label: "Travel Boundaries" },
    { id: "policies", label: "Guarantees & Policies" }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  React.useEffect(() => {
    const scriptId = "faq-jsonld-schema";
    let existingScript = document.getElementById(scriptId);

    if (existingScript) {
      existingScript.innerHTML = JSON.stringify(faqSchema);
    } else {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.innerHTML = JSON.stringify(faqSchema);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById(scriptId);
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <div className="bg-stone-50 min-h-screen py-12 md:py-20" id="faqs-page">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-12 space-y-4" id="faq-header">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 border border-brand-purple-100 px-3 py-1 text-xs font-bold text-brand-purple-700 uppercase tracking-wide">
            <ShieldQuestion className="h-3.5 w-3.5 text-gold-500" />
            <span>Got Questions? We Have Rules!</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
            Frequently Cleaned Questions
          </h1>
          <p className="font-sans text-stone-600 text-base leading-relaxed max-w-2xl mx-auto">
            Find immediate answers regarding pricing transparency, green plant formulas, pet guidelines, travel borders, and our royal satisfaction pledge.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10" id="faq-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setOpenIndex(null);
              }}
              className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-brand-purple-600 text-white shadow-xs"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
              }`}
              id={`faq-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion Lists */}
        <div className="space-y-4 bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-8 shadow-xs" id="faq-list-card">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`border-b border-stone-100 pb-4 last:border-b-0 last:pb-0 transition-all ${
                    isOpen ? "pt-2" : ""
                  }`}
                  id={`faq-item-container-${index}`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left py-3 cursor-pointer group"
                    id={`faq-btn-${index}`}
                  >
                    <span className="font-display text-sm sm:text-base font-extrabold text-neutral-900 group-hover:text-brand-purple-600 transition-colors pr-4">
                      {faq.question}
                    </span>
                    <span className="shrink-0 h-7 w-7 rounded-full bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-500 group-hover:text-brand-purple-600 group-hover:bg-brand-purple-50 transition-all shadow-2xs">
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div 
                      className="mt-2 text-stone-600 font-sans text-xs sm:text-sm leading-relaxed pl-1 pb-2 border-l-2 border-gold-300 ml-1 transition-all"
                      id={`faq-answer-block-${index}`}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10" id="faq-empty">
              <p className="text-stone-400 font-sans text-sm">No questions matched is category.</p>
            </div>
          )}
        </div>

        {/* Support CTA Callout */}
        <div className="mt-12 bg-gold-50 border border-gold-200/60 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6" id="faq-help-callout">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-10 w-10 shrink-0 bg-gold-100 rounded-full flex items-center justify-center text-gold-600">
              <MessageSquareDot className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-neutral-900">Still have custom questions?</h4>
              <p className="font-sans text-stone-500 text-xs mt-0.5">Our helpful customer support kings are always ready to help!</p>
            </div>
          </div>
          <button
            onClick={() => {
              window.location.hash = "#contact";
            }}
            className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 transition-colors font-sans text-xs font-semibold tracking-wider text-white uppercase"
          >
            Ask Us Directly
          </button>
        </div>

      </div>
    </div>
  );
}
