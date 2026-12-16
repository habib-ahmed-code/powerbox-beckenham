import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Home,
  Calendar,
  QrCode,
  Crown,
  User,
  House,
  CalendarDays,
  ScanQrCode,
  CircleUserRound,
  Bell,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Check,
  CheckCircle2,
  AlertTriangle,
  PenTool,
  Eraser,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Flame,
  X,
  Plus,
  Star,
  ChevronDown,
  ChevronUp,
  Info,
  ShieldAlert,
  CreditCard,
  Trash2,
  FileCheck,
  Loader2,
  Image as ImageIcon,
  Upload,
  RefreshCw,
  Lock,
  HeartPulse,
  Activity,
  Dumbbell,
  Stethoscope,
  Pencil,
  Camera,
  LogOut,
  SlidersHorizontal,
} from 'lucide-react';

/**
 * ============================================================================
 * POWERBOX BECKENHAM V8 — LUXURY ATHLETE EDITION (GOAL BAR & SPACING FIXED)
 * ============================================================================
 * Studio: PowerBox Beckenham (9–10 Goodwood Parade, Elmers End, Beckenham BR3 3QZ)
 * Motto:  "Build Power From the Inside Out"
 *
 * V8 CRITICAL FIXES & ARCHITECTURE:
 * 1. Weekly Sessions Goal Bar Fixed: Full 0%–100% sleek 6px crimson progress
 *    track + 30 evenly-spaced vertical ruler ticks spanning 100% width with
 *    clearly visible light-grey remaining ticks (rgba(255,255,255,0.30)) and
 *    a glowing crimson milestone indicator. 100% reactive to live bookings.
 * 2. Compact Home Spacing: Crisp space-y-3 / gap-3 rhythm with zero dead space.
 * 3. ZERO Admin / Coach Portal elements anywhere in the member mobile app.
 * 4. Fresh Splash Start ALWAYS: Zero localStorage / sessionStorage persistence.
 * 5. Solid Dark 95%-Opacity Modals & High-Contrast Floating Bottom Nav Dock.
 * ============================================================================
 */

const ASSET_SLOTS = [
  {
    key: 'splashBg',
    label: 'Splash Background',
    hint: 'Optional custom crimson splash backdrop',
    defaultUrl: '/assets/splash-background.webp',
  },
  {
    key: 'officialLogo',
    label: 'Official Wordmark Logo',
    hint: 'Optional transparent POWERBOX wordmark PNG',
    defaultUrl: '/assets/powerbox-logo.png',
  },
  {
    key: 'onboard1',
    label: 'Onboarding Slide 1',
    hint: 'Build Power From Within',
    defaultUrl: '/assets/onboarding-1.webp',
  },
  {
    key: 'onboard2',
    label: 'Onboarding Slide 2',
    hint: 'Book Live Studio Classes',
    defaultUrl: '/assets/onboarding-2.webp',
  },
  {
    key: 'onboard3',
    label: 'Onboarding Slide 3',
    hint: 'Scan In. Train Hard.',
    defaultUrl: '/assets/onboarding-3.webp',
  },
  {
    key: 'homeHero',
    label: 'Home Hero Banner',
    hint: 'Balanced, well-lit studio athlete visual',
    defaultUrl: '/assets/home-hero.webp',
  },
  {
    key: 'clsBoxing',
    label: 'Class: Adult Boxing',
    hint: 'Sparring & padwork ring photo',
    defaultUrl: '/assets/class-adult-boxing.webp',
  },
  {
    key: 'clsHiit',
    label: 'Class: HIIT + Circuit',
    hint: 'Battle ropes & studio conditioning',
    defaultUrl: '/assets/class-hiit-circuit.webp',
  },
  {
    key: 'clsStrength',
    label: 'Class: Strength',
    hint: 'Barbell & athletic strength',
    defaultUrl: '/assets/class-strength.webp',
  },
  {
    key: 'clsBoxercise',
    label: 'Class: Boxercise',
    hint: 'Shadowboxing & bag rounds',
    defaultUrl: '/assets/class-boxercise.webp',
  },
  {
    key: 'clsYouth',
    label: 'Class: Kids & Teens',
    hint: 'Youth boxing academy',
    defaultUrl: '/assets/class-kids-teens.webp',
  },
];

const ONBOARDING_SLIDES = [
  {
    id: 0,
    photoKey: 'onboard1',
    title: 'Build\nPower From\nWithin',
    body: 'Authentic boxing, HIIT, and strength training in Beckenham. No egos, no intimidation, just great workouts and good people.',
    cta: 'Swipe to Start',
  },
  {
    id: 1,
    photoKey: 'onboard2',
    title: 'Book\nLive Studio\nClasses',
    body: 'Reserve Adult Boxing, HIIT, Strength, Boxercise, and Youth sessions from 06:15 AM to 7:15 PM with live spot tracking.',
    cta: 'Continue',
  },
  {
    id: 2,
    photoKey: 'onboard3',
    title: 'Scan In.\nTrain Hard.',
    body: 'Unlock your offline-ready Digital QR Member Pass, manage linked youth profiles, and track your weekly studio streak.',
    cta: 'Get Started',
  },
];

const PARQ_DECLARATIONS = [
  {
    id: 'heart',
    icon: HeartPulse,
    title: 'Cardiovascular Readiness',
    statement: 'I have no undiagnosed heart condition or doctor-restricted exercise.',
  },
  {
    id: 'chest',
    icon: Activity,
    title: 'No Chest Pain or Dizziness',
    statement: 'I do not experience chest pain, fainting, or dizziness during training.',
  },
  {
    id: 'joints',
    icon: Dumbbell,
    title: 'Joint & Impact Clearance',
    statement: 'My wrists, shoulders, back & knees are fit for boxing, HIIT & lifting.',
  },
  {
    id: 'medical',
    icon: Stethoscope,
    title: 'Medical Disclosure',
    statement: 'I am not taking prescribed medication that restricts intense workouts.',
  },
  {
    id: 'waiver',
    icon: ShieldCheck,
    title: 'Studio Safety Agreement',
    statement: 'I will notify PowerBox Beckenham coaches if my health status changes.',
  },
];

function capitalizeWords(str) {
  return str
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function getYouthBracket(ageVal) {
  const age = Math.min(15, Math.max(3, Number(ageVal) || 6));
  if (age <= 6) {
    return { short: 'Little Champs', range: 'Ages 3–6', full: 'Kids Boxing · Little Champs (3–6)', min: 3, max: 6 };
  }
  if (age <= 9) {
    return { short: 'Junior Boxing', range: 'Ages 7–9', full: 'Kids Boxing · Junior Boxing (7–9)', min: 7, max: 9 };
  }
  return { short: 'Teen Boxing', range: 'Ages 10–15', full: 'Teen Boxing · Youth Conditioning (10–15)', min: 10, max: 15 };
}

const MEMBERSHIP_PLANS = [
  {
    id: '3wk',
    name: '3 Sessions a Week',
    shortName: '3 Sessions / Wk',
    tag: 'ROLLING MONTHLY',
    priceLabel: '£55.00',
    period: '/mo',
    commitment: 'Rolling monthly contract',
    contractEnd: 'Rolling · Cancel anytime',
    excludesAdultBoxing: true,
    weeklyLimit: 3,
    weeklyGoalTarget: 3,
    popular: false,
    perks: [
      'Up to 3 studio sessions per week',
      'HIIT, Strength, Boxercise & Cardio & Core',
      '£0 Joining Fee · Rolling monthly',
      'Excludes specialized Adult Boxing',
    ],
  },
  {
    id: '12mo',
    name: '12 Month Unlimited',
    shortName: '12-Mo Unlimited',
    tag: 'MOST POPULAR',
    priceLabel: '£69.99',
    period: '/mo',
    commitment: '12-month minimum term',
    contractEnd: '02 Dec 2027',
    excludesAdultBoxing: false,
    weeklyLimit: 99,
    weeklyGoalTarget: 4,
    popular: true,
    perks: [
      'Unlimited 7-day studio access',
      'Full Adult Boxing, Sparring & Padwork',
      'Priority waitlist & offline Digital QR Pass',
      '£0 Joining Fee · Stripe UK billing',
    ],
  },
  {
    id: '3mo',
    name: '3 Month Unlimited',
    shortName: '3-Mo Unlimited',
    tag: 'SHORT TERM',
    priceLabel: '£79.99',
    period: '/mo',
    commitment: '3-month minimum term',
    contractEnd: '02 Mar 2027',
    excludesAdultBoxing: false,
    weeklyLimit: 99,
    weeklyGoalTarget: 4,
    popular: false,
    perks: [
      'Unlimited 7-day studio access',
      'Full Adult Boxing, HIIT & Strength',
      '£0 Joining Fee · 3-month commitment',
    ],
  },
  {
    id: 'dropin',
    name: 'Single Drop-In Pass',
    shortName: 'Single Drop-In',
    tag: 'ONE-OFF PASS',
    priceLabel: '£15.00',
    period: '/pass',
    commitment: 'One-off session pass',
    contractEnd: 'No recurring commitment',
    excludesAdultBoxing: false,
    weeklyLimit: 1,
    weeklyGoalTarget: 1,
    compact: true,
    popular: false,
    perks: ['Valid for 1 open session · £0 Joining Fee'],
  },
];

const PAYMENT_METHODS = [
  { id: 'apple_pay', label: 'Apple Pay', sub: 'Instant biometric checkout · UK' },
  { id: 'google_pay', label: 'Google Pay', sub: 'Fast contactless billing · UK' },
  { id: 'card', label: 'Debit / Credit Card', sub: 'Visa •••• 4242 · Exp 09/28' },
  { id: 'bacs', label: 'BACS Direct Debit', sub: 'Sort 20-00-00 · Acc •••• 6789' },
];

const SCHEDULE_WEEK = [
  { key: 'Mon', short: 'Mon', letter: 'M', dateNum: '30', fullLabel: 'Mon, 30 Nov' },
  { key: 'Tue', short: 'Tue', letter: 'T', dateNum: '01', fullLabel: 'Tue, 01 Dec' },
  { key: 'Wed', short: 'Wed', letter: 'W', dateNum: '02', fullLabel: 'Wed, 02 Dec' },
  { key: 'Thu', short: 'Thu', letter: 'T', dateNum: '03', fullLabel: 'Thu, 03 Dec' },
  { key: 'Fri', short: 'Fri', letter: 'F', dateNum: '04', fullLabel: 'Fri, 04 Dec' },
  { key: 'Sat', short: 'Sat', letter: 'S', dateNum: '05', fullLabel: 'Sat, 05 Dec' },
  { key: 'Sun', short: 'Sun', letter: 'S', dateNum: '06', fullLabel: 'Sun, 06 Dec' },
];

const DEC_2026_EVENTS = {
  1: { status: 'attended', label: 'Tue, Dec 1 · HIIT + Circuit · 45m · Checked In', coach: 'Coach Marcus' },
  2: { status: 'today', label: 'Wed, Dec 2 (Today) · 12:30 PM HIIT + Circuit · Booked', coach: 'Coach Marcus' },
  4: { status: 'upcoming', label: 'Fri, Dec 4 · 06:15 AM Strength · Upcoming', coach: 'Coach Elena' },
  5: { status: 'upcoming', label: 'Sat, Dec 5 · 09:00 AM Strength · Upcoming', coach: 'Coach Elena' },
  8: { status: 'attended', label: 'Tue, Dec 8 · Boxercise & Pads · Goal Target', coach: 'Coach Chloe' },
  11: { status: 'attended', label: 'Fri, Dec 11 · Cardio & Core · Planned', coach: 'Coach Marcus' },
};

const INITIAL_CLASSES = [
  {
    id: 'mon-0615',
    day: 'Mon',
    time: '06:15 AM',
    shortTime: '06:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 6,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'mon-0800',
    day: 'Mon',
    time: '08:00 AM',
    shortTime: '08:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 9,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'mon-0900',
    day: 'Mon',
    time: '09:00 AM',
    shortTime: '09:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 12,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'mon-1700',
    day: 'Mon',
    time: '05:00 PM',
    shortTime: '17:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Teens Boxing',
    discipline: 'Kids & Teens',
    coach: 'Coach Habib',
    capacity: 16,
    booked: 6,
    photoKey: 'clsYouth',
    isAdultBoxing: false,
    isYouth: true,
    ageMin: 10,
    ageMax: 15,
    ageLabel: 'Ages 10–15',
    description: 'Youth conditioning, disciplined heavy bag rounds, ring stance, and athletic confidence.',
  },
  {
    id: 'mon-1800',
    day: 'Mon',
    time: '06:00 PM',
    shortTime: '18:00',
    duration: '60m',
    durationFull: '60 min',
    title: 'Adults Boxing',
    discipline: 'Adult Boxing',
    coach: 'Coach Habib',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxing',
    isAdultBoxing: true,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Authentic boxing combinations, defensive head movement, coached padwork, and structured heavy bag rounds.',
  },
  {
    id: 'mon-1900',
    day: 'Mon',
    time: '07:00 PM',
    shortTime: '19:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 12,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'tue-0615',
    day: 'Tue',
    time: '06:15 AM',
    shortTime: '06:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 6,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'tue-0800',
    day: 'Tue',
    time: '08:00 AM',
    shortTime: '08:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 9,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'tue-1230',
    day: 'Tue',
    time: '12:30 PM',
    shortTime: '12:30',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 12,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'tue-1700',
    day: 'Tue',
    time: '05:00 PM',
    shortTime: '17:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 6,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'tue-1800',
    day: 'Tue',
    time: '06:00 PM',
    shortTime: '18:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'wed-0615',
    day: 'Wed',
    time: '06:15 AM',
    shortTime: '06:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 12,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'wed-0800',
    day: 'Wed',
    time: '08:00 AM',
    shortTime: '08:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 6,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'wed-0900',
    day: 'Wed',
    time: '09:00 AM',
    shortTime: '09:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'wed-1230',
    day: 'Wed',
    time: '12:30 PM',
    shortTime: '12:30',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 12,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'wed-1615',
    day: 'Wed',
    time: '04:15 PM',
    shortTime: '16:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'Kids Boxing',
    discipline: 'Kids & Teens',
    coach: 'Coach Habib',
    capacity: 14,
    booked: 6,
    photoKey: 'clsYouth',
    isAdultBoxing: false,
    isYouth: true,
    ageMin: 3,
    ageMax: 9,
    ageLabel: 'Ages 3–9',
    description: 'Split-ring Little Champs (3–6) & Junior Boxing (7–9) skill stations and agility games.',
  },
  {
    id: 'wed-1700',
    day: 'Wed',
    time: '05:00 PM',
    shortTime: '17:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Teens Boxing',
    discipline: 'Kids & Teens',
    coach: 'Coach Habib',
    capacity: 16,
    booked: 9,
    photoKey: 'clsYouth',
    isAdultBoxing: false,
    isYouth: true,
    ageMin: 10,
    ageMax: 15,
    ageLabel: 'Ages 10–15',
    description: 'Youth conditioning, disciplined heavy bag rounds, ring stance, and athletic confidence.',
  },
  {
    id: 'wed-1800',
    day: 'Wed',
    time: '06:00 PM',
    shortTime: '18:00',
    duration: '60m',
    durationFull: '60 min',
    title: 'Adults Boxing',
    discipline: 'Adult Boxing',
    coach: 'Coach Habib',
    capacity: 20,
    booked: 12,
    photoKey: 'clsBoxing',
    isAdultBoxing: true,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Authentic boxing combinations, defensive head movement, coached padwork, and structured heavy bag rounds.',
  },
  {
    id: 'wed-1915',
    day: 'Wed',
    time: '07:15 PM',
    shortTime: '19:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 20,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'thu-0615',
    day: 'Thu',
    time: '06:15 AM',
    shortTime: '06:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'thu-0800',
    day: 'Thu',
    time: '08:00 AM',
    shortTime: '08:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 12,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'thu-1230',
    day: 'Thu',
    time: '12:30 PM',
    shortTime: '12:30',
    duration: '45m',
    durationFull: '45 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 6,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'thu-1800',
    day: 'Thu',
    time: '06:00 PM',
    shortTime: '18:00',
    duration: '60m',
    durationFull: '60 min',
    title: 'Adults Boxing',
    discipline: 'Adult Boxing',
    coach: 'Coach Habib',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxing',
    isAdultBoxing: true,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Authentic boxing combinations, defensive head movement, coached padwork, and structured heavy bag rounds.',
  },
  {
    id: 'thu-1915',
    day: 'Thu',
    time: '07:15 PM',
    shortTime: '19:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 12,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'fri-0615',
    day: 'Fri',
    time: '06:15 AM',
    shortTime: '06:15',
    duration: '45m',
    durationFull: '45 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 6,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'fri-0900',
    day: 'Fri',
    time: '09:00 AM',
    shortTime: '09:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'fri-1700',
    day: 'Fri',
    time: '05:00 PM',
    shortTime: '17:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Teens Boxing',
    discipline: 'Kids & Teens',
    coach: 'Coach Habib',
    capacity: 16,
    booked: 12,
    photoKey: 'clsYouth',
    isAdultBoxing: false,
    isYouth: true,
    ageMin: 10,
    ageMax: 15,
    ageLabel: 'Ages 10–15',
    description: 'Youth conditioning, disciplined heavy bag rounds, ring stance, and athletic confidence.',
  },
  {
    id: 'fri-1800',
    day: 'Fri',
    time: '06:00 PM',
    shortTime: '18:00',
    duration: '45m',
    durationFull: '45 min',
    title: 'Cardio & Core',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 6,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'sat-0700',
    day: 'Sat',
    time: '07:00 AM',
    shortTime: '07:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 9,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
  {
    id: 'sat-0800',
    day: 'Sat',
    time: '08:00 AM',
    shortTime: '08:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'HIIT + Circuit',
    discipline: 'HIIT',
    coach: 'Coach Marcus',
    capacity: 20,
    booked: 12,
    photoKey: 'clsHiit',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'High-output conditioning combining battle ropes, assault bikes, kettlebells, and boxing cardio intervals.',
  },
  {
    id: 'sat-0900',
    day: 'Sat',
    time: '09:00 AM',
    shortTime: '09:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 6,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'sat-1000',
    day: 'Sat',
    time: '10:00 AM',
    shortTime: '10:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'Kids Boxing',
    discipline: 'Kids & Teens',
    coach: 'Coach Habib',
    capacity: 14,
    booked: 9,
    photoKey: 'clsYouth',
    isAdultBoxing: false,
    isYouth: true,
    ageMin: 3,
    ageMax: 9,
    ageLabel: 'Ages 3–9',
    description: 'Split-ring Little Champs (3–6) & Junior Boxing (7–9) skill stations and agility games.',
  },
  {
    id: 'sun-0900',
    day: 'Sun',
    time: '09:00 AM',
    shortTime: '09:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'Strength',
    discipline: 'Strength',
    coach: 'Coach Elena',
    capacity: 18,
    booked: 12,
    photoKey: 'clsStrength',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Progressive compound lifting and rotational core strength engineered for athletic punching power.',
  },
  {
    id: 'sun-1000',
    day: 'Sun',
    time: '10:00 AM',
    shortTime: '10:00',
    duration: '50m',
    durationFull: '50 min',
    title: 'Boxercise',
    discipline: 'Boxercise',
    coach: 'Coach Chloe',
    capacity: 20,
    booked: 6,
    photoKey: 'clsBoxercise',
    isAdultBoxing: false,
    isYouth: false,
    ageLabel: 'Adult 16+',
    description: 'Non-contact boxing fitness blending shadowboxing, fast padwork drills, and core rounds.',
  },
];

const ATTENDANCE_HISTORY = [
  { id: 'att-1', title: 'HIIT + Circuit Express', coach: 'Coach Marcus', date: 'Tue, Dec 1 · 06:15 AM', kcal: '560 kcal' },
  { id: 'att-2', title: 'Saturday Team HIIT', coach: 'Coach Marcus', date: 'Sat, Nov 28 · 08:00 AM', kcal: '625 kcal' },
  { id: 'att-3', title: 'Boxercise & Pads', coach: 'Coach Chloe', date: 'Thu, Nov 26 · 06:15 AM', kcal: '495 kcal' },
];

const STUDIO_FAQS = [
  {
    q: 'Where is parking near 9–10 Goodwood Parade?',
    a: 'Street parking is available directly outside Goodwood Parade and surrounding Elmers End roads. Elmers End Rail & Tramlink station is a 2-minute walk away.',
  },
  {
    q: 'Do I need to bring my own boxing gloves?',
    a: 'Sanitized studio gloves are available to borrow for beginners. Wear comfortable gym kit, clean indoor trainers, and bring water. Hand wraps are sold at reception.',
  },
  {
    q: 'How does the 2-hour cancellation rule work?',
    a: 'Cancel any booked session free up to 2 hours prior to start time. Your spot is automatically promoted to the next waitlisted member via push notification.',
  },
];

// ============================================================================
// REUSABLE BRAND & LUXURY LIQUID GLASS COMPONENTS
// ============================================================================

const SplashAngularPWatermark = () => (
  <svg
    viewBox="0 0 360 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute top-6 -left-3 w-[350px] h-[390px]"
    style={{ opacity: 0.34 }}
    aria-hidden="true"
  >
    <path
      d="M84 44H244C304 44 338 82 326 140C315 194 272 228 210 228H154L198 184H212C242 184 260 168 265 142C270 118 256 102 226 102H144L176 138L128 190L158 190L104 248L142 248L28 364L74 222L44 222L84 44Z"
      fill="#9B242D"
    />
    <path
      d="M158 96H222C244 96 254 108 250 128C246 148 232 160 208 160H168L158 96Z"
      fill="#4D0A10"
      fillOpacity="0.65"
    />
    <path
      d="M96 112L126 112L108 194L134 194L62 294L84 212L60 212L96 112Z"
      fill="#B8323C"
      fillOpacity="0.45"
    />
  </svg>
);

const OnboardingSwipeCTA = ({ label, onClick, onBack }: { label: string; onClick: () => void; onBack?: (() => void) | null }) => (
  <div className="flex items-center gap-2.5 w-full">
    {onBack && (
      <button
        type="button"
        onClick={onBack}
        aria-label="Previous slide"
        className="w-[54px] h-[54px] rounded-full bg-[#121216]/80 backdrop-blur-xl border border-white/15 hover:border-white/30 flex items-center justify-center text-white shrink-0 transition-all active:scale-95"
      >
        <ChevronLeft className="w-5 h-5 stroke-[1.8]" />
      </button>
    )}
    <button
      type="button"
      onClick={onClick}
      className="group flex-1 h-[54px] p-1.5 pr-5 rounded-full backdrop-blur-xl flex items-center justify-between transition-all active:scale-[0.985]"
      style={{
        background:
          'linear-gradient(90deg, rgba(168,24,36,0.82) 0%, rgba(72,12,18,0.86) 60%, rgba(22,8,10,0.9) 100%)',
        border: '1px solid rgba(230,57,70,0.45)',
        boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
      }}
    >
      <span
        className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-white shrink-0 transition-transform group-hover:translate-x-1"
        style={{
          background: 'linear-gradient(135deg, #E63946 0%, #FF3347 100%)',
          boxShadow: '0 0 22px rgba(230,57,70,0.65)',
        }}
      >
        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
      </span>
      <span className="text-[13.5px] font-medium tracking-tight text-white">{label}</span>
      <span className="flex items-center gap-0.5 text-white/75 group-hover:text-white transition-colors">
        <ChevronRight className="w-3.5 h-3.5 opacity-45" />
        <ChevronRight className="w-3.5 h-3.5 -ml-1.5 opacity-75" />
        <ChevronRight className="w-3.5 h-3.5 -ml-1.5 opacity-100" />
      </span>
    </button>
  </div>
);

const CrimsonPillButton = ({ children, onClick, type = 'button', disabled = false, className = '' }: { children: React.ReactNode; onClick?: () => void; type?: 'button' | 'submit' | 'reset'; disabled?: boolean; className?: string }) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`w-full h-[52px] px-6 rounded-full font-medium text-[14px] tracking-tight text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 ${className}`}
    style={{
      background: 'linear-gradient(135deg, #E63946 0%, #FF3347 100%)',
      boxShadow: '0 10px 28px rgba(230,57,70,0.38)',
    }}
  >
    {children}
  </button>
);

