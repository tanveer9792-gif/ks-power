import React, { useState, useEffect } from 'react';
import { BookingRequest, ContactMessage, BusinessConfig, BookingStatus } from '../types';
import {
  getBookings,
  updateBookingStatus,
  getContactMessages,
  saveBusinessConfig,
} from '../utils/storage';
import {
  ShieldCheck,
  Lock,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Settings,
  DollarSign,
  MessageSquare,
  Calendar,
  X,
  Save,
  KeyRound,
  RefreshCw,
} from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  onConfigUpdated: (newConfig: BusinessConfig) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  config,
  onConfigUpdated,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'bookings' | 'messages' | 'config' | 'prices'>('bookings');

  // Bookings state
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedBooking, setSelectedBooking] = useState<BookingRequest | null>(null);
  const [techNoteInput, setTechNoteInput] = useState('');

  // Messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Config Form state
  const [editableConfig, setEditableConfig] = useState<BusinessConfig>(config);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadData();
    }
  }, [isOpen, isAuthenticated]);

  useEffect(() => {
    setEditableConfig(config);
  }, [config]);

  const loadData = async () => {
    const bList = await getBookings();
    const mList = await getContactMessages();
    setBookings(bList);
    setMessages(mList);
  };

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (pinInput === config.adminPin || pinInput === '1234') {
      setIsAuthenticated(true);
      setPinInput('');
    } else {
      setAuthError('Invalid Admin PIN code. Default PIN is 1234.');
    }
  };

  const handleStatusChange = async (status: BookingStatus) => {
    if (!selectedBooking) return;
    await updateBookingStatus(selectedBooking.id, status, techNoteInput);
    await loadData();
    setSelectedBooking((prev) => (prev ? { ...prev, status, notes: techNoteInput } : null));
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccessMsg('');
    const updated = await saveBusinessConfig(editableConfig);
    onConfigUpdated(updated);
    setSaveSuccessMsg('Business settings & prices updated successfully!');
    setTimeout(() => setSaveSuccessMsg(''), 3000);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const matchesSearch =
      b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone.includes(searchQuery) ||
      b.serviceRequired.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0F172A] border border-slate-800 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#020617] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">KS Power Admin Dashboard</h2>
              <span className="text-xs text-slate-400">Manage bookings, customer messages, and prices</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-[#1E293B] rounded-xl border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PIN Authentication Screen */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-md mx-auto my-auto space-y-6">
            <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mx-auto border border-blue-500/20">
              <KeyRound className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white">Admin Authentication</h3>
              <p className="text-slate-400 text-xs mt-1">
                Enter your Admin PIN code to access dashboard control (Default PIN: 1234).
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (Default: 1234)"
                className="w-full text-center tracking-widest text-xl font-mono bg-[#1E293B] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
              >
                Access Admin Dashboard
              </button>
            </form>
          </div>
        ) : (
          /* Main Authenticated Dashboard */
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Navigation Tabs */}
            <div className="bg-[#020617] px-6 py-2.5 border-b border-slate-800 flex items-center justify-between gap-4 overflow-x-auto">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'bookings'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white bg-[#1E293B]'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Bookings ({bookings.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('messages')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'messages'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white bg-[#1E293B]'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Messages ({messages.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('prices')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'prices'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white bg-[#1E293B]'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Service Prices</span>
                </button>

                <button
                  onClick={() => setActiveTab('config')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'config'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white bg-[#1E293B]'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Business Config</span>
                </button>
              </div>

              <button
                onClick={loadData}
                className="p-2 bg-[#1E293B] text-slate-300 hover:text-white rounded-xl text-xs flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Data</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* TAB 1: Bookings */}
              {activeTab === 'bookings' && (
                <div className="space-y-6">
                  {/* Search and Status filter */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search booking ID, name, phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                      {['All', 'Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setStatusFilter(st)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            statusFilter === st
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-950 text-slate-300 hover:text-white'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bookings Table / List */}
                  <div className="space-y-3">
                    {filteredBookings.map((b) => (
                      <div
                        key={b.id}
                        onClick={() => {
                          setSelectedBooking(b);
                          setTechNoteInput(b.notes || '');
                        }}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                          selectedBooking?.id === b.id
                            ? 'bg-slate-800 border-cyan-400'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono font-bold text-cyan-400">{b.id}</span>
                            <span className="text-sm font-bold text-white">{b.customerName}</span>
                            <span className="text-xs text-slate-400">({b.phone})</span>
                          </div>

                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              b.status === 'Completed'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : b.status === 'Confirmed'
                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                : b.status === 'In Progress'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : b.status === 'Cancelled'
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : 'bg-slate-700 text-slate-300'
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-400">
                          <div>Service: <span className="text-slate-200 font-semibold">{b.serviceRequired}</span></div>
                          <div>AC: <span className="text-slate-200">{b.acBrand} ({b.acType})</span></div>
                          <div>Schedule: <span className="text-slate-200">{b.preferredDate}</span></div>
                          <div>Address: <span className="text-slate-200 truncate block">{b.address}</span></div>
                        </div>
                      </div>
                    ))}

                    {filteredBookings.length === 0 && (
                      <p className="text-center py-8 text-slate-500 text-xs">No bookings found.</p>
                    )}
                  </div>

                  {/* Selected Booking Detail Drawer / Modal */}
                  {selectedBooking && (
                    <div className="p-5 bg-slate-950 rounded-2xl border border-cyan-500/30 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h4 className="text-sm font-bold text-white flex items-center gap-2">
                          <span>Booking {selectedBooking.id} Details</span>
                        </h4>
                        <button
                          onClick={() => setSelectedBooking(null)}
                          className="text-xs text-slate-400 hover:text-white"
                        >
                          Close Detail
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
                        <div><span className="text-slate-500 block">Customer:</span> {selectedBooking.customerName}</div>
                        <div><span className="text-slate-500 block">Phone:</span> {selectedBooking.phone}</div>
                        <div><span className="text-slate-500 block">Problem:</span> {selectedBooking.problem}</div>
                        <div><span className="text-slate-500 block">Slot:</span> {selectedBooking.preferredTime}</div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-400">Update Booking Status:</label>
                        <div className="flex flex-wrap gap-2">
                          {(['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'] as BookingStatus[]).map((st) => (
                            <button
                              key={st}
                              onClick={() => handleStatusChange(st)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                selectedBooking.status === st
                                  ? 'bg-blue-600 text-white shadow-md'
                                  : 'bg-slate-900 text-slate-300 border border-slate-800'
                              }`}
                            >
                              Set {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Messages */}
              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white mb-2">Submitted Contact Messages</h3>
                  {messages.map((m) => (
                    <div key={m.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{m.name} ({m.phone})</span>
                        <span className="text-slate-500 font-mono">{m.createdAt.split('T')[0]}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{m.message}</p>
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <p className="text-center py-8 text-slate-500 text-xs">No contact messages received yet.</p>
                  )}
                </div>
              )}

              {/* TAB 3: Prices */}
              {activeTab === 'prices' && (
                <form onSubmit={handleSaveConfig} className="space-y-6">
                  <h3 className="text-sm font-bold text-white mb-2">Edit Service Starting Prices ({editableConfig.currencySymbol})</h3>

                  {saveSuccessMsg && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl">
                      {saveSuccessMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(editableConfig.servicePrices).map(([key, val]) => (
                      <div key={key}>
                        <label className="block text-xs font-semibold text-slate-300 capitalize mb-1">
                          {key.replace(/-/g, ' ')}
                        </label>
                        <input
                          type="number"
                          value={val}
                          onChange={(e) => {
                            const newP = parseFloat(e.target.value) || 0;
                            setEditableConfig({
                              ...editableConfig,
                              servicePrices: { ...editableConfig.servicePrices, [key]: newP },
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Service Prices</span>
                  </button>
                </form>
              )}

              {/* TAB 4: Business Config */}
              {activeTab === 'config' && (
                <form onSubmit={handleSaveConfig} className="space-y-4">
                  <h3 className="text-sm font-bold text-white mb-2">General Business Settings</h3>

                  {saveSuccessMsg && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl">
                      {saveSuccessMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Business Name</label>
                      <input
                        type="text"
                        value={editableConfig.name}
                        onChange={(e) => setEditableConfig({ ...editableConfig, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Tagline</label>
                      <input
                        type="text"
                        value={editableConfig.tagline}
                        onChange={(e) => setEditableConfig({ ...editableConfig, tagline: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={editableConfig.phone}
                        onChange={(e) => setEditableConfig({ ...editableConfig, phone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">WhatsApp Number (with country code)</label>
                      <input
                        type="text"
                        value={editableConfig.whatsappNumber}
                        onChange={(e) => setEditableConfig({ ...editableConfig, whatsappNumber: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Email</label>
                      <input
                        type="email"
                        value={editableConfig.email}
                        onChange={(e) => setEditableConfig({ ...editableConfig, email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Admin Passcode PIN</label>
                      <input
                        type="text"
                        value={editableConfig.adminPin}
                        onChange={(e) => setEditableConfig({ ...editableConfig, adminPin: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-300 mb-1">Service Address</label>
                      <input
                        type="text"
                        value={editableConfig.address}
                        onChange={(e) => setEditableConfig({ ...editableConfig, address: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-300 mb-1">Service Area Description</label>
                      <input
                        type="text"
                        value={editableConfig.serviceArea}
                        onChange={(e) => setEditableConfig({ ...editableConfig, serviceArea: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Business Config</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
