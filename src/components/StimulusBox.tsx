import type { SoalStimulus } from '../types/curriculum';
import { SchematicDiagram } from './SchematicDiagram';

interface Props {
  stimulus?: SoalStimulus;
  mode?: 'screen' | 'print';
}

export function StimulusBox({ stimulus, mode = 'screen' }: Props) {
  if (!stimulus) return null;

  if (mode === 'print') {
    if (stimulus.jenis === 'teks' && stimulus.paragraf?.length) {
      return (
        <div
          style={{
            border: '1px solid #000',
            background: '#fafafa',
            padding: '4pt 6pt',
            margin: '3pt 0 4pt 0',
            fontSize: '9.5pt',
          }}
        >
          {stimulus.judul && (
            <div style={{ fontWeight: 'bold', marginBottom: '2pt' }}>
              Bacaan: {stimulus.judul}
            </div>
          )}
          {stimulus.paragraf.map((p, i) => (
            <p key={i} style={{ fontSize: '9.5pt', marginBottom: '2pt', textAlign: 'justify' }}>
              {p}
            </p>
          ))}
        </div>
      );
    }

    if (stimulus.jenis === 'tabel' && stimulus.kolom?.length && stimulus.baris?.length) {
      return (
        <div style={{ margin: '3pt 0 4pt 0' }}>
          {stimulus.judul && (
            <div style={{ fontSize: '9.5pt', fontWeight: 'bold', marginBottom: '2pt' }}>
              Tabel: {stimulus.judul}
            </div>
          )}
          <table style={{ margin: '2pt 0', fontSize: '9pt' }}>
            <thead>
              <tr>
                {stimulus.kolom.map((k, ki) => (
                  <th key={ki}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stimulus.baris.map((r, ri) => (
                <tr key={ri}>
                  {r.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (stimulus.jenis === 'gambar' && (stimulus.gambarFile || stimulus.svgKind)) {
      return (
        <figure style={{ margin: '3pt 0 5pt 0', textAlign: 'center' }}>
          {stimulus.gambarFile ? (
            <img
              src={stimulus.gambarFile}
              alt={stimulus.keterangan || stimulus.judul || 'Ilustrasi soal'}
              style={{
                maxWidth: '52%',
                maxHeight: '38mm',
                objectFit: 'contain',
                margin: '0 auto',
                border: '1px solid #000',
              }}
            />
          ) : (
            <div style={{ maxWidth: '72%', margin: '0 auto' }}>
              <SchematicDiagram kind={stimulus.svgKind} />
            </div>
          )}
          {stimulus.keterangan && (
            <figcaption style={{ fontSize: '8.5pt', fontStyle: 'italic', marginTop: '2pt' }}>
              {stimulus.keterangan}
            </figcaption>
          )}
        </figure>
      );
    }

    return null;
  }

  // Screen mode (active exam & review)
  if (stimulus.jenis === 'teks' && stimulus.paragraf?.length) {
    return (
      <div className="mb-4 border-2 border-stone-300 dark:border-slate-700 bg-amber-50/70 dark:bg-slate-800/70 p-3.5 sm:p-4 space-y-1.5 text-sm text-stone-800 dark:text-slate-100 max-h-72 overflow-y-auto pr-2">
        {stimulus.judul && (
          <p className="text-xs font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300">
            Bacaan: {stimulus.judul}
          </p>
        )}
        {stimulus.paragraf.map((p, i) => (
          <p key={i} className="leading-relaxed">
            {p}
          </p>
        ))}
      </div>
    );
  }

  if (stimulus.jenis === 'tabel' && stimulus.kolom?.length && stimulus.baris?.length) {
    return (
      <div className="mb-4 overflow-x-auto">
        {stimulus.judul && (
          <p className="text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
            Tabel: {stimulus.judul}
          </p>
        )}
        <table className="w-full text-xs sm:text-sm border-collapse border border-stone-400 dark:border-slate-600 bg-white dark:bg-slate-900">
          <thead>
            <tr className="bg-stone-100 dark:bg-slate-800">
              {stimulus.kolom.map((k, i) => (
                <th key={i} className="border border-stone-300 dark:border-slate-700 p-2 text-left font-bold">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stimulus.baris.map((row, ri) => (
              <tr key={ri} className="even:bg-stone-50/70 dark:even:bg-slate-800/40">
                {row.map((cell, ci) => (
                  <td key={ci} className="border border-stone-300 dark:border-slate-700 p-2 align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (stimulus.jenis === 'gambar' && (stimulus.gambarFile || stimulus.svgKind)) {
    return (
      <figure className="mb-4 border-2 border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/60 p-3 text-center">
        {stimulus.gambarFile ? (
          <img
            src={stimulus.gambarFile}
            alt={stimulus.keterangan || stimulus.judul || 'Ilustrasi soal'}
            referrerPolicy="no-referrer"
            className="max-h-52 max-w-md w-full mx-auto object-contain bg-white border border-stone-300"
          />
        ) : (
          <div className="max-w-md mx-auto">
            <SchematicDiagram kind={stimulus.svgKind} />
          </div>
        )}
        {stimulus.keterangan && (
          <figcaption className="text-xs text-stone-600 dark:text-slate-300 mt-2">
            {stimulus.keterangan}
          </figcaption>
        )}
      </figure>
    );
  }

  return null;
}
