import React from "react";
import { Phone } from "lucide-react";
import { LOCALITY_INFO } from "../data";

export default function StickyCallButton() {
  return (
    <a
      href={`tel:${LOCALITY_INFO.phone.replace(/\D/g, "")}`}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-emerald-custom-600 text-white shadow-xl hover:bg-emerald-custom-700 hover:scale-105 transition-all duration-300 md:hidden animate-bounce-slow"
      aria-label="Call Us"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
