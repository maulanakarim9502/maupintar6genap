import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PAH: SumberMeta = {
  jenis: 'buku',
  judul: 'Pendidikan Agama Hindu dan Budi Pekerti untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2022,
  halaman: 'Bab 4–5 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_PA_HINDU: MapelData = {
  id: 'pah',
  nama: 'Pendidikan Agama Hindu & Budi Pekerti',
  singkatan: 'PA Hindu',
  kategori: 'agama',
  jenisSekolah: 'SD Negeri / SD Hindu',
  agama: 'Hindu',
  warnaBlok: '#c2410c',
  warnaAksen: '#f97316',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI PA Hindu Kelas VI Semester Genap: Panca Yajna, Tri Hita Karana (keharmonisan dengan Tuhan, sesama, dan alam), serta peninggalan sejarah Hindu Nusantara/Jawa Timur.',
  bukuUtama: BUKU_PAH,
  cpUtama: 'Memahami ajaran Panca Yajna, menerapkan konsep Tri Hita Karana dalam kehidupan bermasyarakat, serta mengenal warisan budaya dan peninggalan sejarah Hindu di Indonesia.',
  bab: [
    {
      id: 'pah-b4',
      mapelId: 'pah',
      babNo: 4,
      judul: 'Panca Yajna dan Penerapan Tri Hita Karana',
      ringkasan: 'Memahami lima persembahan suci yang tulus (Panca Yajna) serta tiga penyebab kebahagiaan melalui keharmonisan hidup (Tri Hita Karana).',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Hindu Kelas VI Kemendikbudristek & CP Fase C.',
      halamanBuku: 'Bab 4 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pah-b4-s1',
          mapelId: 'pah',
          mapelNama: 'Pendidikan Agama Hindu & Budi Pekerti',
          babNo: 4,
          babJudul: 'Panca Yajna dan Penerapan Tri Hita Karana',
          subBabNo: 1,
          subBabJudul: 'Lima Yajna Suci & Tiga Hubungan Harmonis (Tri Hita Karana)',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_PAH, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Menjelaskan pembagian Panca Yajna dan mempraktikkan Tri Hita Karana di rumah, sekolah, serta masyarakat.'],
          atp: [
            'Menyebutkan 5 bagian Panca Yajna (Dewa, Rsi, Pitra, Manusa, Bhuta Yajna) beserta contohnya.',
            'Menjelaskan 3 unsur Tri Hita Karana (Parahyangan, Pawongan, Palemahan).',
          ],
          pengantarSuara: 'Om Swastyastu teman-teman! Mari kita pelajari Panca Yajna dan Tri Hita Karana agar hidup kita senantiasa harmonis bersama Tuhan, sesama, dan alam!',
          pemantik: [
            'Mengapa memberi sedekah dengan tulus tanpa pamrih disebut Yajna?',
            'Apa tiga hubungan harmonis yang diajarkan dalam Tri Hita Karana?',
          ],
          pengertian: {
            istilahUtama: 'Panca Yajna & Tri Hita Karana',
            definisi: 'Panca Yajna adalah lima jenis persembahan suci yang dilakukan dengan tulus ikhlas (Dewa, Rsi, Pitra, Manusa, Bhuta Yajna), sedangkan Tri Hita Karana adalah tiga penyebab kebahagiaan melalui hubungan harmonis dengan Sang Hyang Widhi Wasa, sesama manusia, dan alam.',
            penekanan: 'Keseimbangan Parahyangan (Tuhan), Pawongan (manusia), dan Palemahan (lingkungan) menciptakan hidup yang damai.',
          },
          artikel: {
            judul: 'Artikel SIBER: Harmoni Tri Hita Karana dari Pura Hingga Halaman Sekolah',
            isi: [
              'Kata "Tri Hita Karana" berasal dari bahasa Sanskerta: Tri (tiga), Hita (sejahtera/bahagia), dan Karana (penyebab). Artinya, kebahagiaan sejati bukan didapat dari hidup egois, melainkan dari hubungan yang seimbang di tiga arah.',
              'Pertama, Parahyangan: berbakti dan berdoa (Tri Sandhya) dengan tulus kepada Ida Sang Hyang Widhi Wasa. Kedua, Pawongan: berbuat baik, jujur, dan bertoleransi dengan sesama manusia (termasuk kepada teman berbeda agama di sekolah). Ketiga, Palemahan: menyayangi hewan dan merawat pohon serta kebersihan sungai.',
            ],
            pesanInti: 'Kesejahteraan hidup tercapai bila kita menjaga hubungan baik dengan Tuhan, manusia, dan alam semesta.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Menghormati orang tua & leluhur (Pitra Yajna)', uraian: 'Membantu orang tua di rumah dengan sopan dan mendoakan keselamatan keluarga.' },
            { konteks: 'Sekolah', judul: 'Menghormati guru (Rsi Yajna) & rukun (Pawongan)', uraian: 'Mendengarkan nasihat guru dengan tekun dan saling tolong dengan seluruh teman sekelas.' },
            { konteks: 'Lingkungan', judul: 'Merawat taman dan hewan (Bhuta Yajna / Palemahan)', uraian: 'Menjaga kebersihan halaman, menyiram tanaman, dan tidak menyiksa binatang.' },
          ],
          kosakata: [
            { istilah: 'Yajna', arti: 'Korban suci atau persembahan tulus ikhlas tanpa pamrih.', contohKalimat: 'Menolong teman yang terjatuh dengan tulus merupakan wujud Yajna.' },
            { istilah: 'Parahyangan', arti: 'Hubungan harmonis antara manusia dengan Ida Sang Hyang Widhi Wasa (Tuhan).', contohKalimat: 'Melaksanakan Puja Tri Sandhya mewujudkan unsur Parahyangan.' },
            { istilah: 'Pawongan', arti: 'Hubungan harmonis antar sesama manusia (keluarga, teman, masyarakat).', contohKalimat: 'Gotong royong membersihkan lingkungan kampung mencerminkan Pawongan.' },
            { istilah: 'Palemahan', arti: 'Hubungan harmonis antara manusia dengan lingkungan alam dan makhluk lain.', contohKalimat: 'Menanam pohon di sekitar sekolah menjaga keseimbangan Palemahan.' },
            { istilah: 'Rsi Yajna', arti: 'Persembahan tulus berupa rasa hormat kepada para pendeta dan guru.', contohKalimat: 'Belajar rajin dan santun kepada guru adalah bentuk Rsi Yajna bagi siswa.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Lima Bagian Panca Yajna',
              paragraf: [
                'Kelima Yajna dilaksanakan secara seimbang: Dewa Yajna (kepada Tuhan), Rsi Yajna (kepada orang suci/guru), Pitra Yajna (kepada orang tua/leluhur), Manusa Yajna (untuk kesejahteraan manusia), dan Bhuta Yajna (menjaga keharmonisan alam serta makhluk tingkat bawah).',
              ],
            },
          ],
          tabel: {
            judul: 'Lima Jenis Panca Yajna dan Penerapannya bagi Siswa',
            kolom: ['Jenis Yajna', 'Ditujukan Kepada', 'Contoh Sederhana Anak Kelas 6'],
            baris: [
              ['Dewa Yajna', 'Ida Sang Hyang Widhi Wasa', 'Rajin bersembahyang / Tri Sandhya dengan tulus'],
              ['Rsi Yajna', 'Para orang suci dan guru', 'Hormat, patuh, dan rajin belajar bersama guru'],
              ['Pitra Yajna', 'Orang tua dan leluhur', 'Berbakti, jujur, dan membantu ayah-ibu di rumah'],
              ['Manusa Yajna', 'Sesama manusia', 'Menghibur teman yang sedih dan berbagi makanan'],
              ['Bhuta Yajna', 'Alam semesta dan makhluk lain', 'Merawat tanaman, membuang sampah pada tempatnya'],
            ],
          },
          hafalkan: [
            { judul: 'Pengertian Panca Yajna', isi: 'Lima persembahan suci yang tulus ikhlas (Dewa, Rsi, Pitra, Manusa, Bhuta).' },
            { judul: 'Tiga Unsur Tri Hita Karana', isi: 'Parahyangan (Tuhan), Pawongan (sesama manusia), Palemahan (lingkungan alam).' },
            { judul: 'Wujud Rsi Yajna Siswa', isi: 'Menghormati guru dan tekun menuntut ilmu.' },
            { judul: 'Wujud Palemahan', isi: 'Menjaga kelestarian air, tanah, tumbuhan, dan hewan.' },
            { judul: 'Kunci Utama Yajna', isi: 'Dilakukan dengan tulus ikhlas, hati bersih, dan tanpa pamer.' },
          ],
          latihanBerpikir: [
            'Mengapa kerja bakti membersihkan kelas bersama teman termasuk perpaduan antara Pawongan dan Palemahan?',
            'Berikan masing-masing 1 contoh nyata Dewa Yajna, Pitra Yajna, dan Bhuta Yajna!',
          ],
          tahukahKamu: 'Konsep Tri Hita Karana dari ajaran Hindu sangat terkenal di seluruh dunia hingga diakui oleh UNESCO sebagai dasar sistem irigasi Subak tradisional!',
          persiapanSMP: 'Memahami etika Tri Hita Karana dan Panca Yajna membekalimu menjadi pelajar Pancasila yang berakhlak mulia dan peduli lingkungan.',
          rangkuman: [
            'Panca Yajna meliputi Dewa, Rsi, Pitra, Manusa, dan Bhuta Yajna.',
            'Tri Hita Karana mengajarkan keharmonisan dengan Tuhan (Parahyangan), sesama manusia (Pawongan), dan alam (Palemahan).',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Ilustrasi penerapan Pawongan dan Palemahan melalui kerja bakti dan merawat pohon bersama. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Siswa menanam pohon dan membersihkan lingkungan bersama',
              prompt: 'Flat vector Indonesian students planting trees together',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Dalam ajaran Tri Hita Karana, menjaga kerukunan antarumat beragama dan menghormati teman di sekolah termasuk unsur ....',
              benar: 'Pawongan',
              salah: ['Parahyangan', 'Palemahan', 'Pitra Yajna'],
              pembahasan: 'Pawongan adalah hubungan harmonis antar sesama manusia (wong = orang/manusia).',
              level: 'mudah',
            },
            {
              soal: 'Menghormati Bapak dan Ibu Guru serta mempelajari ilmu pengetahuan dengan tekun merupakan wujud pengamalan ....',
              benar: 'Rsi Yajna',
              salah: ['Bhuta Yajna', 'Dewa Yajna', 'Palemahan'],
              pembahasan: 'Guru dan orang suci pembimbing ilmu dihormati melalui Rsi Yajna.',
              level: 'sedang',
            },
            {
              soal: 'Kegiatan menanam bunga dan menjaga saluran air bersih di sekolah merupakan contoh penerapan unsur ....',
              benar: 'Palemahan',
              salah: ['Parahyangan', 'Pawongan', 'Manusa Yajna'],
              pembahasan: 'Palemahan adalah keharmonisan hubungan manusia dengan lingkungan alam.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'pah-b5',
      mapelId: 'pah',
      babNo: 5,
      judul: 'Warisan Budaya & Sejarah Hindu di Nusantara (Jawa Timur)',
      ringkasan: 'Mengenal kerajaan dan peninggalan candi Hindu di Nusantara khususnya di Jawa Timur (Majapahit, Candi Pari Sidoarjo, Penataran) serta pelestariannya.',
      ikon: 'mahkota',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Hindu Kelas VI Bab 5 & sejarah warisan Jawa Timur.',
      halamanBuku: 'Bab 5 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pah-b5-s1',
          mapelId: 'pah',
          mapelNama: 'Pendidikan Agama Hindu & Budi Pekerti',
          babNo: 5,
          babJudul: 'Warisan Budaya & Sejarah Hindu di Nusantara (Jawa Timur)',
          subBabNo: 1,
          subBabJudul: 'Peninggalan Sejarah Hindu di Jawa Timur & Candi Pari Sidoarjo',
          halamanBuku: 'Bab 5',
          sumberBuku: { ...BUKU_PAH, halaman: 'Bab 5 (Semester Genap)' },
          cp: ['Mengenal sejarah perkembangan agama Hindu dan merawat peninggalan budayanya di Nusantara.'],
          atp: [
            'Menyebutkan peninggalan sejarah bercorak Hindu di Indonesia dan Jawa Timur (Prambanan, Trowulan Majapahit, Candi Pari di Porong Sidoarjo).',
            'Menjelaskan nilai persatuan Bhinneka Tunggal Ika dari warisan sastra Jawa Kuno.',
          ],
          pengantarSuara: 'Tahukah kamu? Di Kecamatan Porong, Sidoarjo berdiri Candi Pari peninggalan era Majapahit! Yuk pelajari sejarah luhur Hindu di Jawa Timur!',
          pemantik: [
            'Di kecamatan manakah letak Candi Pari di Kabupaten Sidoarjo, dan peninggalan kerajaan apakah candi tersebut?',
            'Apa arti semboyan Bhinneka Tunggal Ika yang berasal dari kitab sastra Nusantara?',
          ],
          pengertian: {
            istilahUtama: 'Warisan Sejarah Hindu Nusantara',
            definisi: 'Peninggalan benda (candi, prasasti, arca) dan nilai budaya luhur (karya sastra, semboyan Bhinneka Tunggal Ika) dari masa kerajaan Hindu di Indonesia seperti Kutai, Tarumanegara, Mataram Kuno, Singasari, dan Majapahit.',
            penekanan: 'Peninggalan sejarah wajib dijaga, tidak dicoret-coret, dan diteladani nilai persatuannya.',
          },
          artikel: {
            judul: 'Artikel SIBER: Jejak Majapahit di Porong Sidoarjo dan Semangat Bhinneka Tunggal Ika',
            isi: [
              'Kabupaten Sidoarjo menyimpan jejak sejarah masa Kerajaan Majapahit abad ke-14, tepatnya Candi Pari di Desa Candipari, Kecamatan Porong. Candi berbahan batu bata merah ini dibangun pada masa pemerintahan Raja Hayam Wuruk dan mencerminkan kemahiran arsitektur Nusantara.',
              'Dari era Majapahit pula lahir ungkapan terkenal "Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa" dalam Kakawin Sutasoma karya Mpu Tantular. Semangat berbeda-beda namun tetap satu tujuan inilah yang menjadi pemersatu bangsa Indonesia hingga kini.',
            ],
            pesanInti: 'Candi dan prasasti bukan sekadar batu tua, melainkan pengingat akar budaya dan semangat persatuan Indonesia.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Candi Pari dan Candi Sumur di Porong', uraian: 'Candi peninggalan masa Majapahit berbahan bata merah yang masih berdiri terawat di Desa Candipari, Porong.' },
            { konteks: 'Masyarakat', judul: 'Kawasan Cagar Budaya Trowulan & Prambanan', uraian: 'Trowulan (Mojokerto) dan Candi Prambanan (Klaten/Sleman) merupakan warisan arsitektur agung masa klasik Indonesia.' },
            { konteks: 'Sekolah', judul: 'Menjaga kebersihan saat karya wisata sejarah', uraian: 'Tidak memanjat bangunan candi dan tidak membuang sampah saat mengunjungi cagar budaya.' },
          ],
          kosakata: [
            { istilah: 'Prasasti', arti: 'Piagam atau catatan sejarah yang dipahatkan di atas batu atau lempeng logam.', contohKalimat: 'Prasasti Yupa adalah bukti sejarah tertua Kerajaan Kutai.' },
            { istilah: 'Candi', arti: 'Bangunan bersejarah dari batu atau bata peninggalan masa kerajaan Hindu-Buddha.', contohKalimat: 'Candi Pari di Porong Sidoarjo terbuat dari susunan batu bata merah.' },
            { istilah: 'Majapahit', arti: 'Kerajaan besar di Jawa Timur yang mencapai puncak kejayaan di bawah Hayam Wuruk dan Patih Gajah Mada.', contohKalimat: 'Ibu kota Kerajaan Majapahit berada di kawasan Trowulan, Jawa Timur.' },
            { istilah: 'Kakawin Sutasoma', arti: 'Karya sastra Jawa Kuno karangan Mpu Tantular yang memuat kalimat Bhinneka Tunggal Ika.', contohKalimat: 'Mpu Tantular menulis kitab Kakawin Sutasoma pada zaman Majapahit.' },
            { istilah: 'Cagar Budaya', arti: 'Warisan budaya bersifat kebendaan yang dilindungi undang-undang karena nilai sejarahnya.', contohKalimat: 'Semua siswa wajib menjaga kelestarian situs cagar budaya.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Peninggalan Penting Hindu di Jawa Timur & Nusantara',
              paragraf: [
                'Kerajaan Hindu tertua di Indonesia adalah Kerajaan Kutai (Kalimantan Timur, abad ke-4 M) dengan peninggalan Prasasti Yupa. Di Pulau Jawa berkembang Tarumanegara, Mataram Kuno (Candi Prambanan), Kediri, Singasari, dan Majapahit di Jawa Timur.',
              ],
            },
          ],
          tabel: {
            judul: 'Kerajaan & Peninggalan Sejarah Hindu Nusantara',
            kolom: ['Kerajaan', 'Lokasi / Era', 'Peninggalan Terkenal'],
            baris: [
              ['Kutai', 'Kalimantan Timur (tertua)', '7 buah Prasasti Yupa (Raja Mulawarman)'],
              ['Mataram Kuno', 'Jawa Tengah / DIY', 'Kompleks Candi Prambanan'],
              ['Majapahit', 'Trowulan, Jawa Timur', 'Candi Bajang Ratu, Candi Tikus, Candi Pari (Porong)'],
            ],
          },
          hafalkan: [
            { judul: 'Kerajaan Hindu Tertua', isi: 'Kerajaan Kutai di Kalimantan Timur dengan bukti Prasasti Yupa.' },
            { judul: 'Lokasi Candi Pari', isi: 'Terletak di Kecamatan Porong, Kabupaten Sidoarjo (peninggalan Majapahit).' },
            { judul: 'Asal Bhinneka Tunggal Ika', isi: 'Dari kitab Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit.' },
            { judul: 'Candi Hindu Terbesar', isi: 'Candi Prambanan di perbatasan Jawa Tengah dan Yogyakarta.' },
            { judul: 'Sikap di Cagar Budaya', isi: 'Menjaga kebersihan, tidak merusak, dan tidak mencoret-coret bangunan bersejarah.' },
          ],
          latihanBerpikir: [
            'Mengapa Mpu Tantular menuliskan Bhinneka Tunggal Ika di tengah keragaman masyarakat Majapahit?',
            'Bagaimana cara siswa ikut menjaga kelestarian Candi Pari ketika berkunjung bersama sekolah?',
          ],
          tahukahKamu: 'Prasasti Yupa dari Kerajaan Kutai merupakan salah satu bukti awal masuknya tradisi aksara Pallawa dan bahasa Sanskerta di Nusantara.',
          persiapanSMP: 'Penguasaan sejarah kerajaan Hindu-Buddha di Indonesia menjadi bagian inti pelajaran IPS Sejarah di kelas VII SMP.',
          rangkuman: [
            'Warisan sejarah Hindu di Indonesia membentang dari Kutai hingga Majapahit di Jawa Timur (termasuk Candi Pari Porong).',
            'Nilai luhur Bhinneka Tunggal Ika dari Kakawin Sutasoma tetap menjadi pemersatu bangsa.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.tambakSidoarjo,
              caption: 'Ilustrasi kehidupan harmonis masyarakat dan warisan alam budaya di wilayah Sidoarjo, Jawa Timur. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi lingkungan Sidoarjo',
              prompt: 'Flat vector Sidoarjo landscape and community',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Candi peninggalan era Kerajaan Majapahit yang berada di Kecamatan Porong, Kabupaten Sidoarjo adalah ....',
              benar: 'Candi Pari',
              salah: ['Candi Borobudur', 'Candi Muara Takus', 'Candi Gedong Songo'],
              pembahasan: 'Candi Pari dan Candi Sumur berada di Desa Candipari, Kecamatan Porong, Sidoarjo.',
              level: 'mudah',
            },
            {
              soal: 'Semboyan negara "Bhinneka Tunggal Ika" dikutip dari kitab Kakawin Sutasoma yang dikarang oleh ....',
              benar: 'Mpu Tantular',
              salah: ['Mpu Prapanca', 'Raja Mulawarman', 'Ken Arok'],
              pembahasan: 'Mpu Tantular menulis Kakawin Sutasoma pada masa keemasan Kerajaan Majapahit.',
              level: 'sedang',
            },
            {
              soal: 'Bukti tertulis kerajaan Hindu tertua di Indonesia (Kerajaan Kutai) adalah tujuh buah ....',
              benar: 'Prasasti Yupa',
              salah: ['Arca Dwarapala', 'Stupa Borobudur', 'Kitab Pararaton'],
              pembahasan: 'Prasasti Yupa bertuliskan huruf Pallawa dan bahasa Sanskerta menceritakan Raja Mulawarman.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
