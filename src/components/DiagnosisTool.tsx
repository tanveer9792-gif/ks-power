import React, { useState } from 'react';
import { DiagnosisResult, BusinessConfig } from '../types';
import {
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Calendar,
  Wrench,
  ThermometerSnowflake,
  ShieldAlert,
} from 'lucide-react';

interface DiagnosisToolProps {
  config: BusinessConfig;
  onBookTechnician: (serviceName: string) => void;
}

export const DiagnosisTool: React.FC<DiagnosisToolProps> = ({ onBookTechnician }) => {
  const [step, setStep] = useState(1);
  const [powerOn, setPowerOn] = useState<boolean | null>(null);
  const [coolingState, setCoolingState] = useState<'Normal' | 'Low' | 'None'>('Low');
  const [waterLeak, setWaterLeak] = useState<boolean | null>(null);
  const [outdoorRunning, setOutdoorRunning] = useState<'Yes' | 'No' | 'Noisy'>('Yes');
  const [hasErrorCode, setHasErrorCode] = useState<boolean | null>(null);

  const calculateResult = (): DiagnosisResult => {
    // Decision logic
    if (powerOn === false) {
      return {
        title: 'Power / Electrical Fault',
        description: 'The unit is receiving no electric power or its primary PCB/MCB circuit breaker has tripped.',
        possibleCauses: [
          'Tripped MCB or blown fuse in stabilizer',
          'Faulty run/start capacitor or contactor',
          'Power supply transformer or PCB fuse failure',
          'Damaged power cable cord',
        ],
        diyChecks: [
          'Check main electrical distribution board for tripped breakers.',
          'Verify voltage stabilizer output switch is ON.',
          'Try replacing remote control AAA batteries.',
        ],
        urgency: 'High',
        recommendedService: 'AC Not Starting / Electrical Fault',
      };
    }

    if (waterLeak === true) {
      return {
        title: 'Drainage & Tray Blockage',
        description: 'Water condensation is accumulating inside the indoor blower tray due to a clogged drain hose.',
        possibleCauses: [
          'Dust & algae sludge blocking drain hose outlet',
          'Unlevel indoor unit mounting slope',
          'Damaged copper pipe insulation foam causing sweating',
          'Cracked indoor drain tray',
        ],
        diyChecks: [
          'Inspect outer flexible drain pipe for bends or mud nests.',
          'Clean dirty indoor mesh filters to stop coil icing.',
        ],
        urgency: 'Medium',
        recommendedService: 'AC Water Leakage',
      };
    }

    if (coolingState === 'None' && outdoorRunning === 'No') {
      return {
        title: 'Outdoor Unit / Capacitor Fault',
        description: 'The indoor unit fan is running but the outdoor compressor fails to start.',
        possibleCauses: [
          'Blown compressor run capacitor (45 MFD)',
          'High ambient temperature trip or thermistor sensor error',
          'Communication wire break between indoor & outdoor units',
          'Inverter PCB IPM module fault',
        ],
        diyChecks: [
          'Ensure outdoor unit isolator switch is ON.',
          'Verify outdoor condenser coil is not buried in debris.',
        ],
        urgency: 'High',
        recommendedService: 'AC Compressor Diagnosis / PCB Repair',
      };
    }

    if (coolingState === 'Low' || coolingState === 'None') {
      return {
        title: 'Refrigerant Gas Leakage / Dirty Coil',
        description: 'Reduced heat exchange capacity causing low cooling output or warm air throw.',
        possibleCauses: [
          'Copper pipe flare joint gas leakage (R32 / R410A)',
          'Heavily clogged indoor coil and blower wheel',
          'Faulty expansion valve or capillary restriction',
        ],
        diyChecks: [
          'Wash mesh air filters under running tap water.',
          'Check if thin copper pipe at outdoor unit has ice formation.',
        ],
        urgency: 'Medium',
        recommendedService: 'AC Gas Leak Detection & Gas Charging',
      };
    }

    if (outdoorRunning === 'Noisy') {
      return {
        title: 'Mechanical Fan / Compressor Noise Fault',
        description: 'Unusual grinding, rattling or vibrating noises originating from the outdoor unit.',
        possibleCauses: [
          'Worn out outdoor fan motor bearings',
          'Loose outdoor mounting bracket bolts or rubber pads',
          'Internal compressor valve friction',
        ],
        diyChecks: [
          'Ensure outdoor bracket rubber pads are tight.',
          'Check for dry leaves stuck in fan blades.',
        ],
        urgency: 'Medium',
        recommendedService: 'AC Compressor Diagnosis / General Service',
      };
    }

    return {
      title: 'Routine Servicing & Airflow Check',
      description: 'Minor airflow obstruction or routine filter maintenance required for maximum efficiency.',
      possibleCauses: ['Dust buildup on evaporator fins', 'Dusty remote thermistor sensor'],
      diyChecks: ['Clean air filters weekly during peak summer.'],
      urgency: 'Low',
      recommendedService: 'AC Deep Cleaning',
    };
  };

  const handleReset = () => {
    setStep(1);
    setPowerOn(null);
    setCoolingState('Low');
    setWaterLeak(null);
    setOutdoorRunning('Yes');
    setHasErrorCode(null);
  };

  const result = step > 5 ? calculateResult() : null;

  return (
    <section id="diagnosis" className="py-16 lg:py-24 bg-[#020617] text-slate-100 border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Interactive Troubleshooting
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            What's Wrong With Your AC?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Answer a few quick questions about your air conditioner's behavior to pinpoint probable causes.
          </p>
        </div>

        <div className="bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {step <= 5 ? `Step ${step} of 5` : 'Diagnostic Result'}
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-6 h-2 rounded-full transition-colors ${
                    i < step
                      ? 'bg-blue-500'
                      : i === step
                      ? 'bg-blue-600'
                      : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Wizard Steps */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Question 1: Is your AC turning ON at all?</span>
              </h3>
              <p className="text-slate-300 text-sm">
                When you press the remote power button or switch on the circuit breaker, does the indoor unit display lights turn on?
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setPowerOn(true);
                    setStep(2);
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 hover:border-blue-500 transition-all text-center cursor-pointer"
                >
                  YES (Lights / Fan On)
                </button>
                <button
                  onClick={() => {
                    setPowerOn(false);
                    setStep(6); // jump to result directly
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-red-600 text-white font-bold rounded-2xl border border-slate-700 hover:border-red-500 transition-all text-center cursor-pointer"
                >
                  NO (Completely Dead)
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ThermometerSnowflake className="w-5 h-5 text-cyan-400" />
                <span>Question 2: How is the cooling output?</span>
              </h3>
              <p className="text-slate-300 text-sm">
                Feel the air throw coming from the indoor unit louver blade.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => {
                    setCoolingState('None');
                    setStep(3);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Blowing Warm Air (No Cooling)
                </button>
                <button
                  onClick={() => {
                    setCoolingState('Low');
                    setStep(3);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Low / Weak Cooling
                </button>
                <button
                  onClick={() => {
                    setCoolingState('Normal');
                    setStep(3);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Cooling is Okay
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Question 3: Is water dripping or leaking indoors?</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setWaterLeak(true);
                    setStep(4);
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  YES (Water Dripping)
                </button>
                <button
                  onClick={() => {
                    setWaterLeak(false);
                    setStep(4);
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  NO Water Leakage
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Question 4: Is the outdoor unit running?</span>
              </h3>
              <p className="text-slate-300 text-sm">
                Observe the outdoor fan blade spinning and listen for compressor hum.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => {
                    setOutdoorRunning('Yes');
                    setStep(5);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Running Normally
                </button>
                <button
                  onClick={() => {
                    setOutdoorRunning('No');
                    setStep(5);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Not Running / Silent
                </button>
                <button
                  onClick={() => {
                    setOutdoorRunning('Noisy');
                    setStep(5);
                  }}
                  className="py-3.5 px-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  Loud / Grinding Noise
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Question 5: Is there an Error Code blinking?</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setHasErrorCode(true);
                    setStep(6);
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  YES (Error Code Shown)
                </button>
                <button
                  onClick={() => {
                    setHasErrorCode(false);
                    setStep(6);
                  }}
                  className="py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl border border-slate-700 transition-all cursor-pointer"
                >
                  NO Error Code
                </button>
              </div>
            </div>
          )}

          {/* Final Result Card */}
          {result && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-6 bg-slate-900 rounded-2xl border border-cyan-500/40 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-lg text-xs font-bold border border-cyan-500/30">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Possible Diagnosis</span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      result.urgency === 'High' || result.urgency === 'Emergency'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    Priority: {result.urgency}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white">{result.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{result.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                      Likely Technical Root Causes:
                    </h4>
                    <ul className="space-y-1.5">
                      {result.possibleCauses.map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                      Basic Check Steps:
                    </h4>
                    <ul className="space-y-1.5">
                      {result.diyChecks.map((check, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <AlertTriangle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Important Disclaimer */}
                <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-3 text-xs text-amber-300">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <span>
                    <strong>Note:</strong> Diagnosis is preliminary. A certified technician physical inspection may be required to test electrical voltages and pressure manifold gauges safely.
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold text-xs rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Start Diagnosis Over</span>
                </button>

                <button
                  onClick={() => onBookTechnician(result.recommendedService)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/25 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Technician Inspection</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
