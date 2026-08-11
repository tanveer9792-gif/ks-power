import React from 'react';
import logoImg from '../assets/images/ks_power_logo_1786453010134.jpg';
import { BusinessConfig } from '../types';
import { getTelLink, getWhatsAppLink } from '../config/business';
import {
  Snowflake,
  Zap,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  ShieldAlert,
} from 'lucide-react';

interface FooterProps {
  config: BusinessConfig;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onNavigate, onOpenAdmin }) => {
  return (
    <footer className="bg-[#020617] text-slate-400 text-xs border-t border-slate-800 pb-20 lg:pb-12 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl p-0.5 bg-gradient-to-tr from-blue-600 via-amber-400 to-blue-400 overflow-hidden shrink-0">
                <img
                  src={logoImg}
                  alt="KS Power Icon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-[9px]"
                />
              </div>
              <span className="text-xl font-black text-white font-display">
                KS <span className="text-blue-500">POWER</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {config.tagline}. Certified technicians providing air conditioner installation, servicing, gas leak repairs, and PCB electronics.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={getTelLink(config.phone)}
                className="p-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
              </a>
              <a
                href={getWhatsAppLink(config.whatsappNumber, 'Hello KS Power')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
              >
                <MessageSquare className="w-4 h-4 text-green-400" />
              </a>
              <button
                onClick={onOpenAdmin}
                className="p-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-400 hover:text-amber-400 border border-slate-800 cursor-pointer"
                title="Admin Login"
              >
                <ShieldAlert className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'Services List', id: 'services' },
                { label: 'Book Appointment', id: 'booking' },
                { label: 'AC Diagnosis Tool', id: 'diagnosis' },
                { label: 'Service Calculator', id: 'calculator' },
                { label: 'Technician Tools', id: 'tools' },
                { label: 'Error Code Guide', id: 'error-codes' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Split & Window AC Installation</li>
              <li>AC High-Pressure Deep Wash</li>
              <li>Refrigerant R32 / R410A Gas Refill</li>
              <li>Copper Pipe Brazing & Leak Fix</li>
              <li>Inverter AC PCB Circuit Repair</li>
              <li>Annual Preventive Maintenance</li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Service Support</h4>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{config.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={getTelLink(config.phone)} className="hover:text-white font-mono">{config.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{config.email}</span>
              </p>
              <p className="text-[11px] text-slate-500 pt-1">
                Hours: {config.workingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-2">
          <p>© {new Date().getFullYear()} {config.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Local Business SEO Compliant</span>
            <span>•</span>
            <button onClick={onOpenAdmin} className="hover:text-slate-300 cursor-pointer">Admin Access</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
