import React from 'react';
import { BusinessConfig } from '../types';
import { getTelLink, getWhatsAppLink } from '../config/business';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

interface MobileActionBarProps {
  config: BusinessConfig;
  onBookClick: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ config, onBookClick }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 p-2.5 px-3 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={getTelLink(config.phone)}
          className="flex flex-col items-center justify-center py-2 px-1 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-xl border border-emerald-500/30 text-xs font-semibold transition-all active:scale-95"
        >
          <Phone className="w-5 h-5 mb-0.5" />
          <span>Call</span>
        </a>

        <a
          href={getWhatsAppLink(config.whatsappNumber, 'Hello KS Power, I want to book an AC service.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 bg-green-600/20 text-green-400 hover:bg-green-600/30 rounded-xl border border-green-500/30 text-xs font-semibold transition-all active:scale-95"
        >
          <MessageSquare className="w-5 h-5 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={onBookClick}
          className="flex flex-col items-center justify-center py-2 px-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:brightness-110 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
};
