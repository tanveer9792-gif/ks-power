import React, { useState } from 'react';
import { ACType, BusinessConfig } from '../types';
import { getWhatsAppLink } from '../config/business';
import {
  Calculator,
  Plus,
  Minus,
  CheckSquare,
  Square,
  MessageSquare,
  Calendar,
  Info,
} from 'lucide-react';

interface CalculatorSectionProps {
  config: BusinessConfig;
  onRequestQuote: (serviceTitle: string, estimatedCost: number) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ config, onRequestQuote }) => {
  const [acType, setAcType] = useState<ACType>('Split AC');
  const [serviceKey, setServiceKey] = useState<string>('ac-general-service');
  const [quantity, setQuantity] = useState<number>(1);

  // Add-ons
  const [extraPiping, setExtraPiping] = useState<boolean>(false);
  const [bracketNeeded, setBracketNeeded] = useState<boolean>(false);
  const [nitrogenTest, setNitrogenTest] = useState<boolean>(false);
  const [stabilizerCheck, setStabilizerCheck] = useState<boolean>(false);

  const serviceOptions = [
    { key: 'ac-general-service', label: 'AC General Service' },
    { key: 'ac-deep-cleaning', label: 'AC Deep Foam Cleaning' },
    { key: 'ac-gas-charging', label: 'AC Gas Refill / Charging' },
    { key: 'ac-installation', label: 'AC Installation' },
    { key: 'ac-uninstallation', label: 'AC Uninstallation' },
    { key: 'ac-preventive-maintenance', label: 'AC Preventive Maintenance' },
  ];

  const basePricePerUnit = config.servicePrices[serviceKey] || 599;

  let baseTotal = basePricePerUnit * quantity;
  let addOnsTotal = 0;

  if (extraPiping) addOnsTotal += 350 * quantity; // copper pipe ext
  if (bracketNeeded) addOnsTotal += 650 * quantity; // wall bracket
  if (nitrogenTest) addOnsTotal += 400 * quantity; // nitrogen test
  if (stabilizerCheck) addOnsTotal += 200 * quantity; // stabilizer test

  const grandTotalEstimate = baseTotal + addOnsTotal;

  const selectedServiceLabel = serviceOptions.find((s) => s.key === serviceKey)?.label || 'AC Service';

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Instant Estimate
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            AC Service & Quotation Calculator
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Select your AC type, service requirements, and quantity to get an instant estimated quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {/* Left Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                1. Select AC Unit Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(['Split AC', 'Window AC', 'Inverter AC', 'Cassette AC', 'Duct AC', 'Central AC'] as ACType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAcType(t)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      acType === t
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-[#1E293B] text-slate-300 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                2. Select Primary Service
              </label>
              <select
                value={serviceKey}
                onChange={(e) => setServiceKey(e.target.value)}
                className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label} ({config.currencySymbol}{config.servicePrices[opt.key] || 'Get Quote'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                3. Number of AC Units
              </label>
              <div className="flex items-center gap-4 bg-[#1E293B] p-2 rounded-2xl border border-slate-700 w-fit">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-black text-blue-400 px-4 font-mono">
                  {quantity} {quantity === 1 ? 'Unit' : 'Units'}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(20, quantity + 1))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Additional Work */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                4. Optional Add-ons / Accessories
              </label>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setExtraPiping(!extraPiping)}
                  className="w-full flex items-center justify-between p-3 bg-[#1E293B] hover:bg-slate-800 rounded-xl border border-slate-700 text-xs text-slate-300 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {extraPiping ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                    <span>Copper Pipe Extension (per unit)</span>
                  </div>
                  <span className="font-semibold text-slate-400">+{config.currencySymbol}350/unit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBracketNeeded(!bracketNeeded)}
                  className="w-full flex items-center justify-between p-3 bg-[#1E293B] hover:bg-slate-800 rounded-xl border border-slate-700 text-xs text-slate-300 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {bracketNeeded ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                    <span>Heavy-duty Outdoor Wall Bracket</span>
                  </div>
                  <span className="font-semibold text-slate-400">+{config.currencySymbol}650/unit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setNitrogenTest(!nitrogenTest)}
                  className="w-full flex items-center justify-between p-3 bg-[#1E293B] hover:bg-slate-800 rounded-xl border border-slate-700 text-xs text-slate-300 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {nitrogenTest ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                    <span>High-Pressure Nitrogen Leak Testing</span>
                  </div>
                  <span className="font-semibold text-slate-400">+{config.currencySymbol}400/unit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStabilizerCheck(!stabilizerCheck)}
                  className="w-full flex items-center justify-between p-3 bg-[#1E293B] hover:bg-slate-800 rounded-xl border border-slate-700 text-xs text-slate-300 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {stabilizerCheck ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                    <span>Voltage Stabilizer Output Check</span>
                  </div>
                  <span className="font-semibold text-slate-400">+{config.currencySymbol}200/unit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 bg-[#020617] rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-3">
                <Calculator className="w-4 h-4" />
                <span>Quotation Summary</span>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Service:</span>
                  <span className="font-semibold text-white">{selectedServiceLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">AC Type:</span>
                  <span className="font-semibold text-white">{acType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Quantity:</span>
                  <span className="font-semibold text-white">{quantity} Unit(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Cost ({quantity}x):</span>
                  <span className="font-semibold text-white">{config.currencySymbol}{baseTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Add-ons Cost:</span>
                  <span className="font-semibold text-white">{config.currencySymbol}{addOnsTotal}</span>
                </div>

                <div className="border-t border-slate-800 pt-3 flex justify-between items-end">
                  <div>
                    <span className="text-slate-400 text-xs block">Estimated Total Quote:</span>
                    <span className="text-2xl font-black text-blue-400 font-display">
                      {config.currencySymbol}{grandTotalEstimate}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-[#1E293B] rounded-xl text-[11px] text-slate-400 flex items-start gap-2 border border-slate-800">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Final price may vary after technician on-site physical inspection.
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => onRequestQuote(`${selectedServiceLabel} (${acType}, x${quantity})`, grandTotalEstimate)}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book With This Quote</span>
              </button>

              <a
                href={getWhatsAppLink(
                  config.whatsappNumber,
                  `Hello KS Power, I calculated a quote on your website for ${selectedServiceLabel} (${acType}, x${quantity} units). Estimated total: ${config.currencySymbol}${grandTotalEstimate}. Please confirm.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#1E293B] hover:bg-slate-800 text-green-400 font-semibold text-xs rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Get WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
