import type { BabData, MapelData, SoalPGPublic, SubBabData } from '../types/curriculum';
import { MAPEL_BAHASA_INDONESIA } from './subjects/bahasaIndonesia';
import { MAPEL_BAHASA_INGGRIS } from './subjects/bahasaInggris';
import { MAPEL_BAHASA_JAWA } from './subjects/bahasaJawa';
import { MAPEL_IPAS } from './subjects/ipas';
import { MAPEL_MATEMATIKA } from './subjects/matematika';
import { MAPEL_PAI } from './subjects/pai';
import { MAPEL_PANCASILA } from './subjects/pancasila';
import { MAPEL_PJOK } from './subjects/pjok';
import { MAPEL_SENI_BUDAYA } from './subjects/seniBudaya';

export const ALL_MAPEL: MapelData[] = [
  MAPEL_PAI,
  MAPEL_PANCASILA,
  MAPEL_BAHASA_INDONESIA,
  MAPEL_MATEMATIKA,
  MAPEL_IPAS,
  MAPEL_PJOK,
  MAPEL_SENI_BUDAYA,
  MAPEL_BAHASA_INGGRIS,
  MAPEL_BAHASA_JAWA,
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
    pilihan: q.pilihan,
    level: q.level,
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
