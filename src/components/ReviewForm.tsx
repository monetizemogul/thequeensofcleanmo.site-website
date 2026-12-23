import React, { useState } from "react";
import { Star, MessageSquare } from "lucide-react";

export default function ReviewForm() {
  const [rating, setRating] = useState<number>(5);
  const [name, setName] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    console.log("Review submitted:", { name, rating, text });
    setSubmitted(true);
  };

  return (
    <div className="bg-stone-50 border border-stone-200/60 rounded-3xl p-8 mt-12" id="review-form-container">
      {submitted ? (
        <div className="text-center space-y-2">
          <h3 className="font-display text-xl font-bold text-neutral-900">Thank you for your review!</h3>
          <p className="font-sans text-stone-600 text-sm">We appreciate your feedback.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="font-display text-xl font-bold text-neutral-900">Leave a Review</h3>
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1">Your Name *</label>
            <input 
              type="text" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 px-4 text-sm focus:border-brand-purple-500 transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1">Rating *</label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl ${rating >= star ? "text-yellow-400" : "text-stone-300"}`}
                >
                  <Star className={`h-6 w-6 ${rating >= star ? "fill-yellow-400" : ""}`} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1">Your Feedback *</label>
            <textarea 
              required 
              value={text} 
              onChange={(e) => setText(e.target.value)}
              rows={4}
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 px-4 text-sm focus:border-brand-purple-500 transition-all outline-none"
            />
          </div>
          <button 
            type="submit" 
            className="w-full py-3 rounded-xl bg-neutral-900 text-white font-bold text-sm uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
}
