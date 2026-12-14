import type { GambarMeta } from '../types/curriculum';

interface Props {
  kind?: GambarMeta['svgKind'];
}

export function SchematicDiagram({ kind }: Props) {
  if (!kind) return null;

  if (kind === 'kubus-balok') {
    return (
      <svg viewBox="0 0 540 210" className="w-full max-w-[540px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Diagram kubus dan balok">
        {/* Kubus */}
        <g transform="translate(55,40)">
          <polygon points="0,40 85,40 85,125 0,125" fill="#fef3c7" stroke="#1c1917" strokeWidth="2.5" />
          <polygon points="0,40 35,10 120,10 85,40" fill="#fde68a" stroke="#1c1917" strokeWidth="2.5" />
          <polygon points="85,40 120,10 120,95 85,125" fill="#fcd34d" stroke="#1c1917" strokeWidth="2.5" />
          <line x1="35" y1="10" x2="35" y2="95" stroke="#57534e" strokeWidth="1.5" strokeDasharray="5,4" />
          <line x1="0" y1="125" x2="35" y2="95" stroke="#57534e" strokeWidth="1.5" strokeDasharray="5,4" />
          <line x1="35" y1="95" x2="120" y2="95" stroke="#57534e" strokeWidth="1.5" strokeDasharray="5,4" />
          <circle cx="85" cy="40" r="4" fill="#dc2626" />
          <text x="60" y="150" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1c1917">KUBUS (s × s × s)</text>
          <text x="42" y="140" textAnchor="middle" fontSize="11" fill="#44403c">s</text>
          <text x="-12" y="86" fontSize="11" fill="#44403c">s</text>
          <text x="108" y="118" fontSize="11" fill="#44403c">s</text>
        </g>
        {/* Balok */}
        <g transform="translate(275,50)">
          <polygon points="0,35 145,35 145,115 0,115" fill="#e0f2fe" stroke="#1c1917" strokeWidth="2.5" />
          <polygon points="0,35 45,5 190,5 145,35" fill="#bae6fd" stroke="#1c1917" strokeWidth="2.5" />
          <polygon points="145,35 190,5 190,85 145,115" fill="#7dd3fc" stroke="#1c1917" strokeWidth="2.5" />
          <line x1="45" y1="5" x2="45" y2="85" stroke="#475569" strokeWidth="1.5" strokeDasharray="5,4" />
          <line x1="0" y1="115" x2="45" y2="85" stroke="#475569" strokeWidth="1.5" strokeDasharray="5,4" />
          <line x1="45" y1="85" x2="190" y2="85" stroke="#475569" strokeWidth="1.5" strokeDasharray="5,4" />
          <text x="72" y="130" textAnchor="middle" fontSize="11" fill="#334155">p (panjang)</text>
          <text x="176" y="108" fontSize="11" fill="#334155">l</text>
          <text x="-14" y="80" fontSize="11" fill="#334155">t</text>
          <text x="95" y="146" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1c1917">BALOK (p × l × t)</text>
        </g>
        <text x="270" y="20" textAnchor="middle" fontSize="11" fill="#57534e">6 Sisi · 12 Rusuk · 8 Titik Sudut (Titik merah = contoh titik sudut)</text>
      </svg>
    );
  }

  if (kind === 'peta-grid') {
    const cols = ['A', 'B', 'C', 'D', 'E'];
    const rows = [5, 4, 3, 2, 1];
    return (
      <svg viewBox="0 0 420 260" className="w-full max-w-[420px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Peta berpetak A sampai E, 1 sampai 5">
        {cols.map((c, ci) => (
          <g key={c}>
            <line x1={70 + ci * 65} y1={25} x2={70 + ci * 65} y2={225} stroke="#94a3b8" strokeWidth="1.5" />
            <text x={70 + ci * 65} y={245} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{c}</text>
          </g>
        ))}
        {rows.map((r, ri) => (
          <g key={r}>
            <line x1={70} y1={25 + ri * 50} x2={330} y2={25 + ri * 50} stroke="#94a3b8" strokeWidth="1.5" />
            <text x={48} y={30 + ri * 50} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{r}</text>
          </g>
        ))}
        {/* Jalur (A,2) -> (D,2) -> (D,5) */}
        <polyline points="70,175 265,175 265,25" fill="none" stroke="#ea580c" strokeWidth="3.5" strokeDasharray="7,4" />
        {/* Sekolah (A,2) */}
        <circle cx={70} cy={175} r="8" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
        <text x={82} y={194} fontSize="11" fontWeight="bold" fill="#0369a1">Sekolah (A,2)</text>
        {/* Candi Pari (D,5) */}
        <circle cx={265} cy={25} r="8" fill="#16a34a" stroke="#0f172a" strokeWidth="2" />
        <text x={277} y={30} fontSize="11" fontWeight="bold" fill="#15803d">Candi Pari (D,5)</text>
        {/* Mata angin */}
        <text x={378} y={48} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">U ↑</text>
        <text x={378} y={66} textAnchor="middle" fontSize="10" fill="#475569">B ← → T</text>
        <text x={378} y={82} textAnchor="middle" fontSize="10" fill="#475569">S ↓</text>
        <text x={200} y={168} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">3 petak kanan</text>
        <text x={305} y={108} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">3 petak atas</text>
      </svg>
    );
  }

  if (kind === 'peluang') {
    const labels = [
      { x: 40, val: '0', text: 'Tidak Mungkin', color: '#dc2626' },
      { x: 155, val: '1/4', text: 'Kurang Mungkin', color: '#ea580c' },
      { x: 270, val: '1/2', text: 'Sama Mungkin', color: '#ca8a04' },
      { x: 385, val: '3/4', text: 'Sangat Mungkin', color: '#16a34a' },
      { x: 500, val: '1', text: 'Pasti', color: '#0284c7' },
    ];
    return (
      <svg viewBox="0 0 540 120" className="w-full max-w-[540px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Garis skala peluang dari 0 sampai 1">
        <defs>
          <linearGradient id="probGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <rect x="40" y="52" width="460" height="12" rx="4" fill="url(#probGrad)" stroke="#1c1917" strokeWidth="1.5" />
        {labels.map((l) => (
          <g key={l.val}>
            <circle cx={l.x} cy="58" r="8" fill={l.color} stroke="#1c1917" strokeWidth="2" />
            <text x={l.x} y="36" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">{l.val}</text>
            <text x={l.x} y="92" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#334155">{l.text}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'tata-surya') {
    const planets = [
      { name: '1. Merkurius', r: 6, x: 96, color: '#9ca3af' },
      { name: '2. Venus', r: 9, x: 145, color: '#fbbf24' },
      { name: '3. Bumi', r: 10, x: 198, color: '#2563eb' },
      { name: '4. Mars', r: 8, x: 248, color: '#dc2626' },
      { name: '5. Jupiter', r: 22, x: 325, color: '#d97706' },
      { name: '6. Saturnus', r: 17, x: 404, color: '#eab308', ring: true },
      { name: '7. Uranus', r: 12, x: 472, color: '#38bdf8' },
      { name: '8. Neptunus', r: 12, x: 530, color: '#1d4ed8' },
    ];
    return (
      <svg viewBox="0 0 580 160" className="w-full max-w-[580px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Urutan 8 planet Tata Surya">
        <circle cx="28" cy="78" r="42" fill="#facc15" stroke="#b45309" strokeWidth="2.5" />
        <text x="26" y="82" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#78350f">Matahari</text>
        {/* Sabuk Asteroid */}
        <line x1="280" y1="22" x2="280" y2="132" stroke="#64748b" strokeWidth="2" strokeDasharray="4,5" />
        <text x="280" y="16" textAnchor="middle" fontSize="9" fill="#475569">Sabuk Asteroid</text>
        {planets.map((p, i) => (
          <g key={p.name}>
            {p.ring && <ellipse cx={p.x} cy={78} rx="28" ry="6" fill="none" stroke="#a16207" strokeWidth="3" transform={`rotate(-18 ${p.x} 78)`} />}
            <circle cx={p.x} cy={78} r={p.r} fill={p.color} stroke="#0f172a" strokeWidth="1.5" />
            <text x={p.x} y={i % 2 === 0 ? 124 : 142} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">{p.name}</text>
          </g>
        ))}
        <text x="172" y="155" textAnchor="middle" fontSize="9" fill="#0369a1">Planet Dalam (Berbatu)</text>
        <text x="428" y="155" textAnchor="middle" fontSize="9" fill="#b45309">Planet Luar (Raksasa Gas/Es)</text>
      </svg>
    );
  }

  if (kind === 'tajwid') {
    const huruf = [
      { latin: 'Ba', arab: 'ب' },
      { latin: 'Jim', arab: 'ج' },
      { latin: 'Dal', arab: 'د' },
      { latin: 'Tha', arab: 'ط' },
      { latin: 'Qaf', arab: 'ق' },
    ];
    return (
      <div className="bg-white border border-stone-300 rounded p-4 text-center text-stone-900">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-800 mb-2">
          5 Huruf Qalqalah (Singkatan: BA - JU - DI - THO - QO)
        </p>
        <div className="grid grid-cols-5 gap-2 max-w-md mx-auto">
          {huruf.map((h) => (
            <div key={h.latin} className="border-2 border-emerald-700 bg-emerald-50 rounded py-2 px-1">
              <div className="text-2xl font-bold leading-tight">{h.arab}</div>
              <div className="text-xs font-bold mt-1">{h.latin}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-600 mt-2">Dibaca memantul jelas apabila berharakat sukun (mati) atau diwaqafkan.</p>
      </div>
    );
  }

  if (kind === 'keseimbangan') {
    return (
      <svg viewBox="0 0 540 150" className="w-full max-w-[540px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Prinsip keseimbangan simetris, asimetris, dan radial">
        {/* Simetris */}
        <g transform="translate(20,15)">
          <rect x="0" y="0" width="150" height="95" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
          <line x1="75" y1="0" x2="75" y2="95" stroke="#94a3b8" strokeDasharray="4,4" />
          <rect x="20" y="25" width="38" height="45" fill="#6366f1" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="92" y="25" width="38" height="45" fill="#6366f1" stroke="#1e1b4b" strokeWidth="2" />
          <text x="75" y="116" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">1. Simetris</text>
        </g>
        {/* Asimetris */}
        <g transform="translate(195,15)">
          <rect x="0" y="0" width="150" height="95" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
          <line x1="75" y1="0" x2="75" y2="95" stroke="#94a3b8" strokeDasharray="4,4" />
          <circle cx="42" cy="48" r="24" fill="#0ea5e9" stroke="#0c4a6e" strokeWidth="2" />
          <circle cx="102" cy="30" r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="122" cy="52" r="11" fill="#10b981" stroke="#064e3b" strokeWidth="1.5" />
          <circle cx="102" cy="70" r="9" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
          <text x="75" y="116" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">2. Asimetris</text>
        </g>
        {/* Radial */}
        <g transform="translate(370,15)">
          <rect x="0" y="0" width="150" height="95" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="75"
              cy="24"
              rx="8"
              ry="16"
              fill="#facc15"
              stroke="#854d0e"
              strokeWidth="1.5"
              transform={`rotate(${deg} 75 48)`}
            />
          ))}
          <circle cx="75" cy="48" r="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <text x="75" y="116" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">3. Radial</text>
        </g>
      </svg>
    );
  }

  if (kind === 'gerhana') {
    return (
      <svg viewBox="0 0 580 230" className="w-full max-w-[580px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Diagram perbandingan Gerhana Matahari dan Gerhana Bulan">
        {/* Gerhana Matahari */}
        <text x="290" y="18" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">1. GERHANA MATAHARI (Matahari — Bulan — Bumi)</text>
        <circle cx="65" cy="58" r="28" fill="#facc15" stroke="#b45309" strokeWidth="2" />
        <text x="65" y="98" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#78350f">Matahari</text>
        <polygon points="245,46 390,56 390,60 245,70" fill="#cbd5e1" opacity="0.85" />
        <polygon points="245,46 390,34 390,82 245,70" fill="#e2e8f0" opacity="0.45" />
        <circle cx="245" cy="58" r="12" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
        <text x="245" y="88" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#334155">Bulan</text>
        <circle cx="405" cy="58" r="24" fill="#2563eb" stroke="#0f172a" strokeWidth="2" />
        <circle cx="386" cy="58" r="5" fill="#0f172a" />
        <text x="405" y="98" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e3a8a">Bumi (Siang → Gelap)</text>
        <text x="322" y="51" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f172a">Umbra</text>
        <text x="322" y="82" textAnchor="middle" fontSize="8.5" fill="#475569">Penumbra</text>

        <line x1="20" y1="112" x2="560" y2="112" stroke="#cbd5e1" strokeDasharray="4,4" />

        {/* Gerhana Bulan */}
        <text x="290" y="130" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">2. GERHANA BULAN (Matahari — Bumi — Bulan)</text>
        <circle cx="65" cy="172" r="28" fill="#facc15" stroke="#b45309" strokeWidth="2" />
        <text x="65" y="213" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#78350f">Matahari</text>
        <polygon points="245,148 415,163 415,181 245,196" fill="#94a3b8" opacity="0.7" />
        <polygon points="245,148 415,136 415,208 245,196" fill="#cbd5e1" opacity="0.4" />
        <circle cx="245" cy="172" r="24" fill="#2563eb" stroke="#0f172a" strokeWidth="2" />
        <text x="245" y="213" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e3a8a">Bumi</text>
        <circle cx="400" cy="172" r="11" fill="#7f1d1d" stroke="#1e293b" strokeWidth="1.5" />
        <text x="400" y="213" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#7f1d1d">Bulan Purnama (Terhalang)</text>
        <text x="325" y="168" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f172a">Umbra Bumi</text>
      </svg>
    );
  }

  if (kind === 'tampak-spasial') {
    return (
      <svg viewBox="0 0 560 175" className="w-full max-w-[560px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Visualisasi spasial susunan 4 kubus tampak depan, atas, dan samping">
        <text x="280" y="18" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">Visualisasi 2D Susunan 4 Kubus Satuan (3 Alas + 1 di Atas Kiri)</text>
        {/* Tampak Depan */}
        <g transform="translate(35,38)">
          <rect x="0" y="40" width="35" height="35" fill="#fbbf24" stroke="#1c1917" strokeWidth="2" />
          <rect x="0" y="5" width="35" height="35" fill="#f59e0b" stroke="#1c1917" strokeWidth="2" />
          <rect x="35" y="40" width="35" height="35" fill="#fbbf24" stroke="#1c1917" strokeWidth="2" />
          <rect x="70" y="40" width="35" height="35" fill="#fbbf24" stroke="#1c1917" strokeWidth="2" />
          <text x="52" y="102" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">Tampak Depan</text>
          <text x="52" y="116" textAnchor="middle" fontSize="9" fill="#475569">Kiri 2 tumpuk, kanan 1</text>
        </g>
        {/* Tampak Atas */}
        <g transform="translate(215,38)">
          <rect x="0" y="25" width="35" height="35" fill="#38bdf8" stroke="#1c1917" strokeWidth="2" />
          <rect x="35" y="25" width="35" height="35" fill="#7dd3fc" stroke="#1c1917" strokeWidth="2" />
          <rect x="70" y="25" width="35" height="35" fill="#7dd3fc" stroke="#1c1917" strokeWidth="2" />
          <text x="17.5" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">2</text>
          <text x="52.5" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">1</text>
          <text x="87.5" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">1</text>
          <text x="52" y="102" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">Tampak Atas</text>
          <text x="52" y="116" textAnchor="middle" fontSize="9" fill="#475569">1 baris × 3 petak (angka=tinggi)</text>
        </g>
        {/* Tampak Samping Kanan */}
        <g transform="translate(415,38)">
          <rect x="20" y="40" width="35" height="35" fill="#a7f3d0" stroke="#1c1917" strokeWidth="2" />
          <rect x="20" y="5" width="35" height="35" fill="#34d399" stroke="#1c1917" strokeWidth="2" />
          <text x="37" y="102" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">Tampak Samping</text>
          <text x="37" y="116" textAnchor="middle" fontSize="9" fill="#475569">Terlihat tinggi maks 2</text>
        </g>
      </svg>
    );
  }

  if (kind === 'aksara-jawa') {
    const rows = [
      ['ha (ꦲ)', 'na (ꦤ)', 'ca (ꦕ)', 'ra (ꦫ)', 'ka (ꦏ)'],
      ['da (ꦢ)', 'ta (ꦠ)', 'sa (ꦱ)', 'wa (ꦮ)', 'la (ꦭ)'],
      ['pa (ꦥ)', 'dha (ꦝ)', 'ja (ꦗ)', 'ya (ꦪ)', 'nya (ꦚ)'],
      ['ma (ꦩ)', 'ga (ꦒ)', 'ba (ꦧ)', 'tha (ꦛ)', 'nga (ꦔ)'],
    ];
    return (
      <div className="bg-white border border-stone-300 rounded p-3 text-stone-900">
        <p className="text-xs font-bold text-center text-amber-900 mb-2">
          20 Aksara Jawa Nglegena (Dentawyanjana) &amp; Sandhangan
        </p>
        <div className="space-y-1.5 max-w-lg mx-auto">
          {rows.map((row, ri) => (
            <div key={ri} className="grid grid-cols-5 gap-1.5 text-center">
              {row.map((cell) => (
                <div key={cell} className="border border-amber-700 bg-amber-50 rounded py-1.5 px-1 text-xs font-bold">
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="text-[11px] text-center text-stone-700 mt-2.5 space-y-1">
          <p><strong>Sandhangan Swara:</strong> Wulu (i) · Suku (u) · Pepet (ê) · Taling (é/è) · Taling Tarung (o)</p>
          <p><strong>Sandhangan Panyigeg Wanda (Konsonan Akhir):</strong> Wignyan (-h, ꦃ) · Layar (-r, ꦂ) · Cecak (-ng, ꦁ) · Pangkon (pemati vokal, ꧀)</p>
        </div>
      </div>
    );
  }

  if (kind === 'kalimat-future') {
    return (
      <div className="bg-white border border-stone-300 rounded p-4 text-stone-900">
        <p className="text-xs font-bold text-center text-blue-900 mb-3">
          Pola Simple Future Tense (Will + Verb 1)
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="border-2 border-blue-700 bg-blue-50 px-3 py-2 rounded">Subject (I/You/We/They/He/She)</span>
          <span>+</span>
          <span className="border-2 border-emerald-700 bg-emerald-50 px-3 py-2 rounded">will / will not (won&apos;t)</span>
          <span>+</span>
          <span className="border-2 border-amber-700 bg-amber-50 px-3 py-2 rounded">Verb 1 (go, study, play)</span>
          <span>+</span>
          <span className="border-2 border-stone-600 bg-stone-100 px-3 py-2 rounded">Time (tomorrow / next week)</span>
        </div>
      </div>
    );
  }

  if (kind === 'notasi-musik') {
    const notes = [
      { angka: '1', sol: 'Do', y: 92 },
      { angka: '2', sol: 'Re', y: 84 },
      { angka: '3', sol: 'Mi', y: 76 },
      { angka: '4', sol: 'Fa', y: 68 },
      { angka: '5', sol: 'Sol', y: 60 },
      { angka: '6', sol: 'La', y: 52 },
      { angka: '7', sol: 'Si', y: 44 },
      { angka: '1̇', sol: 'Do\'', y: 36 },
    ];
    return (
      <svg viewBox="0 0 560 145" className="w-full max-w-[560px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Tangga nada diatonis mayor not angka dan not balok">
        <text x="280" y="18" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">Tangga Nada Diatonis C Mayor (Not Angka &amp; Posisi Nada)</text>
        {[40, 56, 72, 88, 104].map((ly) => (
          <line key={ly} x1="40" y1={ly} x2="520" y2={ly} stroke="#cbd5e1" strokeWidth="1.2" />
        ))}
        {notes.map((n, idx) => {
          const x = 80 + idx * 58;
          return (
            <g key={n.sol}>
              <ellipse cx={x} cy={n.y} rx="9" ry="6.5" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="1.5" />
              <line x1={x + 8} y1={n.y} x2={x + 8} y2={n.y - 24} stroke="#1e1b4b" strokeWidth="1.8" />
              <text x={x} y="122" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">{n.angka} ({n.sol})</text>
            </g>
          );
        })}
        <text x="280" y="139" textAnchor="middle" fontSize="9.5" fill="#475569">Interval nada diatonis mayor: 1 - 1 - 1/2 - 1 - 1 - 1 - 1/2</text>
      </svg>
    );
  }

  if (kind === 'pola-lantai') {
    return (
      <svg viewBox="0 0 560 155" className="w-full max-w-[560px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Empat pola lantai utama dalam seni tari Nusantara">
        <text x="280" y="18" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">Empat Bentuk Pola Lantai Dasar Seni Tari Nusantara</text>
        {/* Horizontal */}
        <g transform="translate(18,32)">
          <rect x="0" y="0" width="118" height="86" fill="#fffbeb" stroke="#78350f" strokeWidth="1.5" />
          {[22, 46, 70, 94].map((cx) => <circle key={cx} cx={cx} cy="43" r="7" fill="#d97706" stroke="#1c1917" strokeWidth="1.5" />)}
          <text x="59" y="106" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">1. Lurus Horizontal</text>
        </g>
        {/* Diagonal */}
        <g transform="translate(152,32)">
          <rect x="0" y="0" width="118" height="86" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={24 + i * 23} cy={68 - i * 16} r="7" fill="#0284c7" stroke="#1c1917" strokeWidth="1.5" />)}
          <text x="59" y="106" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">2. Diagonal</text>
        </g>
        {/* Zig-zag */}
        <g transform="translate(286,32)">
          <rect x="0" y="0" width="118" height="86" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.5" />
          <polyline points="20,62 46,24 72,62 98,24" fill="none" stroke="#86efac" strokeWidth="2.5" />
          {[[20,62],[46,24],[72,62],[98,24]].map(([cx,cy], i) => <circle key={i} cx={cx} cy={cy} r="7" fill="#16a34a" stroke="#1c1917" strokeWidth="1.5" />)}
          <text x="59" y="106" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">3. Zig-Zag</text>
        </g>
        {/* Melingkar */}
        <g transform="translate(420,32)">
          <rect x="0" y="0" width="118" height="86" fill="#fdf2f8" stroke="#be185d" strokeWidth="1.5" />
          <circle cx="59" cy="43" r="24" fill="none" stroke="#fbcfe8" strokeWidth="2" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={59 + 24 * Math.cos(rad)} cy={43 + 24 * Math.sin(rad)} r="6" fill="#db2777" stroke="#1c1917" strokeWidth="1.5" />;
          })}
          <text x="59" y="106" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">4. Melingkar</text>
        </g>
      </svg>
    );
  }

  if (kind === 'algoritma-blok') {
    return (
      <div className="bg-white border border-stone-300 rounded p-4 text-stone-900">
        <p className="text-xs font-bold text-center text-sky-900 mb-3">
          Alur Berpikir Komputasional &amp; Algoritma Blok Sederhana
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="border-2 border-emerald-700 bg-emerald-50 px-3 py-2 rounded">1. Mulai (Input)</span>
          <span>→</span>
          <span className="border-2 border-amber-700 bg-amber-50 px-3 py-2 rounded">2. Kondisi (Jika / Maka)</span>
          <span>→</span>
          <span className="border-2 border-indigo-700 bg-indigo-50 px-3 py-2 rounded">3. Pengulangan (Loop)</span>
          <span>→</span>
          <span className="border-2 border-sky-700 bg-sky-50 px-3 py-2 rounded">4. Hasil (Output)</span>
        </div>
      </div>
    );
  }

  if (kind === 'rangkaian-listrik') {
    return (
      <svg viewBox="0 0 560 175" className="w-full max-w-[520px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Perbandingan rangkaian listrik seri dan paralel">
        <text x="280" y="18" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">Perbandingan Rangkaian Listrik Seri &amp; Paralel</text>
        {/* Seri */}
        <g transform="translate(20,30)">
          <rect x="0" y="0" width="245" height="128" fill="#fffbeb" stroke="#92400e" strokeWidth="1.5" />
          <rect x="30" y="34" width="185" height="58" fill="none" stroke="#1c1917" strokeWidth="2.2" />
          <rect x="106" y="82" width="32" height="18" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
          <text x="122" y="94" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">Baterai</text>
          <circle cx="80" cy="34" r="11" fill="#fef08a" stroke="#a16207" strokeWidth="2" />
          <text x="80" y="37" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#713f12">L1</text>
          <circle cx="165" cy="34" r="11" fill="#fef08a" stroke="#a16207" strokeWidth="2" />
          <text x="165" y="37" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#713f12">L2</text>
          <text x="122" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">1. Seri (1 jalur · L1 padam → L2 padam)</text>
        </g>
        {/* Paralel */}
        <g transform="translate(290,30)">
          <rect x="0" y="0" width="250" height="128" fill="#f0fdf4" stroke="#166534" strokeWidth="1.5" />
          <rect x="35" y="24" width="180" height="70" fill="none" stroke="#1c1917" strokeWidth="2.2" />
          <line x1="35" y1="58" x2="215" y2="58" stroke="#1c1917" strokeWidth="2.2" />
          <rect x="108" y="84" width="34" height="18" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
          <text x="125" y="96" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">Baterai</text>
          <circle cx="125" cy="24" r="10.5" fill="#fef08a" stroke="#15803d" strokeWidth="2" />
          <text x="125" y="27.5" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#14532d">L1</text>
          <circle cx="125" cy="58" r="10.5" fill="#fef08a" stroke="#15803d" strokeWidth="2" />
          <text x="125" y="61.5" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#14532d">L2</text>
          <text x="125" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#166534">2. Paralel (bercabang · menyala sama terang)</text>
        </g>
      </svg>
    );
  }

  if (kind === 'simetri-data') {
    return (
      <svg viewBox="0 0 560 165" className="w-full max-w-[520px] mx-auto bg-white rounded border border-stone-300" role="img" aria-label="Bangun ruang tabung kerucut dan ringkasan mean median modus">
        <text x="280" y="18" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">Bangun Ruang Lengkung (Tabung &amp; Kerucut) &amp; Ukuran Pemusatan Data</text>
        {/* Tabung */}
        <g transform="translate(30,32)">
          <ellipse cx="45" cy="22" rx="28" ry="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
          <line x1="17" y1="22" x2="17" y2="85" stroke="#0369a1" strokeWidth="2" />
          <line x1="73" y1="22" x2="73" y2="85" stroke="#0369a1" strokeWidth="2" />
          <ellipse cx="45" cy="85" rx="28" ry="10" fill="#7dd3fc" stroke="#0369a1" strokeWidth="2" />
          <text x="45" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">Tabung (3 sisi)</text>
        </g>
        {/* Kerucut */}
        <g transform="translate(150,32)">
          <polygon points="45,12 17,85 73,85" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <ellipse cx="45" cy="85" rx="28" ry="9" fill="#fcd34d" stroke="#b45309" strokeWidth="2" />
          <text x="45" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">Kerucut (2 sisi)</text>
        </g>
        {/* Mean Median Modus Box */}
        <g transform="translate(275,34)">
          <rect x="0" y="0" width="265" height="106" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
          <text x="14" y="24" fontSize="11" fontWeight="bold" fill="#0f172a">• Mean (Rata-rata) = Jumlah Data ÷ Banyak Data</text>
          <text x="14" y="48" fontSize="11" fontWeight="bold" fill="#0369a1">• Median = Nilai Tengah (data harus diurutkan!)</text>
          <text x="14" y="72" fontSize="11" fontWeight="bold" fill="#15803d">• Modus = Data Paling Sering Muncul</text>
          <text x="14" y="94" fontSize="9.5" fill="#475569">Contoh [6, 7, 7, 8, 9]: Modus = 7, Median = 7, Mean = 7,4</text>
        </g>
      </svg>
    );
  }

  // kebugaran default
  return (
    <div className="bg-white border border-stone-300 rounded p-4 text-stone-900">
      <p className="text-xs font-bold text-center text-emerald-900 mb-3">
        Alur Aman Aktivitas Jasmani &amp; Senam Irama
      </p>
      <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto text-center text-xs">
        <div className="border-2 border-amber-600 bg-amber-50 rounded p-2">
          <div className="font-bold">1. Pemanasan</div>
          <div className="text-[11px] text-stone-600 mt-0.5">5–10 menit · Cegah cedera</div>
        </div>
        <div className="border-2 border-emerald-700 bg-emerald-50 rounded p-2">
          <div className="font-bold">2. Gerakan Inti</div>
          <div className="text-[11px] text-stone-600 mt-0.5">Langkah, ayunan, latihan</div>
        </div>
        <div className="border-2 border-sky-700 bg-sky-50 rounded p-2">
          <div className="font-bold">3. Pendinginan</div>
          <div className="text-[11px] text-stone-600 mt-0.5">Turunkan denyut nadi</div>
        </div>
      </div>
    </div>
  );
}
