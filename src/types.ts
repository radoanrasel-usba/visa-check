export type RegionName =
  | 'Southeast Asia'
  | 'East Asia'
  | 'Middle East'
  | 'South Asia'
  | 'Europe'
  | 'North America'
  | 'Africa'
  | 'Oceania'
  | 'Other';

export const REGIONS: RegionName[] = [
  'Southeast Asia',
  'East Asia',
  'Middle East',
  'South Asia',
  'Europe',
  'North America',
  'Africa',
  'Oceania',
  'Other',
];

export interface AirportInfo {
  name: string;
  code: string;
  location: string;
}

export interface SampleImage {
  id: string;
  caption: string;
  url: string;
}

export interface VisaSubtype {
  label: string;
  detail: string;
}

export interface VisaNote {
  type: 'note' | 'alert' | 'warning';
  title: string;
  text: string;
}

export interface VisaCategory {
  id: string;
  title: string;
  description?: string;
  subtypes: VisaSubtype[];
  checklistTitle?: string;
  checklist: string[];
  notes: VisaNote[];
  sampleImages: SampleImage[];
}

export interface VerificationLink {
  label: string;
  url: string;
}

export interface CountryManual {
  id: string;
  name: string;
  region: RegionName;
  capital: string;
  bannerImage?: string;
  locationSummary: string[];
  majorCities: string[];
  airports: AirportInfo[];
  visaCategories: VisaCategory[];
  verificationLinks: VerificationLink[];
  order: number;
  updatedBy: string;
  updatedByUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type StaffRole = 'staff' | 'admin' | 'super_admin';

export interface StaffSession {
  name: string;
  usbaId: string;
  loginTime: string;
}

export interface AuditLogEntry {
  id: string;
  uid: string;
  staffName: string;
  usbaId: string;
  role: StaffRole;
  action: string;
  target: string;
  details: string;
  createdAt?: unknown;
  createdAtMs?: number;
}

export interface AnalyticsEvent {
  id: string;
  uid: string;
  staffName: string;
  usbaId: string;
  page: string;
  countryId: string;
  countryName: string;
  durationSeconds: number;
  createdAt?: unknown;
  createdAtMs?: number;
}

export interface BackupSnapshot {
  id: string;
  uid: string;
  triggerType: 'AUTO_6H' | 'MANUAL' | 'PRE_RESTORE';
  createdByName: string;
  createdByUsbaId: string;
  countryCount: number;
  countriesData: CountryManual[];
  createdAt?: unknown;
  createdAtMs?: number;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  staffName: string;
  role: 'admin' | 'super_admin';
  grantedAt?: unknown;
}
