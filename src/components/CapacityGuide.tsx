import React, { useState } from 'react';
import { BusinessConfig } from '../types';
import {
  Ruler,
  Users,
  Sun,
  Home,
  CheckCircle2,
  Calendar,
  AlertCircle,
} from 'lucide-react';

interface CapacityGuideProps {
  config: BusinessConfig;
  onBookSurvey: (capacityText: string) => void;
}

export const CapacityGuide: React.FC<CapacityGuideProps> = ({ onBookSurvey }) => {
  const [length, setLength] = useState<number>(14); // ft
  const [width, setWidth] = useState<number>(12); // ft
  const [height, setHeight] = useState<number>(10); // ft
  const [occupants, setOccupants] = useState<number>(2);
  const [sunExposure, setSunExposure] = useState<'high' | 'normal' | 'shade'>('normal');
  const [floorType, setFloorType] = useState<'top' | 'middle' | 'ground'>('middle');

  const areaSqFt = length * width;
  const volumeCuFt = areaSqFt * height;

  // Base BTU required = Area * 20 BTU/sqft
  let baseBtu = areaSqFt * 20;

  // Height factor (> 10ft)
  if (height > 10) baseBtu *= 1.15;

  // Occupants factor (> 2 people, add 500 BTU per extra person)
  if (occupants > 2) baseBtu += (occupants - 2) * 500;

  // Sun Exposure multiplier
  if (sunExposure === 'high') baseBtu *= 1.2;
  if (sunExposure === 'shade') baseBtu *= 0.9;

  // Top Floor heat load
  if (floorType === 'top') baseBtu *= 1.25;

  // Convert BTU to Tonnage
  const computedTon = baseBtu / 12000;

  let recommendedTon = '1.0 Ton';
  if (computedTon <= 1.1) recommendedTon = '1.0 Ton Inverter AC';
  else if (computedTon <= 1.7) recommendedTon = '1.5 Ton Inverter AC';
  else if (computedTon <= 2.3) recommendedTon = '2.0 Ton Inverter AC';
  else recommendedTon = '2.5 Ton / Duct / Multi-Split System';

  return (
    <section id="solutions" className="py-16 lg:py-24 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Sizing & Heat Load Guide
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            Which AC Capacity Do I Need?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Input your room dimensions, occupant count, and sunlight exposure to find the ideal tonnage recommendation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {/* Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-blue-400" />
                <span>Room Dimensions (in feet)</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">Length (ft)</span>
                  <input
                    type="number"
                    min={5}
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">Width (ft)</span>
                  <input
                    type="number"
                    min={5}
                    value={width}
                    onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">Height (ft)</span>
                  <input
                    type="number"
                    min={7}
                    value={height}
                    onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Regular Occupants</span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={occupants}
                  onChange={(e) => setOccupants(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Sun className="w-4 h-4 text-blue-400" />
                  <span>Sunlight Exposure</span>
                </label>
                <select
                  value={sunExposure}
                  onChange={(e) => setSunExposure(e.target.value as any)}
                  className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  <option value="normal">Normal Sunlight</option>
                  <option value="high">Direct Heavy Sunlight</option>
                  <option value="shade">Shaded / Low Sun</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Home className="w-4 h-4 text-blue-400" />
                <span>Floor Location</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'ground', label: 'Ground Floor' },
                  { key: 'middle', label: 'Middle Floor' },
                  { key: 'top', label: 'Top / Terrace Floor' },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFloorType(f.key as any)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      floorType === f.key
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-[#1E293B] text-slate-300 border-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Box */}
          <div className="lg:col-span-5 bg-[#020617] rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Capacity Analysis
              </span>

              <div className="space-y-2 border-b border-slate-800 pb-4 mb-4">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Room Area:</span>
                  <span className="font-mono font-bold">{areaSqFt} Sq. Ft.</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Room Volume:</span>
                  <span className="font-mono font-bold">{volumeCuFt} Cu. Ft.</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Estimated Heat Load:</span>
                  <span className="font-mono font-bold text-blue-400">{Math.round(baseBtu)} BTU/hr</span>
                </div>
              </div>

              <div className="p-4 bg-[#0F172A] rounded-2xl border border-blue-500/30 text-center space-y-1">
                <span className="text-xs text-slate-400 uppercase font-semibold">Recommended Tonnage</span>
                <div className="text-2xl sm:text-3xl font-black text-blue-400 font-display">
                  {recommendedTon}
                </div>
              </div>

              <div className="mt-4 p-3 bg-[#1E293B] rounded-xl text-xs text-slate-300 flex items-start gap-2 border border-slate-800">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> Sizing result is approximate. For accurate model selection, consult a qualified technician.
                </span>
              </div>
            </div>

            <button
              onClick={() => onBookSurvey(`AC Installation Survey (${recommendedTon})`)}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Survey Visit</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
