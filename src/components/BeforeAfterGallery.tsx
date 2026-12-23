import React, { useState, useRef, useEffect } from "react";
import { Sliders, Camera, HelpCircle, CheckCircle } from "lucide-react";
import { BEFORE_AFTER_GALLERY } from "../data";

export default function BeforeAfterGallery() {
  const [activeTab, setActiveTab] = useState<string>("gl-1");
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 - 100
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedItem = BEFORE_AFTER_GALLERY.find((item) => item.id === activeTab) || BEFORE_AFTER_GALLERY[0];

  // Handle manual coordinate dragging or mouse movements for premium desktop cursor tracking
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    // If clicking and moving or just dragging
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="bg-stone-50 py-14 sm:py-20 lg:py-24" id="gallery">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="gallery-container">
        
        {/* Gallery Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-14" id="gallery-intro">
          <span className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase block" id="gallery-badge">
            Unretouched Proof of Performance
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl" id="gallery-title">
            Visual Proof: Drag to Reveal Our Magic
          </h2>
          <p className="font-sans text-neutral-600 text-sm sm:text-base" id="gallery-subtext">
            Slide the interactive divider on the photos below to inspect our premium stain-lifting restoration, carbon build-up removal, and detail polishing.
          </p>
        </div>

        {/* Tab List to toggle specific before/after categories */}
        <div className="flex justify-center flex-wrap gap-2 mb-8" id="gallery-toggle-bar">
          {BEFORE_AFTER_GALLERY.map((pair) => (
            <button
              key={pair.id}
              onClick={() => {
                setActiveTab(pair.id);
                setSliderPosition(50); // Reset to center
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-300 border cursor-pointer ${
                activeTab === pair.id
                  ? "bg-brand-purple-600 border-brand-purple-600 text-white shadow-sm"
                  : "bg-white border-stone-200 text-neutral-600 hover:bg-brand-purple-50 hover:border-brand-purple-300"
              }`}
              id={`gallery-btn-${pair.id}`}
            >
              {pair.category}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Slider Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center" id="gallery-interactive-layout">
          
          {/* Left Side: Short Description of the Specific Job */}
          <div className="lg:col-span-4 space-y-6" id="gallery-desc-panel">
            <span className="text-[10px] font-bold text-gold-600 tracking-wider uppercase bg-gold-100/60 px-2.5 py-1 rounded-full">
              Pristine Restoration Case Study
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-900" id="gallery-selected-title">
              {selectedItem.title}
            </h3>
            <p className="font-sans text-sm text-neutral-600 leading-relaxed" id="gallery-selected-desc">
              {selectedItem.description}
            </p>

            <div className="space-y-3.5 border-t border-stone-200/80 pt-6" id="gallery-indicators">
              <div className="flex items-center space-x-2.5 text-xs text-stone-700" id="ind-left">
                <span className="h-2 w-2 rounded-full bg-neutral-400" />
                <span><strong className="text-neutral-900">Left Side:</strong> Dust accumulation, water stains, and grease film</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs text-stone-700" id="ind-right">
                <span className="h-2 w-2 rounded-full bg-gold-500" />
                <span><strong className="text-neutral-900">Right Side:</strong> Purified sanitization, vacuumed grain, and glass clarity</span>
              </div>
            </div>

            {/* Micro-Instruction for mobile friendliness */}
            <div className="rounded-xl bg-gold-50/60 p-4 border border-gold-200/30 text-xs text-gold-800" id="gallery-tip">
              <p className="flex items-center gap-2 font-medium">
                <Sliders className="h-4 w-4 shrink-0 text-gold-500" />
                <span>Swipe left/right or tap anywhere on the photo to compare states.</span>
              </p>
            </div>
          </div>

          {/* Right Side: The Slider Widget */}
          <div className="lg:col-span-8" id="gallery-slider-side">
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onClick={(e) => handleMove(e.clientX)}
              className="relative aspect-16/10 w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-xl select-none cursor-ew-resize border border-stone-200/50"
              id="before-after-interaction-viewport"
            >
              
              {/* BEFORE IMAGE (Full frame bottom) with clever gloomy filters representing dirt/wear */}
              <div className="absolute inset-0 w-full h-full" id="before-img-frame">
                <img 
                  src={selectedItem.beforeImg} 
                  alt="Surface before professional cleaning" 
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                  id="before-image"
                />
                <div className="absolute top-4 left-4 bg-zinc-900/60 text-white font-sans text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full backdrop-blur-xs">
                  Before (Stained)
                </div>
              </div>

              {/* AFTER IMAGE (Clipped overlay frame on top) - ultra vibrant, sharp, high satisfaction */}
              <div 
                className="absolute inset-0 h-full overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
                id="after-img-clipped-frame"
              >
                <img 
                  src={selectedItem.afterImg} 
                  alt="Sparkling deep clean - fully completed restoration" 
                  className="absolute inset-0 w-full h-full object-cover max-w-none select-none"
                  style={{ 
                    width: containerRef.current ? `${containerRef.current.getBoundingClientRect().width}px` : "100%",
                    height: containerRef.current ? `${containerRef.current.getBoundingClientRect().height}px` : "100%",
                  }}
                  referrerPolicy="no-referrer"
                  id="after-image"
                />
                <div className="absolute top-4 right-4 bg-emerald-custom-600/95 text-white font-sans text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md">
                  After (Pristine)
                </div>
              </div>

              {/* SLIDER HANDLER PIN LINE (Positioned exactly on the boundary) */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
                id="slider-divider-line"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md border-2 border-gold-500 scale-100 hover:scale-110 transition-transform">
                  <Sliders className="h-4 w-4 text-gold-600" />
                </div>
              </div>

              {/* Real Input Range overlay for seamless touch access */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                aria-label="Before and after comparison slider"
                id="slider-range-control"
              />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
