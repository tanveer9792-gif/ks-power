import React from 'react';
import { BusinessConfig } from '../types';
import {
  ShieldCheck,
  Zap,
  Clock,
  Award,
  Wrench,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

interface WhyChooseUsProps {
  config: BusinessConfig;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ config }) => {
  const points = [
    {
      title: 'Experienced Technician',
      desc: 'Skilled in Inverter PCB micro-circuitry, copper pipe brazing, and multi-refrigerant systems.',
      icon: ShieldCheck,
    },
    {
      title: 'Transparent Pricing',
      desc: 'Clear rate cards with zero hidden fee surprises. Written estimate provided before starting.',
      icon: CheckCircle2,
    },
    {
      title: 'Fast Response Arrival',
      desc: `Prompt technician dispatch across ${config.serviceArea}.`,
      icon: Clock,
    },
    {
      title: 'Quality Parts & Genuine Gas',
      desc: 'Only high-grade copper piping, heavy-duty run capacitors, and original R32/R410A gases used.',
      icon: Award,
    },
    {
      title: 'Professional Diagnosis',
      desc: 'Digital manifold gauge & amp meter testing to fix root causes rather than temporary patches.',
      icon: Wrench,
    },
    {
      title: 'Customer Support',
      desc: 'Dedicated WhatsApp and direct phone line for scheduling, queries, and post-service assistance.',
      icon: Headphones,
    },
  ];

  return (
    <section className="py-16 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            The KS Power Service Promise
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Professional air conditioner repair and maintenance delivered with technical precision and total customer transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 hover:border-blue-500/40 transition-all shadow-xl group"
              >
                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20 w-fit mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{pt.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{pt.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
