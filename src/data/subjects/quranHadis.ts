import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_QH: SumberMeta = {
  jenis: 'buku',
  judul: "Al-Qur'an Hadis untuk Madrasah Ibtidaiyah (MI) Kelas VI",
  penulis: 'Direktorat KSKK Madrasah',
  penerbit: 'Kementerian Agama Republik Indonesia',
  tahun: 2020,
  halaman: 'Bab 4–6 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_QURAN_HADIS: MapelData = {
  id: 'quran-hadis',
  nama: "Al-Qur'an Hadis (MI / SDIT)",
  singkatan: "Al-Qur'an Hadis",
  kategori: 'mi',
  jenisSekolah: 'Madrasah Ibtidaiyah (MI) / SDIT Kemenag',
  agama: 'Islam',
  warnaBlok: '#047857',
  warnaAksen: '#34d399',
  ikon: 'buku',
  deskripsi: "Sesuai buku Kemenag KMA 183 MI Kelas VI Semester Genap: Membaca dan menghayati Surah Ad-Dhuha dan Al-Insyirah, hukum bacaan waqaf dan mad, serta Hadis Keutamaan Memberi dan Amal Jariyah.",
  bukuUtama: BUKU_QH,
  cpUtama: "Membaca surah-surah pendek pilihan dengan tajwid yang benar, memahami isi kandungan Q.S. Ad-Dhuha dan Al-Insyirah, serta mengamalkan Hadis Keutamaan Memberi dan Amal Jariyah.",
  bab: [
    {
      id: 'qh-b4',
      mapelId: 'quran-hadis',
      babNo: 4,
      judul: 'Surah Ad-Dhuha, Al-Insyirah, & Ilmu Tajwid',
      ringkasan: 'Memahami kandungan Q.S. Ad-Dhuha tentang bersyukur dan tidak berputus asa, Q.S. Al-Insyirah tentang kelapangan hati, serta hukum tajwid tanda waqaf dan mad.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku KSKK Madrasah Kemenag MI Kelas VI Semester Genap (Q.S. Ad-Dhuha, Q.S. Al-Insyirah, Hukum Bacaan).',
      halamanBuku: 'Bab 4–5',
      subBab: [
        buildSubBab({
          id: 'qh-b4-s1',
          mapelId: 'quran-hadis',
          mapelNama: "Al-Qur'an Hadis (MI / SDIT)",
          babNo: 4,
          babJudul: 'Surah Ad-Dhuha, Al-Insyirah, & Ilmu Tajwid',
          subBabNo: 1,
          subBabJudul: 'Kandungan Q.S. Ad-Dhuha, Al-Insyirah, serta Hukum Mad & Waqaf',
          halamanBuku: 'Bab 4–5',
          sumberBuku: { ...BUKU_QH, halaman: 'Bab 4–5 (Semester Genap)' },
          cp: ['Melafalkan, mengartikan, dan mengamalkan kandungan Q.S. Ad-Dhuha dan Q.S. Al-Insyirah dengan memperhatikan tanda waqaf serta hukum mad.'],
          atp: [
            'Menjelaskan pesan utama Q.S. Ad-Dhuha agar bersyukur, menyantuni anak yatim, dan tidak membentak peminta-minta.',
            'Mengidentifikasi tanda waqaf dan perbedaan Mad Wajib Muttashil serta Mad Jaiz Munfashil.',
          ],
          pengantarSuara: "Assalamu'alaikum pelajar MI dan SDIT! Di semester genap Al-Qur'an Hadis ini kita tadabburi Surah Ad-Dhuha, Surah Al-Insyirah, serta menyempurnakan bacaan tajwid kita!",
          pemantik: [
            'Mengapa Q.S. Al-Insyirah mengulang dua kali janji Allah bahwa sesudah kesulitan pasti ada kemudahan?',
            'Apa akibatnya jika seseorang membaca Al-Qur’an tanpa memperhatikan tanda berhenti (waqaf)?',
          ],
          pengertian: {
            istilahUtama: 'Tadabbur Surah Ad-Dhuha & Al-Insyirah',
            definisi: "Penghayatan makna dua surah Makkiyah dalam Juz Amma: Ad-Dhuha (11 ayat) menegaskan pemeliharaan Allah dan larangan menghardik yatim, sedangkan Al-Insyirah (8 ayat) menanamkan optimisme bahwa setiap kesulitan selalu disertai kemudahan.",
            penekanan: 'Membaca Al-Qur’an wajib tartil dengan memperhatikan panjang pendek bacaan (mad) dan tempat berhenti yang benar (waqaf).',
          },
          artikel: {
            judul: 'Artikel SIBER: Optimis Belajar Menghadapi Ujian Bersama Surah Al-Insyirah',
            isi: [
              'Menjelang ujian akhir kelas 6 MI maupun SDIT, rasa cemas terkadang muncul. Surah Al-Insyirah ayat 5–6 ("Fa inna ma’al ‘usri yusra, inna ma’al ‘usri yusra") mengajarkan bahwa dalam satu kesulitan terselip dua kemudahan dari Allah jika kita tetap bersabar dan bersungguh-sungguh.',
              'Ayat ke-7 ("Fa idza faraghta fanshab") berpesan agar tidak bermalas-malasan: setelah menyelesaikan satu tugas sekolah atau ibadah, segera lanjutkan dengan kebaikan dan ikhtiar berikutnya dengan niat tulus kepada Allah Swt.',
            ],
            pesanInti: 'Syukur atas nikmat Allah dibuktikan lewat kasih sayang kepada anak yatim, doa yang khusyuk, dan etos kerja yang gigih.',
          },
          teksBacaan: {
            judul: 'Tadabbur Surah Ad-Dhuha dan Al-Insyirah di Madrasah Porong',
            isi: [
              'Menjelang ujian akhir semester genap, siswa kelas VI sebuah Madrasah Ibtidaiyah di Porong mengikuti bimbingan tilawah dan tadabbur Al-Qur’an di serambi masjid bersama Ustaz Wildan. Satu per satu mereka melancarkan hafalan Surah Ad-Dhuha yang berjumlah 11 ayat dan Surah Al-Insyirah sebanyak 8 ayat sambil memerhatikan ketepatan tajwid pada setiap penggalan ayat.',
              'Ustaz Wildan membimbing siswa mengenali berbagai tanda waqaf dalam mushaf standar Indonesia, seperti waqaf lazim bertanda huruf mim kecil (م) yang mewajibkan pembaca berhenti, waqaf al-waqfu aula (قلى) yang lebih utama berhenti, dan al-washlu aula (صلى) yang lebih utama menyambung bacaan. Mereka juga melatih panjang bacaan empat hingga lima harakat pada pertemuan huruf mad dan hamzah dalam satu kata (Mad Wajib Muttashil) maupun kata terpisah (Mad Jaiz Munfashil).',
              'Setelah praktik membaca tartil, Ustaz Wildan mengajak seluruh siswa merenungkan makna mendalam Surah Al-Insyirah ayat kelima dan keenam tentang janji Allah Swt. bahwa bersama kesulitan selalu hadir kemudahan ganda. Beliau menjelaskan bahwa pesan tersebut menumbuhkan ketenangan batin serta optimisme tinggi bagi pelajar kelas VI saat mempelajari soal-soal ujian yang menantang.',
              'Pembinaan ditutup dengan mengulang pesan moral penutup Surah Ad-Dhuha ayat 9 hingga 11. Para siswa diingatkan untuk tidak pernah bersikap kasar atau sewenang-wenang terhadap anak yatim, tidak membentak orang yang meminta pertolongan, serta selalu bersyukur atas nikmat ilmu dan iman dengan menyebarkan kebaikan kepada tetangga sekitar.',
            ],
            sumber: 'Teks bacaan materi Al-Qur’an Hadis MI Kelas VI berkonteks madrasah di Sidoarjo.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Mengamalkan ayat terakhir Ad-Dhuha', uraian: 'Mengucapkan syukur Alhamdulillah dan berbagi cerita tentang nikmat ilmu kepada orang tua sepulang madrasah.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Santunan yatim di lingkungan kampung', uraian: 'Siswa MI menyisihkan sebagian uang saku hari Jumat untuk kotak santunan anak yatim sekitar sekolah.' },
            { konteks: 'Rumah', judul: 'Murajaah tartil dengan mushaf tanda waqaf', uraian: 'Berhenti pada tanda waqaf lazim (م) dan membaca terus pada tanda la washal (لا).' },
          ],
          kosakata: [
            { istilah: 'Ad-Dhuha (الضحى)', arti: 'Waktu matahari naik sepenggalah; surah ke-93 terdiri atas 11 ayat golongan Makkiyah.', contohKalimat: 'Q.S. Ad-Dhuha mengingatkan kita agar tidak menghardik anak yatim.' },
            { istilah: 'Al-Insyirah (الانشراح)', arti: 'Kelapangan dada; surah ke-94 terdiri atas 8 ayat yang mengajarkan sikap optimis.', contohKalimat: 'Surah Al-Insyirah meneguhkan hati agar yakin kemudahan hadir setelah kesabaran.' },
            { istilah: 'Waqaf Lazim (م)', arti: 'Tanda berhenti wajib dalam bacaan Al-Qur’an agar makna ayat tidak berubah atau rancu.', contohKalimat: 'Saat bertemu huruf mim kecil di atas ayat, pembaca harus berhenti sejenak.' },
            { istilah: 'Mad Wajib Muttashil', arti: 'Mad thabi’i bertemu hamzah dalam satu kata yang sama, dibaca panjang 4–5 harakat.', contohKalimat: 'Kata جَاءَ (jaa-a) merupakan contoh bacaan Mad Wajib Muttashil.' },
            { istilah: 'Mad Jaiz Munfashil', arti: 'Mad thabi’i bertemu hamzah pada kata terpisah berikutnya, boleh dibaca 2, 4, atau 5 harakat.', contohKalimat: 'Lafal إِنَّا أَعْطَيْنَاكَ mengandung hukum Mad Jaiz Munfashil.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Tiga Pesan Penutup Surah Ad-Dhuha (Ayat 9–11)',
              paragraf: [
                'Pertama, terhadap anak yatim janganlah berbuat sewenang-wenang (fa ammal-yatima fala taqhar). Kedua, terhadap orang yang meminta-minta janganlah menghardik atau membentaknya (wa ammas-sa’ila fala tanhar). Ketiga, nikmat dari Tuhan hendaknya disyukuri dan disebut-sebut dengan rendah hati.',
              ],
            },
            {
              subjudul: '2. Memahami Tanda Waqaf dalam Mushaf Standar Indonesia',
              paragraf: [
                'Tanda م (waqaf lazim) mengharuskan berhenti; ج (waqaf jaiz) boleh berhenti atau lanjut; قلى (al-waqfu aula) lebih utama berhenti; صلى (al-washlu aula) lebih utama terus; serta لا (la waqfa fih) dilarang berhenti di tengah bacaan kecuali kehabisan napas lalu mengulang.',
              ],
            },
          ],
          tabel: {
            judul: 'Ringkasan Tanda Waqaf dan Bacaan Mad dalam Surah Juz Amma',
            kolom: ['Simbol / Hukum', 'Nama Istilah', 'Cara Membaca yang Tepat'],
            baris: [
              ['م (Mim kecil)', 'Waqaf Lazim', 'Harus berhenti pada kata bertanda tersebut'],
              ['قلى', 'Al-Waqfu Aula', 'Lebih diutamakan berhenti daripada meneruskan'],
              ['صلى', 'Al-Washlu Aula', 'Lebih diutamakan meneruskan bacaan tanpa berhenti'],
              ['Mad + ء (1 kata)', 'Mad Wajib Muttashil', 'Dibaca panjang wajib 4–5 harakat dalam satu kata'],
            ],
          },
          hafalkan: [
            { judul: 'Jumlah Ayat Ad-Dhuha', isi: '11 ayat, tergolong Surah Makkiyah (urutan ke-93).' },
            { judul: 'Jumlah Ayat Al-Insyirah', isi: '8 ayat, berpesan bahwa bersama kesulitan ada kemudahan.' },
            { judul: 'Larangan Q.S. Ad-Dhuha: 9–10', isi: 'Jangan sewenang-wenang pada anak yatim dan jangan menghardik peminta.' },
            { judul: 'Waqaf قلى vs صلى', isi: 'Qaf-lam-ya lebih utama berhenti; Shad-lam-ya lebih utama terus.' },
            { judul: 'Beda Muttashil & Munfashil', isi: 'Muttashil berada dalam satu kata; Munfashil terpisah dua kata.' },
          ],
          latihanBerpikir: [
            'Mengapa Q.S. Ad-Dhuha menasihati kita sekaligus tentang sikap terhadap anak yatim dan peminta-minta dalam kehidupan bermasyarakat?',
            'Bagaimana cara menerapkan pesan ayat "Fa idza faraghta fanshab" dalam mengatur jadwal belajar harianmu?',
          ],
          tahukahKamu: 'Dalam kaidah bahasa Arab pada Q.S. Al-Insyirah ayat 5 dan 6, kata al-‘usr (kesulitan) berbentuk makrifat yang bermakna satu kesulitan, sedangkan yusra (kemudahan) berbentuk nakirah yang menunjukkan dua kemudahan berbeda.',
          persiapanSMP: 'Penguasaan tajwid waqaf dan mad sejak MI menjadi bekal membaca Al-Qur’an secara tartil saat kegiatan tahfidz dan MTQ di tingkat MTs/SMP.',
          rangkuman: [
            'Surah Ad-Dhuha mengajarkan syukur, kasih sayang kepada yatim, dan kesantunan sosial.',
            'Surah Al-Insyirah meneguhkan optimisme dan semangat pantang menyerah karena selalu ada kemudahan menyertai kesulitan.',
          ],
          gambar: [
            {
              file: '',
              svgKind: 'tajwid',
              caption: 'Diagram ringkasan kaidah tajwid panjang bacaan mad dan tanda berhenti (waqaf) pada bacaan Al-Qur’an.',
              alt: 'Diagram kaidah tajwid mad dan waqaf',
              prompt: 'SVG schematic Quran tajwid rules',
              model: 'Diagram Vektor Kurikulum Kemenag',
              dibuatAI: false,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan teks "Tadabbur Surah Ad-Dhuha dan Al-Insyirah di Madrasah Porong", pesan penting Surah Al-Insyirah yang memberikan ketenangan batin bagi siswa adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Tadabbur Surah Ad-Dhuha dan Al-Insyirah di Madrasah Porong',
                paragraf: [
                  'Ustaz Wildan menjelaskan bahwa Surah Al-Insyirah memberikan ketenangan batin: sesulit apa pun belajar, Allah menjanjikan kemudahan setelah kesungguhan ikhtiar.',
                ],
              },
              benar: 'Allah menjanjikan kemudahan setelah kesungguhan ikhtiar dan kesabaran',
              salah: ['Siswa boleh menyerah jika menemukan soal ujian sulit', 'Kesulitan belajar tidak akan pernah berakhir', 'Hanya orang kaya yang akan mendapat kemudahan'],
              pembahasan: 'Surah Al-Insyirah ayat 5–6 menegaskan janji Allah bahwa bersama kesulitan selalu ada kemudahan ganda.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel ringkasan tanda waqaf di atas! Tanda waqaf yang MEWAJIBKAN pembaca berhenti pada kata bertanda tersebut agar maknanya tidak rusak adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Ringkasan Tanda Waqaf dan Bacaan Mad',
                kolom: ['Simbol / Hukum', 'Nama Istilah', 'Cara Membaca yang Tepat'],
                baris: [
                  ['م (Mim kecil)', 'Waqaf Lazim', 'Harus berhenti pada kata bertanda tersebut'],
                  ['قلى', 'Al-Waqfu Aula', 'Lebih diutamakan berhenti daripada meneruskan'],
                  ['صلى', 'Al-Washlu Aula', 'Lebih diutamakan meneruskan bacaan tanpa berhenti'],
                ],
              },
              benar: 'Waqaf Lazim bertanda huruf mim kecil (م)',
              salah: ['Al-Washlu Aula bertanda صلى', 'Mad Wajib Muttashil', 'Mad Jaiz Munfashil'],
              pembahasan: 'Huruf mim kecil (م) adalah simbol Waqaf Lazim yang mewajibkan pembaca berhenti demi menjaga arti ayat.',
              level: 'mudah',
            },
            {
              soal: 'Pesan utama Q.S. Ad-Dhuha ayat 9 ("Fa ammal-yatima fala taqhar") adalah larangan untuk ....',
              benar: 'Berbuat sewenang-wenang atau menyakiti anak yatim',
              salah: ['Mengajak teman belajar bersama di perpustakaan', 'Meninggalkan rumah saat matahari terbit', 'Berdiam diri ketika guru menjelaskan'],
              pembahasan: 'Ayat ke-9 Surah Ad-Dhuha menegaskan larangan berlaku kasar atau menelantarkan hak anak yatim.',
              level: 'mudah',
            },
            {
              soal: 'Apabila terdapat bacaan mad thabi’i bertemu huruf hamzah pada kata yang terpisah (dua kata berbeda), hukum bacaannya adalah ....',
              benar: 'Mad Jaiz Munfashil',
              salah: ['Mad Wajib Muttashil', 'Idgham Bilaghunnah', 'Qalqalah Kubra'],
              pembahasan: 'Munfashil berarti terpisah antara huruf mad di akhir kata pertama dan hamzah di awal kata kedua.',
              level: 'sedang',
            },
            {
              soal: 'Tanda waqaf "صلى" (Shad-Lam-Ya) pada mushaf Al-Qur’an berarti pembaca ....',
              benar: 'Lebih utama melanjutkan bacaan (washal)',
              salah: ['Wajib menghentikan bacaan seketika', 'Harus mengulang tiga ayat sebelumnya', 'Membaca dengung sebanyak enam harakat'],
              pembahasan: 'Tanda صلى merupakan singkatan dari al-washlu aula yang artinya menyambung bacaan lebih utama.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'qh-b5',
      mapelId: 'quran-hadis',
      babNo: 5,
      judul: 'Hadis Keutamaan Memberi & Hadis Amal Jariyah',
      ringkasan: 'Memahami keutamaan tangan di atas (memberi) daripada tangan di bawah serta tiga amalan yang pahalanya terus mengalir yaitu sedekah jariyah, ilmu bermanfaat, dan anak saleh.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku Al-Qur’an Hadis MI Kelas VI Semester Genap Kemenag (Hadis Keutamaan Memberi & Amal Jariyah).',
      halamanBuku: 'Bab 6',
      subBab: [
        buildSubBab({
          id: 'qh-b5-s1',
          mapelId: 'quran-hadis',
          mapelNama: "Al-Qur'an Hadis (MI / SDIT)",
          babNo: 5,
          babJudul: 'Hadis Keutamaan Memberi & Hadis Amal Jariyah',
          subBabNo: 1,
          subBabJudul: 'Mengamalkan Keutamaan Memberi dan Tiga Amal Jariyah',
          halamanBuku: 'Bab 6',
          sumberBuku: { ...BUKU_QH, halaman: 'Bab 6 (Semester Genap)' },
          cp: ['Memahami arti serta isi kandungan hadis tentang keutamaan memberi dan hadis tentang amal jariyah dalam kehidupan sehari-hari.'],
          atp: [
            'Menjelaskan maksud ungkapan "tangan di atas lebih baik daripada tangan di bawah" menurut hadis riwayat Bukhari dan Muslim.',
            'Mengidentifikasi tiga amal yang pahalanya terus mengalir meski seseorang telah wafat.',
          ],
          pengantarSuara: 'Sahabat MI yang dermawan! Di bab ini kita menghafal dan meneladani dua hadis indah tentang mulianya sikap suka memberi serta investasi kebaikan sepanjang masa: amal jariyah!',
          pemantik: [
            'Mengapa orang yang suka berbagi justru tidak merasa kekurangan, sedangkan orang kikir sering gelisah?',
            'Apa saja amalan anak kelas 6 yang pahalanya tetap terus mengalir meskipun ia sudah lulus nanti?',
          ],
          pengertian: {
            istilahUtama: 'Keutamaan Memberi & Amal Jariyah',
            definisi: 'Kedermawanan Islam yang menempatkan tangan di atas (al-yadul ‘ulya / pemberi) lebih mulia daripada tangan di bawah (al-yadus sufla / peminta), serta amal jariyah yaitu kebaikan berkelanjutan yang manfaatnya dirasakan banyak orang.',
            penekanan: 'Menurut hadis riwayat Muslim, ketika manusia wafat terputus seluruh amalnya kecuali tiga hal: sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakan kedua orang tuanya.',
          },
          artikel: {
            judul: 'Artikel SIBER: Celengan Jariyah Kecil untuk Masa Depan Panjang',
            isi: [
              'Hadis riwayat Imam Bukhari dan Muslim mengajarkan kemandirian dan kedermawanan: "Al-yadul ‘ulya khairun minal yadis sufla" (Tangan di atas lebih baik daripada tangan di bawah). Anak muslim kelas 6 dilatih menabung dan rajin bekerja keras agar selalu berada di posisi mampu menolong, bukan selalu meminta-minta.',
              'Sementara itu, hadis amal jariyah riwayat Imam Muslim menunjukkan cara paling cerdas menanam kebaikan. Menyumbang mushaf untuk musala sekolah, mengajarkan teman membaca tajwid dengan benar, serta rutin mendoakan ayah-ibu setiap selesai salat fardu merupakan bentuk amal jariyah yang bisa dimulai sejak usia SD/MI.',
            ],
            pesanInti: 'Kebaikan yang paling dicintai adalah sikap dermawan yang tulus dan manfaat ilmu serta doa bakti kepada orang tua.',
          },
          teksBacaan: {
            judul: 'Gerakan Infaq Jum’at dan Doa Bakti di Porong',
            isi: [
              'Setiap hari Jumat pagi setelah salat Duha bersama, pengurus kesiswaan Madrasah Ibtidaiyah di Kecamatan Porong mengedarkan kotak amal bertuliskan "Jum’at Berkah" ke seluruh ruang kelas I hingga kelas VI. Dengan penuh keikhlasan, para siswa menyisihkan sebagian uang saku mereka untuk membantu pengadaan mushaf Al-Qur’an dan buku Iqra-tajwid bagi musala desa terdekat.',
              'Guru Hadis melihat keteladanan siswa tersebut sebagai cerminan nyata pengamalan hadis riwayat Imam Bukhari dan Muslim dari Abdullah bin Umar tentang keutamaan memberi: "Al-yadul ‘ulya khairun minal yadis sufla". Melalui gerakan ini, anak-anak madrasah dilatih memiliki jiwa mandiri yang bercita-cita menjadi tangan di atas (pemberi pertolongan) daripada tangan di bawah yang suka meminta-minta.',
              'Selain membiasakan sedekah harta, kelas VI juga menghidupkan hadis amal jariyah riwayat Imam Muslim dari Abu Hurairah r.a. Hadis tersebut menerangkan bahwa apabila manusia meninggal dunia, terputuslah seluruh amalnya kecuali tiga perkara yang terus mengalirkan pahala: sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakan kedua orang tuanya.',
              'Karena itu, guru mengajak para siswa menggabungkan ketiganya dalam keseharian pelajar: mushaf yang diwakafkan menjadi sedekah jariyah, membantu teman memahami bacaan Al-Qur’an bernilai ilmu bermanfaat, dan mendoakan ayah serta ibu seusai salat merupakan bakti anak saleh. Investasi kebaikan sejak kelas VI ini akan membawa keberkahan panjang hingga masa depan.',
            ],
            sumber: 'Teks bacaan materi Hadis MI Kelas VI berkonteks pembiasaan amal sosial di Sidoarjo.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Infak pembangunan tempat wudu atau buku', uraian: 'Siswa menyisihkan uang jajan untuk membeli buku bacaan islami di pojok baca kelas agar terus dibaca adik kelas.' },
            { konteks: 'Rumah', judul: 'Doa anak saleh setelah salat', uraian: 'Membaca doa "Rabbighfir li wa liwalidayya warhamhuma kama rabbayani shaghira" setiap hari.' },
            { konteks: 'Masyarakat', judul: 'Mengajarkan ilmu bermanfaat', uraian: 'Mengajari adik mengaji Iqra dengan sabar sehingga ia lancar membaca Al-Qur’an.' },
          ],
          kosakata: [
            { istilah: 'Al-Yadul ‘Ulya (اليد العليا)', arti: 'Tangan di atas, yakni kiasan bagi orang yang memberi, menolong, atau bersedekah.', contohKalimat: 'Jadilah pribadi yang bercita-cita memiliki sifat al-yadul ‘ulya.' },
            { istilah: 'Al-Yadus Sufla (اليد السفلى)', arti: 'Tangan di bawah, yakni kiasan bagi orang yang gemar meminta-minta tanpa usaha.', contohKalimat: 'Islam mendidik umatnya bekerja giat agar terhindar dari mental al-yadus sufla.' },
            { istilah: 'Shadaqah Jariyah', arti: 'Sedekah yang wujud benda atau manfaatnya bertahan lama dan terus digunakan orang banyak.', contohKalimat: 'Mewakafkan sajadah, Al-Qur’an, atau sumur bersih termasuk sedekah jariyah.' },
            { istilah: 'Ilmu yang Bermanfaat', arti: 'Pengetahuan baik yang diajarkan kepada orang lain dan terus diamalkan dalam kebaikan.', contohKalimat: 'Mengajari teman cara wudu yang benar termasuk ilmu yang bermanfaat.' },
            { istilah: 'Waladun Shalihun', arti: 'Anak saleh yang taat beragama, berbakti, dan selalu mendoakan kedua orang tuanya.', contohKalimat: 'Doa tulus dari waladun shalihun terus menerangi catatan amal orang tuanya.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Hadis Keutamaan Memberi (HR. Bukhari dan Muslim)',
              paragraf: [
                'Dari Abdullah bin Umar r.a., Rasulullah saw. bersabda bahwa tangan di atas lebih baik daripada tangan di bawah. Tangan di atas adalah pemberi infak dan pertolongan, sedangkan tangan di bawah adalah peminta-minta. Hadis ini memotivasi kita agar mandiri dan gemar bersedekah sesuai kemampuan.',
              ],
            },
            {
              subjudul: '2. Tiga Amal yang Tidak Terputus Pahalanya (HR. Muslim)',
              paragraf: [
                'Dari Abu Hurairah r.a., apabila anak Adam meninggal dunia, terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang dimanfaatkan, dan anak saleh yang mendoakannya. Ketiganya dapat disiapkan sejak sekarang melalui akhlak terpuji di rumah dan madrasah.',
              ],
            },
          ],
          tabel: {
            judul: 'Tiga Amal Jariyah dan Contoh Penerapan Siswa Kelas 6 MI/SDIT',
            kolom: ['Jenis Amal Jariyah', 'Makna Hadis', 'Contoh Praktik Siswa Kelas 6'],
            baris: [
              ['Sedekah Jariyah', 'Harta/fasilitas yang manfaatnya terus dipakai', 'Berinfak sajadah, Al-Qur’an, atau menanam pohon rindang sekolah'],
              ['Ilmu yang Bermanfaat', 'Pengetahuan benar yang diajarkan & diamalkan', 'Membantu teman memahami matematika atau bacaan tajwid'],
              ['Anak Saleh yang Mendoakan', 'Doa tulus anak yang berbakti kepada orang tua', 'Taat pada ayah-ibu, berakhlak baik, dan rajin mendoakan mereka'],
            ],
          },
          hafalkan: [
            { judul: 'Perawi Hadis Memberi', isi: 'Diriwayatkan oleh Imam Bukhari dan Imam Muslim dari Abdullah bin Umar.' },
            { judul: 'Makna Tangan di Atas', isi: 'Al-yadul ‘ulya = orang yang suka memberi atau menafkahkan hartanya.' },
            { judul: 'Perawi Hadis Amal Jariyah', isi: 'Diriwayatkan oleh Imam Muslim dari Abu Hurairah.' },
            { judul: 'Tiga Amal Tidak Terputus', isi: 'Sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakan.' },
            { judul: 'Adab Bersedekah', isi: 'Ikhlas mengharap rida Allah dan tidak menyakiti hati penerima.' },
          ],
          latihanBerpikir: [
            'Mengapa menghibahkan 10 buku ilmu ke perpustakaan sekolah termasuk sedekah jariyah sekaligus menyebarkan ilmu bermanfaat?',
            'Bagaimana cara agar seorang pelajar menjadi "anak saleh" sejak masih duduk di bangku kelas 6?',
          ],
          tahukahKamu: 'Banyak madrasah, pesantren, dan sumber air bersih di Nusantara dibangun melalui tradisi wakaf dan sedekah jariyah warga yang manfaatnya dirasakan lintas generasi.',
          persiapanSMP: 'Karakter dermawan, mandiri, dan gemar berbagi ilmu membentuk pribadi pelajar berakhlak mulia dan aktif dalam kegiatan sosial MTs/SMP.',
          rangkuman: [
            'Islam memuliakan orang yang gemar memberi (al-yadul ‘ulya) dan melarang sikap malas serta bergantung meminta-minta.',
            'Tiga amalan yang pahalanya terus mengalir adalah sedekah jariyah, ilmu yang bermanfaat, dan doa anak saleh.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Semangat berbagi dan gotong royong antar-siswa mencerminkan akhlak al-yadul ‘ulya dalam kehidupan sehari-hari. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi anak-anak berbagi dan bekerja sama',
              prompt: 'Flat vector Indonesian students sharing and helping harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan teks "Gerakan Infaq Jum’at dan Doa Bakti di Porong", dua amalan mulia yang dilakukan para siswa secara bersamaan adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Gerakan Infaq Jum’at dan Doa Bakti di Porong',
                paragraf: [
                  'Guru Hadis memuji keteladanan para siswa karena mereka telah mempraktikkan dua amalan mulia sekaligus: membiasakan tangan di atas (al-yadul ‘ulya) dan menanam sedekah jariyah yang pahalanya tidak terputus.',
                ],
              },
              benar: 'Membiasakan tangan di atas (al-yadul ‘ulya) dan menanam sedekah jariyah',
              salah: ['Membeli makanan berlebihan di kantin dan memamerkannya', 'Menghabiskan tabungan untuk kesenangan pribadi', 'Meminta sumbangan tanpa menyalurkannya ke musala'],
              pembahasan: 'Berinfaq untuk membeli Al-Qur’an musala melatih sikap dermawan (tangan di atas) sekaligus menjadi amal jariyah.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel tiga amal jariyah di atas, contoh pengamalan "Ilmu yang Bermanfaat" yang dapat dilakukan siswa kelas 6 adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Tiga Amal Jariyah dan Contoh Penerapan',
                kolom: ['Jenis Amal Jariyah', 'Makna Hadis', 'Contoh Praktik Siswa Kelas 6'],
                baris: [
                  ['Sedekah Jariyah', 'Harta/fasilitas yang manfaatnya terus dipakai', 'Berinfak sajadah atau Al-Qur’an musala'],
                  ['Ilmu yang Bermanfaat', 'Pengetahuan benar yang diajarkan & diamalkan', 'Membantu teman memahami pelajaran tajwid'],
                  ['Anak Saleh yang Mendoakan', 'Doa tulus anak berbakti', 'Taat dan mendoakan ayah-ibu'],
                ],
              },
              benar: 'Membantu mengajari teman memahami bacaan tajwid atau pelajaran madrasah',
              salah: ['Menyimpan catatan pelajaran sendirian tanpa mau berbagi', 'Mengerjakan ujian dengan menyalin jawaban teman', 'Menjual kunci jawaban latihan soal'],
              pembahasan: 'Mengajarkan ilmu bermanfaat kepada teman sehingga teman bisa membaca Al-Qur’an dengan benar adalah amal jariyah.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan gambar ilustrasi siswa berbagi dan tolong-menolong di atas! Hadis riwayat Bukhari dan Muslim menegaskan keutamaan orang yang dermawan dengan ungkapan ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Ilustrasi Sikap Suka Berbagi',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Siswa saling berbagi dan bekerja sama dengan hati gembira.',
              },
              benar: 'Al-yadul ‘ulya khairun minal yadis sufla (Tangan di atas lebih baik daripada tangan di bawah)',
              salah: ['Man jadda wajada (Barang siapa bersungguh-sungguh pasti berhasil)', 'Thalabul ‘ilmi faridhatun (Menuntut ilmu itu wajib)', 'An-nazhafatu minal iman (Kebersihan sebagian dari iman)'],
              pembahasan: 'Hadis tentang keutamaan memberi berbunyi "al-yadul ‘ulya khairun minal yadis sufla".',
              level: 'sedang',
            },
            {
              soal: 'Ungkapan "al-yadul ‘ulya khairun minal yadis sufla" dalam hadis riwayat Bukhari-Muslim mengajarkan bahwa ....',
              benar: 'Orang yang suka memberi lebih mulia daripada orang yang meminta-minta',
              salah: ['Meminta bantuan tanpa berusaha adalah kebiasaan terpuji', 'Harta tidak boleh dibagikan kepada siapa pun', 'Anak sekolah dilarang menabung untuk sesama'],
              pembahasan: 'Al-yadul ‘ulya berarti tangan di atas (pemberi/dermawan), sedangkan al-yadus sufla adalah tangan di bawah (peminta).',
              level: 'mudah',
            },
            {
              soal: 'Menurut hadis riwayat Muslim, tiga amalan yang pahalanya tetap terus mengalir meskipun seseorang telah meninggal dunia adalah ....',
              benar: 'Sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakannya',
              salah: ['Harta simpanan pribadi, perhiasan emas, dan rumah mewah', 'Jabatan tinggi, piala lomba, dan pakaian bagus', 'Liburan jauh, kendaraan cepat, dan pujian teman'],
              pembahasan: 'Ketiga amal tersebut memberi manfaat berkelanjutan bagi sesama serta kebaktian doa anak kepada orang tuanya.',
              level: 'mudah',
            },
            {
              soal: 'Berikut contoh amal jariyah yang dapat langsung dipraktikkan oleh siswa kelas 6 dengan tepat adalah ....',
              benar: 'Menyumbangkan Al-Qur’an atau buku pelajaran layak pakai ke musala dan perpustakaan sekolah',
              salah: ['Meminjam buku perpustakaan lalu tidak mengembalikannya', 'Menyimpan semua uang saku tanpa pernah berinfak', 'Membantu teman dengan menyontek saat ujian'],
              pembahasan: 'Buku atau mushaf yang terus dibaca pelajar lain menghasilkan manfaat dan pahala berkelanjutan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
