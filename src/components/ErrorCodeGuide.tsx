import React, { useState } from 'react';
import { ErrorCodeInfo } from '../types';
import { AC_ERROR_CODES } from '../data/acData';
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  HelpCircle,
  PhoneCall,
} from 'lucide-react';

interface ErrorCodeGuideProps {
  onContactTech: (codeDetails: string) => void;
}

export const ErrorCodeGuide: React.FC<ErrorCodeGuideProps> = ({ onContactTech }) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [searchCode, setSearchCode] = useState<string>('');

  const brands = ['All', 'LG', 'Daikin', 'Samsung', 'Voltas', 'Blue Star', 'Carrier', 'Hitachi'];

  const filteredCodes = AC_ERROR_CODES.filter((item) => {
    const matchesBrand = selectedBrand === 'All' || item.brand === selectedBrand;
    const matchesCode =
      item.code.toLowerCase().includes(searchCode.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchCode.toLowerCase());
    return matchesBrand && matchesCode;
  });

  return (
    <section id="error-codes" className="py-16 lg:py-24 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Diagnostic Reference
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            AC Error Code Guide
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Select your AC brand and error code to understand display fault codes and quick resolution steps.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#0F172A] p-3 rounded-2xl border border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedBrand === b
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#1E293B] text-slate-300 hover:text-white'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search error code (e.g. CH05, E1)..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>
        </div>

        {/* Error Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCodes.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl hover:border-blue-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold rounded-lg uppercase">
                    {item.brand}
                  </span>
                  <span className="text-xl font-black font-mono text-blue-400 bg-[#020617] px-3 py-1 rounded-xl border border-slate-800">
                    Code: {item.code}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">{item.meaning}</h3>

                <div className="space-y-3 pt-2">
                  <div className="bg-[#020617] p-3 rounded-xl border border-slate-800">
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                      Basic User Checks:
                    </span>
                    <ul className="space-y-1">
                      {item.basicChecks.map((check, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#020617] p-3 rounded-xl border border-slate-800">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                      Technician Solution Required:
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.solution}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onContactTech(`Error Code ${item.code} (${item.brand})`)}
                className="w-full py-2.5 bg-[#1E293B] hover:bg-slate-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5 text-blue-400" />
                <span>Book Technician for Error {item.code}</span>
              </button>
            </div>
          ))}
        </div>

        {filteredCodes.length === 0 && (
          <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-700 space-y-4">
            <HelpCircle className="w-12 h-12 text-slate-500 mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-white">Error code not found in current database</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">
                Our technicians handle all error codes across inverter and non-inverter models.
              </p>
            </div>
            <button
              onClick={() => onContactTech('Unlisted AC Error Code')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Ask KS Power Technician</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
