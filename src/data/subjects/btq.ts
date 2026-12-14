import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_BTQ: SumberMeta = {
  jenis: 'modul-lokal',
  judul: 'Buku Muatan Lokal Baca Tulis Al-Qur’an (BTQ) SD/MI Kelas VI',
  penulis: 'Tim Penyusun Kurikulum Mulok BTQ Jawa Timur & Kemenag',
  penerbit: 'Modul Pendidikan Baca Tulis Al-Qur’an SD/MI Jawa Timur',
  tahun: 2024,
  halaman: 'Bab 3–4 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_BTQ: MapelData = {
  id: 'btq',
  nama: 'Baca Tulis Al-Qur’an (BTQ)',
  singkatan: 'BTQ',
  kategori: 'mulok',
  jenisSekolah: 'SD / MI / SDIT · Mulok BTQ',
  opsional: true,
  agama: 'Islam',
  warnaBlok: '#115e59',
  warnaAksen: '#2dd4bf',
  ikon: 'buku',
  deskripsi: 'Sesuai Muatan Lokal BTQ SD/MI Kelas VI Semester Genap: Kaidah menyambung huruf hijaiyah & menulis khat Naskhi ayat Juz Amma, serta praktik membaca tartil dengan hukum Mad Far’i, bacaan Gharib, dan tanda waqaf.',
  bukuUtama: BUKU_BTQ,
  cpUtama: 'Menulis rangkaian kata dan ayat Al-Qur’an secara bersambung dengan khat Naskhi yang benar serta membaca Al-Qur’an secara tartil sesuai kaidah tajwid Mad Far’i, bacaan Gharib, dan tanda waqaf.',
  bab: [
    {
      id: 'btq-b3',
      mapelId: 'btq',
      babNo: 3,
      judul: 'Menulis Ayat Al-Qur’an & Kaidah Khat Naskhi',
      ringkasan: 'Menguasai teknik menyambung huruf hijaiyah di awal, tengah, dan akhir kata, mengenal enam huruf pemutus sambungan kiri, serta menyalin ayat pendek Juz Amma dengan khat Naskhi.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Silabus Muatan Lokal BTQ SD/MI Kelas VI Semester Genap (Penulisan Sambung & Khat Naskhi).',
      halamanBuku: 'Bab 3',
      subBab: [
        buildSubBab({
          id: 'btq-b3-s1',
          mapelId: 'btq',
          mapelNama: 'Baca Tulis Al-Qur’an (BTQ)',
          babNo: 3,
          babJudul: 'Menulis Ayat Al-Qur’an & Kaidah Khat Naskhi',
          subBabNo: 1,
          subBabJudul: 'Kaidah Huruf Sambung Hijaiyah dan Menulis Khat Naskhi',
          halamanBuku: 'Bab 3',
          sumberBuku: { ...BUKU_BTQ, halaman: 'Bab 3 (Semester Genap)' },
          cp: ['Menulis kata dan ayat Al-Qur’an dari kanan ke kiri secara bersambung menggunakan kaidah khat Naskhi yang rapi dan terbaca jelas.'],
          atp: [
            'Membedakan 22 huruf yang dapat disambung kanan-kiri dengan 6 huruf yang hanya dapat disambung dari sebelah kanan.',
            'Menempatkan garis dasar (baseline), gigi huruf, dan tanda harakat secara tepat saat menulis khat Naskhi.',
          ],
          pengantarSuara: "Assalamu'alaikum sahabat BTQ! Di bab ini kita berlatih menulis huruf Arab sambung dan menyalin ayat Al-Qur’an memakai khat Naskhi yang rapi, proporsional, dan indah dibaca!",
          pemantik: [
            'Mengapa dalam tulisan Arab pada kata رَسُوْلٌ, huruf ر dan و tidak mau bersambung dengan huruf di sebelah kirinya?',
            'Dari arah mana kita wajib memulai penulisan huruf Arab, dan mengapa posisi garis buku penting saat menulis khat Naskhi?',
          ],
          pengertian: {
            istilahUtama: 'Khat Naskhi & Huruf Sambung Hijaiyah',
            definisi: 'Khat Naskhi adalah gaya tulisan Arab standar yang paling jelas dan mudah dibaca—digunakan pada mushaf Al-Qur’an cetak—sedangkan kaidah huruf sambung mengatur perubahan bentuk huruf di posisi awal, tengah, akhir, atau terpisah.',
            penekanan: 'Enam huruf hijaiyah hanya mau disambung dari arah kanan dan tidak bisa disambung ke huruf sebelah kirinya: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wawu (و).',
          },
            artikel: {
            judul: 'Artikel SIBER: Trik Hafal Cepat 6 Huruf Pemutus & Rahasia Khat Naskhi',
            isi: [
              'Ingat rumus cepat ala Ruangguru supaya tidak salah sambung lagi! Dari 28 huruf hijaiyah pokok, ada 6 huruf yang TIDAK BISA menyambung ke huruf sebelah kiri—hafalkan dengan singkatan "A-D-DZ-R-Z-W" (ا د ذ ر ز و). Begitu bertemu keenam huruf ini, langsung putus sambungannya dan mulai huruf berikutnya agak berjarak.',
              'Kedua, patuhi letak garis buku tulis dalam Khat Naskhi: huruf ا، ب، ت، ف duduk rata di atas garis, sedangkan lengkung bawah huruf ر، ز، ن، ص، ق، م، و turun sedikit di bawah garis. Tulis badan huruf dari kanan ke kiri lebih dulu, baru lengkapi titik dan harakat di akhir agar tulisan bersih dan bebas salah eja.',
            ],
            pesanInti: 'Hafalkan 6 pemutus kiri (ا د ذ ر ز و) dan patuhi garis dasar Khat Naskhi agar penulisan ayat Al-Qur’an rapi dan akurat.',
          },
          teksBacaan: {
            judul: 'Latihan Imla Surah Al-‘Alaq di TPQ Porong',
            isi: [
              'Usai salat Asar berjemaah di mushala TPQ dekat sekolah, siswa kelas VI di Porong berlatih imla atau dikte Arab menggunakan buku tulis bergaris. Pada pertemuan hari itu, Ustaz Hasan mendiktekan beberapa kosakata penting Al-Qur’an, termasuk kata "رَسُوْلٌ" dan "مَدْرَسَةٌ", serta mengingatkan agar penulisan huruf Arab selalu dimulai dari sisi kanan ke kiri.',
              'Sebelum murid-murid mulai menulis, Ustaz Hasan menuliskan kembali rumus pengingat enam huruf pemutus sambungan ke kiri di papan tulis: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wawu (و). Keenam huruf itu boleh menerima sambungan dari huruf sebelah kanannya, tetapi selalu terputus dari huruf yang berada di sebelah kirinya.',
              'Ketika memeriksa hasil kerja Rendi dengan teliti, terlihat huruf ر dan و pada kata "رَسُوْلٌ" serta huruf د dan ر pada kata "مَدْرَسَةٌ" sudah diputus rapi dari huruf sesudahnya. Sementara itu, huruf م menyambung mulus ke د, dan huruf س menyambung ke ta’ marbuthah (ة) di ujung kata memakai kaidah Khat Naskhi yang duduk rapi di atas garis buku.',
              'Ustaz Hasan memuji Rendi karena ia menuliskan badan seluruh kata dari kanan ke kiri lebih dahulu baru membubuhkan titik huruf dan tanda harakat fathah, kasrah, dhammah, serta tanwin di tahap akhir. Cara tertib inilah yang membuat tulisan ayat Al-Qur’an menjadi bersih, indah, dan terhindar dari kesalahan baca.',
            ],
            sumber: 'Teks bacaan SIBER berbasis pembelajaran BTQ TPQ/SD.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Latihan imla menulis Surah Al-‘Alaq ayat 1', uraian: 'Siswa menuliskan اِقْرَأْ بِاسْمِ رَبِّكَ dengan memperhatikan huruf ر dan ا yang tidak menyambung ke kiri.' },
            { konteks: 'Rumah', judul: 'Menyalin kaligrafi Khat Naskhi di buku garis', uraian: 'Menggunakan pensil atau spidol khat ujung miring untuk menyalin basmalah di atas kertas bergaris.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Menyiapkan lomba kaligrafi & BTQ TPQ', uraian: 'Berlatih keseimbangan panjang alif, tinggi lam, dan kelengkapan harakat tasydid serta sukun.' },
          ],
          kosakata: [
            { istilah: 'Khat Naskhi', arti: 'Jenis kaligrafi Arab beraturan yang jelas, sederhana, dan menjadi standar penulisan mushaf Al-Qur’an serta buku cetak.', contohKalimat: 'Mushaf Al-Qur’an standar Indonesia dicetak menggunakan gaya Khat Naskhi.' },
            { istilah: 'Enam Huruf Pemutus Kiri', arti: 'Enam huruf hijaiyah (ا، د، ذ، ر، ز، و) yang dapat menerima sambungan dari kanan tetapi tidak dapat menyambung ke kiri.', contohKalimat: 'Pada kata ذَهَبَ, huruf ذ berdiri terpisah dari huruf ه di sebelah kirinya.' },
            { istilah: 'Imla (Dikte Arab)', arti: 'Kegiatan menyimak lafal bacaan Arab/ayat kemudian menuliskannya kembali dengan ejaan dan sambungan tepat.', contohKalimat: 'Latihan imla melatih ketelitian mendengar mad dan huruf bersambung.' },
            { istilah: 'Harakat & Syakal', arti: 'Tanda baca pada huruf Arab seperti fathah, kasrah, dhammah, sukun, tanwin, dan tasydid.', contohKalimat: 'Pembubuhan syakal yang lengkap mencegah kekeliruan saat membaca ayat.' },
            { istilah: 'Ta’ Marbuthah (ة)', arti: 'Huruf ta berbentuk bundar yang hanya terletak di akhir kata benda dan berbunyi "h" saat diwaqafkan.', contohKalimat: 'Kata مَدْرَسَةٌ diakhiri dengan huruf ta’ marbuthah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Aturan Sambung Awal, Tengah, dan Akhir Kata',
              paragraf: [
                'Sebagian besar huruf hijaiyah (22 huruf) berubah bentuk lebih ramping saat berada di awal atau tengah kata (seperti بـ ـبـ ـب, عـ ـعـ ـع, كـ ـكـ ـك). Sebaliknya, 6 huruf pemutus (ا، د، ذ، ر، ز، و) hanya memiliki dua bentuk: berdiri tunggal atau bersambung dengan huruf sebelumnya.',
              ],
            },
            {
              subjudul: '2. Ketelitian dalam Menulis Sambung Ayat Al-Qur’an',
              paragraf: [
                'Perhatikan perbedaan huruf yang mirip bentuknya ketika disambung: gigi Nun (ن) dan Ya (ي) di awal/tengah mirip Ba (ب) dan Ta (ت), dibedakan oleh jumlah serta letak titiknya. Jangan lupa memberi tanda tasydid (ّ) untuk huruf ganda seperti pada رَبِّ atau اللّٰهِ.',
              ],
            },
          ],
          tabel: {
            judul: 'Perbandingan Kelompok Huruf Hijaiyah Saat Disambung',
            kolom: ['Kelompok Huruf', 'Anggota Huruf', 'Aturan Penyambungan'],
            baris: [
              ['Bisa Sambung Kanan & Kiri (22 Huruf)', 'ب ت ث ج ح خ س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ ي', 'Berubah bentuk di awal, tengah, maupun akhir kata'],
              ['Hanya Sambung Kanan (6 Huruf)', 'ا ، د ، ذ ، ر ، ز ، و', 'Menyambung ke huruf sebelumnya, terputus dari huruf sesudahnya'],
              ['Huruf Khusus Akhir Kata', 'ة (Ta’ Marbuthah), ى (Alif Maqshurah)', 'Selalu muncul di ujung akhir kata'],
            ],
          },
          hafalkan: [
            { judul: 'Arah Menulis Arab', isi: 'Selalu ditulis dari kanan ke kiri, berlawanan dengan tulisan Latin.' },
            { judul: '6 Huruf Tidak Sambung Kiri', isi: 'Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Wawu (و).' },
            { judul: 'Khat Mushaf Al-Qur’an', isi: 'Khat Naskhi karena paling jelas, teratur, dan mudah dibaca semua kalangan.' },
            { judul: 'Fungsi Tasydid (ّ)', isi: 'Menandakan huruf ganda yang dibaca ditekan atau bertumpuk dua.' },
            { judul: 'Letak Huruf Turun Garis', isi: 'Mangkuk huruf ر ز ن ص ض ق م و ع غ turun sebagian di bawah garis dasar.' },
          ],
          latihanBerpikir: [
            'Pisahkan kata "اَلْحَمْدُ" menjadi huruf hijaiyah tunggalnya, lalu jelaskan huruf mana saja yang tidak menyambung ke kiri!',
            'Mengapa saat menyalin ayat Al-Qur’an dianjurkan menulis badan huruf terlebih dahulu baru melengkapi titik dan harakatnya?',
          ],
          tahukahKamu: 'Istilah Khat Naskhi berasal dari kata "naskh" yang berarti menyalin, karena dahulu gaya tulisan ini diciptakan Ibnu Muqlah dan disempurnakan Ibnu Bawwab agar penyalinan naskah kitab serta mushaf berjalan cepat dan seragam.',
          persiapanSMP: 'Keterampilan menulis sambung Khat Naskhi dan imla mempermudah pencatatan dalil ayat pada pelajaran PAI, Bahasa Arab, maupun lomba MTQ cabang Khattil Qur’an di SMP/MTs.',
          rangkuman: [
            'Dari 28 huruf hijaiyah pokok, 22 huruf dapat bersambung kanan-kiri dan 6 huruf (ا، د، ذ، ر، ز، و) hanya dapat bersambung dari kanan.',
            'Khat Naskhi menekankan keteraturan garis dasar, kejelasan titik huruf, dan kelengkapan harakat agar ayat Al-Qur’an terbaca akurat.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.literasiDigital,
              caption: 'Ketekunan berlatih menulis sambung hijaiyah dan membaca literasi Al-Qur’an menjaga ketepatan ejaan ayat suci. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi siswa berlatih membaca dan menulis dengan tekun',
              prompt: 'Flat vector Indonesian students practicing neat writing and reading',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Daftar enam huruf hijaiyah yang hanya dapat disambung dari sebelah kanan dan tidak bisa menyambung ke huruf sebelah kirinya adalah ....',
              benar: 'ا ، د ، ذ ، ر ، ز ، و',
              salah: ['ب ، ت ، ث ، ن ، ي ، ق', 'ج ، ح ، خ ، ع ، غ ، م', 'س ، ش ، ص ، ض ، ط ، ظ'],
              pembahasan: 'Keenam huruf pemutus sambungan ke kiri (ا، د، ذ، ر، ز، و) tetap terpisah dari huruf sesudahnya.',
              level: 'mudah',
            },
            {
              soal: 'Gaya penulisan kaligrafi Arab yang menjadi standar penulisan mushaf Al-Qur’an cetak karena paling jelas dan mudah dibaca adalah Khat ....',
              benar: 'Naskhi',
              salah: ['Kufi', 'Diwani', 'Riq’ah'],
              pembahasan: 'Khat Naskhi memiliki bentuk huruf proporsional, jelas titik dan harakatnya, sehingga dipakai pada mushaf Al-Qur’an.',
              level: 'mudah',
            },
            {
              soal: 'Penulisan sambung yang paling tepat untuk rangkaian huruf tunggal مَ - دْ - رَ - سَ - ةٌ adalah ....',
              benar: 'مَدْرَسَةٌ',
              salah: ['مَدرَسَةٌ (huruf د disambung kiri ke ر)', 'مَدْرَسَ ةٌ (huruf س diputus dari ة)', 'م د ر س ة'],
              pembahasan: 'Huruf م menyambung ke د, lalu د dan ر memutus sambungan ke kiri, sedangkan س menyambung ke ة menghasilkan مَدْرَسَةٌ.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Latihan Imla Surah Al-‘Alaq di TPQ Porong", dua huruf yang memutus sambungan ke sebelah kirinya pada kata "مَدْرَسَةٌ" adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Latihan Imla Surah Al-‘Alaq di TPQ Porong',
                paragraf: [
                  'Siswa berlatih menulis kata رَسُوْلٌ dan مَدْرَسَةٌ dari kanan ke kiri dengan memperhatikan pemutusan sambungan kiri.',
                ],
              },
              benar: 'د (Dal) dan ر (Ra)',
              salah: ['م (Mim) dan س (Sin)', 'س (Sin) dan ة (Ta’ Marbuthah)', 'م (Mim) dan ن (Nun)'],
              pembahasan: 'Pada kata مَدْرَسَةٌ, huruf د dan ر termasuk enam huruf pemutus kiri sehingga tidak menyambung ke huruf setelahnya.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel kelompok huruf hijaiyah di bawah ini, aturan penyambungan huruf "ب، س، م، ن" adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Kelompok Huruf Hijaiyah Saat Disambung',
                kolom: ['Kelompok Huruf', 'Anggota Huruf', 'Aturan Penyambungan'],
                baris: [
                  ['Sambung Kanan & Kiri (22 Huruf)', 'ب ت ث ج ح خ س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ ي', 'Berubah bentuk di awal, tengah, dan akhir'],
                  ['Hanya Sambung Kanan (6 Huruf)', 'ا ، د ، ذ ، ر ، ز ، و', 'Menyambung ke kanan, terputus ke kiri'],
                ],
              },
              benar: 'Dapat disambung dari sebelah kanan maupun sebelah kiri',
              salah: ['Hanya dapat disambung dari sebelah kanan saja', 'Selalu berdiri terpisah di semua posisi kata', 'Hanya boleh muncul di akhir kata benda'],
              pembahasan: 'Huruf ب، س، م، ن termasuk kelompok 22 huruf yang dapat menyambung ke kanan dan kiri.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'btq-b4',
      mapelId: 'btq',
      babNo: 4,
      judul: 'Tajwid Lanjutan: Mad Far’i, Bacaan Gharib & Waqaf',
      ringkasan: 'Membedakan macam-macam hukum Mad Far’i (Mad ‘Aridh Lissukun, Mad Iwadh, Mad Badal, Mad Lazim), mengenal bacaan Gharib (Saktah, Imalah, Isymam), serta praktik tilawah bertanda waqaf.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Silabus Muatan Lokal BTQ SD/MI Kelas VI Semester Genap (Tajwid Mad Far’i & Gharib).',
      halamanBuku: 'Bab 4',
      subBab: [
        buildSubBab({
          id: 'btq-b4-s1',
          mapelId: 'btq',
          mapelNama: 'Baca Tulis Al-Qur’an (BTQ)',
          babNo: 4,
          babJudul: 'Tajwid Lanjutan: Mad Far’i, Bacaan Gharib & Waqaf',
          subBabNo: 1,
          subBabJudul: 'Hukum Mad Far’i, Bacaan Gharib, dan Praktik Tartil',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_BTQ, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Mengidentifikasi hukum bacaan Mad Far’i, bacaan Gharib tertentu, dan tanda waqaf saat membaca Al-Qur’an secara tartil.'],
          atp: [
            'Membedakan Mad ‘Aridh Lissukun, Mad Iwadh, Mad Badal, serta Mad Lazim Mutsaqqal Kilmi beserta panjang harakatnya.',
            'Mengenal pengertian bacaan Gharib dalam mushaf Riwayat Hafs ‘an ‘Ashim seperti Saktah, Imalah, dan Isymam.',
          ],
          pengantarSuara: 'Ayo sempurnakan tartil Al-Qur’anmu! Di bab terakhir BTQ ini kita mempelajari rahasia panjang pendek Mad Far’i, bacaan unik Gharib, dan tata cara berhenti di tanda waqaf!',
          pemantik: [
            'Mengapa ujung ayat seperti "Al-‘Alamiin" pada Surah Al-Fatihah boleh dibaca panjang hingga 6 harakat saat berhenti?',
            'Pernahkah kamu melihat tulisan kecil "سكتة" (Saktah) atau tanda lengkung panjang (~) di atas ayat Al-Qur’an?',
          ],
          pengertian: {
            istilahUtama: 'Mad Far’i & Bacaan Gharib',
            definisi: 'Mad Far’i adalah bacaan panjang cabang dari Mad Thabi’i (lebih dari 2 harakat atau berubah sebab hamzah, sukun, dan waqaf), sedangkan Gharib adalah bacaan khusus/tidak biasa dalam Al-Qur’an yang cara membacanya mengikuti riwayat guru bersanad.',
            penekanan: 'Mengukur panjang mad secara konsisten (2, 4, 5, atau 6 harakat) dan memperhatikan bacaan Gharib menjaga kemurnian lafal serta makna ayat.',
          },
          artikel: {
            judul: 'Artikel SIBER: Mengenal Bacaan Unik Gharib dan Mad Penutup Ayat',
            isi: [
              'Saat membaca Juz Amma atau surah panjang, siswa kelas 6 sering menjumpai tanda layar melengkung (~) di atas huruf hijaiyah. Tanda tersebut menandakan adanya Mad Far’i yang dibaca 4 hingga 6 harakat—seperti Mad Wajib Muttashil pada kata السَّمَاءِ (dalam satu kata), Mad Jaiz Munfashil pada kata بِمَا أُنْزِلَ (berbeda kata), dan Mad Lazim Mutsaqqal Kilmi yang bertemu tasydid pada kata وَلَا الضَّالِّينَ (wajib 6 harakat).',
              'Di samping Mad, terdapat beberapa bacaan Gharib terkenal dalam riwayat Hafs yang perlu diketahui siswa BTQ: Saktah (berhenti sejenak sekitar dua ketukan tanpa mengambil napas, seperti di Q.S. Al-Kahfi: 1–2), Imalah (memiringkan bunyi fathah ke kasrah menjadi "e" pada kata مَجْر۪هَا di Q.S. Hud: 41), dan Isymam (memonyongkan dua bibir di tengah dengung pada kata لَا تَأْمَنَّا di Q.S. Yusuf: 11).',
            ],
            pesanInti: 'Ketelitian membaca Mad Far’i, tanda waqaf, dan bacaan Gharib menunjukkan adab tartil sesuai tuntunan talaqqi guru mengaji.',
          },
          teksBacaan: {
            judul: 'Tadarus Tartil Juz Amma Bersama Ustadzah',
            isi: [
              'Pada sesi setoran hafalan dan tadarus BTQ hari Rabu pagi, Alya mendapat giliran membaca Surah Al-Fatihah dan ayat pilihan Juz Amma secara tartil di hadapan Ustadzah. Ia memulai dengan ta’awudz dan basmalah yang tenang serta menjaga panjang pendek bacaan Mad Thabi’i tepat dua harakat.',
              'Ketika sampai pada penutup Surah Al-Fatihah di lafal "وَلَا الضَّالِّينَ", Ustadzah memberi isyarat jari agar Alya tidak tergesa-gesa berpindah huruf. Huruf mad alif yang bertemu huruf lam bertasydid dalam satu kata itu mengandung hukum Mad Lazim Mutsaqqal Kilmi sehingga wajib dibaca panjang penuh 6 harakat sebelum menekan bunyi tasydid.',
              'Setelah menyelesaikan Al-Fatihah dan beberapa ayat pendek bertanda Mad ‘Aridh Lissukun serta Mad Iwadh, Alya melanjutkan latihan pada bacaan khusus Gharib di Surah Al-Muthaffifin ayat 14. Tepat pada lafal "كَلَّا بَلْ ۜ رَانَ" yang memiliki tanda huruf sin kecil di atasnya, Alya berhenti sejenak sekitar dua ketukan tanpa mengambil napas baru sesuai kaidah bacaan Saktah.',
              'Di akhir bimbingan, Ustadzah juga berpesan agar siswa mengenali tanda waqaf lazim (م) dan mengingat keunikan bacaan Imalah yang hanya muncul satu kali dalam riwayat Hafs pada kata "مَجْر۪هَا" di Surah Hud ayat 41, sehingga kemurnian bacaan Al-Qur’an selalu terjaga saat tadarus di rumah maupun masjid.',
            ],
            sumber: 'Teks bacaan SIBER berbasis talaqqi BTQ SD/MI.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Menerapkan Mad ‘Aridh Lissukun saat tadarus', uraian: 'Membaca ujung ayat "رَبِّ الْعَالَمِينَ" panjang 2, 4, atau 6 harakat secara konsisten setiap wakaf akhir ayat.' },
            { konteks: 'Rumah', judul: 'Mengenali Mad Iwadh di akhir ayat An-Nazi’at/Al-‘Adiyat', uraian: 'Mengubah fathatain di akhir ayat seperti "ضَبْحًا" (dhabhan) menjadi panjang 2 harakat "ضَبْحَا" (dhabhaa) saat berhenti.' },
            { konteks: 'Masyarakat', judul: 'Menyimak bacaan Saktah imam salat/tadarus', uraian: 'Memperhatikan jeda halus tanpa menarik napas ketika imam membaca akhir ayat Q.S. Al-Muthaffifin: 14 (كَلَّا بَلْ ۜ رَانَ).' },
          ],
          kosakata: [
            { istilah: 'Mad ‘Aridh Lissukun', arti: 'Mad thabi’i yang berada di akhir kalimat lalu dibaca waqaf (mati mendadak), boleh dibaca 2, 4, atau 6 harakat.', contohKalimat: 'Kata الرَّحِيمْ saat diwaqafkan mengandung hukum Mad ‘Aridh Lissukun.' },
            { istilah: 'Mad Iwadh', arti: 'Penggantian bunyi tanwin fathatain ( selain ta’ marbuthah) di akhir waqaf menjadi bacaan panjang 2 harakat.', contohKalimat: 'Lafal عَلِيمًا حَكِيمًا bila berhenti pada حَكِيمًا dibaca hakiimaa (Mad Iwadh).' },
            { istilah: 'Mad Lazim Mutsaqqal Kilmi', arti: 'Mad thabi’i bertemu huruf bertasydid dalam satu kata, wajib dibaca panjang 6 harakat.', contohKalimat: 'Kata وَلَا الضَّالِّينَ di akhir Al-Fatihah wajib dibaca 6 harakat sebelum menekan huruf lam bertasydid.' },
            { istilah: 'Saktah', arti: 'Berhenti sejenak sekitar dua harakat tanpa mengambil napas baru lalu melanjutkan bacaan.', contohKalimat: 'Terdapat bacaan saktah pada lafal كَلَّا بَلْ ۜ رَانَ di Surah Al-Muthaffifin.' },
            { istilah: 'Imalah', arti: 'Membaca harakat fathah miring mendekati kasrah (berbunyi "e"), khusus pada kata مَجْر۪هَا (majreha) di Q.S. Hud: 41.', contohKalimat: 'Kata majraha dibaca majreha sesuai riwayat Hafs sebagai bacaan Imalah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Ragam Mad Far’i yang Sering Ditemukan di Juz Amma',
              paragraf: [
                'Selain Mad Wajib dan Mad Jaiz, siswa BTQ perlu mengenali Mad Badal (pemanjangan hamzah seperti آمَنُوا 2 harakat), Mad Iwadh (fathatain di akhir kalimat menjadi 2 harakat saat waqaf), Mad ‘Aridh Lissukun (mad sebelum huruf waqaf 2/4/6 harakat), dan Mad Lazim Mutsaqqal Kilmi (mad bertemu tasydid 6 harakat).',
              ],
            },
            {
              subjudul: '2. Adab Membaca Bacaan Gharib dan Tanda Waqaf',
              paragraf: [
                'Karena bacaan Gharib seperti Saktah, Imalah (Q.S. Hud: 41), Tashil (Q.S. Fushshilat: 44), dan Isymam (Q.S. Yusuf: 11) memiliki pengucapan khusus, siswa mempelajarinya dengan cara musyafahah (menyimak langsung lisan guru mengaji) agar tepat makhraj dan nadanya.',
              ],
            },
          ],
          tabel: {
            judul: 'Ringkasan Hukum Mad Far’i dan Bacaan Gharib dalam BTQ Kelas VI',
            kolom: ['Nama Hukum', 'Penyebab / Ciri', 'Panjang / Cara Baca'],
            baris: [
              ['Mad ‘Aridh Lissukun', 'Mad Thabi’i sebelum huruf waqaf akhir', 'Boleh 2, 4, atau 6 harakat (konsisten)'],
              ['Mad Iwadh', 'Huruf bertanwin fathah (selain ة) diwaqafkan', 'Dibaca panjang 2 harakat tanpa bunyi "n"'],
              ['Mad Lazim Mutsaqqal Kilmi', 'Mad bertemu huruf bertasydid dalam 1 kata', 'Wajib dibaca panjang penuh 6 harakat'],
              ['Saktah (Gharib)', 'Bertanda س kecil atau سكتة di Al-Qur’an', 'Berhenti 2 ketukan tanpa mengambil napas'],
              ['Imalah (Gharib)', 'Tanda belah ketupat/wajib pada مَجْر۪هَا', 'Fathah dimiringkan menjadi bunyi "majreha"'],
            ],
          },
          hafalkan: [
            { judul: 'Panjang Mad Lazim Mutsaqqal Kilmi', isi: 'Wajib 6 harakat (3 alif), contoh: وَلَا الضَّالِّينَ.' },
            { judul: 'Panjang Mad ‘Aridh Lissukun', isi: '2, 4, atau 6 harakat ketika berhenti di akhir ayat.' },
            { judul: 'Aturan Mad Iwadh', isi: 'Fathatain diwaqafkan berubah menjadi panjang 2 harakat (kecuali huruf ة dibaca هْ).' },
            { judul: 'Pengertian Saktah', isi: 'Berhenti sejenak tanpa mengambil napas lalu meneruskan bacaan.' },
            { judul: 'Contoh Imalah Tunggal Hafs', isi: 'Kata مَجْر۪هَا dibaca majreha pada Q.S. Hud ayat 41.' },
          ],
          latihanBerpikir: [
            'Mengapa kata "رَحْمَةً" yang berakhiran ta’ marbuthah (ة) jika diwaqafkan tidak dibaca Mad Iwadh "rahmataa", melainkan berubah menjadi "rahmah"?',
            'Apa perbedaan berhenti saat tanda waqaf lazim (م) dengan berhenti pada bacaan Saktah?',
          ],
          tahukahKamu: 'Dalam Al-Qur’an riwayat Hafs ‘an ‘Ashim yang umum dipakai di Indonesia, bacaan Imalah hanya muncul tepat satu kali saja, yaitu pada kata مَجْر۪هَا (majreha) di Surah Hud ayat 41.',
          persiapanSMP: 'Penguasaan Mad Far’i dan bacaan Gharib menghantarkan siswa siap membaca Al-Qur’an 30 juz dengan lancar, tartil, dan memenuhi syarat cabang Tilawah MTQ di SMP.',
          rangkuman: [
            'Mad Far’i memperpanjang bacaan sesuai kaidah hamzah, sukun waqaf, maupun tasydid (2 hingga 6 harakat).',
            'Bacaan Gharib seperti Saktah dan Imalah dipelajari melalui talaqqi guru agar sesuai riwayat bacaan Al-Qur’an yang sahih.',
          ],
          gambar: [
            {
              file: '',
              svgKind: 'tajwid',
              caption: 'Diagram ringkas hukum panjang bacaan Mad dan tanda berhenti Waqaf dalam membaca Al-Qur’an secara tartil.',
              alt: 'Diagram kaidah tajwid Mad dan Waqaf',
              prompt: 'SVG schematic tajwid mad and waqaf rules',
              model: 'Diagram Vektor Kurikulum BTQ',
              dibuatAI: false,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Hukum bacaan pada kata "وَلَا الضَّالِّينَ" ketika huruf mad bertemu tasydid dalam satu kata dan wajib dibaca 6 harakat adalah ....',
              benar: 'Mad Lazim Mutsaqqal Kilmi',
              salah: ['Mad Iwadh', 'Mad Badal', 'Mad Thabi’i'],
              pembahasan: 'Pertemuan huruf mad dengan tasydid dalam satu kata disebut Mad Lazim Mutsaqqal Kilmi dan dibaca 6 harakat.',
              level: 'mudah',
            },
            {
              soal: 'Bacaan khusus (Gharib) berupa berhenti sejenak sekitar dua ketukan tanpa mengambil napas sebelum melanjutkan ayat disebut ....',
              benar: 'Saktah',
              salah: ['Imalah', 'Qalqalah', 'Idgham'],
              pembahasan: 'Saktah berarti diam sejenak memutus suara tanpa bernapas, misalnya pada Q.S. Al-Muthaffifin ayat 14.',
              level: 'mudah',
            },
            {
              soal: 'Ketika berhenti (waqaf) pada akhir ayat Surah Al-‘Adiyat "وَالْعَادِيَاتِ ضَبْحًا", cara membaca kata "ضَبْحًا" berdasarkan hukum Mad Iwadh adalah ....',
              benar: 'Dhabhaa (panjang 2 harakat tanpa bunyi tanwin)',
              salah: ['Dhabhan dengan dengung panjang', 'Dhabha mati mendadak 1 harakat', 'Dhabhiin panjang 6 harakat'],
              pembahasan: 'Mad Iwadh mengganti tanwin fathah di akhir kalimat menjadi bacaan mad 2 harakat saat waqaf.',
              level: 'sedang',
            },
            {
              soal: 'Perhatikan diagram kaidah tajwid di atas! Apabila di mushaf Al-Qur’an ditemukan tanda waqaf huruf mim kecil (م), aturan membacanya adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Diagram Kaidah Mad & Waqaf',
                svgKind: 'tajwid',
                keterangan: 'Ringkasan visual aturan panjang bacaan Mad dan tanda berhenti Waqaf.',
              },
              benar: 'Harus berhenti (Waqaf Lazim) agar makna ayat tetap tepat',
              salah: ['Dilarang berhenti di tengah bacaan', 'Wajib memantulkan huruf terakhir 6 harakat', 'Menukar fathah menjadi bunyi miring e'],
              pembahasan: 'Tanda mim kecil (م) adalah Waqaf Lazim yang mewajibkan pembaca berhenti sejenak demi menjaga makna ayat.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Tadarus Tartil Juz Amma Bersama Ustadzah", cara membaca lafal "كَلَّا بَلْ ۜ رَانَ" yang benar adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Tadarus Tartil Juz Amma Bersama Ustadzah',
                paragraf: [
                  'Alya membaca Surah Al-Muthaffifin ayat 14 dan berhenti sejenak dua ketukan tanpa menarik napas pada lafal "كَلَّا بَلْ ۜ رَانَ" sesuai hukum bacaan Gharib Saktah.',
                ],
              },
              benar: 'Berhenti sejenak sekitar dua ketukan tanpa mengambil napas baru lalu melanjutkan bacaan',
              salah: ['Berhenti lama lalu menarik napas dalam-dalam', 'Menyambung bacaan cepat tanpa jeda sama sekali', 'Memanjangkan huruf lam menjadi 6 harakat'],
              pembahasan: 'Saktah berarti diam sejenak tanpa mengambil napas sebelum melanjutkan kata berikutnya.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel hukum Mad Far’i dan Gharib di bawah ini, bacaan khusus yang hanya muncul pada kata "مَجْر۪هَا" di Q.S. Hud: 41 dengan memiringkan fathah menjadi bunyi "e" adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Ringkasan Mad Far’i dan Bacaan Gharib',
                kolom: ['Nama Hukum', 'Penyebab / Ciri', 'Panjang / Cara Baca'],
                baris: [
                  ['Mad ‘Aridh Lissukun', 'Mad sebelum huruf waqaf akhir', '2, 4, atau 6 harakat'],
                  ['Saktah (Gharib)', 'Bertanda س kecil di atas kata', 'Berhenti 2 ketukan tanpa napas'],
                  ['Imalah (Gharib)', 'Tanda khusus pada مَجْر۪هَا', 'Fathah dimiringkan menjadi "majreha"'],
                ],
              },
              benar: 'Imalah',
              salah: ['Saktah', 'Mad Iwadh', 'Mad Badal'],
              pembahasan: 'Sesuai tabel, bacaan Imalah memiringkan bunyi fathah ke kasrah menjadi "majreha".',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
