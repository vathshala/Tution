import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FloatingEnquiryProps {
  onOpenEnquiry: () => void;
}

export const FloatingEnquiry: React.FC<FloatingEnquiryProps> = ({ onOpenEnquiry }) => {
  const whatsappUrl = buildWhatsAppUrl();

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Adams Tuitions on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-emerald-500 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpenEnquiry}
      aria-label="Open quick admission enquiry"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-4 py-3 text-sm font-semibold text-[#172554] shadow-accent transition-all hover:bg-[#D97706] hover:text-white hover:scale-105 cursor-pointer"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Quick Enquiry</span>
    </button>
  );
};
