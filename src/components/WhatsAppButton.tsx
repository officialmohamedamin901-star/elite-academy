import React from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const message = encodeURIComponent(
    `Hello Elite Integrated Academy Admissions! I am interested in enrolling my child at your school in Wajir. Please send me admission details.`
  );
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl flex items-center space-x-2 border-2 border-white/20 transition-all duration-300 hover:scale-105 group cursor-pointer"
      title="Chat with Admissions on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 animate-bounce" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-semibold tracking-wide pr-1">
        Chat with Admissions
      </span>
    </a>
  );
};