const GoogleSvg = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
    <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8v-2.4z" />
    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 19.9 7.4 23 12 23z" />
  </svg>
);

const AppleSvg = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

const SpaciousSignaturePad = ({ onSignChange, clearTrigger }) => {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const hasInkRef = useRef(false);
  const [hasStrokes, setHasStrokes] = useState(false);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#FFFFFF';
  }, []);

  useEffect(() => {
    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  }, [initCanvas]);

  useEffect(() => {
    if (clearTrigger > 0) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasInkRef.current = false;
      setHasStrokes(false);
      onSignChange(false, '');
    }
  }, [clearTrigger, onSignChange]);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onDown = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const onMove = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!hasInkRef.current) {
      hasInkRef.current = true;
      setHasStrokes(true);
    }
  };

  const onUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (hasInkRef.current && canvasRef.current) {
      try {
        onSignChange(true, canvasRef.current.toDataURL('image/png'));
      } catch {
        onSignChange(true, '');
      }
    }
  };

  const autoSignDemo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(32, rect.height * 0.65);
    ctx.bezierCurveTo(62, 32, 86, 32, 80, rect.height * 0.68);
    ctx.bezierCurveTo(76, rect.height * 0.48, 120, 52, 150, rect.height * 0.62);
    ctx.bezierCurveTo(172, rect.height * 0.72, 196, 54, 222, rect.height * 0.54);
    ctx.bezierCurveTo(244, rect.height * 0.44, 274, rect.height * 0.62, 304, rect.height * 0.5);
    ctx.stroke();
    hasInkRef.current = true;
    setHasStrokes(true);
    try {
      onSignChange(true, canvas.toDataURL('image/png'));
    } catch {
      onSignChange(true, '');
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative w-full h-[180px] rounded-[22px] bg-[#14141A] border border-white/[0.08] overflow-hidden touch-none">
        <div className="pointer-events-none absolute inset-x-5 bottom-10 border-b border-dotted border-white/15" />
        {!hasStrokes && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-5 text-center px-6">
            <PenTool className="w-5 h-5 text-zinc-500 mb-2 opacity-70" />
            <p className="text-xs font-light text-zinc-500">Sign above the line</p>
          </div>
        )}
        <canvas
          ref={canvasRef}
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onTouchStart={onDown}
          onTouchMove={onMove}
          onTouchEnd={onUp}
          className="w-full h-full cursor-crosshair block"
        />
        <div className="pointer-events-none absolute left-5 bottom-3 text-[10px] text-zinc-600 tracking-wide">
          Member Digital Signature
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={autoSignDemo}
          className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-4 transition-colors"
        >
          Auto-sign demo signature
        </button>
      </div>
    </div>
  );
};

