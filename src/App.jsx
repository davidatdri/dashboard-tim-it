import React, { useState, useMemo, useEffect, useRef } from 'react';

// ============================================================================
// HELPER IKON SVG RINGAN (TANPA DEPENDENSI EKSTERNAL)
// ============================================================================
function IconSvg({ className = 'w-4 h-4', children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Calendar = (p) => (
  <IconSvg {...p}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </IconSvg>
);

const Users = (p) => (
  <IconSvg {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </IconSvg>
);

const Store = (p) => (
  <IconSvg {...p}>
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
  </IconSvg>
);

const BarChart3 = (p) => (
  <IconSvg {...p}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </IconSvg>
);

const Search = (p) => (
  <IconSvg {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </IconSvg>
);

const Filter = (p) => (
  <IconSvg {...p}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </IconSvg>
);

const ChevronLeft = (p) => (
  <IconSvg {...p}>
    <path d="m15 18-6-6 6-6" />
  </IconSvg>
);

const ChevronRight = (p) => (
  <IconSvg {...p}>
    <path d="m9 18 6-6-6-6" />
  </IconSvg>
);

const Plus = (p) => (
  <IconSvg {...p}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </IconSvg>
);

const Trash2 = (p) => (
  <IconSvg {...p}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </IconSvg>
);

const Download = (p) => (
  <IconSvg {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </IconSvg>
);

const CheckCircle2 = (p) => (
  <IconSvg {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconSvg>
);

const Briefcase = (p) => (
  <IconSvg {...p}>
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </IconSvg>
);

const Layers = (p) => (
  <IconSvg {...p}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </IconSvg>
);

const Edit3 = (p) => (
  <IconSvg {...p}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </IconSvg>
);

const X = (p) => (
  <IconSvg {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconSvg>
);

const ChevronDown = (p) => (
  <IconSvg {...p}>
    <path d="m6 9 6 6 6-6" />
  </IconSvg>
);

const ChevronUp = (p) => (
  <IconSvg {...p}>
    <path d="m18 15-6-6-6 6" />
  </IconSvg>
);

const ArrowUpDown = (p) => (
  <IconSvg {...p}>
    <path d="m21 16-4 4-4-4" />
    <path d="M17 20V4" />
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
  </IconSvg>
);

const AlertCircle = (p) => (
  <IconSvg {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </IconSvg>
);

const Sparkles = (p) => (
  <IconSvg {...p}>
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
  </IconSvg>
);

const FileSpreadsheet = (p) => (
  <IconSvg {...p}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M8 13h2" />
    <path d="M14 13h2" />
    <path d="M8 17h2" />
    <path d="M14 17h2" />
  </IconSvg>
);

const UserCheck = (p) => (
  <IconSvg {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </IconSvg>
);

const Upload = (p) => (
  <IconSvg {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </IconSvg>
);

const Copy = (p) => (
  <IconSvg {...p}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </IconSvg>
);

const Grid3x3 = (p) => (
  <IconSvg {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </IconSvg>
);

const Maximize2 = (p) => (
  <IconSvg {...p}>
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" x2="14" y1="3" y2="10" />
    <line x1="3" x2="10" y1="21" y2="14" />
  </IconSvg>
);

const History = (p) => (
  <IconSvg {...p}>
    <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </IconSvg>
);

// Badge notif "!" merah untuk Validasi Jadwal (kekurangan PIC di header
// tanggal, dobel-booking di sel anggota). Ukuran & posisi dibuat proporsional
// lewat props supaya pas di cell kecil (Tampilan Penuh) maupun cell lebih
// besar (Matriks) -- pakai inline style (bukan kelas Tailwind) utk posisi
// supaya tidak ada konflik kelas saat di-reuse di tempat berbeda.
const WarningBadge = ({ size = 14, fontSize = 9, top = -6, right = -6 }) => (
  <span
    className="absolute z-10 flex items-center justify-center rounded-full bg-white border border-rose-200 shadow-sm pointer-events-none"
    style={{ width: size, height: size, top, right }}
  >
    <span className="font-black text-rose-600 leading-none" style={{ fontSize }}>
      !
    </span>
  </span>
);

// ============================================================================
// KONFIGURASI SUPABASE REST HELPER (TANPA DEPENDENSI BUNDLER EKSTERNAL)
// ============================================================================
function readViteEnv(key) {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return String(import.meta.env[key]);
    }
    if (typeof globalThis !== 'undefined' && globalThis.__VITE_ENV__ && globalThis.__VITE_ENV__[key]) {
      return String(globalThis.__VITE_ENV__[key]);
    }
    if (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__[key]) {
      return String(window.__ENV__[key]);
    }
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return String(process.env[key]);
    }
  } catch (err) {
    // Abaikan jika lingkungan tidak mendukung akses variabel lingkungan
  }
  return '';
}

const SUPABASE_URL = readViteEnv('VITE_SUPABASE_URL').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = readViteEnv('VITE_SUPABASE_ANON_KEY');

const SUPABASE_TABLE = 'it_schedule_periods';
const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

async function fetchSupabasePeriods() {
  if (!isSupabaseConfigured) return null;
  const endpoint = `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?select=period_key,team_data`;
  const res = await fetch(endpoint, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

async function upsertSupabasePeriod(periodKey, teamData) {
  if (!isSupabaseConfigured || !periodKey || !Array.isArray(teamData)) return;
  const endpoint = `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?on_conflict=period_key`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal'
    },
    body: JSON.stringify([
      {
        period_key: periodKey,
        team_data: teamData,
        updated_at: new Date().toISOString()
      }
    ])
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
}

// ============================================================================
// CHANGE LOG JADWAL (20 PERUBAHAN TERAKHIR) -- TABEL it_schedule_changelog
// ============================================================================
const SUPABASE_CHANGELOG_TABLE = 'it_schedule_changelog';
const CHANGELOG_LIMIT = 20;

async function fetchSupabaseChangelog(limit = CHANGELOG_LIMIT) {
  if (!isSupabaseConfigured) return null;
  const endpoint = `${SUPABASE_URL}/rest/v1/${SUPABASE_CHANGELOG_TABLE}?select=*&order=changed_at.desc&limit=${limit}`;
  const res = await fetch(endpoint, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

async function insertSupabaseChangelog(entries) {
  if (!isSupabaseConfigured || !Array.isArray(entries) || entries.length === 0) return;
  const endpoint = `${SUPABASE_URL}/rest/v1/${SUPABASE_CHANGELOG_TABLE}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(entries)
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
}

// Bandingkan slot 1-5 tiap anggota (oldList vs nextList) utk hari-hari pada
// periode aktif, dan kembalikan daftar perubahan teks per sel. Dipakai setiap
// kali setTeamData dipanggil supaya Change Log 20 perubahan terakhir selalu
// sinkron dengan apa yang benar-benar diketik admin di Editor & Simulator Jadwal.
function diffTeamDataSlots(oldList, newList, periodDays) {
  const changes = [];
  if (!Array.isArray(oldList) || !Array.isArray(newList) || !Array.isArray(periodDays)) {
    return changes;
  }
  const oldByName = new Map(oldList.map((m) => [m.name, m]));
  newList.forEach((member) => {
    const oldMember = oldByName.get(member.name);
    if (!oldMember) return; // anggota baru -- bukan "perubahan" sel per sel
    periodDays.forEach((d) => {
      for (let slot = 1; slot <= 5; slot++) {
        const oldVal = (oldMember.slots?.[slot]?.[d.day] || '').trim();
        const newVal = (member.slots?.[slot]?.[d.day] || '').trim();
        if (oldVal !== newVal) {
          changes.push({
            memberName: member.name,
            memberRole: member.role || null,
            day: d.day,
            slot,
            oldValue: oldVal || null,
            newValue: newVal || null,
            oldCategory: oldVal ? detectCategory(oldVal) : null,
            newCategory: newVal ? detectCategory(newVal) : null
          });
        }
      }
    });
  });
  return changes;
}

function getPeriodLabelFromKey(periodKey, short = true) {
  if (!periodKey || typeof periodKey !== 'string') return periodKey || '-';
  const [yStr, mStr] = periodKey.split('-');
  const year = Number(yStr);
  const month = Number(mStr) - 1;
  if (Number.isNaN(year) || Number.isNaN(month)) return periodKey;
  return getPeriodLabel(year, month, short);
}

function formatChangeLogTimestamp(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (err) {
    return iso;
  }
}

// Kalimat keterangan utk tooltip badge "!" di header tanggal (Matriks &
// Tampilan Penuh) -- mis. "yang bertugas untuk Duty Chat kurang 1 orang (1/2)".
function formatStaffingIssueText(issue) {
  const catLabel = CATEGORIES[issue.category]?.label || issue.category;
  const shortage = issue.required - issue.actual;
  return `yang bertugas untuk ${catLabel} kurang ${shortage} orang (${issue.actual}/${issue.required})`;
}

function formatDayIssuesTooltip(dayLabel, dayIssues) {
  const sentences = dayIssues.map(formatStaffingIssueText);
  return `Tanggal ${dayLabel}: ${sentences.join('; ')}.`;
}

// Kalimat keterangan utk tooltip badge "!" dobel-booking di sel anggota
// (Matriks & Tampilan Penuh) -- mis. "Duty Chat seharusnya fokus di Duty
// Chat, mohon jangan diberi tugas tambahan (tugas tambahan: Opening Store)."
function formatConflictIssueText(issue) {
  const jobLabels = issue.jobCats.map((c) => CATEGORIES[c]?.label || c).join(', ');
  const sentences = issue.triggerCats.map((trig) => {
    if (trig === 'LB') {
      return 'Sedang libur, mohon jangan diberi tugas tambahan';
    }
    const label = CATEGORIES[trig]?.label || trig;
    return `${label} seharusnya fokus di ${label}, mohon jangan diberi tugas tambahan`;
  });
  return `${sentences.join('. ')} (tugas tambahan: ${jobLabels}).`;
}

// ============================================================================
// KONFIGURASI GOOGLE SHEET WEB APP HELPER (EXPORT DATA VIA GOOGLE APPS SCRIPT)
// ============================================================================
const GOOGLE_SHEET_WEBAPP_URL = readViteEnv('VITE_GOOGLE_SHEET_WEBAPP_URL');
const isGoogleSheetConfigured = Boolean(GOOGLE_SHEET_WEBAPP_URL);

async function sendPayloadToGoogleSheet(payload) {
  if (!isGoogleSheetConfigured) {
    throw new Error('VITE_GOOGLE_SHEET_WEBAPP_URL belum diatur');
  }
  // Catatan: Content-Type sengaja "text/plain" (bukan application/json) agar
  // browser tidak mengirim preflight OPTIONS, karena Google Apps Script Web App
  // tidak selalu menangani preflight CORS dengan baik. Di sisi Apps Script,
  // body tetap dibaca sebagai JSON lewat e.postData.contents.
  const res = await fetch(GOOGLE_SHEET_WEBAPP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  // Apps Script Web App selalu balas HTTP 200 walau gagal secara logis
  // (mis. payload tidak lengkap), jadi error sebenarnya dicek dari body JSON.
  let body = null;
  try {
    body = await res.json();
  } catch (parseErr) {
    throw new Error('Respons Apps Script tidak valid (bukan JSON). Pastikan deployment Web App sudah versi terbaru.');
  }
  if (!body || body.ok !== true) {
    throw new Error((body && body.error) || 'Apps Script mengembalikan status gagal.');
  }
  return body.result;
}

// ============================================================================
// KALENDER & HELPER PERIODE PER BULAN (DEFAULT: DESEMBER 2026)
// ============================================================================
const DAY_NAMES_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const FULL_DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember'
];
const MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des'
];

const PERIOD_OPTIONS = [
  { year: 2026, month: 9, label: 'Oktober 2026' },
  { year: 2026, month: 10, label: 'November 2026' },
  { year: 2026, month: 11, label: 'Desember 2026' },
  { year: 2027, month: 0, label: 'Januari 2027' },
  { year: 2027, month: 1, label: 'Februari 2027' },
  { year: 2027, month: 2, label: 'Maret 2027' },
  { year: 2027, month: 3, label: 'April 2027' },
  { year: 2027, month: 4, label: 'Mei 2027' },
  { year: 2027, month: 5, label: 'Juni 2027' }
];

function getPeriodKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

function getDefaultPeriod() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  const exactMatch = PERIOD_OPTIONS.find(
    (p) => p.year === currentYear && p.month === currentMonth
  );
  if (exactMatch) {
    return { year: exactMatch.year, month: exactMatch.month };
  }

  // Bulan berjalan di luar rentang data: pakai periode terdekat (awal atau akhir rentang)
  const currentValue = currentYear * 12 + currentMonth;
  let closest = PERIOD_OPTIONS[0];
  let closestDiff = Infinity;
  PERIOD_OPTIONS.forEach((p) => {
    const diff = Math.abs(p.year * 12 + p.month - currentValue);
    if (diff < closestDiff) {
      closestDiff = diff;
      closest = p;
    }
  });
  return { year: closest.year, month: closest.month };
}

function getPeriodLabel(year, month, short = false) {
  return `${short ? MONTH_SHORT_ID[month] : MONTH_NAMES_ID[month]} ${year}`;
}

// Hari libur nasional resmi (SKB 3 Menteri), di luar Sabtu/Minggu, untuk
// rentang periode yang didukung dashboard ini (Okt 2026 – Jun 2027).
// Cuti bersama TIDAK dimasukkan di sini (hanya tanggal merah resmi) — tambahkan
// sendiri kalau ingin cuti bersama juga otomatis dianggap hari libur tim.
// Sumber: pengumuman resmi Kemenko PMK/Kemenag/Menaker 2026 & 2027.
const NATIONAL_HOLIDAYS = {
  '2026-12': { 25: 'Hari Natal' },
  '2027-01': { 1: 'Tahun Baru Masehi', 5: "Isra Mi'raj Nabi Muhammad SAW" },
  '2027-02': { 6: 'Tahun Baru Imlek 2578 Kongzili' },
  '2027-03': {
    8: 'Hari Suci Nyepi (Tahun Baru Saka 1949)',
    10: 'Hari Raya Idul Fitri 1448 H',
    11: 'Hari Raya Idul Fitri 1448 H',
    26: 'Wafat Yesus Kristus (Jumat Agung)',
    28: 'Kebangkitan Yesus Kristus (Paskah)'
  },
  '2027-05': {
    1: 'Hari Buruh Internasional',
    6: 'Kenaikan Yesus Kristus',
    17: 'Hari Raya Idul Adha 1448 H',
    20: 'Hari Raya Waisak 2571 BE'
  },
  '2027-06': { 1: 'Hari Lahir Pancasila' }
};

function buildMonthDays(year, month) {
  const totalDays = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const monthShort = MONTH_SHORT_ID[month];

  const periodHolidays = NATIONAL_HOLIDAYS[getPeriodKey(year, month)] || {};

  return Array.from({ length: totalDays }, (_, i) => {
    const day = i + 1;
    const dayOfWeek = (firstDayOfWeek + i) % 7;
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const holidayName = periodHolidays[day] || null;
    const isHoliday = Boolean(holidayName);
    const isDefaultOffDay = isWeekend || isHoliday;
    return {
      day,
      dayOfWeek,
      dayShort: DAY_NAMES_ID[dayOfWeek],
      dayFull: FULL_DAY_NAMES_ID[dayOfWeek],
      isWeekend,
      isHoliday,
      holidayName,
      isDefaultOffDay,
      dateStr: `${day} ${monthShort} ${year}`
    };
  });
}

// ============================================================================
// DATASET AWAL PER PERIODE BULAN (15 ANGGOTA x 5 SLOT)
// ============================================================================
function createEmptySlots() {
  return { 1: {}, 2: {}, 3: {}, 4: {}, 5: {} };
}

function parseCsvRows(csvText) {
  const rows = [];
  let currentRow = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const nextCh = csvText[i + 1];

    if (ch === '"') {
      if (inQuotes && nextCh === '"') {
        currentVal += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((ch === ',' || ch === ';') && !inQuotes) {
      currentRow.push(currentVal.trim());
      currentVal = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && nextCh === '\n') {
        i++;
      }
      currentRow.push(currentVal.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += ch;
    }
  }

  if (currentVal.length > 0 || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

function extractDayNumberFromHeader(headerCell, maxDays) {
  if (!headerCell) return null;
  const cleaned = headerCell.replace(/"/g, '').trim();
  const slashMatch = cleaned.match(/^(\d{1,2})\s*\/\s*\d{1,2}(?:\s*\/\s*\d{2,4})?$/);
  if (slashMatch) {
    const d = Number(slashMatch[1]);
    return d >= 1 && d <= maxDays ? d : null;
  }
  const numMatch = cleaned.match(/(\d{1,2})/);
  if (numMatch) {
    const d = Number(numMatch[1]);
    return d >= 1 && d <= maxDays ? d : null;
  }
  return null;
}

// Skema warna kategori: dikelompokkan per "keluarga" makna, satu hue per keluarga,
// dibedakan lewat gradasi lightness (konsisten, bukan warna acak per kategori).
// - Operasional Toko (OS→RS→RJ→CS): indigo, makin gelap mengikuti alur kerja toko
// - Task (TK): hijau (aksen "produktif")
// - Duty (DP/DS): biru satu keluarga, 2 gradasi — Duty Chat (DC) sengaja tetap kuning
//   sebagai penanda khusus sesuai permintaan, bukan bagian dari gradasi biru Duty.
// - Izin Pribadi (CT/SK): pink/rose, 2 gradasi
// - Hari Libur (LB/OF): merah, 2 gradasi — LB (libur resmi) sedikit lebih tegas dari OF
const CATEGORIES = {
  OS: {
    code: 'OS',
    label: 'Opening Store',
    bg: '#EEF2FF',
    text: '#3730A3',
    border: '#C7D2FE',
    dot: '#6366F1',
    keywords: ['opening store']
  },
  RS: {
    code: 'RS',
    label: 'Receiving Store',
    bg: '#E0E7FF',
    text: '#3730A3',
    border: '#A5B4FC',
    dot: '#4F46E5',
    keywords: ['receiving store']
  },
  RJ: {
    code: 'RJ',
    label: 'Relokasi / Rejuvinate',
    bg: '#DBE1FE',
    text: '#312E81',
    border: '#818CF8',
    dot: '#4338CA',
    keywords: ['relokasi', 'rejuvinate', 'rejuvenate']
  },
  CS: {
    code: 'CS',
    label: 'Closing Store',
    bg: '#C7D2FE',
    text: '#312E81',
    border: '#6366F1',
    dot: '#3730A3',
    keywords: ['closing store']
  },
  TK: {
    code: 'TK',
    label: 'Task',
    bg: '#BBF7D0',
    text: '#14532D',
    border: '#4ADE80',
    dot: '#15803D',
    keywords: ['task']
  },
  DP: {
    code: 'DP',
    label: 'Duty Pagi',
    bg: '#CCFBF1',
    text: '#115E59',
    border: '#5EEAD4',
    dot: '#14B8A6',
    keywords: ['duty pagi']
  },
  DS: {
    code: 'DS',
    label: 'Duty Siang',
    bg: '#D6EAFE',
    text: '#1E3A8A',
    border: '#60A5FA',
    dot: '#2563EB',
    keywords: ['duty siang']
  },
  DC: {
    code: 'DC',
    label: 'Duty Chat',
    bg: '#FEF9C3',
    text: '#854D0E',
    border: '#FDE047',
    dot: '#EAB308',
    keywords: ['duty chat']
  },
  CT: {
    code: 'CT',
    label: 'Cuti',
    bg: '#FCE7F3',
    text: '#9D174D',
    border: '#F9A8D4',
    dot: '#DB2777',
    keywords: ['cuti']
  },
  SK: {
    code: 'SK',
    label: 'Sakit',
    bg: '#FFE4E6',
    text: '#9F1239',
    border: '#FDA4AF',
    dot: '#E11D48',
    keywords: ['sakit']
  },
  LB: {
    code: 'LB',
    label: 'Libur (Sabtu/Minggu/Hari Besar)',
    bg: '#FECACA',
    text: '#7F1D1D',
    border: '#F87171',
    dot: '#DC2626',
    keywords: ['libur']
  },
  OF: {
    code: 'OF',
    label: 'Off (Pengganti Weekend/Hari Besar)',
    bg: '#FEE2E2',
    text: '#991B1B',
    border: '#FCA5A5',
    dot: '#EF4444',
    keywords: ['off']
  },
  MK: {
    // Oranye muda -- dipilih supaya menonjol & khas (belum dipakai kategori
    // manapun), setelah 2 opsi sebelumnya (ungu, lalu abu-abu) dirasa kurang.
    code: 'MK',
    label: 'Monitoring & Koordinasi',
    bg: '#FFEDD5',
    text: '#9A3412',
    border: '#FDBA74',
    dot: '#F97316',
    keywords: ['monitoring & koordinasi', 'monitoring dan koordinasi']
  }
};

// Nama kategori "penuh" versi ringkas, khusus untuk Tampilan Penuh Bulanan --
// CATEGORIES.label dipakai di tempat lain (tooltip, filter dropdown) karena
// perlu keterangan detail, tapi di tabel 1-bulan-penuh kolomnya sempit jadi
// pakai versi tanpa keterangan dalam kurung supaya tetap terbaca di font kecil.
const CATEGORY_FULL_DISPLAY = {
  OS: 'Opening Store',
  RS: 'Receiving Store',
  RJ: 'Relokasi/Rejuvinate',
  CS: 'Closing Store',
  TK: 'Task',
  DP: 'Duty Pagi',
  DS: 'Duty Siang',
  DC: 'Duty Chat',
  CT: 'Cuti',
  SK: 'Sakit',
  LB: 'Libur',
  OF: 'Off',
  MK: 'Monitoring & Koordinasi'
};

// Validasi Jadwal: kategori yang dianggap "job tambahan" (job lain) ketika
// seorang anggota sedang DS/DC/LB di hari yang sama -- dipakai untuk warning
// dobel-booking di tab Ringkasan & Beban Kerja (scheduleValidation).
const JOB_CONFLICT_CATEGORIES = ['OS', 'RS', 'RJ', 'CS', 'TK', 'MK'];
const CONFLICT_TRIGGER_CATEGORIES = ['DS', 'DC', 'LB'];

// Jobdesk default (baseline monitoring & koordinasi) untuk Asst Manager yang
// job utamanya bukan tugas operasional harian seperti OS/RS/CS/TK. Dipakai
// sebagai auto-fill slot 1 (kategori MK) saat slot mereka masih kosong di hari
// kerja, mulai periode Des 2026 ke atas (lihat isPeriodOnOrAfterDec2026) --
// dan ikut dihitung ke Beban Kerja / Total Hari Kerja, sama seperti kategori
// operasional lainnya.
const DEFAULT_JOBDESK_BY_NAME = {
  Biki: 'Koordinasi Project & Monitoring Chatwoot',
  'Dian Adi': 'Monitoring Operasional & Koordinasi Event',
  Zacky: 'Koordinasi & Monitoring DC Nasional',
  Wisely: 'Monitoring Maintenance Store & Helpdesk Ticket'
};

// Batas mulai berlakunya default otomatis MK di slot 1 (Desember 2026 = year
// 2026, month index 11 karena month 0-based mengikuti Date/periode lainnya).
// Periode sebelum ini (Okt/Nov 2026) TIDAK diubah, supaya histori lama tetap
// seperti yang sudah tercatat.
function isPeriodOnOrAfterDec2026(year, month) {
  return year > 2026 || (year === 2026 && month >= 11);
}

function detectCategory(activityText) {
  if (!activityText || !activityText.trim()) return null;
  const lower = activityText.toLowerCase().trim();
  for (const [code, meta] of Object.entries(CATEGORIES)) {
    if (meta.keywords.some((kw) => lower.startsWith(kw) || lower.includes(kw))) {
      return code;
    }
  }
  return 'TK';
}

// Entri aktivitas EFEKTIF seorang anggota pada 1 hari tertentu: data yang
// benar-benar diketik di slot 1-5, DITAMBAH default otomatis kalau semua slot
// masih kosong --
//   1) LB (Libur) untuk weekend/hari libur nasional -- berlaku untuk SEMUA
//      anggota, di periode manapun.
//   2) MK (Monitoring & Koordinasi) untuk Asst Manager tertentu di hari kerja
//      biasa, HANYA mulai periode Des 2026 ke atas.
// Dipakai sebagai sumber tunggal di semua tab (Ringkasan, Laporan Harian,
// Matriks, Laporan Tahunan, Tampilan Penuh Bulanan) supaya definisi
// "aktivitas hari itu" --termasuk utk Beban Kerja-- konsisten di seluruh app.
function getEffectiveDayEntries(member, dayMeta, year, month) {
  const entries = [];
  if (!member || !dayMeta) return entries;

  for (let s = 1; s <= 5; s++) {
    const val = (member.slots?.[s]?.[dayMeta.day] || '').trim();
    if (val) {
      const cat = detectCategory(val);
      entries.push({ slot: s, text: val, cat, meta: CATEGORIES[cat] || CATEGORIES.TK, isDefault: false });
    }
  }

  if (entries.length === 0) {
    if (dayMeta.isHoliday || dayMeta.isWeekend) {
      entries.push({
        slot: 1,
        text: dayMeta.isHoliday ? dayMeta.holidayName : 'Libur Akhir Pekan',
        cat: 'LB',
        meta: CATEGORIES.LB,
        isDefault: true
      });
    } else {
      const defaultJobdesk = DEFAULT_JOBDESK_BY_NAME[member.name];
      if (defaultJobdesk && isPeriodOnOrAfterDec2026(year, month)) {
        entries.push({
          slot: 1,
          text: defaultJobdesk,
          cat: 'MK',
          meta: CATEGORIES.MK,
          isDefault: true
        });
      }
    }
  }

  return entries;
}

function buildInitialTeamDataForPeriod(year, month) {
  const rawMembers = [
    {
      id: 1,
      name: 'Biki',
      role: 'IT Support & Field',
      assignments: [{ slot: 1, days: [5, 6], text: 'Libur' }]
    },
    {
      id: 2,
      name: 'Dian Adi',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1, 2, 3], text: 'Receiving Store : Azko Sentani' },
        { slot: 1, days: [5, 6], text: 'Libur' }
      ]
    },
    {
      id: 3,
      name: 'Zacky',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1, 2, 3], text: 'Receiving Store : Azko Cipondoh' },
        { slot: 1, days: [5, 6], text: 'Libur' }
      ]
    },
    {
      id: 4,
      name: 'Wisely',
      role: 'IT Operations',
      assignments: [
        { slot: 1, days: [4], text: 'Off' },
        { slot: 1, days: [5], text: 'Libur' },
        { slot: 1, days: [6], text: 'Duty Pagi' }
      ]
    },
    {
      id: 5,
      name: 'Syahid',
      role: 'IT Helpdesk & Support',
      assignments: [
        { slot: 1, days: [1, 2, 3, 4], text: 'Duty Chat' },
        { slot: 1, days: [5, 6], text: 'Libur' }
      ]
    },
    {
      id: 6,
      name: 'Willy',
      role: 'IT Helpdesk & Support',
      assignments: [
        { slot: 1, days: [1], text: 'Off' },
        { slot: 1, days: [2, 3, 4], text: 'Duty Chat' },
        { slot: 1, days: [5, 6], text: 'Libur' }
      ]
    },
    {
      id: 7,
      name: 'Sebastian Rio',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1], text: 'Duty Chat' },
        { slot: 1, days: [2, 3, 4], text: 'Opening Store : Selma Cileungsi' },
        { slot: 1, days: [5], text: 'Duty Pagi' },
        { slot: 1, days: [6], text: 'Libur' }
      ]
    },
    {
      id: 8,
      name: 'Wahyu Ikhtiar',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1, 2], text: 'Opening Store : Azko X Setia Budi medan' },
        { slot: 2, days: [1, 2, 3], text: 'Receiving Store : Azko Grand Maros' },
        { slot: 2, days: [4], text: 'Off' },
        { slot: 3, days: [1, 2, 3], text: 'Receiving Store : Selma Grand Maros' }
      ]
    },
    {
      id: 9,
      name: 'Nizar Hadi',
      role: 'IT Operations',
      assignments: [
        { slot: 1, days: [1, 2, 3, 4, 5, 6], text: 'Duty Siang' },
        { slot: 1, days: [7, 8], text: 'Off' }
      ]
    },
    {
      id: 10,
      name: 'Ferly Soesanto',
      role: 'IT Project & Store Lead',
      assignments: [
        { slot: 1, days: [1], text: 'Task : Phoenix KLO' },
        { slot: 1, days: [2, 3, 4], text: 'Receiving Store : Azko Sampit' },
        { slot: 1, days: [5, 6], text: 'Libur' },
        { slot: 1, days: [7], text: 'Duty Chat' },
        { slot: 2, days: [2, 3, 4], text: 'Receiving Store : Azko Ketapang' },
        { slot: 3, days: [2, 3, 4], text: 'Receiving Store : Azko Kotamobagu' },
        { slot: 4, days: [2, 3, 4], text: 'Receiving Store : Azko Watiwamena' }
      ]
    },
    {
      id: 11,
      name: 'Deni Irawan',
      role: 'IT Operations',
      assignments: [
        { slot: 1, days: [1, 2, 3, 4, 5, 6], text: 'Duty Siang' },
        { slot: 1, days: [7, 8], text: 'Off' }
      ]
    },
    {
      id: 12,
      name: 'Bobby',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1], text: 'Off' },
        { slot: 1, days: [2, 3, 4], text: 'Receiving Store : Neka Wahid' },
        { slot: 1, days: [5, 6], text: 'Libur' },
        { slot: 2, days: [2, 3, 4], text: 'Receiving Store : Neka Blitar' },
        { slot: 3, days: [2, 3, 4], text: 'Receiving Store : Neka Slawi' }
      ]
    },
    {
      id: 13,
      name: 'Cahyo Herwicaksono',
      role: 'IT Store Deployment',
      assignments: [
        { slot: 1, days: [1, 2, 3], text: 'Receiving Store : Azko X Iconic' },
        { slot: 2, days: [1, 2, 3], text: 'Receiving Store : Azko Pangkalan Bun' }
      ]
    },
    { id: 14, name: 'Anggota 14', role: 'Slot Cadangan', assignments: [] },
    { id: 15, name: 'Anggota 15', role: 'Slot Cadangan', assignments: [] }
  ];

  const isDecember2026 = year === 2026 && month === 11;
  const monthDays = buildMonthDays(year, month);

  return rawMembers.map((m) => {
    const slots = createEmptySlots();

    monthDays.forEach((dMeta) => {
      if (dMeta.isDefaultOffDay) {
        slots[1][dMeta.day] = 'Libur';
      }
    });

    if (isDecember2026) {
      m.assignments.forEach(({ slot, days, text }) => {
        days.forEach((d) => {
          slots[slot][d] = text;
        });
      });
    }

    return {
      id: m.id,
      name: m.name,
      role: m.role,
      slots
    };
  });
}

function buildInitialPeriodsStore() {
  const store = {};
  PERIOD_OPTIONS.forEach(({ year, month }) => {
    const key = getPeriodKey(year, month);
    store[key] = buildInitialTeamDataForPeriod(year, month);
  });
  return store;
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan saat merender tampilan.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-rose-200 shadow-lg p-6 space-y-3">
            <h2 className="text-base font-bold text-rose-800">
              Terjadi Kesalahan Tampilan
            </h2>
            <p className="text-xs text-slate-600 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Muat Ulang Tampilan
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function DashboardApp() {
  const [authSession, setAuthSession] = useState(null);
  const [loginRole, setLoginRole] = useState('user');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const isAdmin = authSession?.role === 'admin';

  const [selectedPeriod, setSelectedPeriod] = useState(() => getDefaultPeriod());
  const [periodsData, setPeriodsData] = useState(() => buildInitialPeriodsStore());
  const [syncStatus, setSyncStatus] = useState(() =>
    isSupabaseConfigured ? 'Menghubungkan...' : 'Lokal (Tanpa Supabase)'
  );
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [isSendingToSheet, setIsSendingToSheet] = useState(false);

  const activePeriodKey = getPeriodKey(selectedPeriod.year, selectedPeriod.month);
  const activePeriodLabel = getPeriodLabel(selectedPeriod.year, selectedPeriod.month);
  const activePeriodShort = getPeriodLabel(selectedPeriod.year, selectedPeriod.month, true);

  const periodDays = useMemo(
    () => buildMonthDays(selectedPeriod.year, selectedPeriod.month),
    [selectedPeriod.year, selectedPeriod.month]
  );

  const teamData = useMemo(() => {
    if (periodsData[activePeriodKey]) {
      return periodsData[activePeriodKey];
    }
    return buildInitialTeamDataForPeriod(selectedPeriod.year, selectedPeriod.month);
  }, [periodsData, activePeriodKey, selectedPeriod.year, selectedPeriod.month]);

  const persistPeriodToSupabase = async (periodKey, listData) => {
    if (!isSupabaseConfigured || !periodKey || !Array.isArray(listData)) return;
    try {
      setSyncStatus('Menyimpan...');
      await upsertSupabasePeriod(periodKey, listData);
      setSyncStatus('Tersimpan di Supabase');
    } catch (err) {
      setSyncStatus('Gagal Sync');
      console.error('Supabase sync error:', err);
    }
  };

  // Ambil data terbaru dari Supabase. Dipakai saat halaman pertama dibuka,
  // dan dipanggil ulang tiap 60 menit (lihat useEffect auto-refresh di bawah)
  // supaya perubahan dari client/admin lain ikut muncul tanpa perlu reload
  // halaman (dan tanpa risiko logout, karena tidak menyentuh authSession).
  const reloadPeriodsFromSupabase = async ({ silent = false } = {}) => {
    if (!isSupabaseConfigured) return;
    try {
      if (!silent) setSyncStatus('Menghubungkan...');
      const rows = await fetchSupabasePeriods();
      if (Array.isArray(rows) && rows.length > 0) {
        setPeriodsData((prev) => {
          const merged = { ...prev };
          rows.forEach((row) => {
            if (row.period_key && Array.isArray(row.team_data)) {
              merged[row.period_key] = row.team_data;
            }
          });
          return merged;
        });
      }
      setSyncStatus('Tersimpan di Supabase');
      setLastSyncedAt(new Date());
    } catch (err) {
      setSyncStatus('Gagal Memuat');
      console.error('Supabase load error:', err);
    }
  };

  // Change Log: 20 perubahan jadwal terakhir (lintas semua periode), diambil
  // dari tabel Supabase it_schedule_changelog. Ditampilkan di tab Ringkasan &
  // Beban Kerja, di atas kartu Rekap Slot per Kategori.
  const [changeLog, setChangeLog] = useState([]);

  const reloadChangeLogFromSupabase = async () => {
    if (!isSupabaseConfigured) return;
    try {
      const rows = await fetchSupabaseChangelog(CHANGELOG_LIMIT);
      if (Array.isArray(rows)) setChangeLog(rows);
    } catch (err) {
      console.error('Gagal memuat change log:', err);
    }
  };

  const persistChangelogToSupabase = async (entries) => {
    try {
      await insertSupabaseChangelog(entries);
      reloadChangeLogFromSupabase();
    } catch (err) {
      console.error('Gagal menyimpan change log ke Supabase:', err);
    }
  };

  useEffect(() => {
    reloadPeriodsFromSupabase();
    reloadChangeLogFromSupabase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const AUTO_REFRESH_INTERVAL_MS = 60 * 60 * 1000; // 60 menit
    const intervalId = setInterval(() => {
      reloadPeriodsFromSupabase({ silent: true });
      reloadChangeLogFromSupabase();
    }, AUTO_REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTeamData = (updater) => {
    setPeriodsData((prev) => {
      const currentList =
        prev[activePeriodKey] ||
        buildInitialTeamDataForPeriod(selectedPeriod.year, selectedPeriod.month);
      const nextList =
        typeof updater === 'function' ? updater(currentList) : updater;

      // Catat tiap sel slot yang berubah ke Change Log (lihat diffTeamDataSlots),
      // supaya tabel "20 Perubahan Terakhir" di tab Ringkasan & Beban Kerja ikut
      // ter-update. Dibungkus try/catch agar kegagalan logging tidak pernah
      // menghalangi penyimpanan jadwal utama ke Supabase.
      try {
        const changes = diffTeamDataSlots(currentList, nextList, periodDays);
        if (changes.length > 0) {
          const nowIso = new Date().toISOString();
          const entries = changes.map((c) => ({
            period_key: activePeriodKey,
            member_name: c.memberName,
            member_role: c.memberRole,
            day: c.day,
            slot: c.slot,
            old_value: c.oldValue,
            new_value: c.newValue,
            old_category: c.oldCategory,
            new_category: c.newCategory,
            changed_at: nowIso
          }));
          // Optimistic update lokal supaya tabel langsung berubah tanpa menunggu
          // round-trip ke Supabase; reloadChangeLogFromSupabase (dipanggil dari
          // persistChangelogToSupabase) akan menggantinya dengan data server yang
          // sudah pasti benar begitu insert selesai.
          setChangeLog((prevLog) =>
            [...entries]
              .reverse()
              .map((e, idx) => ({ ...e, id: `local-${nowIso}-${idx}` }))
              .concat(prevLog)
              .slice(0, CHANGELOG_LIMIT)
          );
          persistChangelogToSupabase(entries);
        }
      } catch (err) {
        console.error('Gagal menghitung diff change log:', err);
      }

      persistPeriodToSupabase(activePeriodKey, nextList);
      return {
        ...prev,
        [activePeriodKey]: nextList
      };
    });
  };

  const [selectedCell, setSelectedCell] = useState(null);
  const [selectedDailyDate, setSelectedDailyDate] = useState(() => {
    // Default Laporan Harian: tanggal hari ini jika periode aktif = bulan & tahun berjalan,
    // jika tidak (mis. sesi dibuka saat periode lain dipilih) jatuh ke tanggal 1.
    const now = new Date();
    if (
      selectedPeriod.year === now.getFullYear() &&
      selectedPeriod.month === now.getMonth()
    ) {
      return now.getDate();
    }
    return 1;
  });

  const [dailyNote, setDailyNote] = useState('');
  const [hoveredTrendDay, setHoveredTrendDay] = useState(null);

  const [showEmptyMembers, setShowEmptyMembers] = useState(true);
  const [columnWidthMode, setColumnWidthMode] = useState('auto');
  const [expandedMembers, setExpandedMembers] = useState({});

  const anyMemberExpanded = useMemo(
    () => Object.values(expandedMembers).some(Boolean),
    [expandedMembers]
  );

  const isWideColumnActive =
    columnWidthMode === 'wide' || (columnWidthMode === 'auto' && anyMemberExpanded);
  const dateColMinWidth = isWideColumnActive ? '148px' : '46px';

  const [editModal, setEditModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const handleChangePeriod = (nextYear, nextMonth) => {
    const maxDayOfNewMonth = new Date(nextYear, nextMonth + 1, 0).getDate();
    setSelectedPeriod({ year: nextYear, month: nextMonth });
    setSelectedCell(null);
    setEditModal(null);
    setSelectedDailyDate((prevDay) => Math.min(prevDay, maxDayOfNewMonth));
    setPeriodsData((prev) => {
      const key = getPeriodKey(nextYear, nextMonth);
      if (prev[key]) return prev;
      return {
        ...prev,
        [key]: buildInitialTeamDataForPeriod(nextYear, nextMonth)
      };
    });
  };

  const handlePrevMonth = () => {
    const prevDate = new Date(selectedPeriod.year, selectedPeriod.month - 1, 1);
    handleChangePeriod(prevDate.getFullYear(), prevDate.getMonth());
  };

  const handleNextMonth = () => {
    const nextDate = new Date(selectedPeriod.year, selectedPeriod.month + 1, 1);
    handleChangePeriod(nextDate.getFullYear(), nextDate.getMonth());
  };

  const [activeTab, setActiveTab] = useState('matrix');
  const [selectedAnnualYear, setSelectedAnnualYear] = useState(2026);
  const [annualSearchQuery, setAnnualSearchQuery] = useState('');
  const [annualSortColumn, setAnnualSortColumn] = useState(null);
  const [annualSortDirection, setAnnualSortDirection] = useState('asc');
  const [annualHideZeroCols, setAnnualHideZeroCols] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fullViewSearchQuery, setFullViewSearchQuery] = useState('');
  const [isFullViewFullscreen, setIsFullViewFullscreen] = useState(false);
  const fullViewFullscreenRef = useRef(null);

  // Sinkronkan state kalau user keluar fullscreen lewat ESC/tombol browser
  // (bukan lewat tombol "Keluar Full Screen" kita), supaya overlay ikut tertutup.
  // Hook ini HARUS dipanggil sebelum early-return login-gate di bawah supaya
  // urutan pemanggilan hook tetap konsisten di setiap render (Rules of Hooks).
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        setIsFullViewFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState('ALL');
  const [projectPicFilter, setProjectPicFilter] = useState('ALL');
  const [showAllCutiSakit, setShowAllCutiSakit] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const toggleMemberExpand = (memberId) => {
    setExpandedMembers((prev) => ({
      ...prev,
      [memberId]: !prev[memberId]
    }));
  };

  const expandAllMembers = (expand) => {
    if (!expand) {
      setExpandedMembers({});
      return;
    }
    const next = {};
    teamData.forEach((m) => {
      next[m.id] = true;
    });
    setExpandedMembers(next);
  };

  const analytics = useMemo(() => {
    const totalDaysInMonth = periodDays.length;
    let totalWorkSlots = 0;
    let totalLiburSlots = 0;
    let totalOffSlots = 0;
    const categoryCounts = {};
    Object.keys(CATEGORIES).forEach((k) => {
      categoryCounts[k] = 0;
    });

    const storeProjectsMap = new Map();
    const memberStats = [];

    teamData.forEach((member) => {
      let workDays = 0;
      let totalSlotItems = 0;
      let liburDays = 0;
      let offDays = 0;
      const catBreakdown = {};
      Object.keys(CATEGORIES).forEach((k) => (catBreakdown[k] = 0));

      for (let d = 1; d <= totalDaysInMonth; d++) {
        const dayMeta = periodDays[d - 1];
        // Entri EFEKTIF hari itu: data asli yang diketik, atau default otomatis
        // (LB untuk weekend/libur nasional, MK untuk Asst Manager mulai Des 2026)
        // kalau slotnya masih kosong -- supaya beban kerja & rekap kategori
        // konsisten dengan yang tampil di Laporan Harian/Matriks/Tampilan Penuh.
        const dayEntries = getEffectiveDayEntries(
          member,
          dayMeta,
          selectedPeriod.year,
          selectedPeriod.month
        );

        dayEntries.forEach(({ cat, text, isDefault }) => {
          categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
          catBreakdown[cat] = (catBreakdown[cat] || 0) + 1;

          if (cat === 'LB') {
            totalLiburSlots++;
          } else if (cat === 'OF' || cat === 'CT') {
            totalOffSlots++;
          } else {
            totalWorkSlots++;
            totalSlotItems++;
          }

          // Entri default (hasil auto-fill, bukan ketikan asli) tidak dimasukkan
          // ke daftar Proyek Toko & Task karena tidak punya nama proyek yang valid.
          if (!isDefault && ['OS', 'RS', 'RJ', 'CS', 'TK'].includes(cat)) {
            const parts = text.split(':');
            const projectName =
              parts.length > 1 ? parts.slice(1).join(':').trim() : text.trim();
            const key = `${cat}__${projectName.toLowerCase()}`;
            if (!storeProjectsMap.has(key)) {
              storeProjectsMap.set(key, {
                key,
                name: projectName,
                category: cat,
                pics: new Set(),
                days: new Set()
              });
            }
            const proj = storeProjectsMap.get(key);
            proj.pics.add(member.name);
            proj.days.add(d);
          }
        });

        if (dayEntries.length > 0) {
          const hasWork = dayEntries.some(
            (e) => e.cat !== 'LB' && e.cat !== 'OF' && e.cat !== 'CT'
          );
          if (hasWork) workDays++;
          if (dayEntries.some((e) => e.cat === 'LB')) liburDays++;
          if (dayEntries.some((e) => e.cat === 'OF' || e.cat === 'CT')) offDays++;
        }
      }

      memberStats.push({
        id: member.id,
        name: member.name,
        role: member.role,
        workDays,
        totalSlotItems,
        liburDays,
        offDays,
        catBreakdown
      });
    });

    const activeMembersCount = memberStats.filter(
      (m) => m.workDays > 0 || m.offDays > 0
    ).length;

    const peakMember = [...memberStats].sort(
      (a, b) => b.totalSlotItems - a.totalSlotItems
    )[0];

    // Dipakai untuk menandai status proyek (Berjalan/Selesai) berdasarkan
    // apakah hari terakhirnya sudah lewat tanggal hari ini atau belum.
    const todayForStatus = new Date();
    todayForStatus.setHours(0, 0, 0, 0);

    const projectsList = Array.from(storeProjectsMap.values())
      .map((p) => {
        const sortedDays = Array.from(p.days).sort((a, b) => a - b);
        const lastDay = sortedDays[sortedDays.length - 1];
        const lastDayDate = new Date(selectedPeriod.year, selectedPeriod.month, lastDay);
        lastDayDate.setHours(0, 0, 0, 0);
        const status = lastDayDate < todayForStatus ? 'Selesai' : 'Berjalan';
        return {
          ...p,
          pics: Array.from(p.pics),
          days: sortedDays,
          status,
          dateRange:
            sortedDays.length === 1
              ? `${sortedDays[0]} ${activePeriodShort}`
              : `${sortedDays[0]}–${sortedDays[sortedDays.length - 1]} ${activePeriodShort} (${sortedDays.length} hr)`
        };
      })
      .sort((a, b) => a.days[0] - b.days[0]);

    // Breakdown proyek per kategori (Opening/Receiving/Relokasi/Closing/Task),
    // supaya kartu ringkasan tidak cuma satu angka buta.
    const projectCategoryBreakdown = { OS: 0, RS: 0, RJ: 0, CS: 0, TK: 0 };
    projectsList.forEach((p) => {
      if (projectCategoryBreakdown[p.category] !== undefined) {
        projectCategoryBreakdown[p.category]++;
      }
    });

    // Rata-rata beban kerja tim (Libur/Off/Cuti TIDAK dihitung sebagai beban
    // kerja, sama seperti totalSlotItems per anggota di atas), dipakai untuk
    // membandingkan anggota dengan beban tertinggi terhadap rata-rata tim.
    const avgSlotItemsPerMember = teamData.length
      ? Math.round((totalWorkSlots / teamData.length) * 10) / 10
      : 0;

    // Daftar nama anggota yang ada Cuti/Sakit bulan ini, untuk ditampilkan di
    // card "Cuti & Sakit Bulan Ini" (bukan cuma angka total tanpa konteks).
    // Diurutkan supaya anggota yang Sakit didahulukan (info yang lebih perlu
    // diperhatikan), baru diikuti berdasarkan jumlah hari terbanyak.
    const cutiSakitDetail = memberStats
      .filter((m) => (m.catBreakdown.CT || 0) > 0 || (m.catBreakdown.SK || 0) > 0)
      .map((m) => ({
        name: m.name,
        cuti: m.catBreakdown.CT || 0,
        sakit: m.catBreakdown.SK || 0
      }))
      .sort((a, b) => {
        if (a.sakit > 0 !== b.sakit > 0) return a.sakit > 0 ? -1 : 1;
        return b.sakit - a.sakit || b.cuti - a.cuti;
      });

    return {
      totalWorkSlots,
      totalLiburSlots,
      totalOffSlots,
      activeMembersCount,
      peakMember,
      categoryCounts,
      memberStats,
      projectsList,
      projectCategoryBreakdown,
      avgSlotItemsPerMember,
      cutiSakitDetail
    };
  }, [teamData, periodDays, activePeriodShort, selectedPeriod]);

  // Grup status untuk Laporan Harian: anggota yang aktif bekerja ditampilkan
  // duluan, baru diikuti Libur/Off/Cuti/Sakit, supaya yang perlu diperhatikan
  // (siapa yang tidak masuk) gampang dilihat di bagian bawah daftar.
  const DAILY_STATUS_GROUP_ORDER = { WORK: 0, LB: 1, OF: 2, CT: 3, SK: 4, NONE: 5 };
  const DAILY_STATUS_GROUP_LABEL = {
    WORK: 'Bekerja',
    LB: 'Libur',
    OF: 'Off',
    CT: 'Cuti',
    SK: 'Sakit',
    NONE: 'Tidak Ada Data'
  };
  const DUTY_CODES = ['DP', 'DS', 'DC'];

  const dailyReport = useMemo(() => {
    const dayNum = Math.min(
      Math.max(Number(selectedDailyDate) || 1, 1),
      periodDays.length
    );
    const dayMetaForEntries = periodDays[dayNum - 1];

    const rows = teamData.map((member) => {
      // Entri EFEKTIF (ketikan asli, atau default otomatis LB/MK kalau kosong)
      // -- sumber tunggal yang sama dipakai di semua tab lain.
      const entries = getEffectiveDayEntries(
        member,
        dayMetaForEntries,
        selectedPeriod.year,
        selectedPeriod.month
      );

      const hasActivity = entries.length > 0;
      const primaryCat = hasActivity ? entries[0].cat : null;
      const group = !hasActivity
        ? 'NONE'
        : ['LB', 'OF', 'CT', 'SK'].includes(primaryCat)
        ? primaryCat
        : 'WORK';
      return { member, entries, hasActivity, group };
    });

    const sortedRows = [...rows].sort((a, b) => {
      const groupDiff = DAILY_STATUS_GROUP_ORDER[a.group] - DAILY_STATUS_GROUP_ORDER[b.group];
      if (groupDiff !== 0) return groupDiff;
      return a.member.name.localeCompare(b.member.name);
    });

    const counts = { WORK: 0, LB: 0, OF: 0, CT: 0, SK: 0, NONE: 0 };
    rows.forEach((r) => {
      counts[r.group]++;
    });

    // Jadwal duty hari ini (Duty Pagi/Siang/Chat), dipisah dari tabel umum
    // supaya info "siapa yang bisa dihubungi" nggak perlu dicari manual.
    const dutyToday = { DP: [], DS: [], DC: [] };
    rows.forEach((r) => {
      r.entries.forEach((e) => {
        if (DUTY_CODES.includes(e.cat)) {
          dutyToday[e.cat].push(r.member.name);
        }
      });
    });

    // Rekap mini kategori hari ini (semua entri, bukan cuma kategori utama
    // per anggota), untuk komposisi aktivitas hari ini di summary bar.
    const categoryCountsToday = {};
    rows.forEach((r) => {
      r.entries.forEach((e) => {
        categoryCountsToday[e.cat] = (categoryCountsToday[e.cat] || 0) + 1;
      });
    });

    // Proyek toko & task yang jadwalnya mencakup tanggal ini (bukan daftar
    // sebulan penuh seperti di tab Ringkasan), supaya laporan harian
    // langsung menunjuk proyek yang relevan hari itu.
    const projectsToday = analytics.projectsList.filter((p) => p.days.includes(dayNum));

    const dayMeta = dayMetaForEntries;
    const now = new Date();
    const isToday =
      now.getFullYear() === selectedPeriod.year &&
      now.getMonth() === selectedPeriod.month &&
      now.getDate() === dayNum;

    return {
      rows: sortedRows,
      counts,
      dutyToday,
      categoryCountsToday,
      projectsToday,
      dayMeta,
      isToday,
      dayNum
    };
  }, [teamData, selectedDailyDate, periodDays, selectedPeriod, analytics.projectsList]);

  // Tren kehadiran 7 hari terakhir (dalam periode berjalan) untuk konteks
  // di samping tabel Laporan Harian, supaya pola absen/cuti beruntun kelihatan.
  const attendanceTrend = useMemo(() => {
    const dayNum = dailyReport.dayNum;
    const startDay = Math.max(1, dayNum - 6);
    const days = [];
    for (let d = startDay; d <= dayNum; d++) {
      let workCount = 0;
      let offCount = 0; // Libur + Off
      let leaveCount = 0; // Cuti + Sakit
      const dMeta = periodDays[d - 1];
      teamData.forEach((member) => {
        if (!dMeta) return;
        const entries = getEffectiveDayEntries(member, dMeta, selectedPeriod.year, selectedPeriod.month);
        if (entries.length === 0) return;
        const primaryCat = entries[0].cat;
        if (primaryCat === 'LB' || primaryCat === 'OF') offCount++;
        else if (primaryCat === 'CT' || primaryCat === 'SK') leaveCount++;
        else workCount++;
      });
      days.push({
        day: d,
        label: dMeta ? dMeta.day : d,
        dateStr: dMeta ? dMeta.dateStr : `${d}`,
        isSelected: d === dayNum,
        workCount,
        offCount,
        leaveCount,
        total: workCount + offCount + leaveCount
      });
    }
    const maxTotal = Math.max(1, ...days.map((d) => d.total));
    return { days, maxTotal };
  }, [teamData, periodDays, dailyReport.dayNum, selectedPeriod]);

  // Tampilan Penuh Bulanan: 1 tabel besar, semua anggota x semua tanggal
  // (tgl 1 s.d. akhir bulan) dalam satu halaman, dengan nama kategori LENGKAP
  // (bukan singkatan 2-huruf) di tiap sel -- untuk kebutuhan cetak/screenshot.
  const fullMonthView = useMemo(() => {
    return teamData.map((member) => {
      const days = periodDays.map((d) => {
        const entries = getEffectiveDayEntries(member, d, selectedPeriod.year, selectedPeriod.month);
        return { dayMeta: d, entries };
      });
      return { member, days };
    });
  }, [teamData, periodDays, selectedPeriod]);

  const filteredFullMonthView = useMemo(() => {
    const q = fullViewSearchQuery.trim().toLowerCase();
    if (!q) return fullMonthView;
    return fullMonthView.filter((row) => row.member.name.toLowerCase().includes(q));
  }, [fullMonthView, fullViewSearchQuery]);

  const dailyNoteKey = `dailyNote_${selectedPeriod.year}-${selectedPeriod.month}-${dailyReport.dayNum}`;

  useEffect(() => {
    try {
      setDailyNote(localStorage.getItem(dailyNoteKey) || '');
    } catch (err) {
      setDailyNote('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dailyNoteKey]);

  const handleDailyNoteChange = (value) => {
    setDailyNote(value);
    try {
      if (value.trim()) {
        localStorage.setItem(dailyNoteKey, value);
      } else {
        localStorage.removeItem(dailyNoteKey);
      }
    } catch (err) {
      // localStorage tidak tersedia (mis. private mode) — abaikan, catatan tetap tampil di sesi ini
    }
  };

  const handleCopyDailyReport = async () => {
    const lines = [];
    lines.push(
      `Laporan Harian — ${selectedDailyDate} ${activePeriodLabel}${
        dailyReport.dayMeta ? ` (${dailyReport.dayMeta.dayFull})` : ''
      }`
    );
    if (dailyReport.dayMeta?.isHoliday) {
      lines.push(`Hari Libur Nasional: ${dailyReport.dayMeta.holidayName}`);
    } else if (dailyReport.dayMeta?.isWeekend) {
      lines.push('Akhir Pekan');
    }
    lines.push(
      `Bekerja: ${dailyReport.counts.WORK} · Libur: ${dailyReport.counts.LB} · Off: ${dailyReport.counts.OF} · Cuti: ${dailyReport.counts.CT} · Sakit: ${dailyReport.counts.SK}`
    );
    const dutyLine = DUTY_CODES.filter((c) => dailyReport.dutyToday[c].length > 0)
      .map((c) => `${CATEGORIES[c].label}: ${dailyReport.dutyToday[c].join(', ')}`)
      .join(' · ');
    if (dutyLine) {
      lines.push(`Duty: ${dutyLine}`);
    }
    if (dailyReport.projectsToday.length > 0) {
      lines.push(
        `Proyek berjalan: ${dailyReport.projectsToday.map((p) => p.name).join(', ')}`
      );
    }
    lines.push('');
    let currentGroup = null;
    dailyReport.rows.forEach((r) => {
      if (r.group !== currentGroup) {
        currentGroup = r.group;
        lines.push(`${DAILY_STATUS_GROUP_LABEL[r.group]}:`);
      }
      const detail = r.hasActivity
        ? r.entries.map((e) => e.text).join(', ')
        : 'Tidak ada aktivitas';
      lines.push(`- ${r.member.name}: ${detail}`);
    });
    lines.push('');
    lines.push(
      `Laporan dibuat otomatis pada ${new Date().toLocaleString('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short'
      })}`
    );
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast('Laporan harian berhasil disalin ke clipboard!');
    } catch (err) {
      console.error('Clipboard error:', err);
      showToast('Gagal menyalin otomatis. Browser mungkin tidak mengizinkan akses clipboard.');
    }
  };

  // Perbandingan Total Man-Days vs periode sebelumnya (kalau datanya ada).
  // Libur/Off/Cuti dikecualikan, konsisten dengan definisi totalWorkSlots di atas.
  const previousPeriodComparison = useMemo(() => {
    const prevDate = new Date(selectedPeriod.year, selectedPeriod.month - 1, 1);
    const prevKey = getPeriodKey(prevDate.getFullYear(), prevDate.getMonth());
    const prevList = periodsData[prevKey];
    if (!prevList || prevList.length === 0) return null;

    const prevDays = buildMonthDays(prevDate.getFullYear(), prevDate.getMonth());
    let prevWorkSlots = 0;
    prevList.forEach((member) => {
      for (let d = 1; d <= prevDays.length; d++) {
        const effEntries = getEffectiveDayEntries(
          member,
          prevDays[d - 1],
          prevDate.getFullYear(),
          prevDate.getMonth()
        );
        effEntries.forEach(({ cat }) => {
          if (cat !== 'LB' && cat !== 'OF' && cat !== 'CT') prevWorkSlots++;
        });
      }
    });

    if (prevWorkSlots === 0) return null;
    const diff = analytics.totalWorkSlots - prevWorkSlots;
    const pct = Math.round((diff / prevWorkSlots) * 100);
    return {
      prevWorkSlots,
      diff,
      pct,
      prevLabel: getPeriodLabel(prevDate.getFullYear(), prevDate.getMonth(), true)
    };
  }, [periodsData, selectedPeriod, analytics.totalWorkSlots]);

  // Validasi Jadwal: cek minimum PIC per kategori duty per hari, + warning
  // dobel-booking (anggota yang sedang DS/DC/LB tapi masih kebagian job lain
  // di slot lain hari yang sama). Aturan (dikonfirmasi dengan user):
  // - Hari kerja (Senin-Jumat, bukan libur nasional): DC min 2, DS min 2.
  // - Hari libur (weekend ATAU libur nasional -- disamakan, konsisten dgn
  //   logika auto-default LB yang sudah ada): DP min 2, DS min 1, DC tidak
  //   diwajibkan (tidak di-check).
  // - DP di hari kerja & DC di weekend sengaja TIDAK dicek (tidak ada aturan
  //   minimum untuk itu, sesuai konfirmasi).
  // - "Job lain" yang memicu warning dobel-booking dibatasi ke kategori
  //   operasional toko + MK (OS/RS/RJ/CS/TK/MK) -- bukan sesama kategori duty.
  const scheduleValidation = useMemo(() => {
    const staffingIssues = [];
    const conflictIssues = [];

    periodDays.forEach((d) => {
      const dayLabel = `${d.day} ${d.dayShort}`;
      const dayCounts = { DC: 0, DS: 0, DP: 0 };

      teamData.forEach((member) => {
        const entries = getEffectiveDayEntries(member, d, selectedPeriod.year, selectedPeriod.month);
        const catsPresent = new Set(entries.map((e) => e.cat));

        ['DC', 'DS', 'DP'].forEach((cat) => {
          if (catsPresent.has(cat)) dayCounts[cat] += 1;
        });

        const triggerCats = CONFLICT_TRIGGER_CATEGORIES.filter((c) => catsPresent.has(c));
        const jobCats = JOB_CONFLICT_CATEGORIES.filter((c) => catsPresent.has(c));
        if (triggerCats.length > 0 && jobCats.length > 0) {
          conflictIssues.push({
            key: `conflict-${d.day}-${member.name}`,
            day: d.day,
            dayLabel,
            memberName: member.name,
            triggerCats,
            jobCats
          });
        }
      });

      if (d.isDefaultOffDay) {
        if (dayCounts.DP < 2) {
          staffingIssues.push({
            key: `dp-${d.day}`,
            day: d.day,
            dayLabel,
            category: 'DP',
            required: 2,
            actual: dayCounts.DP,
            dayType: 'libur'
          });
        }
        if (dayCounts.DS < 1) {
          staffingIssues.push({
            key: `ds-${d.day}`,
            day: d.day,
            dayLabel,
            category: 'DS',
            required: 1,
            actual: dayCounts.DS,
            dayType: 'libur'
          });
        }
      } else {
        if (dayCounts.DC < 2) {
          staffingIssues.push({
            key: `dc-${d.day}`,
            day: d.day,
            dayLabel,
            category: 'DC',
            required: 2,
            actual: dayCounts.DC,
            dayType: 'kerja'
          });
        }
        if (dayCounts.DS < 2) {
          staffingIssues.push({
            key: `ds-${d.day}`,
            day: d.day,
            dayLabel,
            category: 'DS',
            required: 2,
            actual: dayCounts.DS,
            dayType: 'kerja'
          });
        }
      }
    });

    const combined = [...staffingIssues, ...conflictIssues].sort((a, b) => a.day - b.day);

    // Lookup cepat untuk notif inline per sel: badge merah di header tanggal
    // (Matriks & Tampilan Penuh) dan badge kuning di sel anggota yang dobel-booking.
    const staffingIssuesByDay = new Map();
    staffingIssues.forEach((issue) => {
      if (!staffingIssuesByDay.has(issue.day)) staffingIssuesByDay.set(issue.day, []);
      staffingIssuesByDay.get(issue.day).push(issue);
    });
    const conflictsByMemberDay = new Map();
    conflictIssues.forEach((issue) => {
      conflictsByMemberDay.set(`${issue.memberName}|${issue.day}`, issue);
    });

    return {
      staffingIssues,
      conflictIssues,
      combined,
      total: combined.length,
      staffingIssuesByDay,
      conflictsByMemberDay
    };
  }, [teamData, periodDays, selectedPeriod]);

  const annualReport = useMemo(() => {
    // MK (Monitoring & Koordinasi) dihitung sebagai beban kerja mulai periode
    // Des 2026 ke atas, konsisten dengan default otomatis slot 1 di tab lain.
    const workloadCats = ['OS', 'RS', 'RJ', 'CS', 'TK', 'DP', 'DS', 'DC', 'MK'];
    const allCats = Object.keys(CATEGORIES);
    const otherCats = allCats.filter((c) => c !== 'LB');
    const totalDaysInSelectedYear =
      selectedAnnualYear % 4 === 0 &&
      (selectedAnnualYear % 100 !== 0 || selectedAnnualYear % 400 === 0)
        ? 366
        : 365;

    let calendarHolidayDaysInYear = 0;
    for (let m = 0; m < 12; m++) {
      const mDays = buildMonthDays(selectedAnnualYear, m);
      calendarHolidayDaysInYear += mDays.filter((d) => d.isDefaultOffDay).length;
    }

    const orderedPeriodKeys = Object.keys(periodsData)
      .filter((pKey) => pKey.startsWith(`${selectedAnnualYear}-`))
      .sort();

    const memberMap = new Map();
    Object.keys(periodsData)
      .sort()
      .forEach((pKey) => {
        const list = periodsData[pKey] || [];
        list.forEach((m) => {
          if (!memberMap.has(m.id)) {
            memberMap.set(m.id, {
              id: m.id,
              name: m.name,
              role: m.role || 'IT Operations'
            });
          } else {
            memberMap.get(m.id).name = m.name;
            memberMap.get(m.id).role = m.role || memberMap.get(m.id).role;
          }
        });
      });

    const teamCategoryTotals = {};
    allCats.forEach((c) => {
      teamCategoryTotals[c] = 0;
    });
    let teamTotalWorkDays = 0;
    let teamTotalWorkDays2027Calc = 0;
    let teamTotalSelisihHariKerja = 0;

    const rows = Array.from(memberMap.values()).map((baseMember) => {
      let totalWorkDaysFromCats = 0;
      const categoryDays = {};
      allCats.forEach((c) => {
        categoryDays[c] = 0;
      });

      orderedPeriodKeys.forEach((pKey) => {
        const [yStr, mStr] = pKey.split('-');
        const pDays = buildMonthDays(Number(yStr), Number(mStr) - 1);
        const memberRecord = (periodsData[pKey] || []).find((m) => m.id === baseMember.id);
        if (!memberRecord) return;

        for (let d = 1; d <= pDays.length; d++) {
          const dayMeta = pDays[d - 1];
          // Entri EFEKTIF (ketikan asli, atau default otomatis LB untuk
          // weekend/libur nasional, MK untuk Asst Manager mulai Des 2026)
          // supaya rekap tahunan konsisten dengan tab lain.
          const effEntries = getEffectiveDayEntries(
            memberRecord,
            dayMeta,
            Number(yStr),
            Number(mStr) - 1
          );
          const dayCatsPresent = new Set(effEntries.map((e) => e.cat));
          dayCatsPresent.forEach((catCode) => {
            categoryDays[catCode] = (categoryDays[catCode] || 0) + 1;
          });
        }
      });

      workloadCats.forEach((wCat) => {
        totalWorkDaysFromCats += categoryDays[wCat] || 0;
      });

      const recordedLb = categoryDays.LB || 0;
      const lbDaysInYear = Math.max(calendarHolidayDaysInYear, recordedLb);
      categoryDays.LB = lbDaysInYear;

      const workDaysYearMinusHoliday = Math.max(0, totalDaysInSelectedYear - lbDaysInYear);
      const selisihHariKerja = totalWorkDaysFromCats - workDaysYearMinusHoliday;

      allCats.forEach((catCode) => {
        teamCategoryTotals[catCode] =
          (teamCategoryTotals[catCode] || 0) + (categoryDays[catCode] || 0);
      });
      teamTotalWorkDays += totalWorkDaysFromCats;
      teamTotalWorkDays2027Calc += workDaysYearMinusHoliday;
      teamTotalSelisihHariKerja += selisihHariKerja;

      return {
        id: baseMember.id,
        name: baseMember.name,
        role: baseMember.role,
        totalWorkDays: totalWorkDaysFromCats,
        workDaysYearMinusHoliday,
        selisihHariKerja,
        categoryDays
      };
    });

    return {
      rows,
      otherCats,
      teamCategoryTotals,
      totalDaysInSelectedYear,
      calendarHolidayDaysInYear,
      teamTotalWorkDays,
      teamTotalWorkDays2027Calc,
      teamTotalSelisihHariKerja
    };
  }, [periodsData, selectedAnnualYear]);

  const ANNUAL_ANOMALY_THRESHOLD = 15;

  const annualView = useMemo(() => {
    const { rows, otherCats, teamCategoryTotals } = annualReport;

    const visibleOtherCats = annualHideZeroCols
      ? otherCats.filter((catCode) => (teamCategoryTotals[catCode] || 0) > 0)
      : otherCats;

    const q = annualSearchQuery.trim().toLowerCase();
    const filteredRows = q
      ? rows.filter((r) => r.name.toLowerCase().includes(q))
      : rows;

    const sortedRows = [...filteredRows].sort((a, b) => {
      let diff = 0;
      if (!annualSortColumn || annualSortColumn === 'name') {
        diff = a.name.localeCompare(b.name);
      } else if (annualSortColumn === 'totalWorkDays') {
        diff = a.totalWorkDays - b.totalWorkDays;
      } else if (annualSortColumn === 'workDaysYearMinusHoliday') {
        diff = a.workDaysYearMinusHoliday - b.workDaysYearMinusHoliday;
      } else if (annualSortColumn === 'selisihHariKerja') {
        diff = a.selisihHariKerja - b.selisihHariKerja;
      } else if (annualSortColumn === 'LB') {
        diff = (a.categoryDays.LB || 0) - (b.categoryDays.LB || 0);
      } else {
        diff = (a.categoryDays[annualSortColumn] || 0) - (b.categoryDays[annualSortColumn] || 0);
      }
      return annualSortDirection === 'asc' ? diff : -diff;
    });

    const rowsWithFlags = sortedRows.map((r) => ({
      ...r,
      isAnomaly: Math.abs(r.selisihHariKerja) > ANNUAL_ANOMALY_THRESHOLD
    }));

    const totalMembers = rows.length;
    const avgWorkDays = totalMembers > 0
      ? Math.round((rows.reduce((sum, r) => sum + r.totalWorkDays, 0) / totalMembers) * 10) / 10
      : 0;

    const mostCutiSakit = rows
      .map((r) => ({
        name: r.name,
        total: (r.categoryDays.CT || 0) + (r.categoryDays.SK || 0)
      }))
      .filter((m) => m.total > 0)
      .sort((a, b) => b.total - a.total)[0] || null;

    const anomalyCount = rows.filter((r) => Math.abs(r.selisihHariKerja) > ANNUAL_ANOMALY_THRESHOLD).length;

    return {
      visibleOtherCats,
      rows: rowsWithFlags,
      avgWorkDays,
      mostCutiSakit,
      anomalyCount
    };
  }, [annualReport, annualHideZeroCols, annualSearchQuery, annualSortColumn, annualSortDirection]);

  const filteredTeam = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return teamData.filter((member) => {
      const hasAnyActivity = Object.values(member.slots).some(
        (slotObj) => Object.keys(slotObj).length > 0
      );
      if (!showEmptyMembers && !hasAnyActivity) return false;
      if (!q && selectedCategory === 'ALL') return true;

      const nameMatch = member.name.toLowerCase().includes(q);
      let activityMatch = false;
      let categoryMatch = selectedCategory === 'ALL';

      // Pakai entri EFEKTIF (termasuk default LB/MK) supaya filter kategori
      // juga menemukan anggota yang MK/LB-nya murni hasil auto-fill, bukan
      // cuma yang diketik manual.
      for (let d = 1; d <= periodDays.length; d++) {
        const effEntries = getEffectiveDayEntries(
          member,
          periodDays[d - 1],
          selectedPeriod.year,
          selectedPeriod.month
        );
        effEntries.forEach((e) => {
          if (q && e.text.toLowerCase().includes(q)) activityMatch = true;
          if (selectedCategory !== 'ALL' && e.cat === selectedCategory) {
            categoryMatch = true;
          }
        });
      }

      if (q && selectedCategory !== 'ALL') {
        return (nameMatch || activityMatch) && categoryMatch;
      }
      if (q) return nameMatch || activityMatch;
      return categoryMatch;
    });
  }, [teamData, searchQuery, selectedCategory, showEmptyMembers, periodDays, selectedPeriod]);

  const activeCellDetail = useMemo(() => {
    if (!selectedCell) return null;
    const member = teamData.find((m) => m.id === selectedCell.memberId);
    const dayObj = periodDays.find((d) => d.day === selectedCell.day);
    if (!member || !dayObj) return null;

    const slotsList = [1, 2, 3, 4, 5].map((slotNum) => {
      const text = member.slots[slotNum]?.[dayObj.day] || '';
      const cat = text.trim() ? detectCategory(text.trim()) : null;
      return { slot: slotNum, text, cat };
    });

    return { member, dayObj, slotsList };
  }, [selectedCell, teamData, periodDays]);

  const handleSaveSlot = (memberId, day, slot, newText) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    setTeamData((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const updatedSlots = { ...m.slots };
        const updatedSlotDays = { ...updatedSlots[slot] };
        if (!newText || !newText.trim()) {
          delete updatedSlotDays[day];
        } else {
          updatedSlotDays[day] = newText.trim();
        }
        updatedSlots[slot] = updatedSlotDays;
        return { ...m, slots: updatedSlots };
      })
    );
    showToast('Jadwal berhasil diperbarui!');
  };

  const handleBulkAssign = ({ memberId, slot, startDay, endDay, text }) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    if (!text.trim()) return;
    const sDay = Math.min(startDay, endDay);
    const eDay = Math.max(startDay, endDay);
    setTeamData((prev) =>
      prev.map((m) => {
        if (m.id !== Number(memberId)) return m;
        const updatedSlots = { ...m.slots };
        const updatedSlotDays = { ...updatedSlots[slot] };
        for (let d = sDay; d <= eDay; d++) {
          updatedSlotDays[d] = text.trim();
        }
        updatedSlots[slot] = updatedSlotDays;
        return { ...m, slots: updatedSlots };
      })
    );
    showToast(`Berhasil menambahkan jadwal tgl ${sDay}–${eDay} ${activePeriodShort}!`);
  };

  const handleImportCsvSchedule = ({ matrixUpdates = [], rangeUpdates = [] }) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    let appliedCount = 0;

    setTeamData((prev) => {
      const next = prev.map((m) => ({
        ...m,
        slots: {
          1: { ...m.slots[1] },
          2: { ...m.slots[2] },
          3: { ...m.slots[3] },
          4: { ...m.slots[4] },
          5: { ...m.slots[5] }
        }
      }));

      const findMember = (identifier) => {
        if (!identifier) return null;
        const raw = String(identifier).trim();
        const byName = next.find((m) => m.name.toLowerCase() === raw.toLowerCase());
        if (byName) return byName;
        const byId = next.find((m) => String(m.id) === raw);
        return byId || null;
      };

      matrixUpdates.forEach(({ memberId, memberName, slot, day, text }) => {
        const target = memberId
          ? next.find((m) => m.id === Number(memberId))
          : findMember(memberName);
        if (!target) return;
        const slotNum = Math.min(5, Math.max(1, Number(slot) || 1));
        const cleanText = (text || '').trim();
        if (cleanText) {
          target.slots[slotNum][day] = cleanText;
        } else {
          delete target.slots[slotNum][day];
        }
        appliedCount++;
      });

      rangeUpdates.forEach(({ memberId, memberName, slot, startDay, endDay, text }) => {
        const target = memberId
          ? next.find((m) => m.id === Number(memberId))
          : findMember(memberName);
        if (!target) return;
        const slotNum = Math.min(5, Math.max(1, Number(slot) || 1));
        const sDay = Math.min(startDay, endDay);
        const eDay = Math.max(startDay, endDay);
        for (let d = sDay; d <= eDay; d++) {
          target.slots[slotNum][d] = text.trim();
          appliedCount++;
        }
      });

      return next;
    });

    showToast(`Import CSV selesai: ${appliedCount} sel jadwal diterapkan ke ${activePeriodLabel}!`);
  };

  const handleAddMember = ({ name, role }) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    const cleanName = (name || '').trim();
    if (!cleanName) return;
    const cleanRole = (role || 'IT Operations').trim();

    setPeriodsData((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((pKey) => {
        const list = next[pKey] || [];
        const nextId = list.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;
        const [yStr, mStr] = pKey.split('-');
        const pDays = buildMonthDays(Number(yStr), Number(mStr) - 1);
        const slots = createEmptySlots();
        pDays.forEach((dMeta) => {
          if (dMeta.isDefaultOffDay) {
            slots[1][dMeta.day] = 'Libur';
          }
        });
        next[pKey] = [...list, { id: nextId, name: cleanName, role: cleanRole, slots }];
        persistPeriodToSupabase(pKey, next[pKey]);
      });
      return next;
    });
    showToast(`Anggota "${cleanName}" berhasil ditambahkan!`);
  };

  const handleUpdateMember = (memberId, { name, role }) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    const cleanName = (name || '').trim();
    if (!cleanName) return;
    const cleanRole = (role || 'IT Operations').trim();

    setPeriodsData((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((pKey) => {
        next[pKey] = (next[pKey] || []).map((m) =>
          m.id === memberId ? { ...m, name: cleanName, role: cleanRole } : m
        );
        persistPeriodToSupabase(pKey, next[pKey]);
      });
      return next;
    });
    showToast(`Data anggota "${cleanName}" berhasil diperbarui!`);
  };

  const handleDeleteMember = (memberId) => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    const target = teamData.find((m) => m.id === memberId);
    setPeriodsData((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((pKey) => {
        next[pKey] = (next[pKey] || []).filter((m) => m.id !== memberId);
        persistPeriodToSupabase(pKey, next[pKey]);
      });
      return next;
    });
    if (selectedCell?.memberId === memberId) setSelectedCell(null);
    if (editModal?.memberId === memberId) setEditModal(null);
    showToast(`Anggota "${target?.name || memberId}" berhasil dihapus!`);
  };

  const handleExportCSV = () => {
    const totalDaysInMonth = periodDays.length;
    const headers = [
      'No',
      'Nama Anggota',
      'Slot',
      ...periodDays.map((d) => `${d.day} ${activePeriodShort}`)
    ];
    const rows = [headers.join(',')];

    // Ekspor mengikuti filter yang sedang aktif (nama/aktivitas & kategori di search box).
    // Jika tidak ada filter yang diterapkan, filteredTeam sama dengan seluruh tim.
    const isFiltered = searchQuery.trim() !== '' || selectedCategory !== 'ALL';
    const dataToExport = isFiltered ? filteredTeam : teamData;

    if (dataToExport.length === 0) {
      showToast('Tidak ada anggota tim yang cocok dengan filter untuk diekspor.');
      return;
    }

    dataToExport.forEach((member) => {
      for (let s = 1; s <= 5; s++) {
        const row = [
          s === 1 ? member.id : '',
          s === 1 ? `"${member.name}"` : '',
          `Slot ${s}`
        ];
        for (let d = 1; d <= totalDaysInMonth; d++) {
          const val = member.slots[s]?.[d] || '';
          row.push(`"${val.replace(/"/g, '""')}"`);
        }
        rows.push(row.join(','));
      }
    });

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const filterSuffix = isFiltered ? '_Filtered' : '';
    link.setAttribute(
      'download',
      `Task_Management_Tim_IT_${activePeriodShort.replace(/\s+/g, '_')}_${selectedPeriod.year}${filterSuffix}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(
      isFiltered
        ? `File CSV ${activePeriodLabel} (${dataToExport.length} anggota sesuai filter) berhasil diunduh!`
        : `File CSV ${activePeriodLabel} berhasil diunduh!`
    );
  };

  const handleSendToGoogleSheet = async () => {
    if (!isAdmin) {
      showToast('Role User hanya memiliki akses lihat (View Only).');
      return;
    }
    if (!isGoogleSheetConfigured) {
      showToast(
        'Sinkronisasi Google Sheet belum diatur (VITE_GOOGLE_SHEET_WEBAPP_URL kosong).'
      );
      return;
    }

    const totalDaysInMonth = periodDays.length;
    // Format header tanggal harus sama persis dengan kolom di Google Sheet, mis. "1/12/26"
    const dayHeaders = periodDays.map(
      (d) => `${d.day}/${selectedPeriod.month + 1}/${String(selectedPeriod.year).slice(-2)}`
    );

    const rows = [];
    teamData.forEach((member) => {
      for (let s = 1; s <= 5; s++) {
        const values = [];
        for (let d = 1; d <= totalDaysInMonth; d++) {
          values.push(member.slots[s]?.[d] || '');
        }
        rows.push({
          no: s === 1 ? member.id : '',
          nama: s === 1 ? member.name : '',
          slot: `Slot ${s}`,
          values
        });
      }
    });

    const payload = {
      periodKey: activePeriodKey,
      periodLabel: activePeriodLabel,
      // Nama tab tujuan di spreadsheet, mis. "Des 2026" (activePeriodShort sudah
      // mengandung tahun — JANGAN ditambah lagi, nanti jadi "Des 2026 2026" dan
      // Apps Script tidak akan menemukan tab yang sudah ada, malah bikin baru).
      sheetName: activePeriodShort,
      dayHeaders,
      rows
    };

    try {
      setIsSendingToSheet(true);
      const result = await sendPayloadToGoogleSheet(payload);
      console.log('Google Sheet sync result:', result);
      const sheetInfo = result?.sheetName ? ` (tab "${result.sheetName}"${result.isNewSheet ? ' — BARU dibuat' : ''})` : '';
      showToast(`Data ${activePeriodLabel} berhasil dikirim ke Google Sheet!${sheetInfo}`);
    } catch (err) {
      console.error('Google Sheet sync error:', err);
      showToast(`Gagal mengirim data ke Google Sheet: ${err.message || err}`);
    } finally {
      setIsSendingToSheet(false);
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    setLoginPassword('');
    setLoginError('');
    setEditModal(null);
    setSelectedCell(null);
    setActiveTab('matrix');
  };

  const handleSelectTab = (tabId) => {
    setSelectedCell(null);
    setEditModal(null);
    setActiveTab(tabId);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanPass = loginPassword.trim();

    if (loginRole === 'user') {
      if (cleanPass === 'hardware') {
        setAuthSession({ role: 'user', label: 'User (Hanya View)' });
        setLoginError('');
        setLoginPassword('');
        setActiveTab('matrix');
        showToast('Login berhasil sebagai User (Mode Lihat Saja).');
      } else {
        setLoginError('Password User tidak sesuai. Silakan coba lagi.');
      }
      return;
    }

    if (loginRole === 'admin') {
      if (cleanPass === '2027') {
        setAuthSession({ role: 'admin', label: 'Administrator (Full Access)' });
        setLoginError('');
        setLoginPassword('');
        setActiveTab('matrix');
        showToast('Login berhasil sebagai Administrator (Akses Penuh).');
      } else {
        setLoginError('Password Administrator tidak sesuai. Silakan coba lagi.');
      }
    }
  };

  if (!authSession) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                Login Task Management Tim IT
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Pilih role akses dan masukkan password untuk masuk ke dashboard
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilih Role Akses
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLoginRole('user');
                    setLoginError('');
                  }}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition ${
                    loginRole === 'user'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div>User</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">
                    Hanya View
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLoginRole('admin');
                    setLoginError('');
                  }}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition ${
                    loginRole === 'admin'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div>Administrator</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">
                    Full Access
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password {loginRole === 'admin' ? 'Administrator' : 'User'}
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="Masukkan password..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                autoFocus
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-sm"
            >
              Masuk Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleAnnualSort = (col) => {
    if (annualSortColumn === col) {
      setAnnualSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setAnnualSortColumn(col);
      setAnnualSortDirection('asc');
    }
  };

  const renderAnnualSortIcon = (col) => {
    if (annualSortColumn !== col) {
      return <ArrowUpDown className="w-3 h-3 text-slate-400 shrink-0" />;
    }
    return annualSortDirection === 'asc' ? (
      <ChevronUp className="w-3 h-3 text-indigo-600 shrink-0" />
    ) : (
      <ChevronDown className="w-3 h-3 text-indigo-600 shrink-0" />
    );
  };

  // Mode "Full Screen" (presentasi/slide show) untuk Tampilan Penuh Bulanan:
  // minta browser masuk Fullscreen API beneran (kalau didukung), overlay-nya
  // sendiri tetap tampil penuh layar (fixed inset-0) walau browser menolak
  // (mis. Safari butuh gesture khusus), jadi pengalamannya tetap konsisten.
  const enterFullViewFullscreen = async () => {
    setIsFullViewFullscreen(true);
    try {
      const el = fullViewFullscreenRef.current;
      if (el?.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el?.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch (err) {
      // Browser menolak masuk fullscreen asli -- overlay CSS tetap jalan.
    }
  };

  const exitFullViewFullscreen = () => {
    setIsFullViewFullscreen(false);
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (document.webkitFullscreenElement) {
        document.webkitExitFullscreen();
      }
    } catch (err) {
      // abaikan -- state overlay sudah di-set false di atas
    }
  };

  const escapeCsvValue = (val) => {
    const str = String(val ?? '');
    if (/["\n,]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  // Export CSV Tampilan Penuh Bulanan -- ikut filter nama yang sedang aktif
  // (filteredFullMonthView). Kalau filter kosong, filteredFullMonthView ===
  // fullMonthView, jadi otomatis export SEMUA anggota tim.
  const handleExportFullViewCsv = () => {
    const header = ['Nama', 'Role', ...periodDays.map((d) => `${d.day} ${d.dayShort}`)];
    const lines = [header.map(escapeCsvValue).join(',')];

    filteredFullMonthView.forEach((row) => {
      const dayCells = row.days.map((d) => {
        if (d.entries.length === 0) return '';
        return d.entries.map((e) => CATEGORY_FULL_DISPLAY[e.cat] || e.meta.label).join(' | ');
      });
      lines.push([row.member.name, row.member.role, ...dayCells].map(escapeCsvValue).join(','));
    });

    // BOM di depan supaya Excel otomatis baca sebagai UTF-8 (bukan ANSI),
    // penting karena ada karakter non-ASCII seperti "×" atau nama berakses.
    const csvContent = '﻿' + lines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filterSuffix = fullViewSearchQuery.trim()
      ? `-filter-${fullViewSearchQuery.trim().replace(/\s+/g, '_')}`
      : '';
    a.href = url;
    a.download = `Tampilan-Penuh-${activePeriodShort.replace(/\s+/g, '-')}${filterSuffix}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(
      fullViewSearchQuery.trim()
        ? `CSV berhasil diexport (${filteredFullMonthView.length} anggota sesuai filter "${fullViewSearchQuery.trim()}").`
        : `CSV berhasil diexport (semua ${filteredFullMonthView.length} anggota tim).`
    );
  };

  // Isi tabel Tampilan Penuh Bulanan (legenda + tabel), dipakai baik di
  // tampilan biasa (di dalam halaman) maupun di overlay Full Screen --
  // supaya tidak ada duplikasi markup yang bisa saling berbeda.
  const renderFullViewTable = () => (
    <>
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs print:border-0 print:shadow-none print:p-0">
        <p className="hidden print:block text-sm font-bold text-slate-800 mb-1.5">
          Tampilan Penuh Bulanan — {activePeriodLabel}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(CATEGORIES).map(([code, meta]) => (
            <span
              key={code}
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold"
              style={{ backgroundColor: meta.bg, color: meta.text, border: `1px solid ${meta.border}` }}
            >
              {CATEGORY_FULL_DISPLAY[code] || meta.label}
            </span>
          ))}
        </div>
      </div>

      {filteredFullMonthView.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6 text-center text-xs text-slate-400 shadow-2xs">
          Tidak ada anggota yang cocok dengan filter "{fullViewSearchQuery}".
        </div>
      ) : (
        <div
          className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-auto print:border-0 print:shadow-none print:overflow-visible"
          style={{ maxHeight: isFullViewFullscreen ? 'calc(100vh - 110px)' : '75vh' }}
        >
          <table className="border-collapse table-fixed" style={{ minWidth: `${140 + periodDays.length * 58}px` }}>
            <colgroup>
              <col style={{ width: '140px' }} />
              {periodDays.map((d) => (
                <col key={d.day} style={{ width: '58px' }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th className="sticky left-0 top-0 z-30 bg-slate-800 text-white text-left px-2 py-1.5 text-[10px] font-bold border-r border-slate-600">
                  Nama / Tanggal
                </th>
                {periodDays.map((d) => {
                  const dayIssues = scheduleValidation.staffingIssuesByDay.get(d.day) || [];
                  const issueText =
                    dayIssues.length > 0 ? formatDayIssuesTooltip(`${d.day} ${d.dayShort}`, dayIssues) : '';
                  return (
                    <th
                      key={d.day}
                      className={`relative sticky top-0 z-20 text-center px-0.5 py-1 border-r border-slate-200 leading-tight ${
                        d.isHoliday
                          ? 'bg-rose-100 text-rose-700'
                          : d.isWeekend
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-slate-700 text-white'
                      }`}
                      title={
                        [d.isHoliday ? d.holidayName : null, issueText || null].filter(Boolean).join(' • ') ||
                        undefined
                      }
                    >
                      {dayIssues.length > 0 && <WarningBadge size={11} fontSize={8} top={-3} right={-3} />}
                      <div className="text-[10px] font-bold">{d.day}</div>
                      <div className="text-[7px] font-medium opacity-80">{d.dayShort}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredFullMonthView.map((row, idx) => (
                <tr key={row.member.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="sticky left-0 z-10 bg-inherit px-2 py-1 border-r border-b border-slate-200 align-top">
                    <div className="text-[10px] font-bold text-slate-800 leading-tight">
                      {row.member.name}
                    </div>
                    <div className="text-[8px] text-slate-400 leading-tight truncate" title={row.member.role}>
                      {row.member.role}
                    </div>
                  </td>
                  {row.days.map((d) => {
                    const conflictIssue = scheduleValidation.conflictsByMemberDay.get(
                      `${row.member.name}|${d.dayMeta.day}`
                    );
                    return (
                    <td
                      key={d.dayMeta.day}
                      title={conflictIssue ? formatConflictIssueText(conflictIssue) : undefined}
                      className={`relative align-top px-0.5 py-0.5 border-r border-b border-slate-100 ${
                        d.dayMeta.isHoliday
                          ? 'bg-rose-50/50'
                          : d.dayMeta.isWeekend
                          ? 'bg-slate-50'
                          : ''
                      } ${conflictIssue ? 'ring-1 ring-inset ring-amber-500' : ''}`}
                    >
                      {conflictIssue && <WarningBadge size={10} fontSize={7} top={-3} right={-3} />}
                      {d.entries.length > 0 ? (
                        <div className="flex flex-col gap-0.5">
                          {d.entries.map((e, i) => (
                            <div
                              key={i}
                              className={`px-0.5 py-0.5 rounded text-[7px] font-semibold leading-tight text-center break-words ${
                                e.isDefault ? 'opacity-80' : ''
                              }`}
                              style={{ backgroundColor: e.meta.bg, color: e.meta.text }}
                              title={e.text}
                            >
                              {CATEGORY_FULL_DISPLAY[e.cat] || e.meta.label}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center text-slate-300 text-[9px]">·</div>
                      )}
                    </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    Dashboard Task Management Tim IT
                  </h1>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {activePeriodLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Monitoring jadwal operasional, deployment toko (Azko, Selma, Neka), dan shift duty 15 anggota tim
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                  isAdmin
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                Role: {authSession.label}
              </span>
              <span
                className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-50/80 text-indigo-800 border border-indigo-200"
                title={
                  lastSyncedAt
                    ? `Data otomatis diperbarui tiap 60 menit · terakhir: ${lastSyncedAt.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
                    : undefined
                }
              >
                DB: {syncStatus}
                {lastSyncedAt && (
                  <span className="ml-1 text-indigo-500 font-normal">
                    ({lastSyncedAt.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })})
                  </span>
                )}
              </span>
              {isAdmin && (
                <button
                  onClick={() => setActiveTab('editor')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah / Edit Jadwal
                </button>
              )}
              <button
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition shadow-2xs"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                Export CSV
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={handleSendToGoogleSheet}
                  disabled={isSendingToSheet}
                  title={
                    isGoogleSheetConfigured
                      ? `Kirim data ${activePeriodLabel} ke Google Sheet`
                      : 'Atur VITE_GOOGLE_SHEET_WEBAPP_URL untuk mengaktifkan fitur ini'
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {isSendingToSheet ? 'Mengirim...' : 'Kirim ke Google Sheet'}
                </button>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                Periode Bulan:
              </span>

              <button
                type="button"
                onClick={handlePrevMonth}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition"
                title="Bulan Sebelumnya"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <div className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                {activePeriodLabel}
              </div>

              <button
                type="button"
                onClick={handleNextMonth}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition"
                title="Bulan Berikutnya"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Periode aktif: <strong className="text-slate-800">{activePeriodLabel}</strong> ({periodDays.length} hari)
            </div>
          </div>

          <div className="flex items-center gap-1 mt-4 overflow-x-auto pb-0.5">
            {[
              { id: 'matrix', label: 'Matriks & Timeline', IconComp: Calendar },
              { id: 'daily', label: 'Laporan Harian (Roster)', IconComp: UserCheck },
              { id: 'fullview', label: 'Tampilan Penuh Bulanan', IconComp: Grid3x3 },
              { id: 'analytics', label: 'Ringkasan & Beban Kerja', IconComp: BarChart3 },
              { id: 'annual', label: 'Laporan Tahunan', IconComp: FileSpreadsheet },
              ...(isAdmin
                ? [{ id: 'editor', label: 'Editor & Simulator Jadwal', IconComp: Edit3 }]
                : [])
            ].map((tab) => {
              const IconComp = tab.IconComp || FileSpreadsheet;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-5">
        {activeTab !== 'annual' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Total Man-Days Terjadwal</span>
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{analytics.totalWorkSlots}</span>
                <span className="text-xs text-slate-500">slot kerja aktif</span>
                {previousPeriodComparison && previousPeriodComparison.diff !== 0 && (
                  <span
                    className={`text-[11px] font-semibold ${
                      previousPeriodComparison.diff > 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {previousPeriodComparison.diff > 0 ? '▲' : '▼'}{' '}
                    {Math.abs(previousPeriodComparison.pct)}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {previousPeriodComparison
                  ? `vs ${previousPeriodComparison.prevWorkSlots} slot di ${previousPeriodComparison.prevLabel}`
                  : `${analytics.totalLiburSlots} Libur (merah tua) · ${analytics.totalOffSlots} Off (merah muda)`}
              </p>
              {scheduleValidation.total > 0 && (
                <button
                  type="button"
                  onClick={() => handleSelectTab('analytics')}
                  className="mt-2 w-full flex items-center gap-1.5 px-2 py-1 rounded-lg bg-rose-50 text-rose-600 text-[11px] font-semibold hover:bg-rose-100 transition"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {scheduleValidation.total} isu jadwal perlu dicek
                </button>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Proyek Toko & Task Aktif</span>
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{analytics.projectsList.length}</span>
                <span className="text-xs text-slate-500">lokasi / project</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 truncate">
                {analytics.projectCategoryBreakdown.OS} Opening · {analytics.projectCategoryBreakdown.RS} Receiving ·{' '}
                {analytics.projectCategoryBreakdown.RJ} Relokasi · {analytics.projectCategoryBreakdown.CS} Closing
                {analytics.projectCategoryBreakdown.TK > 0 ? ` · ${analytics.projectCategoryBreakdown.TK} Task` : ''}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Beban Kerja Tertinggi</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-bold text-slate-900 truncate">
                  {analytics.peakMember?.name || '-'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {analytics.peakMember?.totalSlotItems || 0} slot · rata-rata tim {analytics.avgSlotItemsPerMember} slot
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Cuti & Sakit Bulan Ini</span>
                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">
                  {(analytics.categoryCounts.CT || 0) + (analytics.categoryCounts.SK || 0)}
                </span>
                <span className="text-xs text-slate-500">hari-orang</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                <span className="text-rose-600 font-semibold">
                  {analytics.categoryCounts.SK || 0} Sakit
                </span>{' '}
                ·{' '}
                <span className="text-emerald-600 font-semibold">
                  {analytics.categoryCounts.CT || 0} Cuti
                </span>{' '}
                (di luar Libur/Off)
              </p>
              {analytics.cutiSakitDetail.length > 0 && (
                <div
                  className="mt-2 flex flex-wrap items-center gap-1"
                  title={analytics.cutiSakitDetail
                    .map((m) => {
                      const parts = [];
                      if (m.sakit) parts.push(`${m.sakit} Sakit`);
                      if (m.cuti) parts.push(`${m.cuti} Cuti`);
                      return `${m.name}: ${parts.join(', ')}`;
                    })
                    .join('\n')}
                >
                  {(showAllCutiSakit
                    ? analytics.cutiSakitDetail
                    : analytics.cutiSakitDetail.slice(0, 3)
                  ).map((m) => {
                    const isSakit = m.sakit > 0;
                    const countLabel =
                      m.sakit > 0 && m.cuti > 0
                        ? `${m.sakit}S·${m.cuti}C`
                        : m.sakit > 0
                        ? `${m.sakit}`
                        : `${m.cuti}`;
                    return (
                      <span
                        key={m.name}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium ${
                          isSakit
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {m.name}
                        <span className={isSakit ? 'text-rose-400' : 'text-emerald-400'}>
                          ({countLabel})
                        </span>
                      </span>
                    );
                  })}
                  {analytics.cutiSakitDetail.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setShowAllCutiSakit((prev) => !prev)}
                      className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-medium hover:bg-slate-200 transition cursor-pointer"
                    >
                      {showAllCutiSakit
                        ? 'Sembunyikan'
                        : `+${analytics.cutiSakitDetail.length - 3} lainnya`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'matrix' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama anggota atau toko (misal: Azko, Maros, Neka, Ferly)..."
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => expandAllMembers(!anyMemberExpanded)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                      anyMemberExpanded
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {anyMemberExpanded ? 'Collapse Semua Detail' : 'Expand Semua Detail'}
                  </button>

                  <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
                    {[
                      { id: 'auto', label: 'Lebar: Auto' },
                      { id: 'compact', label: 'Ringkas' },
                      { id: 'wide', label: 'Detail Lebar' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setColumnWidthMode(opt.id)}
                        className={`px-2 py-1 rounded-md font-medium transition ${
                          columnWidthMode === opt.id
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={showEmptyMembers}
                      onChange={(e) => setShowEmptyMembers(e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    Tampilkan Anggota 14–15
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Filter Kode:
                </span>
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    selectedCategory === 'ALL'
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Semua (
                  {analytics.totalWorkSlots +
                    analytics.totalLiburSlots +
                    analytics.totalOffSlots}
                  )
                </button>
                {Object.values(CATEGORIES).map((cat) => {
                  const count = analytics.categoryCounts[cat.code] || 0;
                  const isSelected = selectedCategory === cat.code;
                  return (
                    <button
                      key={cat.code}
                      onClick={() =>
                        setSelectedCategory(isSelected ? 'ALL' : cat.code)
                      }
                      style={{
                        backgroundColor: isSelected ? cat.text : cat.bg,
                        color: isSelected ? '#FFFFFF' : cat.text,
                        borderColor: cat.border
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border transition"
                    >
                      <span>{cat.code}</span>
                      <span className="font-normal opacity-90">- {cat.label}</span>
                      <span className="ml-0.5 text-[10px] opacity-80">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-4 items-start">
              <div className="w-full xl:flex-1 bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Klik nama anggota untuk <strong>Expand Detail Task</strong> (Slot 1–5) atau klik sel untuk inspeksi & edit jadwal.
                  </span>
                  <span className="hidden sm:inline font-medium text-slate-600">
                    Menampilkan {filteredTeam.length} dari {teamData.length} anggota
                  </span>
                </div>

                <div className="overflow-auto max-h-[70vh] relative">
                  <table className="w-full border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100/95 border-b border-slate-200">
                        <th className="sticky top-0 left-0 z-30 bg-slate-100 px-3 py-2.5 text-left font-bold text-slate-700 border-r border-b border-slate-200 min-w-[195px] shadow-[2px_0_4px_-2px_rgba(15,23,42,0.12)]">
                          Anggota Tim
                        </th>
                        {periodDays.map((d) => {
                          const dayIssues = scheduleValidation.staffingIssuesByDay.get(d.day) || [];
                          const issueText =
                            dayIssues.length > 0
                              ? formatDayIssuesTooltip(`${d.day} (${d.dayFull})`, dayIssues)
                              : '';
                          return (
                            <th
                              key={d.day}
                              style={{ minWidth: dateColMinWidth }}
                              className={`relative sticky top-0 z-20 px-1.5 py-2 text-center border-r border-b border-slate-200/90 transition-all ${
                                d.isHoliday
                                  ? 'bg-red-200 text-red-900'
                                  : d.isWeekend
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                              title={`${d.dayFull}, ${d.dateStr}${
                                d.holidayName ? ` (Hari Besar: ${d.holidayName})` : ''
                              }${d.isDefaultOffDay ? ' • Default Libur' : ''}${
                                issueText ? ` • ${issueText}` : ''
                              }`}
                            >
                              {dayIssues.length > 0 && <WarningBadge size={15} fontSize={10} />}
                              <div className="text-[10px] font-normal opacity-80">
                                {d.dayShort}
                              </div>
                              <div className="font-bold text-xs">
                                {isWideColumnActive ? `${d.day} ${activePeriodShort}` : d.day}
                              </div>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200">
                      {filteredTeam.map((member) => {
                        const isExpanded = !!expandedMembers[member.id];
                        const q = searchQuery.toLowerCase().trim();

                        return (
                          <React.Fragment key={member.id}>
                            <tr
                              className={`transition-colors group ${
                                isExpanded ? 'bg-indigo-50/30' : 'hover:bg-slate-50/90'
                              }`}
                            >
                              <td
                                className={`sticky left-0 z-10 px-3 py-2 border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.08)] ${
                                  isExpanded
                                    ? 'bg-indigo-50'
                                    : 'bg-white group-hover:bg-slate-50'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1.5">
                                  <button
                                    onClick={() => toggleMemberExpand(member.id)}
                                    className="flex items-center gap-1.5 text-left font-semibold text-slate-800 hover:text-indigo-600 transition truncate"
                                    title="Klik untuk buka/tutup detail task (Slot 1–5)"
                                  >
                                    <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                                      {member.id}
                                    </span>
                                    <span className="truncate">{member.name}</span>
                                  </button>
                                  <button
                                    onClick={() => toggleMemberExpand(member.id)}
                                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold transition shrink-0 ${
                                      isExpanded
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-700'
                                    }`}
                                  >
                                    {isExpanded ? (
                                      <>
                                        <span>Tutup</span>
                                        <ChevronUp className="w-3 h-3" />
                                      </>
                                    ) : (
                                      <>
                                        <span>Detail</span>
                                        <ChevronDown className="w-3 h-3" />
                                      </>
                                    )}
                                  </button>
                                </div>
                              </td>

                              {periodDays.map((d) => {
                                // Entri EFEKTIF (ketikan asli, atau default otomatis LB
                                // untuk weekend/libur nasional, MK untuk Asst Manager
                                // mulai Des 2026) -- sumber tunggal dipakai di semua tab.
                                const entries = getEffectiveDayEntries(
                                  member,
                                  d,
                                  selectedPeriod.year,
                                  selectedPeriod.month
                                );

                                const isSelected =
                                  selectedCell?.memberId === member.id &&
                                  selectedCell?.day === d.day;

                                const matchesSearch =
                                  q &&
                                  entries.some((e) =>
                                    e.text.toLowerCase().includes(q)
                                  );
                                const matchesCat =
                                  selectedCategory !== 'ALL' &&
                                  entries.some((e) => e.cat === selectedCategory);
                                const isDimmed =
                                  (q &&
                                    !matchesSearch &&
                                    !member.name.toLowerCase().includes(q)) ||
                                  (selectedCategory !== 'ALL' && !matchesCat);

                                const primaryCat = entries[0]?.meta || null;
                                const combinedLabel = entries
                                  .map((e) => e.cat)
                                  .join('/');
                                const isDefaultOnly =
                                  entries.length > 0 && entries.every((e) => e.isDefault);
                                const conflictIssue = scheduleValidation.conflictsByMemberDay.get(
                                  `${member.name}|${d.day}`
                                );

                                return (
                                  <td
                                    key={d.day}
                                    onClick={() =>
                                      setSelectedCell({
                                        memberId: member.id,
                                        day: d.day
                                      })
                                    }
                                    title={
                                      conflictIssue
                                        ? formatConflictIssueText(conflictIssue)
                                        : isDefaultOnly
                                        ? entries[0].text
                                        : undefined
                                    }
                                    style={
                                      primaryCat
                                        ? {
                                            backgroundColor: primaryCat.bg,
                                            color: primaryCat.text
                                          }
                                        : undefined
                                    }
                                    className={`px-1.5 py-1.5 text-center border-r border-slate-200/80 cursor-pointer select-none transition relative ${
                                      !primaryCat
                                        ? d.isHoliday
                                          ? 'bg-rose-50/40'
                                          : d.isWeekend
                                          ? 'bg-slate-50/80'
                                          : 'bg-white'
                                        : ''
                                    } ${isDimmed ? 'opacity-25' : 'opacity-100'} ${
                                      isSelected
                                        ? 'ring-2 ring-inset ring-indigo-600 font-bold'
                                        : 'hover:brightness-95'
                                    } ${
                                      matchesSearch
                                        ? 'ring-2 ring-inset ring-amber-500'
                                        : ''
                                    } ${conflictIssue ? 'ring-2 ring-inset ring-amber-500' : ''}`}
                                  >
                                    {conflictIssue && <WarningBadge size={13} fontSize={9} top={-4} right={-4} />}
                                    {entries.length > 0 ? (
                                      <div
                                        className={`font-bold text-[10px] leading-tight tracking-tight ${
                                          isDefaultOnly ? 'opacity-80' : ''
                                        }`}
                                      >
                                        {combinedLabel}
                                        {isWideColumnActive && entries.length > 1 && (
                                          <span className="ml-1 font-normal opacity-80">
                                            ({entries.length} task)
                                          </span>
                                        )}
                                      </div>
                                    ) : (
                                      <span className="text-slate-300 text-[10px]">·</span>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>

                            {isExpanded &&
                              [1, 2, 3, 4, 5].map((slotNum) => {
                                const totalDaysInMonth = periodDays.length;
                                const segments = [];
                                let dIdx = 1;
                                while (dIdx <= totalDaysInMonth) {
                                  const currentText = (member.slots[slotNum]?.[dIdx] || '').trim();
                                  if (!currentText) {
                                    segments.push({
                                      startDay: dIdx,
                                      endDay: dIdx,
                                      span: 1,
                                      text: ''
                                    });
                                    dIdx++;
                                  } else {
                                    let endDay = dIdx;
                                    while (
                                      endDay + 1 <= totalDaysInMonth &&
                                      (member.slots[slotNum]?.[endDay + 1] || '').trim() ===
                                        currentText
                                    ) {
                                      endDay++;
                                    }
                                    segments.push({
                                      startDay: dIdx,
                                      endDay,
                                      span: endDay - dIdx + 1,
                                      text: currentText
                                    });
                                    dIdx = endDay + 1;
                                  }
                                }

                                return (
                                  <tr
                                    key={`${member.id}-slot-${slotNum}`}
                                    className="bg-slate-50/70 text-[11px]"
                                  >
                                    <td className="sticky left-0 z-10 bg-slate-100 pl-8 pr-3 py-1.5 border-r border-slate-200 text-slate-600 font-semibold whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(15,23,42,0.08)]">
                                      └ Slot {slotNum}
                                    </td>
                                    {segments.map((seg) => {
                                      const dayMeta = periodDays[seg.startDay - 1];
                                      const catCode = seg.text ? detectCategory(seg.text) : null;
                                      const catMeta = catCode ? CATEGORIES[catCode] : null;
                                      const matchesSegSearch =
                                        q && seg.text.toLowerCase().includes(q);
                                      const matchesSegCat =
                                        selectedCategory !== 'ALL' &&
                                        catCode === selectedCategory;
                                      const isSegDimmed =
                                        (q &&
                                          !matchesSegSearch &&
                                          !member.name.toLowerCase().includes(q)) ||
                                        (selectedCategory !== 'ALL' &&
                                          seg.text &&
                                          !matchesSegCat);

                                      return (
                                        <td
                                          key={`${slotNum}-${seg.startDay}`}
                                          colSpan={seg.span}
                                          onClick={() => {
                                            setSelectedCell({
                                              memberId: member.id,
                                              day: seg.startDay
                                            });
                                            if (isAdmin) {
                                              setEditModal({
                                                memberId: member.id,
                                                day: seg.startDay,
                                                slot: slotNum,
                                                text: seg.text
                                              });
                                            }
                                          }}
                                          style={
                                            catMeta
                                              ? {
                                                  backgroundColor: catMeta.bg,
                                                  color: catMeta.text,
                                                  borderColor: catMeta.border
                                                }
                                              : undefined
                                          }
                                          className={`px-2 py-1.5 border-r border-slate-200/80 cursor-pointer transition align-middle ${
                                            !catMeta
                                              ? dayMeta.isHoliday
                                                ? 'bg-rose-50/30 hover:bg-indigo-50/50'
                                                : dayMeta.isWeekend
                                                ? 'bg-slate-100/60 hover:bg-indigo-50/50'
                                                : 'bg-white/80 hover:bg-indigo-50/50'
                                              : 'hover:brightness-95'
                                          } ${isSegDimmed ? 'opacity-25' : 'opacity-100'} ${
                                            matchesSegSearch
                                              ? 'ring-2 ring-inset ring-amber-500'
                                              : ''
                                          }`}
                                        >
                                          {seg.text ? (
                                            <div className="flex items-center justify-between gap-1.5 text-left">
                                              <span className="font-semibold text-[11px] leading-snug whitespace-normal break-words">
                                                {seg.text}
                                              </span>
                                              {seg.span > 1 && (
                                                <span
                                                  style={{
                                                    borderColor: catMeta?.border,
                                                    backgroundColor: 'rgba(255,255,255,0.55)'
                                                  }}
                                                  className="px-1.5 py-0.2 rounded text-[9px] font-bold border shrink-0 whitespace-nowrap"
                                                >
                                                  {seg.startDay}–{seg.endDay} {activePeriodShort}
                                                </span>
                                              )}
                                            </div>
                                          ) : (
                                            <div className="text-center text-slate-300 text-[10px]">
                                              —
                                            </div>
                                          )}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                );
                              })}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="w-full xl:w-80 shrink-0 bg-white rounded-xl border border-slate-200 p-4 shadow-2xs sticky top-28">
                {activeCellDetail ? (
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                          Detail Jadwal Harian
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">
                          {activeCellDetail.member.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {activeCellDetail.dayObj.dayFull}, {activeCellDetail.dayObj.dateStr}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedCell(null)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {activeCellDetail.slotsList.map((item) => {
                        const catMeta = item.cat ? CATEGORIES[item.cat] : null;
                        return (
                          <div
                            key={item.slot}
                            className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-bold text-slate-500">
                                  Slot {item.slot}
                                </span>
                                {catMeta && (
                                  <span
                                    style={{
                                      backgroundColor: catMeta.bg,
                                      color: catMeta.text,
                                      borderColor: catMeta.border
                                    }}
                                    className="px-1.5 py-0.2 rounded text-[10px] font-bold border"
                                  >
                                    {catMeta.code}
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-xs mt-0.5 break-words ${
                                  item.text
                                    ? 'font-medium text-slate-800'
                                    : 'italic text-slate-400'
                                }`}
                              >
                                {item.text || 'Kosong'}
                              </p>
                            </div>

                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditModal({
                                    memberId: activeCellDetail.member.id,
                                    day: activeCellDetail.dayObj.day,
                                    slot: item.slot,
                                    text: item.text
                                  })
                                }
                                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition shrink-0"
                                title={`Edit Slot ${item.slot}`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center space-y-2">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-xs font-semibold text-slate-600">
                      Pilih Sel Jadwal
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Klik salah satu tanggal pada baris anggota untuk melihat detail Slot 1–5.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fullview' && (
          <div className="space-y-4">
            {/* Saat mode cetak/PDF dipicu dari tab ini, batasi output HANYA ke
                #fullview-print-area (tabel + legenda) -- header, tab, kartu
                ringkasan, dan filter di atas tabel tidak ikut tercetak. */}
            <style>{`
              @media print {
                body * { visibility: hidden; }
                #fullview-print-area, #fullview-print-area * { visibility: visible; }
                #fullview-print-area {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  overflow: visible !important;
                }
                #fullview-print-area table { overflow: visible !important; }
              }
            `}</style>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs print:hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">
                    Tampilan Penuh Bulanan — {activePeriodLabel}
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Semua {fullMonthView.length} anggota tim × tanggal 1–{periodDays.length} dalam satu
                    tabel, nama kategori ditulis lengkap (bukan singkatan). Kolom nama & baris tanggal
                    dibekukan (freeze) saat discroll. Cetak/export hanya mengambil tabel ini saja.
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
                  <button
                    type="button"
                    onClick={enterFullViewFullscreen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-white hover:bg-slate-700 transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Full Screen
                  </button>
                  <button
                    type="button"
                    onClick={handleExportFullViewCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
                    title={
                      fullViewSearchQuery.trim()
                        ? `Export CSV hanya ${filteredFullMonthView.length} anggota sesuai filter`
                        : 'Export CSV semua anggota tim'
                    }
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Cetak / Export PDF
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 mt-3">
                <div className="relative max-w-xs flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullViewSearchQuery}
                    onChange={(e) => setFullViewSearchQuery(e.target.value)}
                    placeholder="Filter nama anggota..."
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                  />
                  {fullViewSearchQuery && (
                    <button
                      onClick={() => setFullViewSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 transition"
                    title="Bulan Sebelumnya"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 whitespace-nowrap">
                    {activePeriodLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 transition"
                    title="Bulan Berikutnya"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div id="fullview-print-area" className="space-y-3">
              {renderFullViewTable()}
            </div>
          </div>
        )}

        {/* Overlay Full Screen (mode presentasi/slide show) Tampilan Penuh
            Bulanan -- dirender di luar blok tab di atas supaya tetap muncul
            walau activeTab berubah saat overlay terbuka (jaga-jaga), dan
            supaya menutupi seluruh layar termasuk header & tab navigasi. */}
        {isFullViewFullscreen && (
          <div
            ref={fullViewFullscreenRef}
            className="fixed inset-0 z-[100] bg-slate-900 flex flex-col"
          >
            <div className="flex flex-col gap-2.5 px-4 py-3 bg-slate-800 text-white shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold">
                    Tampilan Penuh Bulanan — {activePeriodLabel}
                  </h2>
                  <p className="text-[11px] text-slate-300">
                    {filteredFullMonthView.length} dari {fullMonthView.length} anggota ditampilkan
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleExportFullViewCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 transition shrink-0"
                    title={
                      fullViewSearchQuery.trim()
                        ? `Export CSV hanya ${filteredFullMonthView.length} anggota sesuai filter`
                        : 'Export CSV semua anggota tim'
                    }
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={exitFullViewFullscreen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 transition shrink-0"
                    title="Keluar dari mode Full Screen (atau tekan Esc)"
                  >
                    <X className="w-3.5 h-3.5" />
                    Keluar Full Screen
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={fullViewSearchQuery}
                    onChange={(e) => setFullViewSearchQuery(e.target.value)}
                    placeholder="Filter nama anggota..."
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  {fullViewSearchQuery && (
                    <button
                      onClick={() => setFullViewSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-0.5">
                    Periode:
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 transition"
                    title="Bulan Sebelumnya"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <select
                    value={getPeriodKey(selectedPeriod.year, selectedPeriod.month)}
                    onChange={(e) => {
                      const opt = PERIOD_OPTIONS.find(
                        (p) => getPeriodKey(p.year, p.month) === e.target.value
                      );
                      if (opt) handleChangePeriod(opt.year, opt.month);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  >
                    {PERIOD_OPTIONS.map((p) => (
                      <option key={getPeriodKey(p.year, p.month)} value={getPeriodKey(p.year, p.month)}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 transition"
                    title="Bulan Berikutnya"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-3">{renderFullViewTable()}</div>
          </div>
        )}

        {activeTab === 'daily' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                  Laporan Harian — {selectedDailyDate} {activePeriodLabel}
                  {dailyReport.isToday && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                      Hari Ini
                    </span>
                  )}
                  {dailyReport.dayMeta?.isHoliday && (
                    <span
                      style={{
                        backgroundColor: CATEGORIES.LB.bg,
                        color: CATEGORIES.LB.text
                      }}
                      className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                    >
                      {dailyReport.dayMeta.holidayName}
                    </span>
                  )}
                  {!dailyReport.dayMeta?.isHoliday && dailyReport.dayMeta?.isWeekend && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-bold">
                      Akhir Pekan
                    </span>
                  )}
                </h2>
                <p className="text-xs text-slate-500">
                  Ringkasan aktivitas harian seluruh anggota tim pada tanggal terpilih
                  {dailyReport.dayMeta ? ` · ${dailyReport.dayMeta.dayFull}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyDailyReport}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                  title="Salin laporan hari ini sebagai teks (siap tempel ke WhatsApp/email)"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Salin sebagai Teks
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedDailyDate((d) => Math.max(1, Number(d) - 1))
                  }
                  className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <select
                  value={selectedDailyDate}
                  onChange={(e) => setSelectedDailyDate(Number(e.target.value))}
                  className="px-3 py-2 text-xs sm:text-sm font-semibold border border-slate-300 rounded-lg bg-white"
                >
                  {periodDays.map((d) => (
                    <option key={d.day} value={d.day}>
                      {d.day} {activePeriodShort} ({d.dayFull})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedDailyDate((d) =>
                      Math.min(periodDays.length, Number(d) + 1)
                    )
                  }
                  className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { key: 'WORK', label: 'Bekerja', bg: '#EEF2FF', text: '#3730A3' },
                { key: 'LB', label: 'Libur', bg: CATEGORIES.LB.bg, text: CATEGORIES.LB.text },
                { key: 'OF', label: 'Off', bg: CATEGORIES.OF.bg, text: CATEGORIES.OF.text },
                { key: 'CT', label: 'Cuti', bg: CATEGORIES.CT.bg, text: CATEGORIES.CT.text },
                { key: 'SK', label: 'Sakit', bg: CATEGORIES.SK.bg, text: CATEGORIES.SK.text }
              ].map((item) => (
                <div
                  key={item.key}
                  style={{ backgroundColor: item.bg, color: item.text }}
                  className="rounded-lg px-3 py-2.5 flex items-center justify-between border border-black/5"
                >
                  <span className="text-xs font-semibold">{item.label}</span>
                  <span className="text-lg font-extrabold">
                    {dailyReport.counts[item.key]}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2.5">
                  Jadwal Duty Hari Ini
                </h3>
                <div className="space-y-2">
                  {DUTY_CODES.map((code) => {
                    const names = dailyReport.dutyToday[code] || [];
                    const meta = CATEGORIES[code];
                    return (
                      <div key={code} className="flex items-start gap-2">
                        <span
                          style={{
                            backgroundColor: meta.bg,
                            color: meta.text,
                            borderColor: meta.border
                          }}
                          className="px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 mt-0.5"
                        >
                          {meta.code}
                        </span>
                        <span className="text-xs text-slate-700 font-medium">
                          {names.length > 0 ? (
                            names.join(', ')
                          ) : (
                            <span className="italic text-slate-400">Belum ada petugas</span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2.5">
                  Proyek Berjalan Hari Ini ({dailyReport.projectsToday.length})
                </h3>
                {dailyReport.projectsToday.length > 0 ? (
                  <ul className="space-y-1.5 max-h-40 overflow-y-auto">
                    {dailyReport.projectsToday.map((p) => (
                      <li key={p.key} className="flex items-center gap-2 text-xs">
                        <span
                          style={{
                            backgroundColor: (CATEGORIES[p.category] || CATEGORIES.TK).bg,
                            color: (CATEGORIES[p.category] || CATEGORIES.TK).text
                          }}
                          className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0"
                        >
                          {p.category}
                        </span>
                        <span className="font-medium text-slate-800 truncate" title={p.name}>
                          {p.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs italic text-slate-400">Tidak ada proyek berjalan hari ini</p>
                )}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2.5">
                  Rekap Kategori Hari Ini
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(dailyReport.categoryCountsToday).length > 0 ? (
                    Object.entries(dailyReport.categoryCountsToday)
                      .sort((a, b) => b[1] - a[1])
                      .map(([code, count]) => {
                        const meta = CATEGORIES[code] || CATEGORIES.TK;
                        return (
                          <span
                            key={code}
                            style={{ backgroundColor: meta.bg, color: meta.text }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold"
                          >
                            {meta.code} · {count}
                          </span>
                        );
                      })
                  ) : (
                    <p className="text-xs italic text-slate-400">Belum ada data kategori</p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
              <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#1e3a8a] text-white">
                        <th className="py-2.5 px-3.5 font-bold border-r border-blue-900/40 w-48 sm:w-56">
                          Anggota Tim
                        </th>
                        <th className="py-2.5 px-3.5 font-bold">
                          Aktivitas Hari Ini
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {dailyReport.rows.map((r) => (
                        <tr
                          key={r.member.id}
                          className="transition-colors hover:brightness-[0.99]"
                        >
                          <td className="py-2 px-3.5 font-bold text-slate-900 bg-white border-r border-slate-200 align-middle">
                            {r.member.name}
                          </td>
                          <td className="py-2 px-3.5 align-middle bg-white">
                            {r.hasActivity ? (
                              <div className="flex flex-col gap-1">
                                {r.entries.map((e) => (
                                  <div
                                    key={e.slot}
                                    className="inline-flex items-center gap-2 w-fit"
                                  >
                                    <span
                                      style={{
                                        backgroundColor: e.meta.bg,
                                        color: e.meta.text,
                                        borderColor: e.meta.border
                                      }}
                                      className="px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0"
                                    >
                                      {e.meta.code}
                                    </span>
                                    <span className="font-medium text-slate-800">
                                      {e.text}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <span className="italic text-slate-400">
                                Tidak ada aktivitas
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 mb-3">
                    Tren Kehadiran 7 Hari Terakhir
                  </h3>
                  <div className="flex items-end justify-between gap-1.5 h-24">
                    {attendanceTrend.days.map((d) => (
                      <div
                        key={d.day}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1 cursor-pointer"
                        onMouseEnter={() => setHoveredTrendDay(d.day)}
                        onMouseLeave={() => setHoveredTrendDay(null)}
                      >
                        <div
                          className={`w-full flex flex-col justify-end rounded-sm overflow-hidden ${
                            d.isSelected ? 'ring-2 ring-indigo-500' : ''
                          }`}
                          style={{ height: '100%' }}
                        >
                          {d.leaveCount > 0 && (
                            <div
                              className="w-full bg-pink-400"
                              style={{ height: `${(d.leaveCount / attendanceTrend.maxTotal) * 100}%` }}
                            />
                          )}
                          {d.offCount > 0 && (
                            <div
                              className="w-full bg-rose-500"
                              style={{ height: `${(d.offCount / attendanceTrend.maxTotal) * 100}%` }}
                            />
                          )}
                          {d.workCount > 0 && (
                            <div
                              className="w-full bg-emerald-400"
                              style={{ height: `${(d.workCount / attendanceTrend.maxTotal) * 100}%` }}
                            />
                          )}
                        </div>
                        <span className={`text-[9px] font-semibold ${d.isSelected ? 'text-indigo-600' : 'text-slate-400'}`}>
                          {d.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {(() => {
                    const activeDay =
                      attendanceTrend.days.find((d) => d.day === hoveredTrendDay) ||
                      attendanceTrend.days.find((d) => d.isSelected) ||
                      attendanceTrend.days[attendanceTrend.days.length - 1];
                    if (!activeDay) return null;
                    return (
                      <div className="mt-3 pt-2.5 border-t border-slate-100">
                        <p className="text-xs font-bold text-slate-700 mb-1.5">
                          {activeDay.dateStr} :
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shrink-0" />
                            {activeDay.workCount} Bekerja
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shrink-0" />
                            {activeDay.offCount} Libur/Off
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-600">
                            <span className="w-2.5 h-2.5 rounded-full bg-pink-400 inline-block shrink-0" />
                            {activeDay.leaveCount} Cuti/Sakit
                          </span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2.5">
                    Catatan Harian
                  </h3>
                  <textarea
                    value={dailyNote}
                    onChange={(e) => handleDailyNoteChange(e.target.value)}
                    placeholder="Tulis catatan atau pengumuman untuk tanggal ini (mis. maintenance server, info penting tim)..."
                    rows={4}
                    className="w-full text-xs border border-slate-200 rounded-lg p-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                  <p className="text-[10px] text-slate-400 mt-1.5">
                    Catatan tersimpan otomatis di browser ini untuk tanggal {selectedDailyDate} {activePeriodShort}.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 text-right px-1">
              Laporan dibuat otomatis pada{' '}
              {new Date().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
            </p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:items-stretch">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col min-h-[420px]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm font-bold text-slate-900">
                    Proyek Toko & Task Aktif ({analytics.projectsList.length})
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <select
                      value={projectPicFilter}
                      onChange={(e) => setProjectPicFilter(e.target.value)}
                      className="px-2 py-1 text-[11px] font-medium border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="ALL">Semua Anggota</option>
                      {Array.from(
                        new Set(analytics.projectsList.flatMap((p) => p.pics))
                      )
                        .sort((a, b) => a.localeCompare(b))
                        .map((pic) => (
                          <option key={pic} value={pic}>
                            {pic}
                          </option>
                        ))}
                    </select>
                    <select
                      value={projectCategoryFilter}
                      onChange={(e) => setProjectCategoryFilter(e.target.value)}
                      className="px-2 py-1 text-[11px] font-medium border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="ALL">Semua Kategori</option>
                      {['OS', 'RS', 'RJ', 'CS', 'TK'].map((code) => (
                        <option key={code} value={code}>
                          {CATEGORIES[code].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {(() => {
                  const filteredProjects = analytics.projectsList.filter(
                    (p) =>
                      (projectCategoryFilter === 'ALL' || p.category === projectCategoryFilter) &&
                      (projectPicFilter === 'ALL' || p.pics.includes(projectPicFilter))
                  );
                  if (filteredProjects.length === 0) {
                    return (
                      <p className="text-xs text-slate-400 italic pt-3">
                        {analytics.projectsList.length === 0
                          ? 'Belum ada proyek toko tercatat pada periode ini.'
                          : 'Tidak ada proyek yang cocok dengan filter ini.'}
                      </p>
                    );
                  }
                  return (
                    <div className="space-y-2 flex-1 min-h-0 overflow-y-auto pr-1 pt-3">
                      {filteredProjects.map((proj) => {
                        const cMeta = CATEGORIES[proj.category] || CATEGORIES.TK;
                        return (
                          <div
                            key={proj.key}
                            className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-slate-900 truncate">
                                {proj.name}
                              </div>
                              <div className="text-[11px] text-slate-500">
                                PIC: {proj.pics.join(', ')} · {proj.dateRange}
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span
                                style={{
                                  backgroundColor: cMeta.bg,
                                  color: cMeta.text,
                                  borderColor: cMeta.border
                                }}
                                className="px-2 py-0.5 rounded text-[10px] font-bold border"
                              >
                                {cMeta.code}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                                  proj.status === 'Selesai'
                                    ? 'bg-slate-100 text-slate-500'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {proj.status}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

              <div className="space-y-4 flex flex-col">
                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      Validasi Jadwal{' '}
                      {scheduleValidation.total > 0 && (
                        <span className="ml-1 px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold align-middle">
                          {scheduleValidation.total}
                        </span>
                      )}
                    </h3>
                    <AlertCircle
                      className={`w-4 h-4 shrink-0 ${
                        scheduleValidation.total > 0 ? 'text-rose-500' : 'text-slate-300'
                      }`}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 -mt-2">
                    Minimum PIC: Duty Chat 2 (hari kerja) · Duty Siang 2 (hari kerja) / 1 (libur) ·
                    Duty Pagi 2 (libur). Plus warning dobel-booking untuk anggota yang sedang
                    DS/DC/Libur tapi masih kebagian job lain (OS/RS/RJ/CS/TK/MK).
                  </p>
                  {scheduleValidation.total === 0 ? (
                    <p className="text-xs text-emerald-600 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Tidak ada isu — semua minimum PIC &
                      dobel-booking aman.
                    </p>
                  ) : (
                    <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
                      {scheduleValidation.combined.map((issue) => {
                        if (issue.memberName) {
                          // Isu dobel-booking
                          const catLabels = [...issue.triggerCats, ...issue.jobCats]
                            .map((c) => CATEGORIES[c]?.code || c)
                            .join(' + ');
                          return (
                            <div
                              key={issue.key}
                              className="flex items-start gap-2 text-[11px] p-1.5 rounded-lg bg-amber-50/60"
                            >
                              <span className="text-slate-400 shrink-0 w-14 pt-0.5">
                                Tgl {issue.day}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span className="font-semibold text-slate-900">
                                  {issue.memberName}
                                </span>{' '}
                                <span className="text-amber-700">
                                  dobel-booking: {catLabels}
                                </span>
                              </div>
                            </div>
                          );
                        }
                        // Isu kekurangan PIC
                        const catMeta = CATEGORIES[issue.category];
                        return (
                          <div
                            key={issue.key}
                            className="flex items-start gap-2 text-[11px] p-1.5 rounded-lg bg-rose-50/60"
                          >
                            <span className="text-slate-400 shrink-0 w-14 pt-0.5">
                              Tgl {issue.day}
                            </span>
                            <div className="min-w-0 flex-1 text-rose-700">
                              <span className="font-semibold">{catMeta?.label || issue.category}</span>{' '}
                              kurang: {issue.actual}/{issue.required} PIC
                              <span className="text-slate-400">
                                {' '}
                                ({issue.dayType === 'libur' ? 'hari libur' : 'hari kerja'})
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      Change Log — 20 Perubahan Terakhir
                    </h3>
                    <History className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                  {!isSupabaseConfigured ? (
                    <p className="text-xs text-slate-400 italic">
                      Change log butuh koneksi Supabase (saat ini jadwal hanya disimpan lokal).
                    </p>
                  ) : changeLog.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">
                      Belum ada perubahan jadwal yang tercatat.
                    </p>
                  ) : (
                    <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
                      {changeLog.map((entry, idx) => {
                        const oldCat = entry.old_category ? CATEGORIES[entry.old_category] : null;
                        const newCat = entry.new_category ? CATEGORIES[entry.new_category] : null;
                        return (
                          <div
                            key={entry.id ?? idx}
                            className="flex items-start gap-2 text-[11px] p-1.5 rounded-lg hover:bg-slate-50"
                          >
                            <span className="text-slate-400 shrink-0 w-[72px] pt-0.5">
                              {formatChangeLogTimestamp(entry.changed_at)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-slate-700">
                                <span className="font-semibold text-slate-900">
                                  {entry.member_name}
                                </span>{' '}
                                <span className="text-slate-400">
                                  · Tgl {entry.day} Slot {entry.slot} ·{' '}
                                  {getPeriodLabelFromKey(entry.period_key)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                                {entry.old_value ? (
                                  <span
                                    className="px-1.5 py-0.5 rounded border text-[10px] truncate max-w-[160px]"
                                    style={
                                      oldCat
                                        ? {
                                            backgroundColor: oldCat.bg,
                                            color: oldCat.text,
                                            borderColor: oldCat.border
                                          }
                                        : {}
                                    }
                                    title={entry.old_value}
                                  >
                                    {entry.old_value}
                                  </span>
                                ) : (
                                  <span className="px-1.5 py-0.5 rounded border text-[10px] bg-slate-50 text-slate-400 border-slate-200">
                                    (kosong)
                                  </span>
                                )}
                                <span className="text-slate-300">→</span>
                                {entry.new_value ? (
                                  <span
                                    className="px-1.5 py-0.5 rounded border text-[10px] truncate max-w-[160px]"
                                    style={
                                      newCat
                                        ? {
                                            backgroundColor: newCat.bg,
                                            color: newCat.text,
                                            borderColor: newCat.border
                                          }
                                        : {}
                                    }
                                    title={entry.new_value}
                                  >
                                    {entry.new_value}
                                  </span>
                                ) : (
                                  <span className="px-1.5 py-0.5 rounded border text-[10px] bg-slate-50 text-slate-400 border-slate-200">
                                    (dihapus)
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                    Rekap Slot per Kategori (Tanpa Libur)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.values(CATEGORIES)
                      .filter((c) => c.code !== 'LB')
                      .map((cat) => {
                        const count = analytics.categoryCounts[cat.code] || 0;
                        const totalNonLibur = Object.values(CATEGORIES)
                          .filter((c) => c.code !== 'LB')
                          .reduce((sum, c) => sum + (analytics.categoryCounts[c.code] || 0), 0);
                        const pct = totalNonLibur > 0 ? Math.round((count / totalNonLibur) * 100) : 0;
                        return (
                          <div
                            key={cat.code}
                            style={{
                              backgroundColor: cat.bg,
                              color: cat.text,
                              borderColor: cat.border
                            }}
                            className="p-2.5 rounded-lg border flex items-center justify-between"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold">{cat.code}</div>
                              <div className="text-[10px] truncate opacity-85">
                                {cat.label}
                              </div>
                            </div>
                            <div className="text-right ml-2 shrink-0">
                              <div className="text-sm font-extrabold">{count}</div>
                              <div className="text-[9px] opacity-70 font-medium">{pct}%</div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
                  <div className="border-b border-slate-100 pb-2.5">
                    <h2 className="text-base font-bold text-slate-900">
                      Beban Kerja per Anggota — {activePeriodLabel}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Libur (LB), Off, dan Cuti dikecualikan dari perhitungan beban kerja ini —
                      garis putus-putus menandai rata-rata tim ({analytics.avgSlotItemsPerMember} slot)
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {[...analytics.memberStats]
                      .sort((a, b) => b.totalSlotItems - a.totalSlotItems)
                      .map((st) => {
                        const maxItems = Math.max(
                          1,
                          ...analytics.memberStats.map((x) => x.totalSlotItems)
                        );
                        const pct = Math.round((st.totalSlotItems / maxItems) * 100);
                        const avgPct = Math.min(
                          100,
                          Math.round((analytics.avgSlotItemsPerMember / maxItems) * 100)
                        );
                        const isIdle = st.totalSlotItems === 0;
                        const isOverload =
                          !isIdle &&
                          analytics.avgSlotItemsPerMember > 0 &&
                          st.totalSlotItems > analytics.avgSlotItemsPerMember * 1.3;
                        return (
                          <div key={st.id} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-slate-800">
                                {st.name}{' '}
                                <span className="font-normal text-slate-400">
                                  ({st.role})
                                </span>
                                {isIdle && (
                                  <span className="ml-1.5 px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-semibold align-middle">
                                    Belum ada jadwal
                                  </span>
                                )}
                                {isOverload && (
                                  <span className="ml-1.5 px-1.5 py-0.5 rounded bg-rose-50 text-rose-500 text-[10px] font-semibold align-middle">
                                    Overload
                                  </span>
                                )}
                              </span>
                              <span
                                className={`font-bold ${
                                  isOverload ? 'text-rose-500' : 'text-indigo-500'
                                }`}
                              >
                                {st.totalSlotItems} slot · {st.workDays} hr kerja
                              </span>
                            </div>
                            <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                style={{ width: `${pct}%` }}
                                className={`h-full rounded-full transition-all ${
                                  isIdle
                                    ? 'bg-slate-300'
                                    : isOverload
                                    ? 'bg-rose-300'
                                    : 'bg-indigo-300'
                                }`}
                              />
                              <div
                                style={{ left: `${avgPct}%` }}
                                title={`Rata-rata tim: ${analytics.avgSlotItemsPerMember} slot`}
                                className="absolute top-0 bottom-0 w-px bg-slate-500/70 border-l border-dashed border-slate-500/70"
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'annual' && (
          <AppErrorBoundary>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs">
                  <p className="text-[11px] text-slate-500 font-medium">Rata-rata Hari Kerja / Anggota</p>
                  <p className="text-xl font-extrabold text-indigo-700 tabular-nums mt-0.5">
                    {annualView.avgWorkDays} hr
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    dari {annualReport.rows.length} anggota tim tahun {selectedAnnualYear}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs">
                  <p className="text-[11px] text-slate-500 font-medium">Cuti & Sakit Terbanyak</p>
                  {annualView.mostCutiSakit ? (
                    <>
                      <p className="text-base font-extrabold text-slate-900 mt-0.5 truncate" title={annualView.mostCutiSakit.name}>
                        {annualView.mostCutiSakit.name}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
                        {annualView.mostCutiSakit.total} hari (Cuti + Sakit)
                      </p>
                    </>
                  ) : (
                    <p className="text-base font-extrabold text-slate-300 mt-0.5">Tidak ada data</p>
                  )}
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs">
                  <p className="text-[11px] text-slate-500 font-medium">Total Hari Kerja Tim vs Target</p>
                  <p className="text-xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {annualReport.teamTotalWorkDays}{' '}
                    <span className="text-slate-400 font-semibold text-sm">
                      / {annualReport.teamTotalWorkDays2027Calc} hr
                    </span>
                  </p>
                  <p className={`text-[10px] mt-0.5 font-semibold ${
                    annualReport.teamTotalSelisihHariKerja > 0
                      ? 'text-emerald-600'
                      : annualReport.teamTotalSelisihHariKerja < 0
                      ? 'text-rose-600'
                      : 'text-slate-400'
                  }`}>
                    Selisih {annualReport.teamTotalSelisihHariKerja > 0 ? '+' : ''}
                    {annualReport.teamTotalSelisihHariKerja} hr
                    {annualView.anomalyCount > 0 && ` · ${annualView.anomalyCount} anggota perlu perhatian`}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">
                      Laporan Tahunan — Tahun {selectedAnnualYear}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Ringkasan Hari Kerja & Kategori per anggota tim dalam satu tampilan proporsional
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={annualSearchQuery}
                        onChange={(e) => setAnnualSearchQuery(e.target.value)}
                        placeholder="Cari nama..."
                        className="pl-7 pr-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-32 sm:w-40"
                      />
                    </div>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 select-none">
                      <input
                        type="checkbox"
                        checked={annualHideZeroCols}
                        onChange={(e) => setAnnualHideZeroCols(e.target.checked)}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      Sembunyikan kategori kosong
                    </label>
                    <label
                      htmlFor="annual-year-select"
                      className="text-xs font-semibold text-slate-700"
                    >
                      Tahun:
                    </label>
                    <select
                      id="annual-year-select"
                      value={selectedAnnualYear}
                      onChange={(e) => setSelectedAnnualYear(Number(e.target.value))}
                      className="px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {Array.from({ length: 2050 - 2026 + 1 }, (_, idx) => 2026 + idx).map(
                        (yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="w-full overflow-auto max-h-[70vh] rounded-lg border border-slate-200">
                  <table className="w-full table-fixed text-left border-collapse text-[11px] leading-tight">
                    <thead className="sticky top-0 z-20">
                      <tr className="bg-slate-100 border-y border-slate-200 text-slate-700">
                        <th
                          onClick={() => handleAnnualSort('name')}
                          className="sticky left-0 z-30 w-[105px] py-2 px-1.5 font-bold border-r border-slate-200 whitespace-normal break-words align-middle bg-slate-100 cursor-pointer select-none"
                        >
                          <span className="inline-flex items-center gap-1">
                            Anggota Tim {renderAnnualSortIcon('name')}
                          </span>
                        </th>
                        <th className="w-[64px] bg-slate-100 text-slate-900 py-2 px-1 font-bold border-r border-slate-200 text-center whitespace-normal break-words align-middle">
                          Total Hari {selectedAnnualYear}
                        </th>
                        <th
                          onClick={() => handleAnnualSort('LB')}
                          style={{
                            backgroundColor: CATEGORIES.LB.bg,
                            color: CATEGORIES.LB.text
                          }}
                          className="w-[62px] py-2 px-1 font-bold border-r border-slate-200 text-center whitespace-normal break-words align-middle cursor-pointer select-none"
                        >
                          <span className="inline-flex items-center justify-center gap-1">
                            Libur {selectedAnnualYear} {renderAnnualSortIcon('LB')}
                          </span>
                        </th>
                        <th
                          onClick={() => handleAnnualSort('workDaysYearMinusHoliday')}
                          className="w-[70px] bg-emerald-50 text-emerald-900 py-2 px-1 font-bold border-r border-slate-200 text-center whitespace-normal break-words align-middle cursor-pointer select-none"
                        >
                          <span className="inline-flex items-center justify-center gap-1">
                            Total Hari Kerja {selectedAnnualYear} {renderAnnualSortIcon('workDaysYearMinusHoliday')}
                          </span>
                        </th>
                        {annualView.visibleOtherCats.map((catCode) => {
                          const cat = CATEGORIES[catCode];
                          return (
                            <th
                              key={cat.code}
                              onClick={() => handleAnnualSort(catCode)}
                              style={{ backgroundColor: cat.bg, color: cat.text }}
                              className="py-2 px-1 font-bold border-r border-slate-200/80 text-center whitespace-normal break-words align-middle cursor-pointer select-none"
                              title={cat.label}
                            >
                              <span className="inline-flex items-center justify-center gap-1">
                                {cat.label} {renderAnnualSortIcon(catCode)}
                              </span>
                            </th>
                          );
                        })}
                        <th
                          onClick={() => handleAnnualSort('totalWorkDays')}
                          className="w-[72px] bg-indigo-50 text-indigo-900 py-2 px-1 font-bold border-r border-slate-200 text-center whitespace-normal break-words align-middle cursor-pointer select-none"
                        >
                          <span className="inline-flex items-center justify-center gap-1">
                            Total Hari Kerja Tim {renderAnnualSortIcon('totalWorkDays')}
                          </span>
                        </th>
                        <th
                          onClick={() => handleAnnualSort('selisihHariKerja')}
                          className="w-[68px] bg-amber-50 text-amber-900 py-2 px-1 font-bold text-center whitespace-normal break-words align-middle cursor-pointer select-none"
                        >
                          <span className="inline-flex items-center justify-center gap-1">
                            Selisih Hari Kerja {renderAnnualSortIcon('selisihHariKerja')}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {annualView.rows.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/90">
                          <td className="sticky left-0 z-10 bg-white py-1.5 px-1.5 font-semibold text-slate-800 border-r border-slate-200 whitespace-normal break-words align-middle">
                            <div className="flex flex-col gap-0.5">
                              <span>
                                {row.id}. {row.name}
                              </span>
                              {row.isAnomaly && (
                                <span
                                  title={`Selisih hari kerja ${row.selisihHariKerja > 0 ? '+' : ''}${row.selisihHariKerja} hr, melebihi ambang batas ±${ANNUAL_ANOMALY_THRESHOLD} hr`}
                                  className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-rose-50 text-rose-600 text-[9px] font-bold w-fit"
                                >
                                  <AlertCircle className="w-2.5 h-2.5" />
                                  Perlu Perhatian
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-1.5 px-1 text-center font-bold text-slate-800 bg-slate-50/70 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                            {annualReport.totalDaysInSelectedYear} hr
                          </td>
                          <td
                            style={{
                              backgroundColor: CATEGORIES.LB.bg,
                              color: CATEGORIES.LB.text
                            }}
                            className="py-1.5 px-1 text-center border-r border-slate-200 font-bold whitespace-normal break-words align-middle tabular-nums"
                          >
                            {row.categoryDays.LB || 0} hr
                          </td>
                          <td className="py-1.5 px-1 text-center font-bold text-emerald-800 bg-emerald-50/50 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                            {row.workDaysYearMinusHoliday} hr
                          </td>
                          {annualView.visibleOtherCats.map((catCode) => {
                            const val = row.categoryDays[catCode] || 0;
                            return (
                              <td
                                key={catCode}
                                className="py-1.5 px-1 text-center border-r border-slate-100 font-medium text-slate-700 whitespace-normal break-words align-middle tabular-nums"
                              >
                                {val > 0 ? `${val} hr` : <span className="text-slate-300">-</span>}
                              </td>
                            );
                          })}
                          <td className="py-1.5 px-1 text-center font-bold text-indigo-800 bg-indigo-50/40 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                            {row.totalWorkDays} hr
                          </td>
                          <td
                            className={`py-1.5 px-1 text-center font-bold whitespace-normal break-words align-middle tabular-nums ${
                              row.selisihHariKerja > 0
                                ? 'text-emerald-800 bg-emerald-50/40'
                                : row.selisihHariKerja < 0
                                ? 'text-rose-800 bg-rose-50/50'
                                : 'text-slate-700 bg-amber-50/40'
                            }`}
                          >
                            {row.selisihHariKerja > 0
                              ? `+${row.selisihHariKerja} hr`
                              : `${row.selisihHariKerja} hr`}
                          </td>
                        </tr>
                      ))}
                      {annualView.rows.length === 0 && (
                        <tr>
                          <td
                            colSpan={6 + annualView.visibleOtherCats.length}
                            className="py-6 text-center text-slate-400 italic bg-white"
                          >
                            Tidak ada anggota yang cocok dengan pencarian
                          </td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot>
                      <tr className="bg-slate-100 border-t-2 border-slate-300 font-bold text-slate-900">
                        <td className="sticky left-0 z-10 bg-slate-100 py-2 px-1.5 border-r border-slate-200 whitespace-normal break-words align-middle">
                          TOTAL TIM
                        </td>
                        <td className="py-2 px-1 text-center text-slate-900 bg-slate-200/60 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                          {(annualReport.totalDaysInSelectedYear || 365) *
                            (annualReport.rows?.length || 0)}{' '}
                          hr
                        </td>
                        <td
                          style={{
                            backgroundColor: CATEGORIES.LB.bg,
                            color: CATEGORIES.LB.text
                          }}
                          className="py-2 px-1 text-center border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums"
                        >
                          {annualReport.teamCategoryTotals.LB || 0} hr
                        </td>
                        <td className="py-2 px-1 text-center text-emerald-900 bg-emerald-100/70 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                          {annualReport.teamTotalWorkDays2027Calc} hr
                        </td>
                        {annualView.visibleOtherCats.map((catCode) => {
                          const tot = annualReport.teamCategoryTotals[catCode] || 0;
                          return (
                            <td
                              key={catCode}
                              className="py-2 px-1 text-center border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums"
                            >
                              {tot} hr
                            </td>
                          );
                        })}
                        <td className="py-2 px-1 text-center text-indigo-900 bg-indigo-100/70 border-r border-slate-200 whitespace-normal break-words align-middle tabular-nums">
                          {annualReport.teamTotalWorkDays} hr
                        </td>
                        <td className="py-2 px-1 text-center text-amber-950 bg-amber-100/70 whitespace-normal break-words align-middle tabular-nums">
                          {(annualReport.teamTotalSelisihHariKerja || 0) > 0
                            ? `+${annualReport.teamTotalSelisihHariKerja} hr`
                            : `${annualReport.teamTotalSelisihHariKerja || 0} hr`}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </AppErrorBoundary>
        )}

        {activeTab === 'editor' && isAdmin && (
          <BulkScheduleEditor
            teamData={teamData}
            periodDays={periodDays}
            activePeriodLabel={activePeriodLabel}
            activePeriodShort={activePeriodShort}
            onBulkAssign={handleBulkAssign}
            onImportCsvSchedule={handleImportCsvSchedule}
            onAddMember={handleAddMember}
            onUpdateMember={handleUpdateMember}
            onDeleteMember={handleDeleteMember}
            onReset={() => {
              setTeamData(
                buildInitialTeamDataForPeriod(selectedPeriod.year, selectedPeriod.month)
              );
              showToast(`Data dikembalikan ke jadwal awal ${activePeriodLabel}`);
            }}
          />
        )}
      </main>

      {editModal && isAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Edit Jadwal Slot {editModal.slot}
                </h3>
                <p className="text-xs text-slate-500">
                  {teamData.find((m) => m.id === editModal.memberId)?.name} —{' '}
                  {editModal.day} {activePeriodLabel}
                </p>
              </div>
              <button
                onClick={() => setEditModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deskripsi Aktivitas / Toko
                </label>
                <input
                  type="text"
                  value={editModal.text}
                  onChange={(e) =>
                    setEditModal({ ...editModal, text: e.target.value })
                  }
                  placeholder="Contoh: Receiving Store : Azko Sentani"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  autoFocus
                />
              </div>

              <div>
                <span className="block text-[11px] font-medium text-slate-500 mb-1.5">
                  Template Cepat:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Duty Pagi',
                    'Duty Siang',
                    'Duty Chat',
                    'Libur',
                    'Off',
                    'Cuti',
                    'Opening Store : ',
                    'Receiving Store : ',
                    'Relokasi : ',
                    'Task : '
                  ].map((tpl) => (
                    <button
                      key={tpl}
                      type="button"
                      onClick={() => setEditModal({ ...editModal, text: tpl })}
                      className="px-2 py-1 rounded text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition"
                    >
                      {tpl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  handleSaveSlot(editModal.memberId, editModal.day, editModal.slot, '');
                  setEditModal(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Kosongkan Slot
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditModal(null)}
                  className="px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveSlot(
                      editModal.memberId,
                      editModal.day,
                      editModal.slot,
                      editModal.text
                    );
                    setEditModal(null);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <DashboardApp />
    </AppErrorBoundary>
  );
}

function BulkScheduleEditor({
  teamData,
  periodDays,
  activePeriodLabel,
  activePeriodShort,
  onBulkAssign,
  onImportCsvSchedule,
  onAddMember,
  onUpdateMember,
  onDeleteMember,
  onReset
}) {
  const [memberId, setMemberId] = useState(() => teamData[0]?.id || 1);
  const [slot, setSlot] = useState(1);
  const [startDay, setStartDay] = useState(9);
  const [endDay, setEndDay] = useState(11);
  const [categoryPrefix, setCategoryPrefix] = useState('Receiving Store : ');
  const [detailName, setDetailName] = useState('');

  const [csvFileName, setCsvFileName] = useState('');
  const [csvPreview, setCsvPreview] = useState(null);
  const [csvError, setCsvError] = useState('');

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('IT Operations');
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [editMemberName, setEditMemberName] = useState('');
  const [editMemberRole, setEditMemberRole] = useState('');

  const safeStartDay = Math.min(startDay, periodDays.length);
  const safeEndDay = Math.min(endDay, periodDays.length);
  const selectedMemberExists = teamData.some((m) => m.id === Number(memberId));
  const activeMemberId = selectedMemberExists ? Number(memberId) : teamData[0]?.id || 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    const isStandalone = ['Duty Pagi', 'Duty Siang', 'Duty Chat', 'Libur', 'Off', 'Cuti'].includes(
      categoryPrefix.trim()
    );
    const fullText = isStandalone
      ? categoryPrefix.trim()
      : `${categoryPrefix}${detailName}`.trim();

    if (!fullText) return;
    onBulkAssign({
      memberId: activeMemberId,
      slot,
      startDay: Number(safeStartDay),
      endDay: Number(safeEndDay),
      text: fullText
    });
    setDetailName('');
  };

  const handleDownloadCsvTemplate = () => {
    const headers = [
      'Nama Anggota',
      'Slot',
      ...periodDays.map((d) => `${d.day} ${activePeriodShort}`)
    ];
    const sampleMember = teamData[0]?.name || 'Biki';
    const sampleRow = [
      `"${sampleMember}"`,
      '1',
      ...periodDays.map((d, idx) =>
        idx === 0 ? '"Receiving Store : Azko Contoh"' : '""'
      )
    ];
    const csvContent = [headers.join(','), sampleRow.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `Template_Jadwal_${activePeriodShort.replace(/\s+/g, '_')}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCsvFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvFileName(file.name);
    setCsvError('');
    setCsvPreview(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = String(evt.target?.result || '');
        const rows = parseCsvRows(text);
        if (rows.length < 2) {
          setCsvError('File CSV kosong atau tidak memiliki baris data.');
          return;
        }

        const header = rows[0].map((h) => h.toLowerCase());
        const isRangeFormat =
          header.some((h) => h.includes('mulai') || h.includes('dari') || h.includes('start')) &&
          header.some(
            (h) =>
              h.includes('aktivitas') ||
              h.includes('tugas') ||
              h.includes('task') ||
              h.includes('kegiatan')
          );

        const matrixUpdates = [];
        const rangeUpdates = [];
        let lastKnownMemberName = '';

        if (isRangeFormat) {
          const nameIdx = header.findIndex((h) => h.includes('nama') || h.includes('anggota'));
          const slotIdx = header.findIndex((h) => h.includes('slot'));
          const startIdx = header.findIndex(
            (h) => h.includes('mulai') || h.includes('dari') || h.includes('start')
          );
          const endIdx = header.findIndex(
            (h) => h.includes('sampai') || h.includes('akhir') || h.includes('end')
          );
          const actIdx = header.findIndex(
            (h) =>
              h.includes('aktivitas') ||
              h.includes('tugas') ||
              h.includes('task') ||
              h.includes('kegiatan')
          );

          for (let r = 1; r < rows.length; r++) {
            const row = rows[r];
            const memberName = (nameIdx >= 0 ? row[nameIdx] : row[0]) || lastKnownMemberName;
            if (memberName) lastKnownMemberName = memberName;
            const slotVal = Number(slotIdx >= 0 ? row[slotIdx] : 1) || 1;
            const sDay = extractDayNumberFromHeader(row[startIdx], periodDays.length) || 1;
            const eDay =
              extractDayNumberFromHeader(
                endIdx >= 0 ? row[endIdx] : row[startIdx],
                periodDays.length
              ) || sDay;
            const actText = (actIdx >= 0 ? row[actIdx] : '').trim();

            if (memberName && actText) {
              rangeUpdates.push({
                memberName,
                slot: slotVal,
                startDay: sDay,
                endDay: eDay,
                text: actText
              });
            }
          }
        } else {
          let nameColIdx = header.findIndex(
            (h) => h.includes('nama') || h.includes('anggota') || h === 'name'
          );
          if (nameColIdx === -1) {
            nameColIdx = header[0]?.includes('no') ? 1 : 0;
          }
          const slotColIdx = header.findIndex((h) => h.includes('slot'));

          const dayColMap = [];
          rows[0].forEach((hCell, colIdx) => {
            if (colIdx === nameColIdx || colIdx === slotColIdx) return;
            const dayNum = extractDayNumberFromHeader(hCell, periodDays.length);
            if (dayNum) {
              dayColMap.push({ colIdx, dayNum });
            }
          });

          if (dayColMap.length === 0) {
            setCsvError(
              'Kolom tanggal tidak terdeteksi. Gunakan format header tanggal seperti "1 Des", "2", atau "1/12/26".'
            );
            return;
          }

          for (let r = 1; r < rows.length; r++) {
            const row = rows[r];
            const rawName = (row[nameColIdx] || '').trim();
            if (rawName) lastKnownMemberName = rawName;
            const targetName = rawName || lastKnownMemberName;
            if (!targetName) continue;

            const slotVal =
              slotColIdx >= 0 && row[slotColIdx] ? Number(row[slotColIdx]) || 1 : 1;

            dayColMap.forEach(({ colIdx, dayNum }) => {
              const cellText = (row[colIdx] || '').trim();
              if (cellText) {
                matrixUpdates.push({
                  memberName: targetName,
                  slot: slotVal,
                  day: dayNum,
                  text: cellText
                });
              }
            });
          }
        }

        const totalItems = matrixUpdates.length + rangeUpdates.length;
        if (totalItems === 0) {
          setCsvError('Tidak ditemukan jadwal terisi yang cocok dengan anggota & tanggal bulan ini.');
          return;
        }

        setCsvPreview({
          mode: isRangeFormat ? 'Rentang Tanggal' : 'Matriks Harian',
          matrixUpdates,
          rangeUpdates,
          totalItems
        });
      } catch (err) {
        setCsvError('Gagal membaca file CSV. Pastikan format file valid (.csv).');
      }
    };

    reader.readAsText(file);
  };

  const handleApplyCsvImport = () => {
    if (!csvPreview || !onImportCsvSchedule) return;
    onImportCsvSchedule({
      matrixUpdates: csvPreview.matrixUpdates,
      rangeUpdates: csvPreview.rangeUpdates
    });
    setCsvPreview(null);
    setCsvFileName('');
  };

  const handleCreateMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    onAddMember({ name: newMemberName, role: newMemberRole });
    setNewMemberName('');
  };

  const startEditMember = (m) => {
    setEditingMemberId(m.id);
    setEditMemberName(m.name);
    setEditMemberRole(m.role || 'IT Operations');
  };

  const saveEditMember = (mId) => {
    if (!editMemberName.trim()) return;
    onUpdateMember(mId, { name: editMemberName, role: editMemberRole });
    setEditingMemberId(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Input / Simulasi Jadwal Rentang Tanggal
              </h3>
              <p className="text-xs text-slate-500">
                Tambahkan jadwal proyek toko atau shift duty untuk beberapa hari sekaligus ({activePeriodLabel})
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50"
            >
              Reset ke Data Awal
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pilih Anggota Tim
                </label>
                <select
                  value={activeMemberId}
                  onChange={(e) => setMemberId(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {teamData.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.id}. {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor Slot Aktivitas (1–5)
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <option key={s} value={s}>
                      Slot {s} {s === 1 ? '(Utama)' : '(Paralel)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Dari Tanggal ({activePeriodLabel})
                </label>
                <select
                  value={safeStartDay}
                  onChange={(e) => setStartDay(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {periodDays.map((d) => (
                    <option key={d.day} value={d.day}>
                      {d.day} {activePeriodShort} {d.dayFull.slice(0, 3)} ({d.dayFull})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sampai Tanggal ({activePeriodLabel})
                </label>
                <select
                  value={safeEndDay}
                  onChange={(e) => setEndDay(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {periodDays.map((d) => (
                    <option key={d.day} value={d.day}>
                      {d.day} {activePeriodShort} {d.dayFull.slice(0, 3)} ({d.dayFull})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Jenis Aktivitas / Shift
                </label>
                <select
                  value={categoryPrefix}
                  onChange={(e) => setCategoryPrefix(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Opening Store : ">Opening Store (OS) — Ungu Tua</option>
                  <option value="Receiving Store : ">Receiving Store (RS) — Ungu Muda</option>
                  <option value="Relokasi : ">Relokasi / Rejuvinate (RJ)</option>
                  <option value="Closing Store : ">Closing Store (CS) — Abu-Abu</option>
                  <option value="Task : ">Task Khusus (TK) — Hijau</option>
                  <option value="Duty Pagi">Duty Pagi (DP) — Biru Muda</option>
                  <option value="Duty Siang">Duty Siang (DS) — Biru Tua</option>
                  <option value="Duty Chat">Duty Chat (DC) — Kuning</option>
                  <option value="Libur">Libur - Weekend / Hari Besar (LB)</option>
                  <option value="Off">Off - Pengganti Weekend / Hari Besar (OF)</option>
                  <option value="Cuti">Cuti (CT)</option>
                  <option value="Sakit">Sakit (SK)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Toko / Keterangan Proyek
                </label>
                <input
                  type="text"
                  value={detailName}
                  onChange={(e) => setDetailName(e.target.value)}
                  disabled={[
                    'Duty Pagi',
                    'Duty Siang',
                    'Duty Chat',
                    'Libur',
                    'Off',
                    'Cuti'
                  ].includes(categoryPrefix)}
                  placeholder="Misal: Azko Cikarang / Selma Bekasi"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-100 disabled:text-slate-400"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-xs"
              >
                <Plus className="w-4 h-4" />
                Terapkan ke Jadwal {activePeriodLabel}
              </button>
            </div>
          </form>

          <div className="pt-4 mt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Upload className="w-4 h-4 text-indigo-600" />
                  Upload File CSV (Input Jadwal Massal)
                </h4>
                <p className="text-xs text-slate-500">
                  Unggah CSV format matriks tanggal atau kolom (Nama Anggota, Slot, Mulai Tanggal, Sampai Tanggal, Aktivitas)
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsvTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition self-start sm:self-auto"
              >
                <Download className="w-3.5 h-3.5 text-slate-600" />
                Download Template CSV
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label className="flex-1 flex items-center justify-between px-3.5 py-2.5 border border-dashed border-indigo-300 bg-indigo-50/40 hover:bg-indigo-50/80 rounded-lg cursor-pointer transition">
                <span className="text-xs font-medium text-indigo-900 truncate">
                  {csvFileName
                    ? `File dipilih: ${csvFileName}`
                    : 'Pilih file .csv dari komputer Anda...'}
                </span>
                <span className="px-2.5 py-1 rounded bg-indigo-600 text-white text-[11px] font-semibold shrink-0 ml-2">
                  Pilih CSV
                </span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCsvFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {csvError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {csvError}
              </div>
            )}

            {csvPreview && (
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs text-emerald-950">
                    Terdeteksi format <strong>{csvPreview.mode}</strong> dengan{' '}
                    <strong>{csvPreview.totalItems}</strong> jadwal siap diterapkan ke{' '}
                    <strong>{activePeriodLabel}</strong>.
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCsvPreview(null);
                        setCsvFileName('');
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleApplyCsvImport}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Import {csvPreview.totalItems} Jadwal
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-indigo-50/70 rounded-xl border border-indigo-200/80 p-5 space-y-3">
          <div className="flex items-center gap-2 text-indigo-800 font-bold text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Panduan Sinkronisasi & Warna</span>
          </div>
          <ul className="text-xs text-indigo-900/80 space-y-2 leading-relaxed list-disc pl-4">
            <li>
              <strong>Opening & Receiving Store</strong> memakai gradasi ungu (<em>Opening Store</em> ungu lebih pekat, <em>Receiving Store</em> ungu lebih lembut).
            </li>
            <li>
              <strong>Duty Pagi & Duty Siang</strong> memakai gradasi biru (<em>Duty Siang</em> biru lebih gelap), sedangkan <strong>Duty Chat</strong> berwarna kuning.
            </li>
            <li>
              <strong>Task</strong> berwarna hijau dan <strong>Closing Store</strong> berwarna abu-abu.
            </li>
            <li>
              Kelola daftar anggota tim di panel bawah untuk <strong>menambah</strong>, <strong>mengubah nama/role</strong>, atau <strong>menghapus</strong> anggota.
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Kelola Daftar Anggota Tim ({teamData.length} Orang)
            </h3>
            <p className="text-xs text-slate-500">
              Tambah anggota baru, ubah nama/role, atau hapus anggota dari jadwal tim
            </p>
          </div>
        </div>

        <form onSubmit={handleCreateMember} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={newMemberName}
            onChange={(e) => setNewMemberName(e.target.value)}
            placeholder="Nama anggota baru (misal: Rian Pratama)"
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            value={newMemberRole}
            onChange={(e) => setNewMemberRole(e.target.value)}
            placeholder="Role / Divisi (misal: IT Store Deployment)"
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            <Plus className="w-4 h-4" />
            Tambah Anggota Tim
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200 text-slate-600">
                <th className="py-2 px-3 font-semibold w-14">ID</th>
                <th className="py-2 px-3 font-semibold">Nama Anggota</th>
                <th className="py-2 px-3 font-semibold">Role / Posisi</th>
                <th className="py-2 px-3 font-semibold text-right w-40">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teamData.map((m) => {
                const isEditing = editingMemberId === m.id;
                return (
                  <tr key={m.id} className="hover:bg-slate-50/80">
                    <td className="py-2 px-3 font-semibold text-slate-500">{m.id}</td>
                    <td className="py-2 px-3">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editMemberName}
                          onChange={(e) => setEditMemberName(e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border border-indigo-300 rounded-md bg-white"
                        />
                      ) : (
                        <span className="font-semibold text-slate-800">{m.name}</span>
                      )}
                    </td>
                    <td className="py-2 px-3">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editMemberRole}
                          onChange={(e) => setEditMemberRole(e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border border-indigo-300 rounded-md bg-white"
                        />
                      ) : (
                        <span className="text-slate-600">{m.role || 'IT Operations'}</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {isEditing ? (
                          <>
                            <button
                              type="button"
                              onClick={() => saveEditMember(m.id)}
                              className="px-2.5 py-1 rounded bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                            >
                              Simpan
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingMemberId(null)}
                              className="px-2.5 py-1 rounded bg-slate-100 text-slate-600 hover:bg-slate-200"
                            >
                              Batal
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditMember(m)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
                              title="Ubah nama atau role"
                            >
                              <Edit3 className="w-3 h-3" />
                              Ubah
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteMember(m.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 font-medium"
                              title="Hapus anggota"
                            >
                              <Trash2 className="w-3 h-3" />
                              Hapus
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}