import React, { useState, useEffect } from 'react';
import { BusinessConfig } from './types';
import { DEFAULT_BUSINESS_CONFIG } from './config/business';
import { getBusinessConfig, getSavedTheme, saveTheme } from './utils/storage';

import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { DiagnosisTool } from './components/DiagnosisTool';
import { CalculatorSection } from './components/CalculatorSection';
import { TechnicianTools } from './components/TechnicianTools';
import { CapacityGuide } from './components/CapacityGuide';
import { BrandsSection } from './components/BrandsSection';
import { ErrorCodeGuide } from './components/ErrorCodeGuide';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutContactSection } from './components/AboutContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { AdminDashboardModal } from './components/AdminDashboardModal';

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(DEFAULT_BUSINESS_CONFIG);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [preselectedService, setPreselectedService] = useState<string>('AC General Service');
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  useEffect(() => {
    // Load config from server or local storage
    getBusinessConfig().then((cfg) => setConfig(cfg));

    // Theme initialization
    const initialTheme = getSavedTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const applyTheme = (newTheme: 'light' | 'dark') => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    saveTheme(nextTheme);
    applyTheme(nextTheme);
  };

  const handleNavigate = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceToBook = (serviceName: string) => {
    setPreselectedService(serviceName);
    handleNavigate('booking');
  };

  return (
    <ErrorBoundary>
      <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-900 text-slate-100'
      }`}>
        {/* Header */}
        <Header
          config={config}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenAdmin={() => setAdminModalOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* Main Sections */}
        <main>
          {/* Hero */}
          <Hero
            config={config}
            onBookClick={() => handleNavigate('booking')}
          />

          {/* 15 Services Grid */}
          <ServicesSection
            config={config}
            onSelectServiceToBook={handleSelectServiceToBook}
          />

          {/* Interactive Booking Form */}
          <BookingSection
            config={config}
            preselectedService={preselectedService}
          />

          {/* What's Wrong With Your AC? Diagnosis Tool */}
          <DiagnosisTool
            config={config}
            onBookTechnician={(serviceName) => handleSelectServiceToBook(serviceName)}
          />

          {/* Quotation & Service Calculator */}
          <CalculatorSection
            config={config}
            onRequestQuote={(serviceTitle) => handleSelectServiceToBook(serviceTitle)}
          />

          {/* Technician & Electrical Tools (Ohm's Law, Power Cost, BTU, Temp, Gas Pressure) */}
          <TechnicianTools config={config} />

          {/* AC Capacity Sizing Guide */}
          <CapacityGuide
            config={config}
            onBookSurvey={(capacityText) => handleSelectServiceToBook(capacityText)}
          />

          {/* Brand Compatibility */}
          <BrandsSection />

          {/* Error Code Lookup */}
          <ErrorCodeGuide
            onContactTech={(codeDetails) => handleSelectServiceToBook(codeDetails)}
          />

          {/* Why Choose KS Power */}
          <WhyChooseUs config={config} />

          {/* How Service Works */}
          <HowItWorks />

          {/* Before / After Showcase */}
          <BeforeAfterShowcase />

          {/* Customer Reviews & Feedback */}
          <ReviewsSection />

          {/* About & Contact Section */}
          <AboutContactSection config={config} />
        </main>

        {/* Footer */}
        <Footer
          config={config}
          onNavigate={handleNavigate}
          onOpenAdmin={() => setAdminModalOpen(true)}
        />

        {/* Sticky Mobile Action Bar */}
        <MobileActionBar
          config={config}
          onBookClick={() => handleNavigate('booking')}
        />

        {/* Admin Dashboard Modal */}
        <AdminDashboardModal
          isOpen={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
          config={config}
          onConfigUpdated={(newCfg) => setConfig(newCfg)}
        />
      </div>
    </ErrorBoundary>
  );
}
