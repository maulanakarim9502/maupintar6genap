import type { BabData, MapelData, SoalPGPublic, SubBabData } from '../types/curriculum';
import { MAPEL_AKIDAH_AKHLAK } from './subjects/akidahAkhlak';
import { MAPEL_BAHASA_ARAB } from './subjects/bahasaArab';
import { MAPEL_BAHASA_INDONESIA } from './subjects/bahasaIndonesia';
import { MAPEL_BAHASA_INGGRIS } from './subjects/bahasaInggris';
import { MAPEL_BAHASA_JAWA } from './subjects/bahasaJawa';
import { MAPEL_BTQ } from './subjects/btq';
import { MAPEL_FIKIH } from './subjects/fikih';
import { MAPEL_INFORMATIKA } from './subjects/informatika';
import { MAPEL_IPAS } from './subjects/ipas';
import { MAPEL_MATEMATIKA } from './subjects/matematika';
import { MAPEL_PAI } from './subjects/pai';
import { MAPEL_PA_BUDDHA } from './subjects/pendidikanAgamaBuddha';
import { MAPEL_PA_HINDU } from './subjects/pendidikanAgamaHindu';
import { MAPEL_PA_KATOLIK } from './subjects/pendidikanAgamaKatolik';
import { MAPEL_PA_KONGHUCU } from './subjects/pendidikanAgamaKonghucu';
import { MAPEL_PA_KRISTEN } from './subjects/pendidikanAgamaKristen';
import { MAPEL_PANCASILA } from './subjects/pancasila';
import { MAPEL_PJOK } from './subjects/pjok';
import { MAPEL_PLH } from './subjects/plh';
import { MAPEL_QURAN_HADIS } from './subjects/quranHadis';
import { MAPEL_SENI_BUDAYA } from './subjects/seniBudaya';
import { MAPEL_SENI_MUSIK } from './subjects/seniMusik';
import { MAPEL_SENI_TARI } from './subjects/seniTari';
import { MAPEL_SENI_TEATER } from './subjects/seniTeater';
import { MAPEL_SKI } from './subjects/ski';

export const ALL_MAPEL: MapelData[] = [
  // Mata Pelajaran Umum SD / MI (6)
  MAPEL_PANCASILA,
  MAPEL_BAHASA_INDONESIA,
  MAPEL_MATEMATIKA,
  MAPEL_IPAS,
  MAPEL_PJOK,
  MAPEL_BAHASA_INGGRIS,
  // Pendidikan Agama & Budi Pekerti — 6 Agama Resmi Indonesia (6)
  MAPEL_PAI,
  MAPEL_PA_KRISTEN,
  MAPEL_PA_KATOLIK,
  MAPEL_PA_HINDU,
  MAPEL_PA_BUDDHA,
  MAPEL_PA_KONGHUCU,
  // Seni Budaya — 4 Cabang Seni Kurikulum Merdeka (4)
  MAPEL_SENI_BUDAYA,
  MAPEL_SENI_MUSIK,
  MAPEL_SENI_TARI,
  MAPEL_SENI_TEATER,
  // Mata Pelajaran Rumpun Madrasah Ibtidaiyah (MI) / SDIT Kemenag (5)
  MAPEL_QURAN_HADIS,
  MAPEL_AKIDAH_AKHLAK,
  MAPEL_FIKIH,
  MAPEL_SKI,
  MAPEL_BAHASA_ARAB,
  // Muatan Lokal & Mata Pelajaran Pilihan Sekolah (4)
  MAPEL_BAHASA_JAWA,
  MAPEL_BTQ,
  MAPEL_INFORMATIKA,
  MAPEL_PLH,
];

export function getMapelById(id: string): MapelData | undefined {
  return ALL_MAPEL.find((m) => m.id === id);
}

export function getBabById(mapelId: string, babId: string): BabData | undefined {
  return getMapelById(mapelId)?.bab.find((b) => b.id === babId);
}

export function getAllSubBab(): SubBabData[] {
  const out: SubBabData[] = [];
  for (const m of ALL_MAPEL) {
    for (const b of m.bab) {
      for (const s of b.subBab) {
        out.push(s);
      }
    }
  }
  return out;
}

export function getSubBabById(subBabId: string): SubBabData | undefined {
  for (const m of ALL_MAPEL) {
    for (const b of m.bab) {
      const found = b.subBab.find((s) => s.id === subBabId);
      if (found) return found;
    }
  }
  return undefined;
}

/** Strip answer keys and explanations before sending to active exam view */
export function toPublicPG(subBab: SubBabData): SoalPGPublic[] {
  return subBab.pilgan.map((q) => ({
    id: q.id,
    indikator: q.indikator,
    soal: q.soal,
    stimulus: q.stimulus,
    pilihan: q.pilihan,
    level: q.level,
    hots: q.hots,
  }));
}

export interface SearchHit {
  type: 'subbab' | 'kosakata' | 'hafalan';
  mapelId: string;
  mapelNama: string;
  babId: string;
  babNo: number;
  subBabId: string;
  title: string;
  snippet: string;
}

export function searchCurriculum(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hits: SearchHit[] = [];
  for (const m of ALL_MAPEL) {
    for (const b of m.bab) {
      for (const s of b.subBab) {
        if (
          s.subBabJudul.toLowerCase().includes(q) ||
          b.judul.toLowerCase().includes(q) ||
          s.pengertian.istilahUtama.toLowerCase().includes(q) ||
          s.pengertian.definisi.toLowerCase().includes(q)
        ) {
          hits.push({
            type: 'subbab',
            mapelId: m.id,
            mapelNama: m.singkatan,
            babId: b.id,
            babNo: b.babNo,
            subBabId: s.id,
            title: `${s.babJudul} — ${s.subBabJudul}`,
            snippet: s.pengertian.definisi,
          });
        }
        for (const k of s.kosakata) {
          if (k.istilah.toLowerCase().includes(q) || k.arti.toLowerCase().includes(q)) {
            hits.push({
              type: 'kosakata',
              mapelId: m.id,
              mapelNama: m.singkatan,
              babId: b.id,
              babNo: b.babNo,
              subBabId: s.id,
              title: `Kosakata: ${k.istilah}`,
              snippet: k.arti,
            });
          }
        }
        for (const h of s.hafalkan) {
          if (h.judul.toLowerCase().includes(q) || h.isi.toLowerCase().includes(q)) {
            hits.push({
              type: 'hafalan',
              mapelId: m.id,
              mapelNama: m.singkatan,
              babId: b.id,
              babNo: b.babNo,
              subBabId: s.id,
              title: `Hafalan: ${h.judul}`,
              snippet: h.isi,
            });
          }
        }
      }
    }
  }
  return hits.slice(0, 24);
}

export function getCurriculumStats() {
  let totalBab = 0;
  let totalSubBab = 0;
  let totalPG = 0;
  let totalUraian = 0;
  let totalGambar = 0;
  for (const m of ALL_MAPEL) {
    totalBab += m.bab.length;
    for (const b of m.bab) {
      totalSubBab += b.subBab.length;
      for (const s of b.subBab) {
        totalPG += s.pilgan.length;
        totalUraian += s.uraian.length;
        totalGambar += s.gambar.length;
      }
    }
  }
  return {
    totalMapel: ALL_MAPEL.length,
    totalBab,
    totalSubBab,
    totalPG,
    totalUraian,
    totalGambar,
  };
}
