import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../data/acData';
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export const BeforeAfterShowcase: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState(BEFORE_AFTER_CASES[0].id);

  const currentCase = BEFORE_AFTER_CASES.find((c) => c.id === selectedCase) || BEFORE_AFTER_CASES[0];

  return (
    <section className="py-16 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Quality Work Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            Service Results & Work Quality
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            See the difference high-pressure foam jet cleaning and expert servicing makes for your AC unit.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {BEFORE_AFTER_CASES.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedCase(item.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCase === item.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-[#0F172A] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {item.category}
            </button>
          ))}
        </div>

        {/* Before / After Grid */}
        <div className="bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h3 className="text-xl font-bold text-white text-center mb-6">{currentCase.title}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="space-y-3 bg-slate-900 p-4 rounded-2xl border border-red-500/30">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold rounded-lg uppercase">
                  BEFORE Service
                </span>
              </div>
              <div className="relative h-56 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={currentCase.beforeImage}
                  alt="Before AC Service"
                  className="w-full h-full object-cover grayscale brightness-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{currentCase.beforeDesc}</p>
            </div>

            {/* After */}
            <div className="space-y-3 bg-slate-900 p-4 rounded-2xl border border-emerald-500/30">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-lg uppercase">
                  AFTER Service
                </span>
              </div>
              <div className="relative h-56 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={currentCase.afterImage}
                  alt="After AC Service"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{currentCase.afterDesc}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
