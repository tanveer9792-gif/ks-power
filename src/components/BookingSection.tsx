import React, { useState, useEffect } from 'react';
import { ACType, BookingRequest, BusinessConfig } from '../types';
import { saveBooking } from '../utils/storage';
import { getWhatsAppLink } from '../config/business';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  Send,
} from 'lucide-react';

interface BookingSectionProps {
  config: BusinessConfig;
  preselectedService?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ config, preselectedService }) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [acBrand, setAcBrand] = useState('LG');
  const [acType, setAcType] = useState<ACType>('Split AC');
  const [problem, setProblem] = useState('Not Cooling');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredTime, setPreferredTime] = useState('10:00 AM - 01:00 PM');
  const [serviceRequired, setServiceRequired] = useState(preselectedService || 'AC General Service');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  const acTypesList: ACType[] = [
    'Split AC',
    'Window AC',
    'Inverter AC',
    'Non-Inverter AC',
    'Cassette AC',
    'Duct AC',
    'Central AC',
  ];

  const acBrandsList = [
    'LG',
    'Daikin',
    'Samsung',
    'Voltas',
    'Blue Star',
    'Godrej',
    'Panasonic',
    'Carrier',
    'Hitachi',
    'O General',
    'Lloyd',
    'Haier',
    'Other Brand',
  ];

  const problemOptions = [
    'Not Cooling',
    'Low Cooling',
    'Water Leakage',
    'Gas Leakage',
    'AC Not Starting',
    'Outdoor Unit Not Working',
    'Indoor Unit Not Working',
    'Noise',
    'Bad Smell',
    'PCB Problem',
    'Sensor Problem',
    'Compressor Problem',
    'Other Issue',
  ];

  const timeSlots = [
    '08:00 AM - 10:00 AM',
    '10:00 AM - 01:00 PM',
    '01:00 PM - 04:00 PM',
    '04:00 PM - 07:00 PM',
    '07:00 PM - 09:00 PM (Emergency)',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!phone.trim() || phone.replace(/[^0-9]/g, '').length < 8) {
      setErrorMsg('Please enter a valid phone number');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Please enter your service address');
      return;
    }

    setLoading(true);
    try {
      const created = await saveBooking({
        customerName,
        phone,
        email: email.trim() || undefined,
        address,
        acBrand,
        acType,
        problem,
        preferredDate,
        preferredTime,
        serviceRequired,
      });

      setSubmittedBooking(created);
    } catch (err: any) {
      console.error('Failed to submit booking:', err);
      setErrorMsg('An error occurred while saving your booking. Please try again or WhatsApp directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedBooking(null);
    setCustomerName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setErrorMsg('');
  };

  return (
    <section id="booking" className="py-16 lg:py-24 bg-[#020617] text-white border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Appointment
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display mb-3">
            Book AC Service Technician
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Schedule a certified technician visit at your preferred time slot. Instant booking reference ID generated.
          </p>
        </div>

        {submittedBooking ? (
          /* Confirmation State */
          <div className="bg-[#0F172A] border border-emerald-500/40 rounded-3xl p-8 shadow-2xl text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white mb-2">
                Booking Request Submitted!
              </h3>
              <p className="text-slate-300 text-sm">
                Your service request has been submitted successfully to KS Power.
              </p>
            </div>

            {/* Reference Box */}
            <div className="bg-[#020617] p-5 rounded-2xl border border-slate-800 max-w-md mx-auto text-left space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-400">Booking Reference ID:</span>
                <span className="text-lg font-black text-blue-400 font-mono tracking-wider">
                  {submittedBooking.id}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div>
                  <span className="text-slate-500 block">Customer Name:</span>
                  <span className="font-semibold">{submittedBooking.customerName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Phone:</span>
                  <span className="font-semibold">{submittedBooking.phone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">AC Service:</span>
                  <span className="font-semibold">{submittedBooking.serviceRequired}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Scheduled:</span>
                  <span className="font-semibold">{submittedBooking.preferredDate} ({submittedBooking.preferredTime})</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
              <a
                href={getWhatsAppLink(
                  config.whatsappNumber,
                  `Hello KS Power, I submitted booking ${submittedBooking.id} for ${submittedBooking.serviceRequired} on ${submittedBooking.preferredDate}. Please confirm my technician appointment.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-green-600 hover:bg-green-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-green-600/30 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={handleResetForm}
                className="w-full py-3.5 px-6 bg-[#1E293B] hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl transition-all cursor-pointer"
              >
                Book Another Service
              </button>
            </div>
          </div>
        ) : (
          /* Form State */
          <form
            onSubmit={handleSubmit}
            className="bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
          >
            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Customer Contact Details */}
            <div>
              <h3 className="text-base font-bold text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>1. Customer Details</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Customer Full Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="e.g. rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Service Address <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Flat No, House, Street Name, Area"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* AC Unit Details */}
            <div className="border-t border-slate-800 pt-6">
              <h3 className="text-base font-bold text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>2. Air Conditioner Details</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AC Brand</label>
                  <select
                    value={acBrand}
                    onChange={(e) => setAcBrand(e.target.value)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    {acBrandsList.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AC Type</label>
                  <select
                    value={acType}
                    onChange={(e) => setAcType(e.target.value as ACType)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    {acTypesList.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Service Required</label>
                  <input
                    type="text"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Primary AC Problem</label>
                  <select
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    {problemOptions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Timing */}
            <div className="border-t border-slate-800 pt-6">
              <h3 className="text-base font-bold text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>3. Preferred Schedule</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Time Slot</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                    >
                      {timeSlots.map((ts) => (
                        <option key={ts} value={ts}>{ts}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Submitting Request...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Booking Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