const YouthAgeRuler = ({ age, onChange }) => {
  const bracket = getYouthBracket(age);
  const ages = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  return (
    <div className="rounded-2xl bg-[#101015] border border-white/[0.08] p-4 space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Auto-Assigned Bracket</p>
          <p className="text-xs font-medium text-[#E63946] mt-0.5">{bracket.full}</p>
        </div>
        <div className="flex items-baseline gap-1 tabular-nums">
          <span className="text-[28px] font-light text-white leading-none">{age}</span>
          <span className="text-[11px] text-zinc-500">yrs</span>
        </div>
      </div>

      <div className="pt-1">
        <div className="flex items-end justify-between h-10 px-0.5">
          {ages.map((a) => {
            const active = a === age;
            const major = a === 3 || a === 6 || a === 9 || a === 12 || a === 15;
            return (
              <button
                key={a}
                type="button"
                onClick={() => onChange(a)}
                className="flex flex-col items-center justify-end gap-1.5 flex-1 group"
                aria-label={`Age ${a}`}
              >
                <span
                  className={`w-[2px] rounded-full transition-all ${
                    active
                      ? 'h-7 bg-[#E63946] shadow-[0_0_12px_rgba(230,57,70,0.9)]'
                      : major
                      ? 'h-4 bg-white/35 group-hover:bg-white/65'
                      : 'h-2.5 bg-white/15 group-hover:bg-white/40'
                  }`}
                />
                <span
                  className={`text-[9px] tabular-nums ${
                    active ? 'text-[#E63946] font-semibold' : major ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {a}
                </span>
              </button>
            );
          })}
        </div>
        <input
          type="range"
          min="3"
          max="15"
          step="1"
          value={age}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full mt-2 accent-[#E63946] h-1 bg-white/10 rounded-full cursor-pointer"
        />
      </div>
    </div>
  );
};

const StreakRadialGauge = ({ streakWeeks = 6, percent = 82 }) => {
  const radius = 38;
  const cx = 52;
  const cy = 50;
  const startAngle = -210;
  const totalSweep = 240;
  const currentAngle = startAngle + (percent / 100) * totalSweep;

  const polar = (r, deg) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const arcPath = (r, a1, a2) => {
    const s = polar(r, a1);
    const e = polar(r, a2);
    const large = a2 - a1 <= 180 ? '0' : '1';
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  };

  const tip = polar(radius - 7, currentAngle);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width="104" height="80" viewBox="0 0 104 80" className="overflow-visible">
        <defs>
          <linearGradient id="v8GaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C0E17" />
            <stop offset="55%" stopColor="#E63946" />
            <stop offset="100%" stopColor="#FF5260" />
          </linearGradient>
        </defs>
        <path
          d={arcPath(radius, startAngle, startAngle + totalSweep)}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d={arcPath(radius, startAngle, currentAngle)}
          fill="none"
          stroke="url(#v8GaugeGrad)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line x1={cx} y1={cy} x2={tip.x} y2={tip.y} stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="3.5" fill="#E63946" />
      </svg>
      <div className="-mt-3 text-center">
        <p className="text-[20px] font-semibold text-white tabular-nums leading-none">{streakWeeks} Wk</p>
        <p className="text-[10px] text-zinc-400 mt-1">Active Streak</p>
      </div>
    </div>
  );
};

const AuthenticVectorQR25 = ({ seedId = 'PBX-2026-8419', size = 180 }) => {
  const N = 25;

  const matrix = useMemo(() => {
    const grid = Array.from({ length: N }, () => Array(N).fill(0));
    const reserved = Array.from({ length: N }, () => Array(N).fill(false));

    const reserveFinder = (top, left) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = top + r;
          const cc = left + c;
          if (rr >= 0 && rr < N && cc >= 0 && cc < N) {
            reserved[rr][cc] = true;
            grid[rr][cc] = 0;
          }
        }
      }
    };
    reserveFinder(0, 0);
    reserveFinder(0, N - 7);
    reserveFinder(N - 7, 0);

    for (let r = 16; r <= 20; r++) {
      for (let c = 16; c <= 20; c++) {
        reserved[r][c] = true;
        const dr = Math.abs(r - 18);
        const dc = Math.abs(c - 18);
        grid[r][c] = Math.max(dr, dc) === 2 || (dr === 0 && dc === 0) ? 1 : 0;
      }
    }

    for (let i = 8; i < N - 8; i++) {
      reserved[6][i] = true;
      grid[6][i] = i % 2 === 0 ? 1 : 0;
      reserved[i][6] = true;
      grid[i][6] = i % 2 === 0 ? 1 : 0;
    }

    reserved[N - 8][8] = true;
    grid[N - 8][8] = 1;

    for (let r = 10; r <= 14; r++) {
      for (let c = 10; c <= 14; c++) {
        reserved[r][c] = true;
        grid[r][c] = 0;
      }
    }

    let hash = 2166136261;
    for (let i = 0; i < seedId.length; i++) {
      hash ^= seedId.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!reserved[r][c]) {
          let mix = hash ^ Math.imul(r + 17, 374761393) ^ Math.imul(c + 31, 668265263);
          mix = Math.imul(mix ^ (mix >>> 13), 1274126177);
          grid[r][c] = ((mix ^ (mix >>> 16)) >>> 0) % 100 < 51 ? 1 : 0;
        }
      }
    }
    return grid;
  }, [seedId]);

  const finders = [
    { r: 0, c: 0 },
    { r: 0, c: N - 7 },
    { r: N - 7, c: 0 },
  ];

  return (
    <div className="relative inline-flex items-center justify-center bg-white p-3.5 rounded-2xl shadow-[0_16px_42px_rgba(0,0,0,0.85)]">
      <svg width={size} height={size} viewBox={`0 0 ${N} ${N}`} className="block" role="img" aria-label={`QR ${seedId}`}>
        <rect x="0" y="0" width={N} height={N} fill="#FFFFFF" />
        {finders.map(({ r, c }, idx) => (
          <g key={idx}>
            <rect x={c} y={r} width="7" height="7" rx="1.1" fill="#09090B" />
            <rect x={c + 1} y={r + 1} width="5" height="5" rx="0.65" fill="#FFFFFF" />
            <rect x={c + 2} y={r + 2} width="3" height="3" rx="0.4" fill="#09090B" />
          </g>
        ))}
        {matrix.map((row, r) =>
          row.map((val, c) =>
            val === 1 ? (
              <rect key={`${r}-${c}`} x={c + 0.06} y={r + 0.06} width="0.88" height="0.88" rx="0.18" fill="#09090B" />
            ) : null
          )
        )}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-9 h-9 rounded-xl bg-white p-[3px] shadow-md flex items-center justify-center">
          <div
            className="w-full h-full rounded-[9px] flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #E63946 0%, #C81E2B 100%)' }}
          >
            <span className="text-[14px] font-bold text-white leading-none">P</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN POWERBOX BECKENHAM V8 APPLICATION
// ============================================================================

export default function App() {
  // Always starts fresh on Screen 01 ('splash') — ZERO localStorage / sessionStorage
  const [screen, setScreen] = useState('splash'); // 'splash' | 'onboarding' | 'auth' | 'parq' | 'family' | 'all_set' | 'main'
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'schedule' | 'qr' | 'plans' | 'profile'
  const [splashProgress, setSplashProgress] = useState(0);

  // Custom Local Assets Drawer
  const [showAssetDrawer, setShowAssetDrawer] = useState(false);
  const [customAssets, setCustomAssets] = useState({});
  const objectUrlsRef = useRef([]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      });
    };
  }, []);

  const assets = useMemo(() => {
    const map: Record<string, string> = {};
    ASSET_SLOTS.forEach((s) => {
      map[s.key] = customAssets[s.key] || s.defaultUrl;
    });
    return map;
  }, [customAssets]);

  const handleUploadAsset = (key, file) => {
    if (!file) return;
    try {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      setCustomAssets((prev) => ({ ...prev, [key]: url }));
      showToast('Asset Loaded', 'Preview updated live.');
    } catch {
      showToast('Upload Error', 'Could not load selected image file.');
    }
  };

  // Floating Toast
  const [toast, setToast] = useState(null);
  const showToast = useCallback((title, message, tone = 'crimson') => {
    setToast({ id: Date.now(), title, message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Live UK GMT Clock
  const [ukClock, setUkClock] = useState(() => {
    try {
      return `${new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Europe/London',
      }).format(new Date())} GMT`;
    } catch {
      return '';
    }
  });
  useEffect(() => {
    const tick = () => {
      try {
        const s = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: 'Europe/London',
        }).format(new Date());
        setUkClock(`${s} GMT`);
      } catch {
        setUkClock('');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Screen 01: 2.2s Auto-Advance Progress Line
  useEffect(() => {
    if (screen !== 'splash') return;
    setSplashProgress(0);
    const start = performance.now();
    const duration = 2200;
    let rafId;
    const frame = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setSplashProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(frame);
      } else {
        setScreen('onboarding');
      }
    };
    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [screen]);

  // Onboarding Slide Index
  const [slideIdx, setSlideIdx] = useState(0);

  // Screen 05: Auth State
  const [authMode, setAuthMode] = useState('signup');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Master User Profile (Zero Fake Children by Default)
  const [parentProfile, setParentProfile] = useState({
    id: 'parent-master',
    firstName: 'Alex',
    lastName: 'Mercer',
    name: 'Alex Mercer',
    email: 'alex.mercer@beckenham.co.uk',
    phone: '+44 7497 123456',
    avatarUrl: '',
    memberId: 'PBX-2026-8419',
    initials: 'AM',
    planId: '3wk',
    paymentMethodId: 'apple_pay',
    nextBillingDate: '02 Jan 2027',
    streakWeeks: 6,
    totalSessions: 18,
    baseCompletedThisWeek: 1, // + 1 booked = 2/3 (67%) initially, updates live on book/cancel!
    isChild: false,
  });

  const [childrenProfiles, setChildrenProfiles] = useState([]);
  const [bookingForMode, setBookingForMode] = useState('myself');
  const [activeProfileId, setActiveProfileId] = useState('parent-master');
  const [showFamilyMenu, setShowFamilyMenu] = useState(false);

  // Screen 06: PAR-Q State
  const [parqConfirmed, setParqConfirmed] = useState({
    heart: true,
    chest: true,
    joints: true,
    medical: false,
    waiver: false,
  });
  const [emergencyName, setEmergencyName] = useState('Sarah Mercer');
  const [emergencyPhone, setEmergencyPhone] = useState('+44 7700 900412');
  const [medicalNotes, setMedicalNotes] = useState('No active injuries. Left wrist wrapped for heavy bag.');
  const [isSigned, setIsSigned] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState('');
  const [clearSigCount, setClearSigCount] = useState(0);
  const [waiverError, setWaiverError] = useState('');
  const [parqAudit, setParqAudit] = useState({
    auditId: 'PB-PARQ-88412',
    signedAt: '02 Dec 2026 · 09:41 GMT',
    signatureUrl: '',
  });

  // Screen 07 & Profile Youth Builder / Editor
  const [draftChildName, setDraftChildName] = useState('');
  const [draftChildAge, setDraftChildAge] = useState(7);
  const [familyError, setFamilyError] = useState('');
  const [showYouthSheet, setShowYouthSheet] = useState(false);
  const [editingYouthId, setEditingYouthId] = useState(null);
  const [sheetChildName, setSheetChildName] = useState('');
  const [sheetChildAge, setSheetChildAge] = useState(8);

  // Edit Profile Sheet State
  const [showEditProfileSheet, setShowEditProfileSheet] = useState(false);
  const [editFirstName, setEditFirstName] = useState('');
  const [editLastName, setEditLastName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmergencyName, setEditEmergencyName] = useState('');
  const [editEmergencyPhone, setEditEmergencyPhone] = useState('');
  const [editMedicalNotes, setEditMedicalNotes] = useState('');
  const [editAvatarUrl, setEditAvatarUrl] = useState('');

  // Notification Preferences & Payment Methods Sheets
  const [showNotifPrefsSheet, setShowNotifPrefsSheet] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({
    reminders24h: true,
    reminders1h: true,
    waitlistAlerts: true,
    studioBroadcasts: false,
  });
  const [showPaymentMethodsSheet, setShowPaymentMethodsSheet] = useState(false);

  // Notifications & Calendar State
  const [showNotifSheet, setShowNotifSheet] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'Boxercise Conditioning in 1 hr',
      body: 'Coach Chloe is ready at Elmers End (12:30 PM). Have your QR pass ready.',
      time: '12m ago',
      unread: true,
    },
    {
      id: 'n-2',
      title: 'Waitlist Spot Opened',
      body: 'A spot opened for Wed 19:15 Strength & Core Engine — reserve in 1 tap.',
      time: '45m ago',
      unread: true,
    },
    {
      id: 'n-3',
      title: 'PAR-Q Health Waiver Verified',
      body: 'Your digital health clearance is stored with timestamped audit.',
      time: 'Today',
      unread: false,
    },
  ]);
  const [calendarView, setCalendarView] = useState('month');
  const [selectedCalDay, setSelectedCalDay] = useState(2);

  // Schedule & Booking State
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [bookings, setBookings] = useState([
    {
      id: 'bk-init-1',
      profileId: 'parent-master',
      classId: 'wed-1230',
      status: 'Booked',
      dateLabel: 'Wed, 02 Dec',
    },
  ]);
  const [selectedDay, setSelectedDay] = useState('Wed');
  const [disciplineFilter, setDisciplineFilter] = useState('All');
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [bookingAttendeeId, setBookingAttendeeId] = useState('parent-master');
  const [justBookedClassId, setJustBookedClassId] = useState(null);

  // Tab 3 (QR Pass) Sub-Switch
  const [qrView, setQrView] = useState('pass');
  const [bookingsSubTab, setBookingsSubTab] = useState('upcoming');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Tab 4 (Stripe UK Checkout)
  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('apple_pay');
  const [processingPay, setProcessingPay] = useState(false);
  const [confirmedPlan, setConfirmedPlan] = useState(null);

  // Tab 5 (Profile Modals & FAQs)
  const [showParqVaultModal, setShowParqVaultModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Derived Entities
  const allProfiles = useMemo(() => [parentProfile, ...childrenProfiles], [parentProfile, childrenProfiles]);
  const activeProfile = useMemo(
    () => allProfiles.find((p) => p.id === activeProfileId) || parentProfile,
    [allProfiles, activeProfileId, parentProfile]
  );
  const activePlan = useMemo(
    () => MEMBERSHIP_PLANS.find((p) => p.id === parentProfile.planId) || MEMBERSHIP_PLANS[0],
    [parentProfile.planId]
  );
  const activePaymentMethodObj = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === parentProfile.paymentMethodId) || PAYMENT_METHODS[0],
    [parentProfile.paymentMethodId]
  );
  const activeBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.profileId === activeProfile.id)
        .map((b) => ({ ...b, session: classes.find((c) => c.id === b.classId) }))
        .filter((b) => b.session),
    [bookings, activeProfile.id, classes]
  );
  const nextBooked = activeBookings.find((b) => b.status === 'Booked');
  const selectedClass = useMemo(() => classes.find((c) => c.id === selectedClassId) || null, [classes, selectedClassId]);
  const unreadCount = notifications.filter((n) => n.unread).length;
  const parqConfirmedCount = Object.values(parqConfirmed).filter(Boolean).length;
  const allParqConfirmed = parqConfirmedCount === PARQ_DECLARATIONS.length;

  // Smart Schedule Filter
  const filteredScheduleClasses = useMemo(() => {
    return classes.filter((cls) => {
      if (cls.day !== selectedDay) return false;
      if (activeProfile.isChild && disciplineFilter === 'All') {
        if (!cls.isYouth) return false;
        return activeProfile.age >= cls.ageMin && activeProfile.age <= cls.ageMax;
      }
      if (disciplineFilter !== 'All' && cls.discipline !== disciplineFilter) return false;
      return true;
    });
  }, [classes, selectedDay, disciplineFilter, activeProfile]);

  // Open Edit Profile Sheet
  const openEditProfile = () => {
    setEditFirstName(parentProfile.firstName);
    setEditLastName(parentProfile.lastName);
    setEditEmail(parentProfile.email);
    setEditPhone(parentProfile.phone);
    setEditEmergencyName(emergencyName);
    setEditEmergencyPhone(emergencyPhone);
    setEditMedicalNotes(medicalNotes);
    setEditAvatarUrl(parentProfile.avatarUrl || '');
    setShowEditProfileSheet(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanFirst = capitalizeWords(editFirstName || parentProfile.firstName);
    const cleanLast = capitalizeWords(editLastName || '');
    const fullName = cleanLast ? `${cleanFirst} ${cleanLast}` : cleanFirst;
    const initials = `${cleanFirst[0] || 'A'}${cleanLast ? cleanLast[0] : cleanFirst[1] || 'M'}`.toUpperCase();

    setParentProfile((prev) => ({
      ...prev,
      firstName: cleanFirst,
      lastName: cleanLast,
      name: fullName,
      initials,
      email: editEmail.trim() || prev.email,
      phone: editPhone.trim() || prev.phone,
      avatarUrl: editAvatarUrl,
    }));
    setEmergencyName(editEmergencyName.trim() || emergencyName);
    setEmergencyPhone(editEmergencyPhone.trim() || emergencyPhone);
    setMedicalNotes(editMedicalNotes.trim());
    setShowEditProfileSheet(false);
    showToast('Profile updated ✓', 'Your details, avatar & pass are synced.');
  };

  const handleProfilePhotoUpload = (file) => {
    if (!file) return;
    try {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      setEditAvatarUrl(url);
    } catch {
      showToast('Upload Error', 'Could not load profile photo.');
    }
  };

  // Replay from Splash
  const handleReplayFromSplash = () => {
    setScreen('splash');
    setActiveTab('home');
    setSplashProgress(0);
    setSlideIdx(0);
    setAuthMode('signup');
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');
    setAuthError('');
    setParentProfile({
      id: 'parent-master',
      firstName: 'Alex',
      lastName: 'Mercer',
      name: 'Alex Mercer',
      email: 'alex.mercer@beckenham.co.uk',
      phone: '+44 7497 123456',
      avatarUrl: '',
      memberId: 'PBX-2026-8419',
      initials: 'AM',
      planId: '3wk',
      paymentMethodId: 'apple_pay',
      nextBillingDate: '02 Jan 2027',
      streakWeeks: 6,
      totalSessions: 18,
      baseCompletedThisWeek: 1,
      isChild: false,
    });
    setChildrenProfiles([]);
    setBookingForMode('myself');
    setActiveProfileId('parent-master');
    setShowFamilyMenu(false);
    setParqConfirmed({ heart: true, chest: true, joints: true, medical: false, waiver: false });
    setEmergencyName('Sarah Mercer');
    setEmergencyPhone('+44 7700 900412');
    setMedicalNotes('No active injuries. Left wrist wrapped for heavy bag.');
    setIsSigned(false);
    setSignatureDataUrl('');
    setClearSigCount((c) => c + 1);
    setWaiverError('');
    setDraftChildName('');
    setDraftChildAge(7);
    setFamilyError('');
    setShowNotifSheet(false);
    setClasses(INITIAL_CLASSES);
    setBookings([
      { id: 'bk-init-1', profileId: 'parent-master', classId: 'wed-1230', status: 'Booked', dateLabel: 'Wed, 02 Dec' },
    ]);
    setSelectedDay('Wed');
    setDisciplineFilter('All');
    setSelectedClassId(null);
    setJustBookedClassId(null);
    setQrView('pass');
    setCheckoutPlan(null);
    setConfirmedPlan(null);
    setShowYouthSheet(false);
    setEditingYouthId(null);
    setShowEditProfileSheet(false);
    setShowNotifPrefsSheet(false);
    setShowPaymentMethodsSheet(false);
    setShowParqVaultModal(false);
    setToast(null);
  };

  const handleSignatureChange = useCallback((signed, url) => {
    setIsSigned(signed);
    setSignatureDataUrl(url);
  }, []);

  const handleInstantDemoLogin = () => {
    setAuthError('');
    setChildrenProfiles([]);
    setActiveProfileId('parent-master');
    setScreen('main');
    setActiveTab('home');
    showToast('Welcome back, Alex!', 'Signed in to PowerBox Beckenham.');
  };

  const handleAuthSubmit = (e, social = null) => {
    if (e) e.preventDefault();
    setAuthError('');

    if (social) {
      if (authMode === 'signup') setScreen('parq');
      else {
        setChildrenProfiles([]);
        setActiveProfileId('parent-master');
        setScreen('main');
        setActiveTab('home');
      }
      return;
    }

    if (authMode === 'signup' && !firstName.trim()) {
      setAuthError('Enter your First Name or tap Instant Demo Login.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setAuthError('Please enter a valid UK email address.');
      return;
    }
    if (password.trim().length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    if (authMode === 'signup') {
      const f = capitalizeWords(firstName);
      const l = capitalizeWords(lastName);
      const full = l ? `${f} ${l}` : f;
      const initials = `${f[0] || 'A'}${l ? l[0] : f[1] || 'M'}`.toUpperCase();
      setParentProfile((prev) => ({ ...prev, firstName: f, lastName: l, name: full, email: email.trim(), initials }));
      setScreen('parq');
    } else {
      const f = capitalizeWords(email.split('@')[0].split(/[._-]/)[0] || 'Alex');
      setParentProfile((prev) => ({
        ...prev,
        firstName: f,
        name: `${f} Mercer`,
        email: email.trim(),
        initials: `${f[0] || 'A'}M`.toUpperCase(),
      }));
      setChildrenProfiles([]);
      setActiveProfileId('parent-master');
      setScreen('main');
      setActiveTab('home');
    }
  };

  const handleParqSubmit = () => {
    setWaiverError('');
    if (!allParqConfirmed) {
      setWaiverError('Please confirm all 5 PAR-Q health declarations (or tap "Confirm All").');
      return;
    }
    if (!emergencyName.trim() || !emergencyPhone.trim()) {
      setWaiverError('Please provide an Emergency Contact name and UK phone number.');
      return;
    }
    if (!isSigned) {
      setWaiverError('Please draw your signature in the signature pad above.');
      return;
    }
    setParqAudit({
      auditId: `PB-PARQ-${Math.floor(10000 + Math.random() * 89999)}`,
      signedAt: `02 Dec 2026 · ${ukClock}`,
      signatureUrl: signatureDataUrl,
    });
    setScreen('family');
  };

  const addChildProfile = (rawName, ageVal, makeActive = false) => {
    const clean = capitalizeWords(rawName);
    if (!clean) return null;
    const age = Math.min(15, Math.max(3, Number(ageVal) || 7));
    const bracket = getYouthBracket(age);
    const fName = clean.split(/\s+/)[0];
    const initials = clean
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const child = {
      id: `child-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      firstName: fName,
      name: clean,
      age,
      bracket,
      memberId: `PBX-YTH-${fName.toUpperCase().slice(0, 3)}-${age}${Math.floor(10 + Math.random() * 89)}`,
      initials: initials || fName.slice(0, 2).toUpperCase(),
      streakWeeks: 1,
      totalSessions: 4,
      baseCompletedThisWeek: 1,
      isChild: true,
    };

    setChildrenProfiles((prev) => [...prev, child]);
    if (makeActive) setActiveProfileId(child.id);
    return child;
  };

  const updateChildProfile = (childId, rawName, ageVal) => {
    const clean = capitalizeWords(rawName);
    if (!clean) return;
    const age = Math.min(15, Math.max(3, Number(ageVal) || 7));
    const bracket = getYouthBracket(age);
    const fName = clean.split(/\s+/)[0];
    const initials = clean
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    setChildrenProfiles((prev) =>
      prev.map((c) =>
        c.id === childId
          ? { ...c, name: clean, firstName: fName, initials: initials || fName.slice(0, 2).toUpperCase(), age, bracket }
          : c
      )
    );
  };

  const removeChildProfile = (childId) => {
    setChildrenProfiles((prev) => {
      const next = prev.filter((c) => c.id !== childId);
      if (activeProfileId === childId) setActiveProfileId('parent-master');
      return next;
    });
    setBookings((prev) => prev.filter((b) => b.profileId !== childId));
    showToast('Youth Profile Removed', 'Profile unlinked from your account.', 'neutral');
  };

  const handleFamilyComplete = () => {
    setFamilyError('');
    if (bookingForMode === 'myself') {
      setChildrenProfiles([]);
      setActiveProfileId('parent-master');
      setScreen('all_set');
      return;
    }

    let list = [...childrenProfiles];
    if (draftChildName.trim()) {
      const added = addChildProfile(draftChildName, draftChildAge, false);
      if (added) {
        list = [...list, added];
        setDraftChildName('');
      }
    }

    if (list.length === 0) {
      setFamilyError('Please add at least one child (Ages 3–15), or select "Just Myself".');
      return;
    }

    setActiveProfileId(bookingForMode === 'children_only' ? list[0].id : 'parent-master');
    setScreen('all_set');
  };

  const openClassSheet = (clsId) => {
    setJustBookedClassId(null);
    setBookingAttendeeId(activeProfile.id);
    setSelectedClassId(clsId);
  };

  const handleBookingAction = (cls, attendeeOverride = null) => {
    const targetId = attendeeOverride || bookingAttendeeId || activeProfile.id;
    const targetProfile = allProfiles.find((p) => p.id === targetId) || activeProfile;
    const existing = bookings.find((b) => b.profileId === targetProfile.id && b.classId === cls.id);

    if (existing) {
      setBookings((prev) => prev.filter((b) => b.id !== existing.id));
      if (existing.status === 'Booked') {
        setClasses((prev) =>
          prev.map((c) => (c.id === cls.id ? { ...c, booked: Math.max(0, c.booked - 1) } : c))
        );
        showToast('Reservation Cancelled', `${cls.title} (${cls.day} ${cls.time}) spot released.`, 'neutral');
      } else {
        showToast('Left Waitlist', `Removed from ${cls.title} waitlist.`, 'neutral');
      }
      setJustBookedClassId(null);
      setSelectedClassId(null);
      return;
    }

    if (!targetProfile.isChild && parentProfile.planId === '3wk') {
      if (cls.isAdultBoxing) {
        showToast('Unlimited Plan Required', '3 Sessions a Week (£55/mo) excludes specialized Adult Boxing.', 'crimson');
        return;
      }
      const weeklyBooked = bookings.filter((b) => b.profileId === parentProfile.id && b.status === 'Booked').length;
      if (weeklyBooked >= 3) {
        showToast('Weekly Limit Reached (3/3)', 'Upgrade to Unlimited (£69.99/mo) for unlimited bookings.', 'crimson');
        return;
      }
    }

    const open = cls.capacity - cls.booked;
    const dayObj = SCHEDULE_WEEK.find((d) => d.key === cls.day);
    const dateLabel = dayObj ? dayObj.fullLabel : `${cls.day}, Dec`;

    if (open <= 0) {
      setBookings((prev) => [
        { id: `bk-${Date.now()}`, profileId: targetProfile.id, classId: cls.id, status: 'Waitlist #1', dateLabel },
        ...prev,
      ]);
      setJustBookedClassId(cls.id);
      showToast('Joined Automated Waitlist', `Instant push armed for ${cls.title}.`, 'crimson');
      return;
    }

    setBookings((prev) => [
      { id: `bk-${Date.now()}`, profileId: targetProfile.id, classId: cls.id, status: 'Booked', dateLabel },
      ...prev,
    ]);
    setClasses((prev) =>
      prev.map((c) => (c.id === cls.id ? { ...c, booked: Math.min(c.capacity, c.booked + 1) } : c))
    );
    setJustBookedClassId(cls.id);
    showToast('Spot Reserved ✓', `${cls.title} · ${cls.day} ${cls.time} booked for ${targetProfile.firstName}.`, 'crimson');
  };

  const handleStripeConfirm = () => {
    if (!checkoutPlan) return;
    setProcessingPay(true);
    setTimeout(() => {
      setProcessingPay(false);
      setParentProfile((prev) => ({
        ...prev,
        planId: checkoutPlan.id,
        paymentMethodId: paymentMethod,
        nextBillingDate: '02 Jan 2027',
      }));
      setConfirmedPlan(checkoutPlan);
      showToast('Stripe UK Payment Confirmed', `${checkoutPlan.name} (${checkoutPlan.priceLabel}) is now active.`, 'crimson');
    }, 850);
  };

  // ============================================================================
  // LIVE REACTIVE WEEKLY SESSIONS GOAL BAR MATH (0% TO 100%, 30 RULER TICKS)
  // ============================================================================
  const weeklyTarget = activeProfile.isChild ? 2 : activePlan.weeklyGoalTarget || 3;
  const bookedThisWeekCount = activeBookings.filter((b) => b.status === 'Booked').length;
  const weeklySessionsCount = (activeProfile.baseCompletedThisWeek || 0) + bookedThisWeekCount;
  const weeklyPct = Math.min(100, Math.round((weeklySessionsCount / weeklyTarget) * 100));
  const sessionsRemaining = Math.max(0, weeklyTarget - weeklySessionsCount);

  const TOTAL_TICKS = 30;
  // Index of the glowing crimson milestone marker (0 .. TOTAL_TICKS - 1)
  const activeTickIndex =
    weeklyPct <= 0
      ? -1
      : Math.min(TOTAL_TICKS - 1, Math.max(0, Math.round((weeklyPct / 100) * (TOTAL_TICKS - 1))));

  const decCalendarDays = useMemo(() => {
    if (calendarView === 'week') return [null, 1, 2, 3, 4, 5, 6];
    return [null, ...Array.from({ length: 31 }, (_, i) => i + 1)];
  }, [calendarView]);

  const activeCalEvent = DEC_2026_EVENTS[selectedCalDay] || {
    status: 'rest',
    label: `Dec ${selectedCalDay}, 2026 · Open Studio / Active Recovery`,
    coach: 'PowerBox Beckenham',
  };

  const uploadedAssetCount = Object.keys(customAssets).length;

  const renderProfileAvatar = (prof, sizeClass = 'w-10 h-10 text-xs') => {
    if (!prof.isChild && prof.avatarUrl) {
      return <img src={prof.avatarUrl} alt={prof.name} className={`${sizeClass} rounded-full object-cover`} />;
    }
    return (
      <div
        className={`${sizeClass} rounded-full bg-gradient-to-br from-[#E63946] to-[#C81E2B] font-semibold text-white flex items-center justify-center`}
      >
        {prof.initials}
      </div>
    );
  };

  return (
    <div
      className="h-dvh w-full bg-[#050507] text-white flex flex-col relative overflow-hidden select-none"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .tabular-nums { font-variant-numeric: tabular-nums; }
        .glass-panel {
          background: rgba(21, 21, 28, 0.78);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        @keyframes splashFadeUp {
          0% { opacity: 0; transform: translateY(18px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-splash-logo {
          animation: splashFadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes shimmerGlow {
          0%, 100% { opacity: 0.28; transform: scale(1); }
          50% { opacity: 0.52; transform: scale(1.06); }
        }
        .animate-shimmer { animation: shimmerGlow 3.2s ease-in-out infinite; }
        @keyframes scanBeam {
          0%, 100% { transform: translateY(0px); opacity: 0.35; }
          50% { transform: translateY(186px); opacity: 0.95; }
        }
        .animate-scan { animation: scanBeam 2.6s ease-in-out infinite; }
      `}</style>

      {/* Subtle Ambient Stage Aura */}
      <div
        className="pointer-events-none fixed top-[-16%] left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full blur-[150px] opacity-30"
        style={{ background: 'radial-gradient(circle, #7C0E17 0%, rgba(230,57,70,0.18) 45%, rgba(0,0,0,0) 74%)' }}
      />

      {/* ====================================================================
          FRAMELESS FULL-VIEWPORT APP SHELL
      ==================================================================== */}
      <div className="relative w-full flex-1 min-h-0 bg-black z-10 flex flex-col">

        {/* INNER 393x852 OLED PITCH-BLACK VIEWPORT */}
        <div className="relative w-full flex-1 min-h-0 bg-[#000000] overflow-hidden flex flex-col">
          {/* Floating Toast Notification */}
          {toast && (
            <div className="absolute top-12 inset-x-4 z-50">
              <div className="rounded-2xl bg-[#101015]/95 backdrop-blur-xl border border-white/15 px-3.5 py-2.5 shadow-2xl flex items-start gap-2.5">
                <span
                  className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                    toast.tone === 'neutral' ? 'bg-zinc-400' : 'bg-[#E63946]'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white leading-tight">{toast.title}</p>
                  <p className="text-[11px] font-light text-zinc-300 mt-0.5 leading-snug">{toast.message}</p>
                </div>
                <button type="button" onClick={() => setToast(null)} className="text-zinc-500 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ================================================================
              SCREEN 01 — DEDICATED BRANDED SPLASH SCREEN
          ================================================================ */}
          {screen === 'splash' && (
            <div
              onClick={() => setScreen('onboarding')}
              className="relative flex-1 min-h-0 flex flex-col items-center justify-between px-8 pt-16 pb-10 cursor-pointer overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #7C0E17 0%, #2B060A 48%, #090304 78%, #000000 100%)',
              }}
            >
              {assets.splashBg ? (
                <img src={assets.splashBg} alt="PowerBox Splash" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <SplashAngularPWatermark />
              )}

              <div
                className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[140px] rounded-full blur-[65px] animate-shimmer"
                style={{ background: 'radial-gradient(circle, rgba(217,35,43,0.45) 0%, transparent 72%)' }}
              />

              <div className="h-6" />

              <div className="relative z-10 flex flex-col items-center text-center mt-14 animate-splash-logo">
                {assets.officialLogo ? (
                  <img
                    src={assets.officialLogo}
                    alt="PowerBox Beckenham Official Logo"
                    className="max-w-[230px] max-h-[82px] object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
                  />
                ) : (
                  <>
                    <h1 className="text-[38px] font-extrabold tracking-[-0.025em] leading-none">
                      <span className="text-white">POWER</span>
                      <span className="text-[#E63946]">BOX</span>
                    </h1>
                    <p className="mt-2.5 text-[11px] font-semibold tracking-[0.28em] text-white/85 uppercase pl-[0.28em]">
                      BOXING &amp; FITNESS
                    </p>
                    <p className="mt-3 text-[11px] font-light text-zinc-400 tracking-wide">
                      Build Power From the Inside Out
                    </p>
                  </>
                )}
              </div>

              <div className="relative z-10 w-full max-w-[190px] space-y-2.5 text-center">
                <div className="w-full h-[2.5px] rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-75"
                    style={{
                      width: `${splashProgress}%`,
                      background: 'linear-gradient(90deg, #E63946 0%, #FF4D5A 100%)',
                    }}
                  />
                </div>
                <p className="text-[10px] font-light text-zinc-400 tracking-wide">Tap anywhere to continue</p>
              </div>
            </div>
          )}

          {/* ================================================================
              SCREENS 02–04 — RAW FULL-BLEED ONBOARDING (3 SLIDES)
          ================================================================ */}
          {screen === 'onboarding' && (
            <div className="relative flex-1 min-h-0 flex flex-col justify-end overflow-hidden bg-black">
              <img
                src={assets[ONBOARDING_SLIDES[slideIdx].photoKey]}
                alt={ONBOARDING_SLIDES[slideIdx].title}
                className="absolute inset-0 w-full h-full object-cover opacity-100"
              />

              {/* Ultra-subtle bottom text legibility gradient ONLY when using default stock photos */}
              {!customAssets[ONBOARDING_SLIDES[slideIdx].photoKey] && (
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)',
                  }}
                />
              )}

              <div className="absolute top-4 inset-x-6 z-20 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {ONBOARDING_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-[3px] min-h-0 p-0 rounded-full transition-all duration-300 ${
                        slideIdx === idx ? 'w-7 bg-[#E63946]' : 'w-2 bg-white/40 hover:bg-white/65'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('auth')}
                  className="px-3 py-1 rounded-full text-[11px] font-medium text-white bg-black/40 backdrop-blur-md border border-white/15"
                >
                  Skip
                </button>
              </div>

              <div className="relative z-20 px-6 pb-8 space-y-5">
                <div className="space-y-3">
                  <h2
                    className="text-[40px] font-bold tracking-[-0.03em] leading-[1.03] text-white whitespace-pre-line"
                    style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}
                  >
                    {ONBOARDING_SLIDES[slideIdx].title}
                  </h2>
                  <p
                    className="text-[13px] font-normal text-zinc-100 leading-relaxed max-w-[325px]"
                    style={{ textShadow: '0 1px 10px rgba(0,0,0,0.55)' }}
                  >
                    {ONBOARDING_SLIDES[slideIdx].body}
                  </p>
                </div>

                <OnboardingSwipeCTA
                  label={ONBOARDING_SLIDES[slideIdx].cta}
                  onBack={slideIdx > 0 ? () => setSlideIdx((i) => Math.max(0, i - 1)) : null}
                  onClick={() => {
                    if (slideIdx < ONBOARDING_SLIDES.length - 1) setSlideIdx((i) => i + 1);
                    else setScreen('auth');
                  }}
                />
              </div>
            </div>
          )}

          {/* ================================================================
              SCREEN 05 — SMOOTH DARK MATTE AUTHENTICATION
          ================================================================ */}
          {screen === 'auth' && (
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[#0A0A0E]">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[26%] overflow-hidden">
                <img
                  src={assets.homeHero}
                  alt="Studio Backdrop"
                  className="w-full h-full object-cover scale-110 blur-[6px] opacity-35"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, rgba(10,10,14,0.2) 0%, rgba(10,10,14,0.85) 70%, #0A0A0E 100%)' }}
                />
              </div>

              <div className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar px-6 pt-[52px] pb-7 flex flex-col">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() => setScreen('onboarding')}
                      className="w-9 h-9 rounded-full bg-[#17171D] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex p-0.5 rounded-full bg-[#17171D] border border-white/10 text-[11px]">
                      {['signup', 'signin'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setAuthMode(m);
                            setAuthError('');
                          }}
                          className={`px-3 py-1 rounded-full font-medium transition-all ${
                            authMode === m ? 'bg-[#E63946] text-white' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {m === 'signup' ? 'Sign Up' : 'Sign In'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 pt-1 mb-5">
                    <h2 className="text-[28px] font-normal tracking-[-0.025em] text-white leading-tight">
                      {authMode === 'signup' ? "Let's get Started" : 'Welcome Back'}
                    </h2>
                    <p className="text-[12.5px] font-light text-zinc-400">
                      {authMode === 'signup'
                        ? 'Create your PowerBox Beckenham account to book classes & unlock your QR pass.'
                        : 'Sign in to access your Digital QR Pass and live 7-day schedule.'}
                    </p>
                  </div>

                  <form onSubmit={handleAuthSubmit} className="space-y-3">
                    {authMode === 'signup' && (
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="First Name"
                          className="h-[48px] px-4 rounded-full bg-[#17171D] border border-white/10 text-[13px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] transition-all"
                        />
                        <input
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Last Name"
                          className="h-[48px] px-4 rounded-full bg-[#17171D] border border-white/10 text-[13px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] transition-all"
                        />
                      </div>
                    )}

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full h-[48px] px-5 rounded-full bg-[#17171D] border border-white/10 text-[13px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] transition-all"
                    />

                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full h-[48px] pl-5 pr-12 rounded-full bg-[#17171D] border border-white/10 text-[13px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {authError && (
                      <p className="text-[11.5px] text-[#FF5A67] px-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{authError}</span>
                      </p>
                    )}

                    <div className="pt-1.5 mt-4">
                      <CrimsonPillButton type="submit">
                        <span>{authMode === 'signup' ? 'Create Account' : 'Sign In'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </CrimsonPillButton>
                    </div>
                  </form>

                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-white/[0.08]" />
                      <span className="text-[10.5px] tracking-[0.18em] uppercase text-zinc-500">OR</span>
                      <div className="flex-1 h-px bg-white/[0.08]" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleAuthSubmit(null, 'google')}
                        className="h-[46px] rounded-full bg-[#17171D] hover:bg-[#1E1E27] border border-white/10 text-[13px] font-medium text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                      >
                        <GoogleSvg />
                        <span>Google</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAuthSubmit(null, 'apple')}
                        className="h-[46px] rounded-full bg-[#17171D] hover:bg-[#1E1E27] border border-white/10 text-[13px] font-medium text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                      >
                        <AppleSvg />
                        <span>Apple</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={handleInstantDemoLogin}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-[#E63946]/15 border border-white/10 hover:border-[#E63946]/40 text-xs font-medium text-zinc-300 hover:text-white transition-all"
                  >
                    <span>Instant Demo Login (Alex Mercer)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SCREEN 06 — DIGITAL PAR-Q HEALTH WAIVER (180px SIGNATURE PAD)
          ================================================================ */}
          {screen === 'parq' && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#000000]">
              <div className="px-6 pt-2 pb-3 flex items-center justify-between shrink-0 border-b border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setScreen('auth')}
                  className="w-9 h-9 rounded-full bg-[#16161D] flex items-center justify-center text-zinc-300 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold tabular-nums transition-all ${
                      allParqConfirmed
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                        : 'bg-[#E63946]/15 text-[#FF6B76] border border-[#E63946]/35'
                    }`}
                  >
                    {allParqConfirmed ? '5/5 Verified ✓' : `${parqConfirmedCount}/5 Confirmed`}
                  </span>
                  {!allParqConfirmed && (
                    <button
                      type="button"
                      onClick={() =>
                        setParqConfirmed({ heart: true, chest: true, joints: true, medical: true, waiver: true })
                      }
                      className="text-[11px] font-medium text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      Confirm All
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-6 py-4 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-[25px] font-normal tracking-[-0.025em] text-white">Digital PAR-Q Waiver</h2>
                  <p className="text-xs font-light text-zinc-400">
                    Tap each health readiness card below to confirm your clearance.
                  </p>
                </div>

                <div className="space-y-2">
                  {PARQ_DECLARATIONS.map((item) => {
                    const Icon = item.icon;
                    const active = parqConfirmed[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setParqConfirmed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                          active
                            ? 'border-red-500/45 bg-red-500/[0.07] shadow-[0_0_20px_rgba(230,57,70,0.12)]'
                            : 'border-white/[0.07] bg-[#14141A] hover:border-white/15'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            active ? 'bg-[#E63946]/20 text-[#FF5A67]' : 'bg-white/[0.05] text-zinc-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[12.5px] font-semibold text-white leading-snug">{item.title}</p>
                          <p className="text-[11px] font-light text-zinc-400 mt-0.5 leading-snug">{item.statement}</p>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                            active
                              ? 'bg-[#E63946] text-white shadow-[0_0_12px_rgba(230,57,70,0.65)]'
                              : 'border border-white/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">Emergency Contact &amp; Notes</p>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block min-w-0">
                      <span className="block text-[10px] font-medium tracking-wide text-zinc-400 pl-4 pb-1.5">Contact Name</span>
                      <input
                        type="text"
                        value={emergencyName}
                        onChange={(e) => setEmergencyName(e.target.value)}
                        placeholder="Contact Name"
                        className="w-full h-[44px] px-4 rounded-full bg-[#16161D] border border-white/[0.08] text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946]"
                      />
                    </label>
                    <label className="block min-w-0">
                      <span className="block text-[10px] font-medium tracking-wide text-zinc-400 pl-4 pb-1.5">UK Phone</span>
                      <input
                        type="tel"
                        value={emergencyPhone}
                        onChange={(e) => setEmergencyPhone(e.target.value)}
                        placeholder="UK Phone"
                        className="w-full h-[44px] px-4 rounded-full bg-[#16161D] border border-white/[0.08] text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] tabular-nums"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="block text-[10px] font-medium tracking-wide text-zinc-400 pl-4 pb-1.5">Medical Notes</span>
                    <textarea
                      value={medicalNotes}
                      onChange={(e) => setMedicalNotes(e.target.value)}
                      placeholder="Medical considerations (optional)"
                      rows={2}
                      className="w-full px-4 py-3 rounded-[20px] bg-[#16161D] border border-white/[0.08] text-xs font-normal leading-relaxed text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946] resize-none"
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-medium ${
                        isSigned
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-[#E63946]/15 text-[#FF6B76] border border-[#E63946]/30'
                      }`}
                    >
                      {isSigned ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Signed &amp; Verified ✓</span>
                        </>
                      ) : (
                        <>
                          <PenTool className="w-3 h-3" />
                          <span>Signature Required</span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => setClearSigCount((c) => c + 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16161D] hover:bg-[#1F1F28] text-[11px] text-zinc-300 hover:text-white"
                    >
                      <Eraser className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  </div>

                  <SpaciousSignaturePad onSignChange={handleSignatureChange} clearTrigger={clearSigCount} />
                </div>

                {waiverError && (
                  <p className="text-[11.5px] text-[#FF5A67] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{waiverError}</span>
                  </p>
                )}
              </div>

              <div className="px-6 py-4 bg-[#000000] border-t border-white/[0.06] shrink-0">
                <OnboardingSwipeCTA label="Sign & Continue" onClick={handleParqSubmit} />
              </div>
            </div>
          )}

          {/* ================================================================
              SCREEN 07 — SMART ZERO-FAKE-KIDS FAMILY SETUP
          ================================================================ */}
          {screen === 'family' && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#000000]">
              <div className="px-6 pt-2 pb-3 flex items-center justify-between shrink-0">
                <button
                  type="button"
                  onClick={() => setScreen('parq')}
                  className="w-9 h-9 rounded-full bg-[#16161D] flex items-center justify-center text-zinc-300 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-[3px] rounded-full bg-white/20" />
                  <span className="w-7 h-[3px] rounded-full bg-[#E63946]" />
                </div>
                <span className="text-[10.5px] tracking-widest uppercase text-zinc-500">Profiles</span>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-6 py-3 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-[25px] font-normal tracking-[-0.025em] text-white">Who Are You Training For?</h2>
                  <p className="text-xs font-light text-zinc-400">
                    Zero pre-created clutter. Youth profiles only appear if you add a child below.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      id: 'myself',
                      title: 'Just Myself',
                      desc: 'Individual adult account (0 kids). Family switcher stays completely hidden.',
                    },
                    {
                      id: 'family',
                      title: 'Myself + Kids / Teens',
                      desc: 'Book for yourself and manage youth profiles (Ages 3–15) together.',
                    },
                    {
                      id: 'children_only',
                      title: 'Only For My Child(ren)',
                      desc: 'Parent-managed account exclusively for Kids & Teen Boxing.',
                    },
                  ].map((opt) => {
                    const selected = bookingForMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setBookingForMode(opt.id);
                          setFamilyError('');
                        }}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                          selected
                            ? 'bg-red-500/[0.07] border-red-500/45 shadow-[0_0_24px_rgba(230,57,70,0.14)]'
                            : 'bg-[#14141A] border-white/[0.06] hover:border-white/15'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-white">{opt.title}</p>
                          <p className="text-[11.5px] font-light text-zinc-400 mt-0.5 leading-relaxed">{opt.desc}</p>
                        </div>
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            selected ? 'bg-[#E63946] text-white' : 'border border-white/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[2.8]" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {bookingForMode !== 'myself' && (
                  <div className="rounded-3xl glass-panel p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-zinc-400">
                        Add Youth Profile (Ages 3–15)
                      </span>
                      <span className="text-[10.5px] text-zinc-500 tabular-nums">{childrenProfiles.length} linked</span>
                    </div>

                    <input
                      type="text"
                      value={draftChildName}
                      onChange={(e) => {
                        setDraftChildName(e.target.value);
                        setFamilyError('');
                      }}
                      placeholder="Child Name (e.g. Noah)"
                      className="w-full h-11 px-4 rounded-full bg-[#101015] border border-white/[0.08] text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946]"
                    />

                    <YouthAgeRuler age={draftChildAge} onChange={setDraftChildAge} />

                    <button
                      type="button"
                      onClick={() => {
                        if (!draftChildName.trim()) {
                          setFamilyError('Please enter your child’s name first.');
                          return;
                        }
                        addChildProfile(draftChildName, draftChildAge, false);
                        setDraftChildName('');
                        setFamilyError('');
                      }}
                      className="w-full h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#E63946]" />
                      <span>Add Child Profile</span>
                    </button>

                    {childrenProfiles.length > 0 && (
                      <div className="pt-2 border-t border-white/[0.06] space-y-2">
                        {childrenProfiles.map((ch) => (
                          <div
                            key={ch.id}
                            className="rounded-2xl bg-[#101015] px-3.5 py-2.5 flex items-center justify-between gap-2"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-full bg-[#E63946]/20 text-[10px] font-semibold text-white flex items-center justify-center shrink-0">
                                {ch.initials}
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-white truncate">
                                  {ch.name} · Age {ch.age}
                                </p>
                                <p className="text-[10px] text-[#E63946] truncate">{ch.bracket.full}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeChildProfile(ch.id)}
                              className="p-1.5 text-zinc-500 hover:text-[#E63946]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {familyError && (
                  <p className="text-[11.5px] text-[#FF5A67] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{familyError}</span>
                  </p>
                )}
              </div>

              <div className="px-6 py-4 bg-[#000000] border-t border-white/[0.06] shrink-0">
                <OnboardingSwipeCTA label="Continue" onClick={handleFamilyComplete} />
              </div>
            </div>
          )}

          {/* ================================================================
              SCREEN 07B — ALL SET CONFIRMATION
          ================================================================ */}
          {screen === 'all_set' && (
            <div className="relative flex-1 min-h-0 flex flex-col justify-center px-6 py-8 bg-[#000000] overflow-hidden">
              <div
                className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full blur-[72px] opacity-35"
                style={{ background: 'radial-gradient(circle, #E63946 0%, rgba(124,14,23,0.3) 50%, rgba(0,0,0,0) 75%)' }}
              />

              <div className="relative z-10 flex flex-col items-center text-center space-y-6 my-auto">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#E63946]/10 border border-[#E63946]/25 animate-shimmer" />
                  <div className="absolute inset-4 rounded-full bg-[#E63946]/20 border border-[#E63946]/40" />
                  <div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-[0_0_34px_rgba(230,57,70,0.65)]"
                    style={{ background: 'linear-gradient(135deg, #E63946 0%, #FF3347 100%)' }}
                  >
                    <Check className="w-8 h-8 text-white stroke-[2.6]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-[28px] font-normal tracking-[-0.025em] text-white">All Set ✓</h2>
                  <p className="text-xs font-light text-zinc-400">
                    Your PowerBox Beckenham pass &amp; profile are ready.
                  </p>
                </div>

                <div className="w-full rounded-3xl glass-panel p-4 text-left space-y-2.5 text-xs">
                  <div className="flex justify-between pb-2.5 border-b border-white/[0.06]">
                    <span className="text-zinc-400">Member</span>
                    <span className="font-medium text-white">{parentProfile.name}</span>
                  </div>
                  <div className="flex justify-between pb-2.5 border-b border-white/[0.06]">
                    <span className="text-zinc-400">PAR-Q Waiver</span>
                    <span className="font-medium text-emerald-400">Verified ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Linked Youth</span>
                    <span className="font-medium text-white">
                      {childrenProfiles.length === 0
                        ? 'Individual Only (0)'
                        : childrenProfiles.map((c) => `${c.firstName} (${c.age})`).join(', ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-10">
                <CrimsonPillButton
                  onClick={() => {
                    setScreen('main');
                    setActiveTab('home');
                  }}
                >
                  <span>Let’s go</span>
                  <ChevronRight className="w-4 h-4" />
                </CrimsonPillButton>
              </div>
            </div>
          )}

          {/* ================================================================
              MAIN APP SHELL — 5 TABS + HIGH-CONTRAST FLOATING BOTTOM DOCK
          ================================================================ */}
          {screen === 'main' && (
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[#000000]">
              <div
                onClick={() => showFamilyMenu && setShowFamilyMenu(false)}
                className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar pb-32"
              >
                {/* ============================================================
                    TAB 1 — HOME DASHBOARD (COMPACT SPACING & FIXED GOAL BAR!)
                ============================================================ */}
                {activeTab === 'home' && (
                  <div className="space-y-3">
                    {/* Seamless Feathered Hero Banner (Zero Hard Cutoff Line) */}
                    <div className="relative h-[270px] overflow-hidden bg-[#000000]">
                      <img
                        src={assets.homeHero}
                        alt="PowerBox Beckenham Studio"
                        className="absolute inset-0 w-full h-full object-cover object-center contrast-105"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.72) 58%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0.06) 89%, rgba(0,0,0,0) 97%, rgba(0,0,0,0) 100%)',
                          maskImage:
                            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.72) 58%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0.06) 89%, rgba(0,0,0,0) 97%, rgba(0,0,0,0) 100%)',
                        }}
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 80% 18%, rgba(230,57,70,0.06) 0%, transparent 48%), linear-gradient(to top, #000000 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,0.68) 30%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.10) 66%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.24) 100%)',
                        }}
                      />

                      <div className="relative z-20 h-full px-5 pt-2 pb-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="relative">
                            {childrenProfiles.length > 0 ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowFamilyMenu((o) => !o);
                                }}
                                className="h-9 pl-1.5 pr-3 rounded-full glass-panel hover:border-white/20 flex items-center gap-2 transition-all"
                              >
                                {renderProfileAvatar(activeProfile, 'w-6 h-6 text-[10px]')}
                                <span className="text-xs font-medium text-white">
                                  {activeProfile.firstName}
                                  <span className="text-zinc-300 ml-1 text-[10.5px]">
                                    ({activeProfile.isChild ? activeProfile.bracket.short : 'Parent'})
                                  </span>
                                </span>
                                <ChevronDown className="w-3.5 h-3.5 text-zinc-300" />
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveTab('profile')}
                                aria-label="Open Profile"
                                className="rounded-full ring-2 ring-white/20 shadow-lg"
                              >
                                {renderProfileAvatar(activeProfile, 'w-9 h-9 text-xs')}
                              </button>
                            )}

                            {showFamilyMenu && childrenProfiles.length > 0 && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute left-0 top-11 w-60 rounded-2xl bg-[#101015]/96 backdrop-blur-2xl border border-white/15 p-2 shadow-2xl z-50 space-y-1"
                              >
                                <p className="px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] text-zinc-400">
                                  Switch Active Profile
                                </p>
                                {allProfiles.map((prof) => {
                                  const active = prof.id === activeProfile.id;
                                  return (
                                    <button
                                      key={prof.id}
                                      type="button"
                                      onClick={() => {
                                        setActiveProfileId(prof.id);
                                        setShowFamilyMenu(false);
                                      }}
                                      className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between text-left ${
                                        active ? 'bg-[#E63946]/20 border border-[#E63946]/45' : 'hover:bg-white/[0.06]'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2.5">
                                        {renderProfileAvatar(prof, 'w-6 h-6 text-[10px]')}
                                        <div>
                                          <p className="text-xs font-medium text-white">{prof.firstName}</p>
                                          <p className="text-[10px] text-zinc-400">
                                            {prof.isChild ? prof.bracket.full : 'Master Account'}
                                          </p>
                                        </div>
                                      </div>
                                      {active && <Check className="w-3.5 h-3.5 text-[#E63946]" />}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowNotifSheet(true)}
                            aria-label="Open Studio Notifications"
                            className="relative w-9 h-9 rounded-full glass-panel hover:border-white/20 flex items-center justify-center text-white transition-all active:scale-95"
                          >
                            <Bell className="w-[17px] h-[17px] stroke-[1.75]" />
                            {unreadCount > 0 && (
                              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E63946] shadow-[0_0_8px_#E63946]" />
                            )}
                          </button>
                        </div>

                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-300 mb-0.5">
                            Elmers End Studio
                          </p>
                          <h2
                            className="text-[30px] font-light tracking-[-0.03em] leading-[1.08] text-white"
                            style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}
                          >
                            Hello <span className="font-semibold">{activeProfile.firstName}!</span>
                          </h2>
                        </div>
                      </div>
                    </div>

                    {/* Compact Vertical Rhythm (space-y-3) */}
                    <div className="px-4 -mt-3 relative z-20 space-y-3">
                      {/* 1. Next Booked Class Card */}
                      {nextBooked ? (
                        <div
                          className="rounded-[24px] p-4 space-y-3 border border-[#E63946]/25 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                          style={{
                            background: 'linear-gradient(145deg, rgba(124,14,23,0.22) 0%, rgba(17,17,22,0.96) 58%)',
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E63946]/25 border border-[#E63946]/45 text-[10px] font-semibold text-[#FF8A93] tabular-nums">
                                <Clock className="w-3 h-3" />
                                Today · {nextBooked.session.time}
                              </span>
                              <h3 className="text-[16px] font-semibold text-white mt-1.5 truncate">
                                {nextBooked.session.title}
                              </h3>
                              <p className="text-[11.5px] text-zinc-300 mt-0.5">
                                {nextBooked.session.coach} · {nextBooked.session.durationFull} · Spot Confirmed
                              </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-semibold text-emerald-300 shrink-0">
                              Booked ✓
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setQrView('pass');
                                setActiveTab('qr');
                              }}
                              className="h-10 rounded-full bg-gradient-to-r from-[#E63946] to-[#FF3347] text-white text-xs font-medium flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(230,57,70,0.4)] active:scale-[0.98]"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              <span>View QR Pass</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab('schedule')}
                              className="h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-medium flex items-center justify-center gap-1.5 active:scale-[0.98]"
                            >
                              <Calendar className="w-3.5 h-3.5 text-[#E63946]" />
                              <span>Book Class</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab('schedule')}
                          className="w-full rounded-[24px] p-4 flex items-center justify-between gap-3 text-left border border-[#E63946]/45 shadow-[0_12px_32px_rgba(230,57,70,0.22)] active:scale-[0.99] transition-transform"
                          style={{
                            background: 'linear-gradient(135deg, rgba(168,24,36,0.75) 0%, rgba(24,20,24,0.92) 72%)',
                          }}
                        >
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#FF8A93] font-semibold">
                              Ready to Train?
                            </p>
                            <h3 className="text-base font-semibold text-white mt-0.5">Book Today’s Session</h3>
                            <p className="text-xs text-zinc-300 mt-0.5">Live spots open from 06:15 AM to 7:15 PM</p>
                          </div>
                          <span className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shrink-0">
                            <ArrowRight className="w-4 h-4 stroke-[2.4]" />
                          </span>
                        </button>
                      )}

                      {/* 2. CRITICAL FIX: WEEKLY SESSIONS GOAL BAR (FULL 0%–100% WITH VISIBLE REMAINING TICKS) */}
                      <div className="rounded-[24px] glass-panel p-4">
                        {/* Top Row: Icon + Title + Pill Badge | Bold Tabular Percentage */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#E63946] shrink-0" />
                            <span className="text-xs font-semibold text-white">Weekly Sessions</span>
                            <span className="px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-[10.5px] font-semibold text-zinc-200 tabular-nums">
                              {weeklySessionsCount} / {weeklyTarget}
                            </span>
                          </div>
                          <span className="text-sm font-bold text-white tabular-nums">{weeklyPct}%</span>
                        </div>

                        {/* Sleek 6px Progress Track with Crimson Gradient Fill */}
                        <div className="w-full h-[6px] rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${weeklyPct}%`,
                              background: 'linear-gradient(90deg, #E63946 0%, #FF4D5A 100%)',
                            }}
                          />
                        </div>

                        {/* 30 Evenly-Spaced Full-Width Vertical Ruler Ticks (0% to 100%, ZERO Blank Right Side!) */}
                        <div className="mt-1.5 flex items-center justify-between w-full h-[22px]">
                          {Array.from({ length: TOTAL_TICKS }).map((_, idx) => {
                            const isMarker = idx === activeTickIndex;
                            const isActive = idx < activeTickIndex;

                            if (isMarker) {
                              return (
                                <span
                                  key={idx}
                                  className="w-[3px] h-[22px] rounded-full transition-all duration-300"
                                  style={{
                                    backgroundColor: '#FF3B4B',
                                    boxShadow: '0 0 12px rgba(230, 57, 70, 0.85)',
                                  }}
                                />
                              );
                            }

                            if (isActive) {
                              return (
                                <span
                                  key={idx}
                                  className="w-[2px] h-[14px] rounded-full transition-all duration-300"
                                  style={{
                                    backgroundColor: '#E63946',
                                    boxShadow: '0 0 6px rgba(230, 57, 70, 0.35)',
                                  }}
                                />
                              );
                            }

                            // Inactive / Remaining Ticks: CLEARLY VISIBLE light cool-grey/silver all the way to 100%
                            return (
                              <span
                                key={idx}
                                className="w-[1.5px] h-[14px] rounded-full transition-all duration-300"
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.30)',
                                }}
                              />
                            );
                          })}
                        </div>

                        {/* Bottom Micro-Caption Row */}
                        <div className="mt-2 flex items-center justify-between text-[10.5px] tabular-nums">
                          <span className="text-zinc-500 font-medium">0</span>
                          {sessionsRemaining === 0 ? (
                            <span className="font-semibold text-[#10B981]">Goal achieved ✓</span>
                          ) : (
                            <span className="text-zinc-300 font-medium">
                              {sessionsRemaining} {sessionsRemaining === 1 ? 'session' : 'sessions'} left to hit goal
                            </span>
                          )}
                          <span className="text-zinc-400 font-medium">
                            {activePlan.id === '12mo' || activePlan.id === '3mo'
                              ? `Target: ${weeklyTarget}`
                              : `Target: ${weeklyTarget}`}
                          </span>
                        </div>
                      </div>

                      {/* 3. Compact 2-Column Bento Row (12px gap) */}
                      <div className="grid grid-cols-2 gap-3">
                        <div
                          onClick={() => setActiveTab('qr')}
                          className="rounded-[24px] glass-panel p-4 flex flex-col justify-between cursor-pointer hover:border-white/15"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-zinc-400">Streak Dial</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                          </div>
                          <div className="pt-1">
                            <StreakRadialGauge streakWeeks={activeProfile.streakWeeks} percent={82} />
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setQrView('bookings');
                              setBookingsSubTab('history');
                              setActiveTab('qr');
                            }}
                            className="flex-1 rounded-[22px] glass-panel hover:border-white/15 p-3.5 text-left flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] text-zinc-400">Total Sessions</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#E63946]" />
                            </div>
                            <p className="text-[22px] font-semibold text-white tabular-nums leading-none pt-1.5">
                              {activeProfile.totalSessions}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveTab('plans')}
                            className="flex-1 rounded-[22px] glass-panel hover:border-white/15 p-3.5 text-left flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] text-zinc-400">Monthly Goal</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#E63946]" />
                            </div>
                            <p className="text-xs font-semibold text-white truncate pt-1.5">
                              {activePlan.shortName}
                            </p>
                          </button>
                        </div>
                      </div>

                      {/* 4. Creative December 2026 Liquid-Glass Attendance Calendar */}
                      <div className="rounded-[24px] glass-panel p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">Studio Attendance</p>
                            <h3 className="text-sm font-semibold text-white mt-0.5">December 2026</h3>
                          </div>

                          <div className="flex p-0.5 rounded-full bg-black/55 border border-white/[0.08] text-[10px]">
                            {['week', 'month'].map((mode) => (
                              <button
                                key={mode}
                                type="button"
                                onClick={() => setCalendarView(mode)}
                                className={`px-2.5 py-1 rounded-full capitalize font-medium transition-all ${
                                  calendarView === mode ? 'bg-[#E63946] text-white' : 'text-zinc-400 hover:text-white'
                                }`}
                              >
                                {mode}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-medium text-zinc-500">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <span key={i}>{d}</span>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1.5">
                          {decCalendarDays.map((dayNum, idx) => {
                            if (dayNum === null) return <div key={`empty-${idx}`} className="h-8" />;
                            const ev = DEC_2026_EVENTS[dayNum];
                            const isAttended = ev?.status === 'attended';
                            const isToday = dayNum === 2;
                            const isUpcoming = ev?.status === 'upcoming';
                            const isSelected = selectedCalDay === dayNum;

                            return (
                              <button
                                key={dayNum}
                                type="button"
                                onClick={() => setSelectedCalDay(dayNum)}
                                className={`relative h-8 rounded-xl flex flex-col items-center justify-center text-[11px] tabular-nums transition-all ${
                                  isToday
                                    ? 'bg-emerald-500/15 border border-emerald-400 text-white font-semibold shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                                    : isAttended
                                    ? 'bg-[#E63946]/25 border border-[#E63946]/55 text-white font-semibold'
                                    : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.09] hover:text-white'
                                } ${isSelected && !isToday ? 'ring-1 ring-white/50' : ''}`}
                              >
                                <span>{dayNum}</span>
                                {isAttended && (
                                  <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[#E63946] shadow-[0_0_6px_#E63946]" />
                                )}
                                {isUpcoming && (
                                  <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-300" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="rounded-2xl bg-black/50 border border-white/[0.07] px-3 py-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-white truncate">{activeCalEvent.label}</p>
                            <p className="text-[10px] text-zinc-400">{activeCalEvent.coach}</p>
                          </div>
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              activeCalEvent.status === 'attended'
                                ? 'bg-[#E63946]'
                                : activeCalEvent.status === 'today'
                                ? 'bg-emerald-400'
                                : activeCalEvent.status === 'upcoming'
                                ? 'bg-amber-300'
                                : 'bg-zinc-600'
                            }`}
                          />
                        </div>

                        {/* Milestone Progress Pills */}
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-semibold text-emerald-300 whitespace-nowrap">
                            10 Sessions ✓
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#E63946]/15 border border-[#E63946]/35 text-[10px] font-semibold text-[#FF7A85] whitespace-nowrap tabular-nums">
                            25 Club ({activeProfile.totalSessions}/25)
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-medium text-zinc-400 whitespace-nowrap tabular-nums">
                            50 Classes Club
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ============================================================
                    TAB 2 — LIVE CLASS SCHEDULE (06:15 AM – 7:15 PM)
                ============================================================ */}
                {activeTab === 'schedule' && (
                  <div className="px-4 pt-2 space-y-3.5">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#E63946]">06:15 AM — 7:15 PM</p>
                        <h2 className="text-[25px] font-light tracking-[-0.025em] text-white mt-0.5">
                          Class Schedule
                        </h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full glass-panel text-[10.5px] text-zinc-200">
                        {activePlan.shortName}
                      </span>
                    </div>

                    {childrenProfiles.length > 0 && (
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                        {allProfiles.map((prof) => (
                          <button
                            key={prof.id}
                            type="button"
                            onClick={() => setActiveProfileId(prof.id)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                              prof.id === activeProfile.id
                                ? 'bg-[#E63946] text-white'
                                : 'glass-panel text-zinc-400 hover:text-white'
                            }`}
                          >
                            {prof.firstName} {prof.isChild ? `(${prof.bracket.short})` : '(Parent)'}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-7 gap-1.5">
                      {SCHEDULE_WEEK.map((d) => {
                        const selected = selectedDay === d.key;
                        const hasBooked = activeBookings.some((b) => b.session.day === d.key);
                        return (
                          <button
                            key={d.key}
                            type="button"
                            onClick={() => setSelectedDay(d.key)}
                            className="flex flex-col items-center gap-1"
                          >
                            <div
                              className={`w-full h-14 rounded-2xl flex flex-col items-center justify-center transition-all ${
                                selected
                                  ? 'bg-gradient-to-b from-[#E63946] to-[#C81E2B] text-white shadow-[0_8px_22px_rgba(230,57,70,0.45)]'
                                  : 'glass-panel text-zinc-400 hover:text-white'
                              }`}
                            >
                              <span className="text-[10px]">{d.short}</span>
                              <span className="text-xs font-semibold mt-0.5 tabular-nums">{d.dateNum}</span>
                            </div>
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${hasBooked ? 'bg-[#E63946]' : 'bg-transparent'}`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                      {['All', 'Adult Boxing', 'HIIT', 'Strength', 'Boxercise', 'Kids & Teens'].map((chip) => {
                        const active = disciplineFilter === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setDisciplineFilter(chip)}
                            className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                              active
                                ? 'bg-[#E63946]/20 border border-[#E63946]/60 text-white'
                                : 'glass-panel text-zinc-400 hover:text-white'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>

                    {/* 212px Photographic Class Cards (Top 75% Clear, Bottom 25% Frosted Strip) */}
                    <div className="space-y-3">
                      {filteredScheduleClasses.length === 0 ? (
                        <div className="rounded-3xl glass-panel p-7 text-center space-y-2">
                          <p className="text-xs text-zinc-400">
                            No {disciplineFilter} sessions scheduled on {selectedDay}.
                          </p>
                          <button
                            type="button"
                            onClick={() => setDisciplineFilter('All')}
                            className="text-xs font-medium text-[#E63946]"
                          >
                            Show All Disciplines
                          </button>
                        </div>
                      ) : (
                        filteredScheduleClasses.map((cls) => {
                          const open = Math.max(0, cls.capacity - cls.booked);
                          const existing = bookings.find(
                            (b) => b.profileId === activeProfile.id && b.classId === cls.id
                          );

                          return (
                            <div
                              key={cls.id}
                              onClick={() => openClassSheet(cls.id)}
                              className="relative h-[212px] rounded-[28px] overflow-hidden cursor-pointer border border-white/[0.1] shadow-[0_14px_34px_rgba(0,0,0,0.55)] active:scale-[0.99] transition-transform"
                            >
                              <img
                                src={assets[cls.photoKey]}
                                alt={cls.title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover"
                              />

                              <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10.5px] font-medium text-white tabular-nums">
                                  <Clock className="w-3 h-3 text-[#E63946]" />
                                  {cls.time} · {cls.duration}
                                </span>

                                <span
                                  className={`px-2.5 py-1 rounded-full backdrop-blur-md border text-[10.5px] font-medium tabular-nums ${
                                    existing
                                      ? 'bg-emerald-500/85 border-emerald-400 text-white'
                                      : open > 0
                                      ? 'bg-black/65 border-white/15 text-white'
                                      : 'bg-black/75 border-amber-400/45 text-amber-300'
                                  }`}
                                >
                                  {existing
                                    ? existing.status === 'Booked'
                                      ? 'Booked ✓'
                                      : existing.status
                                    : open > 0
                                    ? `${open}/${cls.capacity} Open`
                                    : 'Full · Waitlist'}
                                </span>
                              </div>

                              <div
                                className="absolute inset-x-0 bottom-0 h-[53px] px-4 backdrop-blur-md border-t border-white/[0.12] flex items-center justify-between gap-3 z-10"
                                style={{ background: 'rgba(10, 10, 14, 0.84)' }}
                              >
                                <div className="min-w-0">
                                  <h4 className="text-[13.5px] font-semibold text-white truncate leading-tight">
                                    {cls.title}
                                  </h4>
                                  <p className="text-[10.5px] text-zinc-300 truncate leading-tight mt-0.5">
                                    {cls.coach} · {cls.ageLabel}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openClassSheet(cls.id);
                                  }}
                                  aria-label={`Open ${cls.title}`}
                                  className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-[0_0_16px_rgba(230,57,70,0.55)]"
                                  style={{ background: 'linear-gradient(135deg, #E63946 0%, #FF3347 100%)' }}
                                >
                                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {/* ============================================================
                    TAB 3 — DIGITAL QR MEMBER PASS & MY BOOKINGS
                ============================================================ */}
                {activeTab === 'qr' && (
                  <div className="px-4 pt-2 space-y-3.5">
                    <div className="grid grid-cols-2 p-1 rounded-full glass-panel">
                      <button
                        type="button"
                        onClick={() => setQrView('pass')}
                        className={`py-2 rounded-full text-xs font-medium transition-all ${
                          qrView === 'pass' ? 'bg-[#E63946] text-white' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Digital QR Pass
                      </button>
                      <button
                        type="button"
                        onClick={() => setQrView('bookings')}
                        className={`py-2 rounded-full text-xs font-medium transition-all ${
                          qrView === 'bookings' ? 'bg-[#E63946] text-white' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        My Bookings ({activeBookings.length})
                      </button>
                    </div>

                    {childrenProfiles.length > 0 && (
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                        {allProfiles.map((prof) => (
                          <button
                            key={prof.id}
                            type="button"
                            onClick={() => setActiveProfileId(prof.id)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                              prof.id === activeProfile.id
                                ? 'bg-[#E63946] text-white'
                                : 'glass-panel text-zinc-400 hover:text-white'
                            }`}
                          >
                            {prof.firstName}’s Pass
                          </button>
                        ))}
                      </div>
                    )}

                    {qrView === 'pass' ? (
                      <>
                        <div className="relative rounded-[28px] bg-[#111116] border border-[#E63946]/35 p-5 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E63946] to-transparent" />

                          <div className="flex items-center justify-between mb-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10.5px] font-medium text-emerald-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Offline Ready · Cached
                            </span>
                            <span className="text-[10.5px] font-mono text-zinc-300 tabular-nums">{ukClock}</span>
                          </div>

                          <div className="relative mx-auto w-[232px] h-[232px] flex items-center justify-center my-2">
                            <span className="absolute top-0 left-0 w-7 h-7 border-t-[2px] border-l-[2px] border-white/75 rounded-tl-xl" />
                            <span className="absolute top-0 right-0 w-7 h-7 border-t-[2px] border-r-[2px] border-white/75 rounded-tr-xl" />
                            <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[2px] border-l-[2px] border-white/75 rounded-bl-xl" />
                            <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[2px] border-r-[2px] border-white/75 rounded-br-xl" />

                            <div className="pointer-events-none absolute inset-x-3 top-4 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#E63946] to-transparent shadow-[0_0_12px_#E63946] animate-scan" />

                            <AuthenticVectorQR25 seedId={activeProfile.memberId} size={176} />
                          </div>

                          <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-end justify-between">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                                {activeProfile.isChild ? activeProfile.bracket.short : activePlan.shortName}
                              </p>
                              <p className="text-base font-semibold text-white mt-0.5">{activeProfile.name}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[9.5px] uppercase tracking-widest text-zinc-500">Member ID</p>
                              <p className="text-xs font-mono font-medium text-[#E63946] tabular-nums mt-0.5">
                                {activeProfile.memberId}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-2xl glass-panel p-3.5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                              <Award className="w-5 h-5 text-amber-400" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white">10 Sessions</p>
                              <p className="text-[10px] text-emerald-400 font-medium">Unlocked ✓</p>
                            </div>
                          </div>

                          <div className="rounded-2xl glass-panel p-3.5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 flex items-center justify-center shrink-0">
                              <Crown className="w-5 h-5 text-[#E63946]" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white">50 Classes Club</p>
                              <p className="text-[10px] text-zinc-400 tabular-nums">
                                {activeProfile.totalSessions} / 50
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          {['upcoming', 'history'].map((sub) => (
                            <button
                              key={sub}
                              type="button"
                              onClick={() => setBookingsSubTab(sub)}
                              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
                                bookingsSubTab === sub
                                  ? 'bg-white text-black'
                                  : 'glass-panel text-zinc-400 hover:text-white'
                              }`}
                            >
                              {sub === 'upcoming' ? `Upcoming (${activeBookings.length})` : 'Past Attendance'}
                            </button>
                          ))}
                        </div>

                        {bookingsSubTab === 'upcoming' ? (
                          <div className="space-y-2.5">
                            {activeBookings.length === 0 ? (
                              <div className="rounded-2xl glass-panel p-6 text-center space-y-2.5">
                                <p className="text-xs text-zinc-400">
                                  No upcoming bookings for {activeProfile.firstName}.
                                </p>
                                <button
                                  type="button"
                                  onClick={() => setActiveTab('schedule')}
                                  className="px-4 py-2 rounded-full bg-[#E63946] text-xs font-medium text-white"
                                >
                                  Book a Class
                                </button>
                              </div>
                            ) : (
                              activeBookings.map((b) => (
                                <div
                                  key={b.id}
                                  className="rounded-2xl glass-panel p-4 flex items-center justify-between gap-2"
                                >
                                  <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E63946] tabular-nums">
                                      {b.status} · {b.dateLabel} · {b.session.time}
                                    </p>
                                    <p className="text-sm font-semibold text-white mt-0.5">{b.session.title}</p>
                                    <p className="text-[10px] text-zinc-500 mt-0.5">2-hour free cancellation window</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleBookingAction(b.session, activeProfile.id)}
                                    className="px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-[#E63946]/25 border border-white/10 text-[11px] font-medium text-zinc-200"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ))
                            )}
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            {ATTENDANCE_HISTORY.map((h) => (
                              <div
                                key={h.id}
                                className="rounded-2xl glass-panel p-3.5 flex items-center justify-between"
                              >
                                <div>
                                  <p className="text-xs font-semibold text-white">{h.title}</p>
                                  <p className="text-[10.5px] text-zinc-400 mt-0.5 tabular-nums">
                                    {h.date} · {h.coach}
                                  </p>
                                </div>
                                <span className="text-[11px] text-zinc-300 tabular-nums">{h.kcal}</span>
                              </div>
                            ))}

                            <div className="rounded-2xl glass-panel p-4 space-y-2.5">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-white">Enjoying PowerBox?</span>
                                <div className="flex gap-0.5 text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                                  ))}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setReviewSubmitted(true);
                                  showToast('Google Review Submitted', 'Thank you for rating PowerBox Beckenham 5★!');
                                }}
                                className="w-full h-10 rounded-full bg-white text-black font-medium text-xs"
                              >
                                {reviewSubmitted ? '5-Star Review Submitted ✓' : 'Leave a Google Review'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* ============================================================
                    TAB 4 — MEMBERSHIPS & STRIPE UK CHECKOUT
                ============================================================ */}
                {activeTab === 'plans' && (
                  <div className="px-4 pt-2 space-y-3.5">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#E63946]">STRIPE UK BILLING</p>
                        <h2 className="text-[25px] font-light tracking-[-0.025em] text-white mt-0.5">Memberships</h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full glass-panel text-[10px] font-medium text-zinc-200 whitespace-nowrap shrink-0">
                        £0 Joining Fee
                      </span>
                    </div>

                    <div className="space-y-3">
                      {MEMBERSHIP_PLANS.map((plan) => {
                        const isCurrent = parentProfile.planId === plan.id;

                        if (plan.compact) {
                          return (
                            <div
                              key={plan.id}
                              className="rounded-2xl glass-panel p-4 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-semibold text-white truncate">{plan.name}</p>
                                  <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-white/[0.08] text-zinc-300 whitespace-nowrap shrink-0">
                                    £0 Joining Fee
                                  </span>
                                </div>
                                <p className="text-[11px] text-zinc-400 mt-0.5">One-off session pass</p>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-base font-semibold text-white tabular-nums">
                                  {plan.priceLabel}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmedPlan(null);
                                    setPaymentMethod(parentProfile.paymentMethodId);
                                    setCheckoutPlan(plan);
                                  }}
                                  className="px-4 py-2 rounded-full bg-white text-black font-semibold text-xs active:scale-95"
                                >
                                  Buy
                                </button>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={plan.id}
                            className="relative rounded-[24px] p-4 space-y-3 overflow-hidden transition-all"
                            style={
                              plan.popular
                                ? {
                                    background:
                                      'linear-gradient(155deg, rgba(124,14,23,0.72) 0%, rgba(20,20,26,0.92) 64%)',
                                    border: '1px solid rgba(230,57,70,0.48)',
                                    boxShadow: '0 16px 40px rgba(124,14,23,0.34)',
                                  }
                                : {
                                    background: 'rgba(21,21,28,0.78)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                  }
                            }
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center flex-wrap gap-1.5 mb-1.5">
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider ${
                                      plan.popular ? 'bg-[#E63946] text-white' : 'bg-white/[0.08] text-zinc-300'
                                    }`}
                                  >
                                    {plan.tag}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[9.5px] text-zinc-300">
                                    £0 Joining Fee
                                  </span>
                                </div>
                                <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                                <p className="text-[11px] text-zinc-400">{plan.commitment}</p>
                              </div>

                              <div className="text-right tabular-nums shrink-0">
                                <span className="text-2xl font-light text-white tracking-tight">
                                  {plan.priceLabel}
                                </span>
                                <span className="text-[11px] text-zinc-400">{plan.period}</span>
                              </div>
                            </div>

                            <ul className="space-y-1.5">
                              {plan.perks.map((perk) => (
                                <li
                                  key={perk}
                                  className="flex items-center gap-2 text-[11.5px] font-light text-zinc-200"
                                >
                                  <span className="w-4 h-4 rounded-full bg-[#E63946]/25 text-[#FF6B76] flex items-center justify-center shrink-0">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                  <span>{perk}</span>
                                </li>
                              ))}
                            </ul>

                            <button
                              type="button"
                              onClick={() => {
                                setConfirmedPlan(null);
                                setPaymentMethod(parentProfile.paymentMethodId);
                                setCheckoutPlan(plan);
                              }}
                              className={`w-full h-11 rounded-full font-medium text-xs transition-all active:scale-[0.98] ${
                                isCurrent
                                  ? 'border border-white/15 bg-white/[0.08] text-white'
                                  : plan.popular
                                  ? 'bg-gradient-to-r from-[#E63946] to-[#FF3347] text-white shadow-[0_8px_24px_rgba(230,57,70,0.42)]'
                                  : 'bg-white text-black hover:bg-zinc-200'
                              }`}
                            >
                              {isCurrent ? 'Current Active Plan' : `Choose ${plan.name}`}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ============================================================
                    TAB 5 — LUXURY ATHLETE PROFILE HUB (STRICTLY ZERO ADMIN!)
                ============================================================ */}
                {activeTab === 'profile' && (
                  <div className="relative px-4 pt-2 space-y-3.5">
                    <div
                      className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[360px] h-[220px] rounded-full blur-[70px] opacity-45"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(230,57,70,0.52) 0%, rgba(124,14,23,0.22) 52%, rgba(0,0,0,0) 78%)',
                      }}
                    />

                    {/* Header + Frosted Edit Button */}
                    <div className="relative z-10 flex items-center justify-between pt-1">
                      <h2 className="text-[25px] font-light tracking-[-0.025em] text-white">Profile</h2>
                      <button
                        type="button"
                        onClick={openEditProfile}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel hover:border-[#E63946]/50 text-xs font-medium text-white transition-all active:scale-95"
                      >
                        <Pencil className="w-3.5 h-3.5 text-[#E63946]" />
                        <span>Edit</span>
                      </button>
                    </div>

                    {/* Hero Athlete Card */}
                    <div
                      className="relative z-10 rounded-[26px] p-4 overflow-hidden space-y-3.5"
                      style={{
                        background: 'rgba(21, 21, 28, 0.78)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.10)',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
                      }}
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E63946]/75 to-transparent" />

                      <div className="flex items-center gap-3.5">
                        <button
                          type="button"
                          onClick={openEditProfile}
                          aria-label="Edit profile photo"
                          className="relative shrink-0 group"
                        >
                          <div className="p-[2.5px] rounded-full bg-gradient-to-tr from-[#E63946] to-[#FF5260] shadow-[0_0_22px_rgba(230,57,70,0.4)]">
                            <div className="w-[62px] h-[62px] rounded-full bg-[#111116] border-2 border-[#000000] overflow-hidden flex items-center justify-center">
                              {parentProfile.avatarUrl ? (
                                <img src={parentProfile.avatarUrl} alt={parentProfile.name} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-lg font-semibold text-white">{parentProfile.initials}</span>
                              )}
                            </div>
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-[#E63946] border-2 border-[#15151C] flex items-center justify-center text-white shadow-md">
                            <Camera className="w-3 h-3" />
                          </span>
                        </button>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-semibold text-white truncate">{parentProfile.name}</h3>
                          <p className="text-[11.5px] font-light text-zinc-400 truncate">{parentProfile.email}</p>
                          <div className="mt-1.5 flex items-center flex-wrap gap-1.5">
                            <span className="text-[10px] font-mono text-zinc-400">{parentProfile.memberId}</span>
                            <span className="px-2 py-0.5 rounded-full bg-[#E63946]/20 border border-[#E63946]/35 text-[10px] font-semibold text-[#FF7A85]">
                              {activePlan.shortName}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="rounded-2xl bg-black/50 border border-white/[0.06] p-2.5 text-center">
                          <p className="text-sm font-semibold text-white tabular-nums">{parentProfile.totalSessions}</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5">Total Sessions</p>
                        </div>
                        <div className="rounded-2xl bg-black/50 border border-white/[0.06] p-2.5 text-center">
                          <p className="text-sm font-semibold text-[#F59E0B] tabular-nums">{parentProfile.streakWeeks} Wk</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5">Week Streak</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowParqVaultModal(true)}
                          className="rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 p-2.5 text-center hover:bg-[#10B981]/15 transition-colors"
                        >
                          <p className="text-xs font-semibold text-[#10B981]">PAR-Q ✓</p>
                          <p className="text-[10px] text-emerald-300/80 mt-0.5">Verified</p>
                        </button>
                      </div>
                    </div>

                    {/* 2x2 Quick Actions Bento Grid */}
                    <div className="relative z-10 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={openEditProfile}
                        className="rounded-[20px] glass-panel hover:border-white/20 p-3.5 text-left space-y-2 transition-all active:scale-[0.98]"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 flex items-center justify-center">
                          <User className="w-4 h-4 text-[#E63946]" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">Personal Details</p>
                          <p className="text-[10.5px] text-zinc-400 truncate mt-0.5">{parentProfile.phone}</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowParqVaultModal(true)}
                        className="rounded-[20px] glass-panel hover:border-white/20 p-3.5 text-left space-y-2 transition-all active:scale-[0.98]"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center">
                          <FileCheck className="w-4 h-4 text-[#10B981]" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">PAR-Q &amp; Medical</p>
                          <p className="text-[10.5px] text-zinc-400 truncate mt-0.5">Audit {parqAudit.auditId}</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowNotifPrefsSheet(true)}
                        className="rounded-[20px] glass-panel hover:border-white/20 p-3.5 text-left space-y-2 transition-all active:scale-[0.98]"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center">
                          <SlidersHorizontal className="w-4 h-4 text-[#F59E0B]" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">Notifications</p>
                          <p className="text-[10.5px] text-zinc-400 truncate mt-0.5">24h &amp; 1h Reminders</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowPaymentMethodsSheet(true)}
                        className="rounded-[20px] glass-panel hover:border-white/20 p-3.5 text-left space-y-2 transition-all active:scale-[0.98]"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">Payment Methods</p>
                          <p className="text-[10.5px] text-zinc-400 truncate mt-0.5">{activePaymentMethodObj.label}</p>
                        </div>
                      </button>
                    </div>

                    {/* Active Membership & Billing Card */}
                    <div
                      className="relative z-10 rounded-[24px] p-4 space-y-3 overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(140, 18, 30, 0.42) 0%, rgba(16, 16, 22, 0.92) 72%)',
                        border: '1px solid rgba(230, 57, 70, 0.35)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FF8A93]">
                            Active Membership &amp; Billing
                          </span>
                          <h3 className="text-base font-semibold text-white mt-0.5">{activePlan.name}</h3>
                          <p className="text-[11px] text-zinc-300 mt-0.5 tabular-nums">
                            Renews {parentProfile.nextBillingDate} · {activePlan.contractEnd}
                          </p>
                        </div>
                        <div className="text-right tabular-nums shrink-0">
                          <span className="text-lg font-semibold text-white">{activePlan.priceLabel}</span>
                          <span className="text-[10.5px] text-zinc-300">{activePlan.period}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTab('plans')}
                        className="w-full h-10 rounded-full bg-white/[0.1] hover:bg-white/[0.16] border border-white/15 text-xs font-medium text-white flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
                      >
                        <span>Upgrade / Switch Plan</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E63946]" />
                      </button>
                    </div>

                    {/* Smart Youth & Family Profiles Card (Zero-Fake-Kids) */}
                    <div className="relative z-10 rounded-[24px] glass-panel p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                          Youth &amp; Family Profiles
                        </p>
                        <span className="text-[10px] text-zinc-500 tabular-nums">
                          {childrenProfiles.length} linked
                        </span>
                      </div>

                      {childrenProfiles.length === 0 ? (
                        <div className="space-y-3">
                          <p className="text-xs font-light text-zinc-300 leading-relaxed">
                            Training with kids aged 3–15? Link a youth profile for Little Champs (3–6), Junior Boxing
                            (7–9), or Teen Conditioning (10–15).
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingYouthId(null);
                              setSheetChildName('');
                              setSheetChildAge(8);
                              setShowYouthSheet(true);
                            }}
                            className="w-full h-10 rounded-full bg-gradient-to-r from-[#E63946] to-[#FF3347] text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(230,57,70,0.35)] active:scale-[0.98]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Youth Profile</span>
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {childrenProfiles.map((ch) => (
                            <div
                              key={ch.id}
                              className="rounded-2xl bg-black/50 border border-white/[0.07] p-3 flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-8 h-8 rounded-full bg-[#E63946]/20 border border-[#E63946]/35 text-[11px] font-semibold text-white flex items-center justify-center shrink-0">
                                  {ch.initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-white truncate">
                                    {ch.name} · Age {ch.age}
                                  </p>
                                  <p className="text-[10px] text-[#E63946] truncate">{ch.bracket.full}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingYouthId(ch.id);
                                    setSheetChildName(ch.name);
                                    setSheetChildAge(ch.age);
                                    setShowYouthSheet(true);
                                  }}
                                  aria-label={`Edit ${ch.name}`}
                                  className="p-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 text-zinc-300 hover:text-white"
                                >
                                  <Pencil className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeChildProfile(ch.id)}
                                  aria-label={`Remove ${ch.name}`}
                                  className="p-1.5 rounded-full bg-white/[0.06] hover:bg-[#E63946]/25 text-zinc-400 hover:text-[#E63946]"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingYouthId(null);
                              setSheetChildName('');
                              setSheetChildAge(8);
                              setShowYouthSheet(true);
                            }}
                            className="w-full h-9 rounded-full border border-dashed border-white/20 hover:border-[#E63946] text-xs text-zinc-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 text-[#E63946]" />
                            <span>Add Another</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Elmers End Studio Hub Card */}
                    <div className="relative z-10 rounded-[24px] glass-panel p-4 space-y-3">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">Elmers End Studio Hub</p>

                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-white">PowerBox Beckenham</p>
                          <p className="text-[11px] font-light text-zinc-400 leading-relaxed">
                            9–10 Goodwood Parade, Elmers End, Beckenham BR3 3QZ
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => showToast('Calling Studio Desk', '07497 393959 · PowerBox Beckenham', 'neutral')}
                          className="h-10 rounded-full bg-black/50 border border-white/[0.09] hover:border-white/20 text-[11px] font-medium text-white flex items-center justify-center gap-1.5 tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#E63946]" />
                          <span>07497 393959</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => showToast('Studio Email', 'info@powerboxbeckenham.co.uk', 'neutral')}
                          className="h-10 rounded-full bg-black/50 border border-white/[0.09] hover:border-white/20 text-[11px] font-medium text-white flex items-center justify-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#E63946]" />
                          <span>Email Studio</span>
                        </button>
                      </div>

                      {/* Expandable Studio FAQs */}
                      <div className="pt-1 border-t border-white/[0.07] divide-y divide-white/[0.06]">
                        {STUDIO_FAQS.map((faq, idx) => {
                          const isOpen = openFaq === idx;
                          return (
                            <div key={faq.q}>
                              <button
                                type="button"
                                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                className="w-full py-2.5 flex items-center justify-between text-left gap-2"
                              >
                                <span className="text-[11.5px] font-medium text-zinc-200">{faq.q}</span>
                                {isOpen ? (
                                  <ChevronUp className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                )}
                              </button>
                              {isOpen && (
                                <p className="pb-3 text-[11px] font-light text-zinc-400 leading-relaxed">{faq.a}</p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Leave a Google Review */}
                      <div className="rounded-2xl bg-black/50 border border-white/[0.07] p-3 flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1 text-[#F59E0B] mb-1.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-[#F59E0B]" />
                            ))}
                          </div>
                          <p className="text-xs font-medium text-white">Love training with us?</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setReviewSubmitted(true);
                            showToast('Google Review', 'Thank you for rating PowerBox Beckenham 5★!');
                          }}
                          className="px-3.5 py-2 rounded-full bg-white text-black text-[11px] font-semibold shrink-0 active:scale-95"
                        >
                          {reviewSubmitted ? 'Reviewed ✓' : 'Leave Review'}
                        </button>
                      </div>
                    </div>

                    {/* Load Custom Assets */}
                    <button
                      type="button"
                      onClick={() => setShowAssetDrawer(true)}
                      className="relative z-10 w-full h-11 rounded-full bg-[#E63946]/15 hover:bg-[#E63946]/25 border border-[#E63946]/40 text-xs font-medium text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      <ImageIcon className="w-4 h-4 text-[#E63946]" />
                      <span>Load Custom Assets{uploadedAssetCount > 0 ? ` (${uploadedAssetCount})` : ''}</span>
                    </button>

                    {/* Clean Sign Out Pill Button (STRICTLY ZERO ADMIN PORTAL!) */}
                    <button
                      type="button"
                      onClick={handleReplayFromSplash}
                      className="relative z-10 w-full h-11 rounded-full bg-white/[0.05] hover:bg-[#E63946]/15 border border-white/[0.09] hover:border-[#E63946]/40 text-xs font-medium text-zinc-300 hover:text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      <LogOut className="w-3.5 h-3.5 text-[#E63946]" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>

              {/* ==============================================================
                  HIGH-CONTRAST FLOATING GLASS BOTTOM NAVIGATION DOCK
              ============================================================== */}
              <div
                className="fixed left-1/2 z-40 w-[calc(100%-2rem)] max-w-[430px] -translate-x-1/2"
                style={{ bottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
              >
                <div
                  className="h-[62px] rounded-full px-2 grid grid-cols-5 items-center"
                  style={{
                    background: 'rgba(10, 10, 14, 0.90)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.80)',
                  }}
                >
                  {[
                    { id: 'home', label: 'Home', icon: House },
                    { id: 'schedule', label: 'Classes', icon: CalendarDays },
                    { id: 'qr', label: 'QR Pass', icon: ScanQrCode, isCenter: true },
                    { id: 'plans', label: 'Plans', icon: Crown },
                    { id: 'profile', label: 'Profile', icon: CircleUserRound },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        aria-label={tab.label}
                        className="flex items-center justify-center h-full"
                      >
                        <span
                          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                            active ? 'text-white scale-105' : 'hover:text-white'
                          }`}
                          style={
                            active
                              ? {
                                  background: 'linear-gradient(135deg, #E63946 0%, #FF3347 100%)',
                                  boxShadow: '0 0 24px rgba(230, 57, 70, 0.65)',
                                }
                              : {
                                  color: 'rgba(255, 255, 255, 0.75)',
                                  background: tab.isCenter ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                                  border: tab.isCenter ? '1px solid rgba(255, 255, 255, 0.16)' : 'none',
                                }
                          }
                        >
                          <Icon className="w-5 h-5" strokeWidth={active ? 2.1 : 1.7} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ==============================================================
                  FULL EDIT PROFILE SHEET (DARK 95%-OPACITY)
              ============================================================== */}
              {showEditProfileSheet && (
                <div
                  onClick={() => setShowEditProfileSheet(false)}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <form
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={handleSaveProfile}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl max-h-[90%] flex flex-col"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between shrink-0">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E63946]">
                          ATHLETE IDENTITY
                        </p>
                        <h3 className="text-lg font-semibold text-white">Edit Profile</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowEditProfileSheet(false)}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="overflow-y-auto no-scrollbar space-y-3.5 pr-0.5">
                      {/* Profile Photo Uploader / Reset */}
                      <div className="flex items-center gap-4 p-3 rounded-2xl bg-[#181820] border border-white/[0.08]">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E63946] to-[#C81E2B] overflow-hidden flex items-center justify-center shrink-0 border-2 border-white/15">
                          {editAvatarUrl ? (
                            <img src={editAvatarUrl} alt="Avatar Preview" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-base font-semibold text-white">
                              {`${(editFirstName[0] || 'A').toUpperCase()}${(editLastName[0] || 'M').toUpperCase()}`}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <p className="text-xs font-medium text-white">Profile Photo</p>
                          <div className="flex items-center gap-2">
                            <label className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#E63946] text-[11px] font-medium text-white cursor-pointer transition-colors inline-flex items-center gap-1.5">
                              <Upload className="w-3 h-3" />
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleProfilePhotoUpload(f);
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {editAvatarUrl && (
                              <button
                                type="button"
                                onClick={() => setEditAvatarUrl('')}
                                className="px-3 py-1.5 rounded-full bg-white/[0.05] text-[11px] text-zinc-400 hover:text-white"
                              >
                                Reset
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">First Name</label>
                          <input
                            type="text"
                            required
                            value={editFirstName}
                            onChange={(e) => setEditFirstName(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">Last Name</label>
                          <input
                            type="text"
                            value={editLastName}
                            onChange={(e) => setEditLastName(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">
                            UK Mobile Number
                          </label>
                          <input
                            type="tel"
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white tabular-nums focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">
                            Emergency Name
                          </label>
                          <input
                            type="text"
                            value={editEmergencyName}
                            onChange={(e) => setEditEmergencyName(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">
                            Emergency Phone
                          </label>
                          <input
                            type="tel"
                            value={editEmergencyPhone}
                            onChange={(e) => setEditEmergencyPhone(e.target.value)}
                            className="w-full h-11 px-4 rounded-full bg-[#181820] border border-white/[0.1] text-xs text-white tabular-nums focus:outline-none focus:border-[#E63946]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400 pl-2">
                          Medical Notes
                        </label>
                        <textarea
                          rows={2}
                          value={editMedicalNotes}
                          onChange={(e) => setEditMedicalNotes(e.target.value)}
                          placeholder="Any injuries, asthma inhaler, or coach notes..."
                          className="w-full p-3.5 rounded-2xl bg-[#181820] border border-white/[0.1] text-xs text-white resize-none focus:outline-none focus:border-[#E63946]"
                        />
                      </div>
                    </div>

                    <div className="pt-2 shrink-0">
                      <CrimsonPillButton type="submit">Save Changes</CrimsonPillButton>
                    </div>
                  </form>
                </div>
              )}

              {/* ==============================================================
                  NOTIFICATION PREFERENCES SHEET (DARK 95%-OPACITY)
              ============================================================== */}
              {showNotifPrefsSheet && (
                <div
                  onClick={() => setShowNotifPrefsSheet(false)}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#E63946]">PREFERENCES</p>
                        <h3 className="text-lg font-semibold text-white">Notification Settings</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowNotifPrefsSheet(false)}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { key: 'reminders24h', title: '24-Hour Class Reminders', desc: 'Push alert the day before your booked session' },
                        { key: 'reminders1h', title: '1-Hour Class Reminders', desc: 'Heads-up before class starts at Elmers End' },
                        { key: 'waitlistAlerts', title: 'Instant Waitlist Alerts', desc: 'Immediate notification when a spot opens' },
                        { key: 'studioBroadcasts', title: 'Studio Announcements', desc: 'Holiday hours, workshops & coach updates' },
                      ].map((item) => {
                        const on = notifPrefs[item.key];
                        return (
                          <div
                            key={item.key}
                            className="rounded-2xl bg-[#181820] border border-white/[0.08] p-3.5 flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">{item.title}</p>
                              <p className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setNotifPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))}
                              className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                                on ? 'bg-[#E63946]' : 'bg-zinc-700'
                              }`}
                            >
                              <div
                                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                                  on ? 'translate-x-5' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <CrimsonPillButton
                      onClick={() => {
                        setShowNotifPrefsSheet(false);
                        showToast('Preferences Saved', 'Notification settings updated.');
                      }}
                    >
                      Save Preferences
                    </CrimsonPillButton>
                  </div>
                </div>
              )}

              {/* ==============================================================
                  PAYMENT METHODS SHEET (DARK 95%-OPACITY)
              ============================================================== */}
              {showPaymentMethodsSheet && (
                <div
                  onClick={() => setShowPaymentMethodsSheet(false)}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#E63946]">STRIPE UK BILLING</p>
                        <h3 className="text-lg font-semibold text-white">Default Payment Method</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPaymentMethodsSheet(false)}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {PAYMENT_METHODS.map((pm) => {
                        const sel = parentProfile.paymentMethodId === pm.id;
                        return (
                          <button
                            key={pm.id}
                            type="button"
                            onClick={() => {
                              setParentProfile((prev) => ({ ...prev, paymentMethodId: pm.id }));
                              showToast('Default Updated', `${pm.label} set as primary Stripe UK method.`);
                            }}
                            className={`w-full rounded-2xl p-3.5 text-left flex items-center justify-between border transition-all ${
                              sel
                                ? 'bg-[#E63946]/15 border-[#E63946] text-white'
                                : 'bg-[#181820] border-white/[0.08] text-zinc-300'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">{pm.label}</p>
                              <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">{pm.sub}</p>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                sel ? 'bg-[#E63946] text-white' : 'border border-white/20 text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <CrimsonPillButton onClick={() => setShowPaymentMethodsSheet(false)}>Done</CrimsonPillButton>
                  </div>
                </div>
              )}

              {/* ==============================================================
                  STUDIO NOTIFICATIONS SHEET (DARK 95%-OPACITY)
              ============================================================== */}
              {showNotifSheet && (
                <div
                  onClick={() => setShowNotifSheet(false)}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl max-h-[82%] flex flex-col"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#E63946]">STUDIO ALERTS</p>
                        <h3 className="text-lg font-semibold text-white">Notifications</h3>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))}
                          className="text-[11px] font-medium text-[#E63946] hover:text-white"
                        >
                          Mark all read
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowNotifSheet(false)}
                          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="overflow-y-auto no-scrollbar space-y-2.5">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`rounded-2xl p-3.5 border ${
                            n.unread ? 'bg-[#1D1216] border-[#E63946]/35' : 'bg-[#16161D] border-white/[0.08]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                              {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-[#E63946]" />}
                              <span>{n.title}</span>
                            </p>
                            <span className="text-[10px] text-zinc-500">{n.time}</span>
                          </div>
                          <p className="text-[11.5px] font-light text-zinc-300 leading-relaxed">{n.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ==============================================================
                  UNCLIPPED DARK 95%-OPACITY BOOKING MODAL
              ============================================================== */}
              {selectedClass && (
                <div
                  onClick={() => {
                    setSelectedClassId(null);
                    setJustBookedClassId(null);
                  }}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-t-[32px] overflow-hidden shadow-2xl max-h-[88%] flex flex-col"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="relative h-40 shrink-0 w-full overflow-hidden">
                      <img src={assets[selectedClass.photoKey]} alt={selectedClass.title} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedClassId(null);
                          setJustBookedClassId(null);
                        }}
                        className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 pb-7 overflow-y-auto no-scrollbar space-y-4">
                      {(() => {
                        const targetProfile = allProfiles.find((p) => p.id === bookingAttendeeId) || activeProfile;
                        const existing = bookings.find(
                          (b) => b.profileId === targetProfile.id && b.classId === selectedClass.id
                        );
                        const open = Math.max(0, selectedClass.capacity - selectedClass.booked);
                        const weeklyBooked = bookings.filter(
                          (b) => b.profileId === parentProfile.id && b.status === 'Booked'
                        ).length;
                        const restrictedBoxing =
                          !targetProfile.isChild &&
                          parentProfile.planId === '3wk' &&
                          selectedClass.isAdultBoxing &&
                          !existing;
                        const restrictedQuota =
                          !targetProfile.isChild && parentProfile.planId === '3wk' && weeklyBooked >= 3 && !existing;

                        if (justBookedClassId === selectedClass.id && existing) {
                          return (
                            <div className="py-3 text-center space-y-4">
                              <div className="mx-auto w-14 h-14 rounded-full bg-[#E63946]/20 border border-[#E63946]/45 flex items-center justify-center">
                                <CheckCircle2 className="w-7 h-7 text-[#E63946]" />
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E63946]">
                                  {existing.status === 'Booked' ? 'SPOT RESERVED ✓' : 'WAITLIST JOINED ✓'}
                                </p>
                                <h3 className="text-xl font-semibold text-white">{selectedClass.title}</h3>
                                <p className="text-xs text-zinc-300 tabular-nums">
                                  {selectedClass.day} · {selectedClass.time} · {selectedClass.coach}
                                </p>
                              </div>
                              <div className="space-y-2.5 pt-1">
                                <CrimsonPillButton
                                  onClick={() => {
                                    setSelectedClassId(null);
                                    setJustBookedClassId(null);
                                    setQrView('pass');
                                    setActiveTab('qr');
                                  }}
                                >
                                  <QrCode className="w-4 h-4" />
                                  <span>View QR Pass</span>
                                </CrimsonPillButton>
                                <button
                                  type="button"
                                  onClick={() => handleBookingAction(selectedClass, targetProfile.id)}
                                  className="w-full h-11 rounded-full bg-white/[0.08] border border-white/12 text-xs font-medium text-zinc-200 hover:text-white"
                                >
                                  Cancel Reservation (2-hr Free Window)
                                </button>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#E63946]/20 border border-[#E63946]/40 text-[10px] font-semibold uppercase tracking-wider text-[#FF7A85]">
                                  {selectedClass.discipline} · {selectedClass.ageLabel}
                                </span>
                                <span className="text-xs font-semibold text-white tabular-nums">
                                  {open > 0 ? `${open}/${selectedClass.capacity} spots left` : 'Class Full'}
                                </span>
                              </div>
                              <h3 className="text-[20px] font-semibold text-white leading-snug">
                                {selectedClass.title}
                              </h3>
                              <p className="text-xs text-zinc-300 tabular-nums">
                                {selectedClass.day} · {selectedClass.time} ({selectedClass.durationFull}) ·{' '}
                                {selectedClass.coach}
                              </p>
                            </div>

                            <p className="text-xs font-light text-zinc-300 leading-relaxed">
                              {selectedClass.description}
                            </p>

                            {childrenProfiles.length > 0 && (
                              <div className="space-y-1.5">
                                <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">Booking For</p>
                                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                                  {allProfiles.map((prof) => (
                                    <button
                                      key={prof.id}
                                      type="button"
                                      onClick={() => setBookingAttendeeId(prof.id)}
                                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                                        prof.id === targetProfile.id
                                          ? 'bg-[#E63946] text-white'
                                          : 'bg-[#1B1B24] text-zinc-300'
                                      }`}
                                    >
                                      {prof.firstName}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="rounded-2xl bg-[#181820] border border-white/[0.08] px-3.5 py-2.5 flex items-center gap-2 text-[11px] text-zinc-300">
                              <Info className="w-3.5 h-3.5 text-[#E63946] shrink-0" />
                              <span>Free cancellation up to 2 hours prior · Automated waitlist enabled</span>
                            </div>

                            {restrictedBoxing || restrictedQuota ? (
                              <div className="rounded-2xl bg-[#241216] border border-[#E63946]/45 p-4 space-y-3">
                                <div className="flex items-start gap-2.5">
                                  <ShieldAlert className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                                  <div className="text-[11.5px] font-light text-zinc-200 leading-relaxed">
                                    <strong className="block font-semibold text-white">
                                      {restrictedBoxing
                                        ? 'Adult Boxing Excluded on £55/mo Plan'
                                        : 'Weekly 3-Session Limit Reached'}
                                    </strong>
                                    Upgrade to Unlimited (£69.99/mo, £0 joining fee) for unrestricted Adult Boxing.
                                  </div>
                                </div>
                                <CrimsonPillButton
                                  onClick={() => {
                                    setSelectedClassId(null);
                                    setActiveTab('plans');
                                  }}
                                >
                                  <span>Upgrade to Unlimited Plan</span>
                                  <ArrowRight className="w-4 h-4" />
                                </CrimsonPillButton>
                              </div>
                            ) : existing ? (
                              <div className="space-y-2.5">
                                <CrimsonPillButton
                                  onClick={() => {
                                    setSelectedClassId(null);
                                    setQrView('pass');
                                    setActiveTab('qr');
                                  }}
                                >
                                  <QrCode className="w-4 h-4" />
                                  <span>Already Booked · View QR Pass</span>
                                </CrimsonPillButton>
                                <button
                                  type="button"
                                  onClick={() => handleBookingAction(selectedClass, targetProfile.id)}
                                  className="w-full h-11 rounded-full bg-white/[0.08] border border-white/12 text-xs font-medium text-zinc-200 hover:text-white"
                                >
                                  {existing.status === 'Booked' ? 'Cancel Reservation' : `Leave ${existing.status}`}
                                </button>
                              </div>
                            ) : (
                              <CrimsonPillButton onClick={() => handleBookingAction(selectedClass, targetProfile.id)}>
                                <span>{open > 0 ? 'Reserve Spot · 1 Tap' : 'Join Automated Waitlist'}</span>
                                <ArrowRight className="w-4 h-4" />
                              </CrimsonPillButton>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {/* ==============================================================
                  DARK 95%-OPACITY STRIPE UK CHECKOUT MODAL
              ============================================================== */}
              {checkoutPlan && (
                <div
                  onClick={() => {
                    setCheckoutPlan(null);
                    setConfirmedPlan(null);
                  }}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(12px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    {confirmedPlan ? (
                      <div className="py-5 text-center space-y-4">
                        <div className="mx-auto w-14 h-14 rounded-full bg-[#E63946]/20 border border-[#E63946]/45 flex items-center justify-center">
                          <CheckCircle2 className="w-7 h-7 text-[#E63946]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#E63946]">STRIPE UK VERIFIED</p>
                          <h3 className="text-xl font-semibold text-white mt-1">Membership Activated</h3>
                          <p className="text-xs font-light text-zinc-300 mt-1">
                            {confirmedPlan.name} ({confirmedPlan.priceLabel}
                            {confirmedPlan.period}) is now active across your account.
                          </p>
                        </div>
                        <CrimsonPillButton
                          onClick={() => {
                            setCheckoutPlan(null);
                            setConfirmedPlan(null);
                          }}
                        >
                          Done
                        </CrimsonPillButton>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E63946]">
                              STRIPE UK CHECKOUT
                            </p>
                            <h3 className="text-lg font-semibold text-white mt-0.5">{checkoutPlan.name}</h3>
                            <p className="text-[11px] text-zinc-300">
                              {checkoutPlan.commitment} · £0 Joining Fee
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCheckoutPlan(null)}
                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="rounded-2xl bg-[#181820] border border-white/[0.09] p-3.5 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-white">Total Due Today (GBP)</p>
                            <p className="text-[10px] text-zinc-400">Includes £0.00 joining fee</p>
                          </div>
                          <span className="text-xl font-semibold text-white tabular-nums">
                            {checkoutPlan.priceLabel}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {PAYMENT_METHODS.map((pm) => {
                            const sel = paymentMethod === pm.id;
                            return (
                              <button
                                key={pm.id}
                                type="button"
                                onClick={() => setPaymentMethod(pm.id)}
                                className={`px-3 py-2.5 rounded-2xl text-[11px] font-medium flex items-center justify-between transition-all ${
                                  sel
                                    ? 'bg-[#E63946]/18 border border-[#E63946] text-white'
                                    : 'bg-[#1A1A22] border border-white/[0.08] text-zinc-300'
                                }`}
                              >
                                <span>{pm.label}</span>
                                {sel && (
                                  <span className="w-4 h-4 rounded-full bg-[#E63946] text-white flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {paymentMethod === 'bacs' && (
                          <div className="rounded-xl bg-black/70 border border-white/[0.08] px-3.5 py-2.5 text-[11px] text-zinc-300 tabular-nums">
                            UK Sort Code 20-00-00 · Acc •••• 6789 (Direct Debit Guarantee)
                          </div>
                        )}

                        <CrimsonPillButton disabled={processingPay} onClick={handleStripeConfirm}>
                          {processingPay ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Authorising Stripe UK...</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              <span>Pay {checkoutPlan.priceLabel} Securely</span>
                            </>
                          )}
                        </CrimsonPillButton>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* ==============================================================
                  ADD / EDIT YOUTH PROFILE SHEET (DARK 95%-OPACITY)
              ============================================================== */}
              {showYouthSheet && (
                <div
                  onClick={() => setShowYouthSheet(false)}
                  className="absolute inset-0 z-50 flex flex-col justify-end"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <form
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!sheetChildName.trim()) return;
                      if (editingYouthId) {
                        updateChildProfile(editingYouthId, sheetChildName, sheetChildAge);
                        showToast('Youth Profile Updated', 'Name & age bracket synced.');
                      } else {
                        const created = addChildProfile(sheetChildName, sheetChildAge, true);
                        if (created) {
                          showToast('Youth Profile Linked', `${created.name} (${created.bracket.full}) active.`);
                        }
                      }
                      setSheetChildName('');
                      setEditingYouthId(null);
                      setShowYouthSheet(false);
                    }}
                    className="rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#E63946]">
                          YOUTH PROFILE (AGES 3–15)
                        </p>
                        <h3 className="text-base font-semibold text-white">
                          {editingYouthId ? 'Edit Youth Profile' : 'Add Child to Account'}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowYouthSheet(false)}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <input
                      type="text"
                      required
                      value={sheetChildName}
                      onChange={(e) => setSheetChildName(e.target.value)}
                      placeholder="Child Name (e.g. Leo or Maya)"
                      className="w-full h-11 px-4 rounded-full bg-[#1A1A22] border border-white/[0.1] text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E63946]"
                    />

                    <YouthAgeRuler age={sheetChildAge} onChange={setSheetChildAge} />

                    <CrimsonPillButton type="submit">
                      {editingYouthId ? 'Save Youth Changes' : 'Save Youth Profile'}
                    </CrimsonPillButton>
                  </form>
                </div>
              )}

              {/* ==============================================================
                  PAR-Q HEALTH WAIVER & MEDICAL VAULT MODAL (DARK 95%-OPACITY)
              ============================================================== */}
              {showParqVaultModal && (
                <div
                  onClick={() => setShowParqVaultModal(false)}
                  className="absolute inset-0 z-50 flex items-center justify-center p-5"
                  style={{ background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(10px)' }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full rounded-[28px] p-5 space-y-4 shadow-2xl max-h-[85%] overflow-y-auto no-scrollbar"
                    style={{
                      background: 'rgba(12, 12, 16, 0.95)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        PAR-Q Medical Vault
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowParqVaultModal(false)}
                        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2 text-xs border-y border-white/[0.08] py-3">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Audit ID</span>
                        <span className="font-mono text-white tabular-nums">{parqAudit.auditId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Signed</span>
                        <span className="text-zinc-200 tabular-nums">{parqAudit.signedAt}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Emergency</span>
                        <span className="text-zinc-200 text-right">
                          {emergencyName} · {emergencyPhone}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-400">Saved Digital Signature</p>
                      <div className="h-24 rounded-2xl bg-black border border-white/[0.08] flex items-center justify-center p-2">
                        {parqAudit.signatureUrl ? (
                          <img src={parqAudit.signatureUrl} alt="Saved signature" className="max-h-full max-w-full object-contain" />
                        ) : (
                          <span className="text-sm italic text-zinc-400">Verified Sign-Off · {parentProfile.name}</span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-400">Medical Notes (Editable)</p>
                      <textarea
                        rows={2}
                        value={medicalNotes}
                        onChange={(e) => setMedicalNotes(e.target.value)}
                        className="w-full p-3 rounded-xl bg-[#181820] border border-white/[0.1] text-xs text-white resize-none focus:outline-none focus:border-[#E63946]"
                      />
                    </div>

                    <CrimsonPillButton
                      onClick={() => {
                        setShowParqVaultModal(false);
                        showToast('Medical Vault Updated', 'Saved securely to your PAR-Q record.');
                      }}
                    >
                      Save &amp; Close
                    </CrimsonPillButton>
                  </div>
                </div>
              )}
            </div>
          )}

          
        </div>
      </div>

      {/* ====================================================================
          OUTER MODAL: LOAD CUSTOM ASSETS
      ==================================================================== */}
      {showAssetDrawer && (
        <div
          onClick={() => setShowAssetDrawer(false)}
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[490px] max-h-[86vh] rounded-[30px] p-5 shadow-2xl flex flex-col overflow-hidden"
            style={{
              background: 'rgba(12, 12, 16, 0.96)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
            }}
          >
            <div className="flex items-start justify-between pb-3.5 border-b border-white/[0.08] shrink-0">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E63946]">
                  LIVE CUSTOM ASSET LOADER
                </p>
                <h3 className="text-lg font-semibold text-white mt-0.5">Load Custom Studio Assets</h3>
                <p className="text-[11px] font-light text-zinc-400 mt-0.5">
                  Upload your Splash BG, Official Logo PNG, pre-graded Onboarding slides, Home Hero, and Class photos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAssetDrawer(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-2.5">
              {ASSET_SLOTS.map((slot) => {
                const isCustom = Boolean(customAssets[slot.key]);
                return (
                  <div
                    key={slot.key}
                    className="rounded-2xl bg-[#181820] border border-white/[0.08] p-3 flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#0D0D12] flex items-center justify-center">
                      {assets[slot.key] ? (
                        <img src={assets[slot.key]} alt={slot.label} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-zinc-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-medium text-white truncate">{slot.label}</p>
                        {isCustom && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#E63946]/25 text-[9px] font-semibold text-[#FF7A85]">
                            Live
                          </span>
                        )}
                      </div>
                      <p className="text-[10.5px] font-light text-zinc-400 truncate mt-0.5">{slot.hint}</p>
                    </div>
                    <label className="px-3 py-2 rounded-full bg-white/[0.08] hover:bg-[#E63946] border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5 cursor-pointer transition-colors shrink-0">
                      <Upload className="w-3 h-3" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleUploadAsset(slot.key, file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCustomAssets({});
                  showToast('Defaults Restored', 'Reverted all asset slots to default imagery.', 'neutral');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/12 text-xs text-zinc-300 hover:text-white"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAssetDrawer(false)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#E63946] to-[#FF3347] text-xs font-medium text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}