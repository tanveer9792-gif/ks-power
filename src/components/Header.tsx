import React, { useState } from 'react';
import logoImg from '../assets/images/ks_power_logo_1786453010134.jpg';
import { BusinessConfig } from '../types';
import { getTelLink, getWhatsAppLink } from '../config/business';
import {
  Snowflake,
  Zap,
  Phone,
  MessageSquare,
  Sun,
  Moon,
  Menu,
  X,
  ShieldAlert,
  Calendar,
} from 'lucide-react';

interface HeaderProps {
  config: BusinessConfig;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenAdmin: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  theme,
  onToggleTheme,
  onOpenAdmin,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', section: 'hero' },
    { label: 'Services', section: 'services' },
    { label: 'AC Solutions', section: 'solutions' },
    { label: 'Tools', section: 'tools' },
    { label: 'Brands', section: 'brands' },
    { label: 'Reviews', section: 'reviews' },
    { label: 'About & Contact', section: 'contact' },
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="relative w-11 h-11 rounded-xl p-0.5 bg-gradient-to-tr from-blue-600 via-amber-400 to-blue-400 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src={logoImg}
                alt="KS Power Icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-display uppercase">
                  KS <span className="text-blue-400">POWER</span>
                </span>
              </div>
              <span className="text-[10px] uppercase font-semibold text-blue-400 tracking-widest block -mt-1">
                Technical Excellence
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => handleLinkClick(link.section)}
                className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors py-1 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={getTelLink(config.phone)}
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800"
              title="Call Technician"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
            </a>

            <a
              href={getWhatsAppLink(config.whatsappNumber, 'Hello KS Power, I want to inquire about AC service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800"
              title="WhatsApp Chat"
            >
              <MessageSquare className="w-4 h-4 text-green-400" />
            </a>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800 cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-300" />}
            </button>

            {/* Admin Dashboard */}
            <button
              onClick={onOpenAdmin}
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition-colors border border-slate-800 cursor-pointer"
              title="Admin Panel"
            >
              <ShieldAlert className="w-4 h-4 text-slate-400 hover:text-amber-400" />
            </button>

            {/* Primary Book CTA */}
            <button
              onClick={() => handleLinkClick('booking')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Service</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-slate-800 text-slate-300"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-300" />}
            </button>

            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-lg bg-slate-800 text-slate-400"
            >
              <ShieldAlert className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 mb-4">
            <a
              href={getTelLink(config.phone)}
              className="flex items-center justify-center gap-2 p-3 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30 text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={getWhatsAppLink(config.whatsappNumber, 'Hello KS Power, I want to book an AC service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-green-600/20 text-green-400 rounded-xl border border-green-500/30 text-sm font-semibold"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => handleLinkClick(link.section)}
                className="w-full text-left px-4 py-3 rounded-xl text-slate-200 hover:bg-slate-800 font-medium text-base transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleLinkClick('booking')}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 text-base"
          >
            <Calendar className="w-5 h-5" />
            <span>Book AC Service Now</span>
          </button>
        </div>
      )}
    </header>
  );
};
