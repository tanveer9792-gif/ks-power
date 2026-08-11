import React from 'react';
import { Calendar, PhoneCall, SearchCheck, CheckCircle2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Book Service',
      desc: 'Submit your request online or via WhatsApp with your preferred date and time slot.',
      icon: Calendar,
    },
    {
      num: '02',
      title: 'Technician Confirmation',
      desc: 'Our technician calls you to confirm address details and arrival schedule.',
      icon: PhoneCall,
    },
    {
      num: '03',
      title: 'Inspection & Diagnosis',
      desc: 'On-site digital testing of electrical current, gas pressure, and component health.',
      icon: SearchCheck,
    },
    {
      num: '04',
      title: 'Repair & Service',
      desc: 'Work executed cleanly with genuine spare parts, followed by cooling performance verification.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-16 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            How Service Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Seamless booking to completed cooling in four straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black font-mono text-slate-700">{s.num}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
