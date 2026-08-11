import React from 'react';
import { COMMON_AC_BRANDS } from '../data/acData';
import { ShieldCheck, Check } from 'lucide-react';

export const BrandsSection: React.FC = () => {
  return (
    <section id="brands" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-cyan-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-cyan-400/20 inline-block mb-3">
            Compatibility Support
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            Multi-Brand AC Service Expertise
          </h2>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800 rounded-full border border-slate-700 text-xs font-medium text-slate-300">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Service support for compatible models across all leading brands</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {COMMON_AC_BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-2xl p-5 text-center transition-all hover:border-cyan-400/50 shadow-lg group"
            >
              <div className="text-xl sm:text-2xl font-black text-white font-mono tracking-wider group-hover:text-cyan-400 transition-colors mb-1">
                {brand.logoText}
              </div>
              <div className="text-[11px] text-slate-400 font-medium mb-3">
                {brand.supportedModels}
              </div>
              <div className="flex flex-wrap justify-center gap-1">
                {brand.popularServices.map((s, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700"
                  >
                    <Check className="w-2.5 h-2.5 text-cyan-400" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
