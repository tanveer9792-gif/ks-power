import { BusinessConfig } from '../types';

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  name: 'KS Power',
  tagline: 'Professional AC Service, Repair & Installation',
  category: 'AC Technician / Air Conditioner Repair & Service',
  phone: '+919876543210',
  whatsappNumber: '919876543210',
  email: 'service@kspower.com',
  address: 'Shop No. 12, Main Market Road, Service Zone, Your City',
  serviceArea: 'Your City / Metropolitan Service Area (Within 25 km)',
  workingHours: 'Mon - Sat: 8:00 AM - 8:00 PM | Sun: 9:00 AM - 5:00 PM (Emergency Available)',
  googleMapsUrl: 'https://maps.google.com/?q=KS+Power+AC+Service',
  adminPin: '1234',
  currencySymbol: '₹',
  servicePrices: {
    'ac-installation': 1499,
    'ac-uninstallation': 799,
    'ac-general-service': 599,
    'ac-deep-cleaning': 1199,
    'ac-gas-charging': 2200,
    'ac-gas-leak-detection': 499,
    'ac-cooling-problem': 399,
    'ac-not-starting': 399,
    'ac-water-leakage': 499,
    'ac-pcb-repair': 1200,
    'ac-compressor-diagnosis': 499,
    'ac-electrical-fault': 399,
    'ac-sensor-problem': 499,
    'ac-remote-control-problem': 299,
    'ac-preventive-maintenance': 899,
  },
};

export function getWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function getTelLink(phone: string): string {
  return `tel:${phone}`;
}
