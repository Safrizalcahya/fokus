import { Timestamp } from 'firebase/firestore';

export type TrackType = 'ielts' | 'loa' | 'lpdp' | 'cpns';
export type TimeSlotType = 'pagi' | 'siang' | 'malam';
export type PriorityType = 'p0' | 'p1' | 'p2';
export type StudyModeType = 'santai' | 'seimbang' | 'sprint';
export type PracticeLinkType = 'none' | 'ielts' | 'cpns' | 'tbs' | 'writing';
export type UniversityStatusType =
  | 'riset'
  | 'dokumen'
  | 'submitted'
  | 'conditional'
  | 'unconditional';
export type ChecklistCategoryType =
  | 'lpdp_doc'
  | 'lpdp_essay'
  | 'ielts_prep'
  | 'cpns_admin';
export type PracticeTrackType = 'ielts' | 'cpns' | 'tbs';
export type WritingKindType = 'ielts_task1' | 'ielts_task2' | 'lpdp_essay';

export interface UserProfile {
  ownerId: string;
  displayName: string;
  ieltsTargetDate: string;
  lpdpTargetDate: string;
  loaTargetDate: string;
  cpnsTargetDate: string;
  dailyHours: number;
  targetIeltsBand: number;
  studyMode: StudyModeType;
  initialized: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ScheduleTask {
  id: string;
  ownerId: string;
  title: string;
  track: TrackType;
  dayOfWeek: number; // 1 = Senin .. 7 = Minggu
  timeSlot: TimeSlotType;
  durationMinutes: number;
  priority: PriorityType;
  notes: string;
  completed: boolean;
  weekNumber: number;
  practiceTrack: PracticeLinkType;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface UniversityTarget {
  id: string;
  ownerId: string;
  name: string;
  program: string;
  country: string;
  intake: string;
  ieltsRequired: number;
  deadline: string;
  status: UniversityStatusType;
  notes: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ChecklistItem {
  id: string;
  ownerId: string;
  category: ChecklistCategoryType;
  title: string;
  description: string;
  completed: boolean;
  dueDate: string;
  notes: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PracticeSession {
  id: string;
  ownerId: string;
  track: PracticeTrackType;
  category: string;
  score: number;
  maxScore: number;
  correctCount: number;
  totalCount: number;
  durationSeconds: number;
  createdAt?: Timestamp;
}

export interface WritingDraft {
  id: string;
  ownerId: string;
  kind: WritingKindType;
  promptTitle: string;
  content: string;
  wordCount: number;
  rubricChecks: number;
  estimatedBand: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const FIELD_LIMITS = {
  displayName: 80,
  title: 120,
  promptTitle: 160,
  description: 300,
  notes: 400,
  country: 60,
  intake: 40,
  category: 80,
  content: 8000,
} as const;

export const ISO_DATE_RE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

export function clampStr(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function safeIsoDate(value: string, fallback = ''): string {
  const trimmed = value.trim();
  return ISO_DATE_RE.test(trimmed) ? trimmed : fallback;
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function getDaysRemaining(isoDate: string): number {
  if (!ISO_DATE_RE.test(isoDate)) return 0;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = isoDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getTodayDayOfWeek(): number {
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 7 : jsDay; // 1=Mon..7=Sun
}

export const DAY_LABELS: Record<number, string> = {
  1: 'Senin',
  2: 'Selasa',
  3: 'Rabu',
  4: 'Kamis',
  5: 'Jumat',
  6: 'Sabtu',
  7: 'Minggu',
};

export const TRACK_META: Record<
  TrackType,
  { label: string; short: string; colorClass: string; bgSoftClass: string; dotColor: string }
> = {
  ielts: {
    label: 'IELTS',
    short: 'IELTS',
    colorClass: 'text-[#1D4ED8]',
    bgSoftClass: 'bg-[#EFF6FF]',
    dotColor: '#1D4ED8',
  },
  loa: {
    label: 'LoA Unconditional',
    short: 'LoA',
    colorClass: 'text-[#047857]',
    bgSoftClass: 'bg-[#ECFDF5]',
    dotColor: '#047857',
  },
  lpdp: {
    label: 'LPDP Batch 1',
    short: 'LPDP',
    colorClass: 'text-[#B45309]',
    bgSoftClass: 'bg-[#FFFBEB]',
    dotColor: '#B45309',
  },
  cpns: {
    label: 'CPNS (SKD)',
    short: 'CPNS',
    colorClass: 'text-[#6D28D9]',
    bgSoftClass: 'bg-[#F5F3FF]',
    dotColor: '#6D28D9',
  },
};

export const TIME_SLOT_LABELS: Record<TimeSlotType, string> = {
  pagi: 'Pagi',
  siang: 'Siang / Sore',
  malam: 'Malam',
};

export const PRIORITY_LABELS: Record<PriorityType, string> = {
  p0: 'Prioritas Utama (P0)',
  p1: 'Penting (P1)',
  p2: 'Penjaga Ritme (P2)',
};

export const UNIVERSITY_STATUS_LABELS: Record<UniversityStatusType, string> = {
  riset: 'Riset Kampus',
  dokumen: 'Siapkan Dokumen',
  submitted: 'Sudah Submit',
  conditional: 'Conditional LoA',
  unconditional: 'Unconditional LoA',
};

export const CHECKLIST_CATEGORY_LABELS: Record<ChecklistCategoryType, string> = {
  lpdp_doc: 'Berkas LPDP Batch 1',
  lpdp_essay: 'Esai & Wawancara LPDP',
  ielts_prep: 'Persiapan Tes IELTS',
  cpns_admin: 'Kesiapan CPNS (SKD)',
};
