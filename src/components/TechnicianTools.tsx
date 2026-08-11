import React, { useState } from 'react';
import { BusinessConfig } from '../types';
import { REFRIGERANT_REF_DATA } from '../data/acData';
import {
  Zap,
  Gauge,
  Thermometer,
  DollarSign,
  Info,
  Layers,
} from 'lucide-react';

interface TechnicianToolsProps {
  config: BusinessConfig;
}

export const TechnicianTools: React.FC<TechnicianToolsProps> = ({ config }) => {
  const [activeTab, setActiveTab] = useState<'ohms' | 'cost' | 'btu' | 'temp' | 'refrigerant'>('cost');

  // --- Ohm's Law state ---
  const [ohmsVoltage, setOhmsVoltage] = useState<number>(230);
  const [ohmsCurrent, setOhmsCurrent] = useState<number>(6.5);
  const ohmsResistance = ohmsCurrent > 0 ? (ohmsVoltage / ohmsCurrent).toFixed(2) : '0';
  const ohmsPower = (ohmsVoltage * ohmsCurrent).toFixed(1);

  // --- Cost Estimator state ---
  const [acTonnage, setAcTonnage] = useState<number>(1.5);
  const [inverterTech, setInverterTech] = useState<boolean>(true);
  const [hoursPerDay, setHoursPerDay] = useState<number>(8);
  const [costPerKwh, setCostPerKwh] = useState<number>(8); // currency unit per kWh

  // Avg wattage for AC
  const nominalWattage = acTonnage * 1200; // ~1800W for 1.5 ton
  const effectiveWattage = inverterTech ? nominalWattage * 0.65 : nominalWattage; // inverter consumes ~65% avg load
  const dailyKwh = (effectiveWattage * hoursPerDay) / 1000;
  const monthlyKwh = dailyKwh * 30;
  const dailyCost = dailyKwh * costPerKwh;
  const monthlyCost = monthlyKwh * costPerKwh;

  // --- BTU Converter state ---
  const [btuInput, setBtuInput] = useState<number>(18000);
  const tonOutput = (btuInput / 12000).toFixed(2);

  // --- Temp Converter state ---
  const [celsiusInput, setCelsiusInput] = useState<number>(24);
  const fahrenheitOutput = ((celsiusInput * 9) / 5 + 32).toFixed(1);
  const kelvinOutput = (celsiusInput + 273.15).toFixed(1);

  return (
    <section id="tools" className="py-16 lg:py-24 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Technical Tools
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            Useful AC & Electrical Tools
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Practical calculators for power consumption, electricity bill estimation, BTU conversions, and refrigerant gas pressure specifications.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 bg-[#0F172A] p-2 rounded-2xl border border-slate-800 max-w-3xl mx-auto">
          <button
            onClick={() => setActiveTab('cost')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'cost' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Power & Cost Estimator</span>
          </button>

          <button
            onClick={() => setActiveTab('ohms')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'ohms' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Ohm's Law</span>
          </button>

          <button
            onClick={() => setActiveTab('btu')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'btu' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Gauge className="w-4 h-4" />
            <span>BTU to Ton</span>
          </button>

          <button
            onClick={() => setActiveTab('temp')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'temp' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Thermometer className="w-4 h-4" />
            <span>Temperature</span>
          </button>

          <button
            onClick={() => setActiveTab('refrigerant')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'refrigerant' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Gas Pressure Chart</span>
          </button>
        </div>

        {/* Tab Content Cards */}
        <div className="bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Cost Estimator */}
          {activeTab === 'cost' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-cyan-400" />
                <span>AC Running Cost & Power Consumption Estimator</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AC Capacity (Tonnage)</label>
                  <select
                    value={acTonnage}
                    onChange={(e) => setAcTonnage(parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white"
                  >
                    <option value={0.8}>0.8 Ton (9,600 BTU)</option>
                    <option value={1.0}>1.0 Ton (12,000 BTU)</option>
                    <option value={1.5}>1.5 Ton (18,000 BTU)</option>
                    <option value={2.0}>2.0 Ton (24,000 BTU)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Compressor Technology</label>
                  <select
                    value={inverterTech ? 'inverter' : 'non-inverter'}
                    onChange={(e) => setInverterTech(e.target.value === 'inverter')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white"
                  >
                    <option value="inverter">Inverter AC (Variable Speed)</option>
                    <option value="non-inverter">Non-Inverter AC (Fixed Speed)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Hours Used Per Day</label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(Math.min(24, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Electricity Tariff ({config.currencySymbol}/kWh)</label>
                  <input
                    type="number"
                    min={1}
                    value={costPerKwh}
                    onChange={(e) => setCostPerKwh(parseFloat(e.target.value) || 1)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white font-mono"
                  />
                </div>
              </div>

              {/* Output */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Daily Power</span>
                  <span className="text-xl font-bold text-cyan-400 font-mono">{dailyKwh.toFixed(2)} kWh</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Monthly Power</span>
                  <span className="text-xl font-bold text-cyan-400 font-mono">{monthlyKwh.toFixed(1)} kWh</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Daily Est. Cost</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">{config.currencySymbol}{dailyCost.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Monthly Est. Bill</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">{config.currencySymbol}{monthlyCost.toFixed(0)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Ohm's Law Calculator */}
          {activeTab === 'ohms' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span>Ohm's Law & Electrical Power Calculator</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AC Line Voltage (V)</label>
                  <input
                    type="number"
                    value={ohmsVoltage}
                    onChange={(e) => setOhmsVoltage(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Compressor Running Current (Amperes - I)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ohmsCurrent}
                    onChange={(e) => setOhmsCurrent(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Electrical Resistance (R)</span>
                  <span className="text-2xl font-black text-cyan-400 font-mono">{ohmsResistance} Ω</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Active Power (P = V × I)</span>
                  <span className="text-2xl font-black text-emerald-400 font-mono">{ohmsPower} Watts</span>
                </div>
              </div>
            </div>
          )}

          {/* BTU to Ton */}
          {activeTab === 'btu' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Gauge className="w-5 h-5 text-cyan-400" />
                <span>BTU/hr to Cooling Ton Converter</span>
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Cooling Rating in BTU/hr</label>
                <input
                  type="number"
                  step="1000"
                  value={btuInput}
                  onChange={(e) => setBtuInput(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-base text-white font-mono max-w-md"
                />
              </div>

              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 inline-block min-w-[280px]">
                <span className="text-xs text-slate-400 block mb-1">Equivalent Cooling Capacity</span>
                <span className="text-3xl font-black text-cyan-400 font-mono">{tonOutput} Ton</span>
                <span className="text-xs text-slate-500 block mt-1">(Standard: 12,000 BTU/hr = 1 Ton)</span>
              </div>
            </div>
          )}

          {/* Temp Converter */}
          {activeTab === 'temp' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-cyan-400" />
                <span>Temperature Converter</span>
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Temperature in Celsius (°C)</label>
                <input
                  type="number"
                  value={celsiusInput}
                  onChange={(e) => setCelsiusInput(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-base text-white font-mono max-w-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-md">
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Fahrenheit (°F)</span>
                  <span className="text-2xl font-black text-cyan-400 font-mono">{fahrenheitOutput} °F</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Kelvin (K)</span>
                  <span className="text-2xl font-black text-emerald-400 font-mono">{kelvinOutput} K</span>
                </div>
              </div>
            </div>
          )}

          {/* Refrigerant Chart */}
          {activeTab === 'refrigerant' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                <span>Refrigerant Pressure Reference Chart</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-cyan-400 border-b border-slate-700">
                      <th className="p-3 font-bold">Gas Type</th>
                      <th className="p-3 font-bold">Standing Pressure</th>
                      <th className="p-3 font-bold">Suction Pressure</th>
                      <th className="p-3 font-bold">Discharge Pressure</th>
                      <th className="p-3 font-bold">Oil Lubricant</th>
                      <th className="p-3 font-bold">Eco / Safety</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60 text-slate-300">
                    {REFRIGERANT_REF_DATA.map((ref, i) => (
                      <tr key={i} className="hover:bg-slate-900/40">
                        <td className="p-3 font-bold text-white font-mono">{ref.name}</td>
                        <td className="p-3 font-mono">{ref.standingPressure}</td>
                        <td className="p-3 font-mono text-cyan-400 font-semibold">{ref.suctionPressure}</td>
                        <td className="p-3 font-mono">{ref.dischargePressure}</td>
                        <td className="p-3">{ref.oilType}</td>
                        <td className="p-3 text-[11px] text-slate-400">{ref.safetyClass} • {ref.ecoNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="mt-8 pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-amber-400">
            <Info className="w-4 h-4 shrink-0" />
            <span>
              <strong>Disclaimer:</strong> Electrical and engineering calculations are intended as educational estimations. Always consult a certified technician with a calibrated multimeter before servicing high-voltage circuits.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
