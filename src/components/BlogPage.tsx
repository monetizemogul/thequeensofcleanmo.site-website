import React from "react";
import { BookOpenText, Sparkles, CalendarDays } from "lucide-react";

interface BlogPost {
  title: string;
  excerpt: string;
  keywords: string[];
}

export default function BlogPage() {
  const posts: BlogPost[] = [
    {
      title: "5 Proven Benefits of Professional Residential Cleaning",
      excerpt: "Why are more families in Farmington and Desloge switching to professional services? Discover how a spotless home improves health, reduces stress, and saves you precious time.",
      keywords: ["professional home cleaning Farmington MO", "benefits of cleaning service", "housekeeping St. Francois County"]
    },
    {
      title: "Seasonal Organizing Tips for Every Missouri Home",
      excerpt: "Tackle the clutter before it takes over. From seasonal closet rotations to efficient garage organization, our simple tips help you maintain a serene home environment.",
      keywords: ["home organization tips Desloge", "decluttering help Missouri", "seasonal house maintenance"]
    },
    {
      title: "The Power of Non-Toxic Cleaning: Why It Matters",
      excerpt: "Your home should be your sanctuary. Learn why we prioritize plant-based, biodegradable cleaning formulas for the safety of your family, pets, and the local ecosystem.",
      keywords: ["non-toxic cleaning St. Francois County", "green cleaning", "safe home sanitizing"]
    },
    {
      title: "The Ultimate Move-Out Cleaning Checklist",
      excerpt: "Preparing to list your home or move out? Avoid security deposit headaches with our expert tips on deep cleaning every corner, appliance, and fixture.",
      keywords: ["security deposit cleaning tips Park Hills", "move out cleaning checklist", "rental turnover cleaning"]
    },
    {
      title: "Maintaining a Pristine Home with a Busy Schedule",
      excerpt: "Managing work, kids, and social life is tough. Learn how to keep your home comfortable and tidy between professional visits with our 15-minute daily maintenance plan.",
      keywords: ["busy family cleaning maintenance", "recurring maid service MO", "daily cleaning tips"]
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-12 md:py-20" id="blog-page">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 border border-brand-purple-100 px-3 py-1 text-xs font-bold text-brand-purple-700 uppercase tracking-wide">
            <BookOpenText className="h-3.5 w-3.5 text-gold-500" />
            <span>The Queen's Insights</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
            Home Sanctuary Blog
          </h1>
          <p className="font-sans text-stone-600 text-lg leading-relaxed max-w-2xl mx-auto">
            Practical tips for organizing, simplifying, and maintaining a sparkling clean Missouri home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-white border border-stone-200/60 rounded-3xl p-6 shadow-xs flex flex-col hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-2xl bg-brand-purple-50 flex items-center justify-center text-brand-purple-600 mb-6">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-3">{post.title}</h3>
              <p className="font-sans text-stone-600 text-sm leading-relaxed mb-6 flex-grow">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-100">
                {post.keywords.map((kw, i) => (
                  <span key={i} className="text-[9px] font-mono font-bold text-stone-400 bg-stone-100 px-2 py-1 rounded-md uppercase">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
