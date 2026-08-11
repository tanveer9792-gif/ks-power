import { BookingRequest, ContactMessage, BusinessConfig, ReviewItem } from '../types';
import { DEFAULT_BUSINESS_CONFIG } from '../config/business';
import { INITIAL_REVIEWS } from '../data/acData';

const BOOKINGS_KEY = 'kspower_bookings';
const CONTACTS_KEY = 'kspower_contacts';
const CONFIG_KEY = 'kspower_config';
const REVIEWS_KEY = 'kspower_reviews';
const THEME_KEY = 'kspower_theme';

// --- Bookings ---
export async function getBookings(): Promise<BookingRequest[]> {
  try {
    const res = await fetch('/api/bookings');
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local storage:', err);
  }
  const raw = localStorage.getItem(BOOKINGS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveBooking(booking: Omit<BookingRequest, 'id' | 'createdAt' | 'status'>): Promise<BookingRequest> {
  const newBooking: BookingRequest = {
    ...booking,
    id: `KSP-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('API endpoint unreachable, storing locally:', err);
  }

  const list = await getBookings();
  const updated = [newBooking, ...list];
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  return newBooking;
}

export async function updateBookingStatus(id: string, status: BookingRequest['status'], notes?: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes }),
    });
    if (res.ok) return true;
  } catch (err) {
    console.warn('API update failed, updating local state:', err);
  }

  const list = await getBookings();
  const idx = list.findIndex((b) => b.id === id);
  if (idx !== -1) {
    list[idx].status = status;
    if (notes !== undefined) list[idx].notes = notes;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
    return true;
  }
  return false;
}

// --- Contact Messages ---
export async function saveContactMessage(msg: { name: string; phone: string; email?: string; message: string }): Promise<ContactMessage> {
  const newMsg: ContactMessage = {
    ...msg,
    id: `MSG-${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMsg),
    });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Contact API call failed, saving locally:', err);
  }

  const list = await getContactMessages();
  const updated = [newMsg, ...list];
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(updated));
  return newMsg;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const res = await fetch('/api/contact');
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Contact list API failed, falling back:', err);
  }
  const raw = localStorage.getItem(CONTACTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

// --- Config ---
export async function getBusinessConfig(): Promise<BusinessConfig> {
  try {
    const res = await fetch('/api/config');
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Config fetch failed, using local/default:', err);
  }
  const raw = localStorage.getItem(CONFIG_KEY);
  if (raw) {
    try {
      return { ...DEFAULT_BUSINESS_CONFIG, ...JSON.parse(raw) };
    } catch {
      // fallback
    }
  }
  return DEFAULT_BUSINESS_CONFIG;
}

export async function saveBusinessConfig(config: BusinessConfig): Promise<BusinessConfig> {
  try {
    const res = await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Config save API failed, saving locally:', err);
  }
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  return config;
}

// --- Reviews ---
export async function getReviews(): Promise<ReviewItem[]> {
  try {
    const res = await fetch('/api/reviews');
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Reviews API failed:', err);
  }
  const raw = localStorage.getItem(REVIEWS_KEY);
  return raw ? JSON.parse(raw) : INITIAL_REVIEWS;
}

export async function addReview(review: Omit<ReviewItem, 'id' | 'date'>): Promise<ReviewItem> {
  const newRev: ReviewItem = {
    ...review,
    id: `rev-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
  };

  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newRev),
    });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Review API failed, saving locally:', err);
  }

  const list = await getReviews();
  const updated = [newRev, ...list];
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
  return newRev;
}

// --- Theme ---
export function getSavedTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveTheme(theme: 'light' | 'dark') {
  localStorage.setItem(THEME_KEY, theme);
}
