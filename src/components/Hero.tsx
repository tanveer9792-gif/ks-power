import React from 'react';
import logoImg from '../assets/images/ks_power_logo_1786453010134.jpg';
import { BusinessConfig } from '../types';
import { getTelLink, getWhatsAppLink } from '../config/business';
import {
  Calendar,
  Phone,
  MessageSquare,
  ShieldCheck,
  Zap,
  Clock,
  CheckCircle2,
  Award,
} from 'lucide-react';

interface HeroProps {
  config: BusinessConfig;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onBookClick }) => {
  const trustPoints = [
    { label: 'Experienced Technician', icon: ShieldCheck },
    { label: 'Fast Service Response', icon: Clock },
    { label: 'Transparent Pricing', icon: CheckCircle2 },
    { label: 'Quality Work & Parts', icon: Award },
  ];

  return (
    <section id="hero" className="relative bg-[#020617] text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
      {/* Background Subtle Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/40 via-[#020617] to-[#020617] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5 fill-blue-400" />
              <span>{config.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight font-display text-white">
              Fast, Reliable <br/><span className="text-blue-500">AC Service & Repair</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Expert solutions for Split, Inverter, and Central AC systems. Certified technicians providing rapid local response, transparent pricing, and genuine spare parts.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Service</span>
              </button>

              <a
                href={getTelLink(config.phone)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0F172A] hover:bg-slate-800 text-slate-100 font-semibold text-sm rounded-xl border border-slate-800 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppLink(config.whatsappNumber, 'Hello KS Power, I want to inquire about AC service.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600/10 hover:bg-green-600/20 text-green-300 font-semibold text-sm rounded-xl border border-green-500/20 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-green-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {trustPoints.map((tp, i) => {
                const Icon = tp.icon;
                return (
                  <div key={i} className="flex items-center gap-2.5 bg-[#0F172A] border border-slate-800 p-3 rounded-xl">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200 leading-tight">
                      {tp.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-[#0F172A] group">
              <img
                src="/src/assets/images/ac_technician_hero_1786451632525.jpg"
                alt="KS Power AC Technician servicing air conditioner"
                className="w-full h-[380px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent pointer-events-none" />

              {/* Brand Emblem Top-Right */}
              <div className="absolute top-4 right-4 bg-[#0B1120]/90 backdrop-blur-md p-2 rounded-2xl border border-slate-700 shadow-xl flex items-center gap-2.5">
                <img
                  src={logoImg}
                  alt="KS Power Icon"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-xl object-cover"
                />
                <span className="text-xs font-black text-white font-display tracking-wide uppercase pr-1">
                  KS <span className="text-blue-400">POWER</span>
                </span>
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0F172A]/90 backdrop-blur-md p-4 rounded-xl border border-slate-800 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Service Coverage</div>
                  <div className="text-sm font-bold text-white">{config.serviceArea}</div>
                </div>
                <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-xs font-bold uppercase">
                  Active Techs Online
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
