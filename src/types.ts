export type BookingStatus = 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';

export type ACType = 
  | 'Split AC'
  | 'Window AC'
  | 'Inverter AC'
  | 'Non-Inverter AC'
  | 'Cassette AC'
  | 'Duct AC'
  | 'Central AC';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  startingPrice: number | null; // null means "Get Quote"
  iconName: string;
  category: 'Installation' | 'Maintenance' | 'Repair' | 'Gas & Cleaning';
  features: string[];
}

export interface BookingRequest {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  acBrand: string;
  acType: ACType;
  problem: string;
  preferredDate: string;
  preferredTime: string;
  serviceRequired: string;
  estimatedCost?: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  category: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  serviceArea: string;
  workingHours: string;
  googleMapsUrl: string;
  adminPin: string;
  currencySymbol: string;
  servicePrices: Record<string, number>; // serviceId -> price
}

export interface DiagnosisQuestion {
  id: string;
  question: string;
  options: { label: string; value: string; nextQuestionId?: string | null }[];
}

export interface DiagnosisResult {
  title: string;
  description: string;
  possibleCauses: string[];
  diyChecks: string[];
  urgency: 'Low' | 'Medium' | 'High' | 'Emergency';
  recommendedService: string;
}

export interface ErrorCodeInfo {
  brand: string;
  code: string;
  meaning: string;
  basicChecks: string[];
  solution: string;
  requiresTechnician: boolean;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  date: string;
  serviceUsed: string;
  comment: string;
  isPlaceholder?: boolean;
}

export interface ACBrandInfo {
  name: string;
  logoText: string;
  supportedModels: string;
  popularServices: string[];
}
