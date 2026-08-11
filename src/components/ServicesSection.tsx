import React, { useState } from 'react';
import { ServiceItem, BusinessConfig } from '../types';
import { ALL_SERVICES } from '../data/acData';
import { getWhatsAppLink } from '../config/business';
import {
  Wrench,
  PackageMinus,
  Sparkles,
  Droplets,
  Gauge,
  SearchCheck,
  ThermometerSnowflake,
  PowerOff,
  Droplet,
  Cpu,
  Activity,
  Zap,
  Radio,
  Tv,
  ShieldCheck,
  Search,
  Check,
  Calendar,
  MessageSquare,
} from 'lucide-react';

interface ServicesSectionProps {
  config: BusinessConfig;
  onSelectServiceToBook: (serviceTitle: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Wrench,
  PackageMinus,
  Sparkles,
  Droplets,
  Gauge,
  SearchCheck,
  ThermometerSnowflake,
  PowerOff,
  Droplet,
  Cpu,
  Activity,
  Zap,
  Radio,
  TvRemote: Tv,
  ShieldCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ config, onSelectServiceToBook }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Installation', 'Maintenance', 'Repair', 'Gas & Cleaning'];

  const filteredServices = ALL_SERVICES.filter((srv) => {
    const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
    const matchesQuery =
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const getServicePrice = (service: ServiceItem): string => {
    const configuredPrice = config.servicePrices[service.id];
    if (configuredPrice && configuredPrice > 0) {
      return `${config.currencySymbol}${configuredPrice}`;
    }
    return 'Get Quote';
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#020617] text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-400 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-3">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-display mb-4">
            Professional Air Conditioner Solutions
          </h2>
          <p className="text-slate-400 text-base">
            From emergency repairs and PCB micro-electronics to precision jet cleaning and copper brazing gas leak repairs.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#0F172A] p-3 rounded-2xl border border-slate-800">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-[#1E293B]/60 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1E293B] border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv) => {
            const IconComponent = ICON_MAP[srv.iconName] || Wrench;
            const priceText = getServicePrice(srv);

            return (
              <div
                key={srv.id}
                className="bg-[#0F172A] hover:border-blue-500/50 border border-slate-800 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-xl group"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                        Starting From
                      </span>
                      <span className="text-base font-bold text-blue-400">
                        {priceText}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  <ul className="space-y-2 mb-6 border-t border-slate-800 pt-4">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => onSelectServiceToBook(srv.title)}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition-all cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Service</span>
                  </button>

                  <a
                    href={getWhatsAppLink(
                      config.whatsappNumber,
                      `Hello KS Power, I want to book ${srv.title} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[#1E293B] hover:bg-slate-700 text-green-400 font-semibold text-xs rounded-lg border border-slate-700 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-base">No services match your search filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
