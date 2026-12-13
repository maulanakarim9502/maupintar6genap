import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_ARAB: SumberMeta = {
  jenis: 'buku',
  judul: 'Bahasa Arab untuk Madrasah Ibtidaiyah (MI) Kelas VI',
  penulis: 'Direktorat KSKK Madrasah',
  penerbit: 'Kementerian Agama Republik Indonesia',
  tahun: 2020,
  halaman: 'Dars 4–6 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_BAHASA_ARAB: MapelData = {
  id: 'bahasa-arab',
  nama: 'Bahasa Arab (MI / SDIT)',
  singkatan: 'B. Arab',
  kategori: 'mi',
  jenisSekolah: 'Madrasah Ibtidaiyah (MI) / SDIT Kemenag',
  agama: 'Islam',
  warnaBlok: '#0e7490',
  warnaAksen: '#22d3ee',
  ikon: 'buku',
  deskripsi: "Sesuai buku Kemenag KMA 183 Bahasa Arab MI Kelas VI Semester Genap: Kosakata dan percakapan tema Al-'Uthlah (Liburan) dan Al-Nuzhah (Rekreasi), serta tata bahasa dasar Fi'il Madhi, Fi'il Mudhari', dan Fi'il Amr.",
  bukuUtama: BUKU_ARAB,
  cpUtama: "Memahami kosakata, ungkapan sapaan, teks bacaan sederhana tema liburan dan rekreasi, serta membedakan kata kerja lampau (fi'il madhi), sedang berlangsung (fi'il mudhari'), dan perintah (fi'il amr).",
  bab: [
    {
      id: 'arab-b4',
      mapelId: 'bahasa-arab',
      babNo: 4,
      judul: "Al-'Uthlah (Liburan) & Al-Nuzhah (Rekreasi)",
      ringkasan: 'Menguasai mufradat tempat liburan dan rekreasi, kata benda wisata, serta percakapan sederhana menceritakan pengalaman liburan bersama keluarga.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: "Selaras dengan Buku Bahasa Arab MI Kelas VI KMA 183 Semester Genap (Dars 4: Al-'Uthlah & Dars 5: Al-Nuzhah).",
      halamanBuku: 'Dars 4–5',
      subBab: [
        buildSubBab({
          id: 'arab-b4-s1',
          mapelId: 'bahasa-arab',
          mapelNama: 'Bahasa Arab (MI / SDIT)',
          babNo: 4,
          babJudul: "Al-'Uthlah (Liburan) & Al-Nuzhah (Rekreasi)",
          subBabNo: 1,
          subBabJudul: "Mufradat dan Hiwar Tema Liburan (العُطْلَة) & Rekreasi (النُّزْهَة)",
          halamanBuku: 'Dars 4–5',
          sumberBuku: { ...BUKU_ARAB, halaman: 'Dars 4–5 (Semester Genap)' },
          cp: ['Melafalkan, membaca, dan mengartikan kosakata serta dialog singkat bahasa Arab tentang kegiatan hari libur dan bertamasya.'],
          atp: [
            "Mengartikan mufradat tempat wisata populer seperti syathi'ul bahr (pantai), hadiqatul hayawanat (kebun binatang), dan jabal (gunung).",
            'Melengkapi kalimat percakapan sederhana tentang ke mana pergi dan apa yang dilihat saat liburan.',
          ],
          pengantarSuara: "Ahlan wa sahlan! Di pelajaran Bahasa Arab Semester Genap ini kita mempelajari kosakata seru tentang hari libur (Al-'Uthlah) dan bertamasya (Al-Nuzhah) bersama keluarga!",
          pemantik: [
            "Tahukah kamu apa bahasa Arabnya 'Saya pergi ke kebun binatang pada hari liburan'?",
            'Mengapa mempelajari kosakata tempat dan kendaraan dalam bahasa Arab memudahkan kita membaca cerita sederhana?',
          ],
          pengertian: {
            istilahUtama: "Mufradat Al-'Uthlah wa Al-Nuzhah",
            definisi: "Kumpulan kosakata dan ungkapan percakapan (hiwar) bahasa Arab yang membahas waktu liburan sekolah (العُطْلَة), kunjungan wisata alam atau edukasi (النُّزْهَة), serta transportasi yang digunakan.",
            penekanan: 'Dalam menyusun kalimat bahasa Arab sederhana, perhatikan kesesuaian kata ganti (dhamir) dan huruf jar seperti إِلى (ila = ke) atau في (fi = di).',
          },
          artikel: {
            judul: "Artikel SIBER: Menceritakan Wisata Keluarga di Jawa Timur dengan Bahasa Arab",
            isi: [
              "Pada saat Al-'Uthlah (العُطْلَةُ) tiba, banyak siswa MI di Sidoarjo bertamasya (النُّزْهَةُ) menuju kebun binatang (حَدِيْقَةُ الْحَيَوَانَاتِ) di Surabaya atau ke gunung (الجَبَلُ) di Malang dan pantai (شَاطِئُ البَحْرِ). Sebelum menyusun kalimat panjang, langkah paling cepat ialah menguasai kata kerja pergi yaitu ذَهَبَ (dzahaba) atau أَذْهَبُ (adzhabu).",
              "Perhatikan contoh kalimat pendek: ذَهَبْتُ مَعَ أُسْرَتِي إِلَى شَاطِئِ البَحْرِ بِالحَافِلَةِ (Dzahabtu ma’a usrati ila syathi’il bahri bil hafilati — Saya pergi bersama keluargaku ke pantai naik bus). Pola sederhana ini sangat sering diujikan dalam ujian semester madrasah.",
            ],
            pesanInti: 'Menghafal mufradat berpasangan dengan huruf sambungnya (ila = ke, bil = dengan) membuat siswa lancar membaca teks Arab pendek.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Bertamasya ke laut atau pantai', uraian: 'شَاطِئُ البَحْرِ (Syathi’ul bahri) = Pantai; البَحْرُ (Al-bahru) = Laut; السَّمَكُ (As-samaku) = Ikan.' },
            { konteks: 'Sekolah', judul: 'Hiwar tanya jawab usai liburan', uraian: 'إِلَى أَيْنَ ذَهَبْتَ فِي العُطْلَةِ؟ (Ila aina dzahabta fil ‘uthlah? = Ke mana kamu pergi saat liburan?).' },
            { konteks: 'Rumah', judul: 'Membantu orang tua di hari libur', uraian: 'فِي العُطْلَةِ أُسَاعِدُ أُمِّي فِي البَيْتِ (Fil ‘uthlah usa’idu ummi fil baiti = Di hari libur saya membantu ibu di rumah).' },
          ],
          kosakata: [
            { istilah: 'العُطْلَةُ (Al-‘Uthlah)', arti: 'Hari libur atau masa liburan sekolah.', contohKalimat: 'فِي العُطْلَةِ أَزُوْرُ جَدِّي (Fil ‘uthlah azuru jaddi — Pada hari libur saya mengunjungi kakekku).' },
            { istilah: 'النُّزْهَةُ (Al-Nuzhah)', arti: 'Rekreasi, piknik, atau bertamasya menikmati pemandangan.', contohKalimat: 'ذَهَبَ الطُّلَّابُ لِلنُّزْهَةِ (Dzahabath thullabu lin-nuzhah — Para siswa pergi rekreasi).' },
            { istilah: 'شَاطِئُ البَحْرِ (Syathi’ul Bahri)', arti: 'Pantai atau tepi laut.', contohKalimat: 'نَلْعَبُ الرَّمْلَ عَلَى شَاطِئِ البَحْرِ (Kita bermain pasir di tepi pantai).' },
            { istilah: 'حَدِيْقَةُ الحَيَوَانَاتِ (Hadiqatul Hayawanat)', arti: 'Kebun binatang atau taman satwa.', contohKalimat: 'فِي حَدِيْقَةِ الحَيَوَانَاتِ فِيْلٌ وَأَسَدٌ (Di kebun binatang ada gajah dan singa).' },
            { istilah: 'الحَافِلَةُ (Al-Hafilah)', arti: 'Kendaraan bus atau bis pariwisata.', contohKalimat: 'سَافَرْنَا إِلَى مَالَانْج بِالحَافِلَةِ (Kami bepergian ke Malang dengan bus).' },
          ],
          penjelasan: [
            {
              subjudul: '1. Daftar Mufradat Wisata Alam & Kendaraan',
              paragraf: [
                'Kata penting lainnya: الجَبَلُ (Al-Jabalu = gunung), الشَّلَّالُ (Asy-Syallalu = air terjun), المَزْرَعَةُ (Al-Mazra’atu = sawah/kebun), القِطَارُ (Al-Qitharu = kereta api), dan الطَّائِرَةُ (Ath-Tha’iratu = pesawat terbang).',
              ],
            },
            {
              subjudul: '2. Kata Tanya Penting dalam Percakapan',
              paragraf: [
                'Gunakan إِلَى أَيْنَ (Ila aina = ke mana?), مَعَ مَنْ (Ma’a man = bersama siapa?), كَيْفَ (Kaifa = bagaimana/naik apa?), dan مَاذَا (Madza = apa yang dilihat/dilakukan?).',
              ],
            },
          ],
          tabel: {
            judul: "Kamus Mini Bahasa Arab Tema Al-'Uthlah dan Al-Nuzhah",
            kolom: ['Tulisan Arab', 'Transliterasi Latin', 'Arti Bahasa Indonesia'],
            baris: [
              ['العُطْلَةُ / النُّزْهَةُ', "Al-'Uthlah / Al-Nuzhah", 'Liburan / Rekreasi'],
              ['شَاطِئُ البَحْرِ / الجَبَلُ', "Syathi'ul Bahri / Al-Jabalu", 'Pantai / Gunung'],
              ['حَدِيْقَةُ الحَيَوَانَاتِ', 'Hadiqatul Hayawanat', 'Kebun Binatang'],
              ['الحَافِلَةُ / القِطَارُ', 'Al-Hafilatu / Al-Qitharu', 'Bus / Kereta Api'],
            ],
          },
          hafalkan: [
            { judul: 'العُطْلَةُ (Al-‘Uthlah)', isi: 'Liburan atau hari libur sekolah.' },
            { judul: 'شَاطِئُ البَحْرِ', isi: 'Pantai (Syathi’ul bahri).' },
            { judul: 'حَدِيْقَةُ الحَيَوَانَاتِ', isi: 'Kebun binatang (Hadiqatul hayawanat).' },
            { judul: 'إِلَى أَيْنَ (Ila aina)', isi: 'Kata tanya berarti "Ke mana?".' },
            { judul: 'بِالحَافِلَةِ / بِالقِطَارِ', isi: 'Dengan naik bus / dengan naik kereta api.' },
          ],
          latihanBerpikir: [
            'Susunlah satu kalimat sederhana dalam transliterasi Latin atau huruf Arab untuk mengatakan "Saya pergi ke gunung bersama ayah"!',
            'Apa perbedaan penggunaan kata tanya "Ila aina" (إِلَى أَيْنَ) dengan "Min aina" (مِنْ أَيْنَ)?',
          ],
          tahukahKamu: 'Banyak kosakata bahasa Indonesia berasal dari serapan bahasa Arab, seperti kabar (khabar), waktu (waqt), kitab, kursi, majelis, dan musyawarah.',
          persiapanSMP: 'Penguasaan mufradat tematik harian mempermudah pemahaman teks naratif bahasa Arab di tingkat Madrasah Tsanawiyah (MTs) dan SDIT lanjutan.',
          rangkuman: [
            "Tema Al-'Uthlah dan Al-Nuzhah membahas aktivitas liburan di rumah maupun wisata alam dengan huruf sambung ila dan bi.",
            'Menggunakan kata tanya ila aina, ma’a man, dan kaifa membantu membuat percakapan bahasa Arab terasa alami.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.tambakSidoarjo,
              caption: 'Wisata alam pesisir dan keindahan lingkungan daerah dapat diceritakan menggunakan kosakata bahasa Arab tema Al-Nuzhah. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi pemandangan alam pesisir',
              prompt: 'Flat vector coastal pond scenery in Sidoarjo',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Arti dari ungkapan bahasa Arab "حَدِيْقَةُ الحَيَوَانَاتِ" (Hadiqatul Hayawanat) adalah ....',
              benar: 'Kebun binatang',
              salah: ['Rumah sakit daerah', 'Perpustakaan sekolah', 'Stasiun kereta api'],
              pembahasan: 'Hadiqah berarti taman/kebun, sedangkan Al-Hayawanat adalah hewan-hewan, sehingga berarti kebun binatang.',
              level: 'mudah',
            },
            {
              soal: 'Jika teman bertanya "إِلَى أَيْنَ ذَهَبْتَ فِي العُطْلَةِ؟", jawaban yang paling tepat sesuai artinya adalah ....',
              benar: 'ذَهَبْتُ إِلَى الجَبَلِ (Saya pergi ke gunung)',
              salah: ['اِسْمِي أَحْمَدُ (Nama saya Ahmad)', 'العُمْرُ اثْنَتَا عَشْرَةَ سَنَةً (Usia dua belas tahun)', 'هَذَا قَلَمٌ أَزْرَقُ (Ini pena biru)'],
              pembahasan: '"Ila aina dzahabta fil ‘uthlah?" menanyakan tujuan pergi saat liburan.',
              level: 'sedang',
            },
            {
              soal: 'Kosakata bahasa Arab untuk alat transportasi kereta api adalah ....',
              benar: 'القِطَارُ (Al-Qitharu)',
              salah: ['الشَّلَّالُ (Asy-Syallalu)', 'المَزْرَعَةُ (Al-Mazra’atu)', 'الشَّاطِئُ (Asy-Syathi’u)'],
              pembahasan: 'Al-Qitharu berarti kereta api; Asy-Syallal adalah air terjun dan Al-Mazra’ah adalah kebun/sawah.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'arab-b6',
      mapelId: 'bahasa-arab',
      babNo: 6,
      judul: "Tata Bahasa: Fi'il Madhi, Fi'il Mudhari', dan Fi'il Amr",
      ringkasan: 'Membedakan bentuk kata kerja lampau (Madhi), sekarang/akan datang (Mudhari’), dan kata perintah (Amr) beserta perubahannya sesuai dhamir dasar.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: "Selaras dengan Buku Bahasa Arab MI Kelas VI Semester Genap (Dars 6: Fi'il Madhi, Mudhari', dan Amr).",
      halamanBuku: 'Dars 6',
      subBab: [
        buildSubBab({
          id: 'arab-b6-s1',
          mapelId: 'bahasa-arab',
          mapelNama: 'Bahasa Arab (MI / SDIT)',
          babNo: 6,
          babJudul: "Tata Bahasa: Fi'il Madhi, Fi'il Mudhari', dan Fi'il Amr",
          subBabNo: 1,
          subBabJudul: "Mengenal Kata Kerja Madhi, Mudhari', dan Amr Sederhana",
          halamanBuku: 'Dars 6',
          sumberBuku: { ...BUKU_ARAB, halaman: 'Dars 6 (Semester Genap)' },
          cp: ["Mengidentifikasi dan menyusun kalimat sederhana menggunakan fi'il madhi, fi'il mudhari', dan fi'il amr sesuai kata ganti orang."],
          atp: [
            "Membedakan ciri perubahan bentuk fi'il madhi (lampau), mudhari' (huruf awal ya/ta/a/na), dan amr (perintah).",
            "Mengubah kata kerja dasar seperti kataba, qara'a, dan dzahaba ke dalam tiga bentuk kata kerja dengan tepat.",
          ],
          pengantarSuara: "Ayo kuasai tata bahasa Arab dengan mudah! Di bab terakhir Bahasa Arab Kelas 6 MI ini kita membedakan kata kerja lampau (Madhi), sedang berlangsung (Mudhari'), dan perintah (Amr)!",
          pemantik: [
            'Apa ciri huruf awalan yang paling mudah dikenali pada kata kerja sedang dilakukan (Fi’il Mudhari’)?',
            'Bagaimana cara mengubah kata kerja يَقْرَأُ (sedang membaca) menjadi kalimat perintah "Bacalah!" dalam bahasa Arab?',
          ],
          pengertian: {
            istilahUtama: "Tiga Jenis Fi'il (Kata Kerja Arab)",
            definisi: "Fi'il adalah kata kerja dalam bahasa Arab yang terbagi menjadi tiga waktu/fungsi: Fi'il Madhi (pekerjaan sudah lampau), Fi'il Mudhari' (sedang atau akan dikerjakan), dan Fi'il Amr (kata perintah untuk melakukan pekerjaan).",
            penekanan: "Fi'il Mudhari' ditandai huruf mudhara'ah di awal kata (أ، ن، ي، ت / A-Na-Ya-Ta), sedangkan Fi'il Amr umumnya berharakat sukun di huruf terakhirnya.",
          },
          artikel: {
            judul: "Artikel SIBER: Trik Mudah Menghafal Rumus A-Na-Ya-Ta pada Fi'il Mudhari'",
            isi: [
              "Siswa kelas 6 MI sering bingung kapan harus memakai كَتَبَ (kataba), يَكْتُبُ (yaktubu), atau اُكْتُبْ (uktub). Rahasianya sangat sederhana! Bayangkan garis waktu: kemarin adalah Fi'il Madhi (كَتَبَ = ia telah menulis), hari ini atau besok adalah Fi'il Mudhari' (يَكْتُبُ = ia sedang menulis), dan instruksi guru adalah Fi'il Amr (اُكْتُبْ = tulislah!).",
              "Untuk mengubah Fi'il Mudhari' menurut subjeknya, ingat singkatan ANAYTA: أَكْتُبُ (aktubu = saya menulis), نَكْتُبُ (naktubu = kami menulis), يَكْتُبُ (yaktubu = dia laki-laki menulis), dan تَكْتُبُ (taktubu = kamu laki-laki atau dia perempuan menulis).",
            ],
            pesanInti: "Mengenali pola awal ANAYTA dan tanda akhiran sukun membuat siswa cepat mengklasifikasikan jenis Fi'il tanpa ragu.",
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Perintah guru saat pembelajaran', uraian: 'اِجْلِسْ! (Ijlis! = Duduklah!), اِفْتَحْ الكِتَابَ! (Iftah al-kitaba! = Bukalah buku!).' },
            { konteks: 'Rumah', judul: 'Menceritakan kegiatan pagi & kemarin', uraian: 'قَرَأْتُ القُرْآنَ أَمْسِ (Qara’tul Qur’ana amsi = Saya telah membaca Al-Qur’an kemarin — Fi’il Madhi).' },
            { konteks: 'Sehari-hari', judul: 'Mengajak kerja sama teman', uraian: 'نَحْنُ نَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ (Nahnu nata’allamu al-lughah al-‘arabiyyah = Kami sedang belajar bahasa Arab — Fi’il Mudhari’).' },
          ],
          kosakata: [
            { istilah: "Fi'il Madhi (الفِعْلُ المَاضِي)", arti: 'Kata kerja bahasa Arab yang menunjukkan pekerjaan telah selesai dilakukan pada masa lampau.', contohKalimat: 'ذَهَبَ أَحْمَدُ إِلَى المَدْرَسَةِ أَمْسِ (Ahmad telah pergi ke sekolah kemarin).' },
            { istilah: "Fi'il Mudhari' (الفِعْلُ المُضَارِعُ)", arti: 'Kata kerja yang menunjukkan perbuatan sedang berlangsung atau akan dikerjakan, diawali huruf أ/ن/ي/ت.', contohKalimat: 'يَقْرَأُ التِّلْمِيْذُ الكِتَابَ (Siswa itu sedang membaca buku).' },
            { istilah: "Fi'il Amr (الفِعْلُ الأَمْرُ)", arti: 'Kata kerja perintah atau ajakan yang ditujukan kepada lawan bicara agar melakukan sesuatu.', contohKalimat: 'اِقْرَأْ دَرْسَكَ بِاجْتِهَادٍ! (Bacalah pelajaranmu dengan sungguh-sungguh!).' },
            { istilah: 'Dhamir (الضَّمِيْرُ)', arti: 'Kata ganti orang dalam bahasa Arab seperti أَنَا (saya), نَحْنُ (kami), هُوَ (dia lk), هِيَ (dia pr), أَنْتَ (kamu lk).', contohKalimat: 'Untuk dhamir أَنَا (Ana), fi’il mudhari’ selalu diawali huruf hamzah أ.' },
            { istilah: "Huruf Mudhara'ah (أ، ن، ي، ت)", arti: 'Empat huruf awalan penanda Fi’il Mudhari’ yang menunjukkan subjek pelaku pekerjaan.', contohKalimat: 'Huruf ت pada تَكْتُبُ menunjukkan subjek kamu laki-laki atau dia perempuan.' },
          ],
          penjelasan: [
            {
              subjudul: "1. Perubahan Tiga Bentuk Fi'il dari Satu Akar Kata",
              paragraf: [
                'Dari akar kata menulis: كَتَبَ (telah menulis) → يَكْتُبُ (sedang menulis) → اُكْتُبْ (tulislah!). Dari akar kata membaca: قَرَأَ (telah membaca) → يَقْرَأُ (sedang membaca) → اِقْرَأْ (bacalah!). Dari akar kata duduk: جَلَسَ → يَجْلِسُ → اِجْلِسْ!',
              ],
            },
            {
              subjudul: "2. Kata Keterangan Waktu Penanda Madhi vs Mudhari'",
              paragraf: [
                "Fi'il Madhi sering ditemani kata أَمْسِ (amsi = kemarin) atau قَبْلَ يَوْمَيْنِ (dua hari lalu). Sedangkan Fi'il Mudhari' sering ditemani kata الآنَ (al-ana = sekarang), كُلَّ يَوْمٍ (setiap hari), atau غَدًا (ghadan = besok).",
              ],
            },
          ],
          tabel: {
            judul: "Tabel Tasrif Tiga Bentuk Fi'il Dasar Kelas VI MI",
            kolom: ['Arti Kata', "Fi'il Madhi (Lampau)", "Fi'il Mudhari' (Sedang)", "Fi'il Amr (Perintah)"],
            baris: [
              ['Menulis', 'كَتَبَ (Kataba)', 'يَكْتُبُ (Yaktubu)', 'اُكْتُبْ (Uktub!)'],
              ['Membaca', "قَرَأَ (Qara'a)", "يَقْرَأُ (Yaqra'u)", "اِقْرَأْ (Iqra'!)"],
              ['Pergi', 'ذَهَبَ (Dzahaba)', 'يَذْهَبُ (Yadzhabu)', 'اِذْهَبْ (Idzhab!)'],
              ['Duduk', 'جَلَسَ (Jalasa)', 'يَجْلِسُ (Yajlisu)', 'اِجْلِسْ (Ijlis!)'],
            ],
          },
          hafalkan: [
            { judul: "Ciri Fi'il Madhi", isi: 'Menunjukkan masa lampau (contoh: kataba, qara’a, dzahaba).' },
            { judul: "Ciri Fi'il Mudhari'", isi: 'Diawali salah satu huruf أ، ن، ي، ت dan bermakna sedang/akan.' },
            { judul: "Ciri Fi'il Amr", isi: 'Kata kerja perintah berakhiran sukun (contoh: Iqra’!, Uktub!, Ijlis!).' },
            { judul: 'Dhamir Ana + Mudhari’', isi: 'Memakai awalan أ (hamzah), contoh: أَنَا أَكْتُبُ (Ana aktubu).' },
            { judul: 'Dhamir Nahnu + Mudhari’', isi: 'Memakai awalan ن (nun), contoh: نَحْنُ نَقْرَأُ (Nahnu naqra’u).' },
          ],
          latihanBerpikir: [
            'Jika keterangan waktunya adalah "amsi" (kemarin), ubahlah kata "أَذْهَبُ" (adzhabu) menjadi Fi’il Madhi untuk subjek saya (أَنَا)!',
            'Buatlah dua kalimat perintah santun (Fi’il Amr) untuk teman sebangkumu di kelas!',
          ],
          tahukahKamu: 'Wahyu pertama yang turun kepada Nabi Muhammad saw. dalam Q.S. Al-‘Alaq ayat 1 dimulai dengan Fi’il Amr "اِقْرَأْ" (Iqra’!) yang berarti "Bacalah!"—menunjukkan pentingnya budaya literasi dalam Islam.',
          persiapanSMP: "Keterampilan membedakan tashrif Fi'il Madhi, Mudhari', dan Amr menjadi dasar kuat pelajaran Nahwu dan Sharaf di tingkat MTs maupun SMP IT.",
          rangkuman: [
            "Kata kerja Arab terdiri atas Fi'il Madhi (telah terjadi), Fi'il Mudhari' (sedang/akan terjadi), dan Fi'il Amr (perintah).",
            "Mengenali awalan mudhara'ah (أ، ن، ي، ت) dan bentuk perintah membantu menerjemahkan teks Arab dengan akurat.",
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.literasiDigital,
              caption: 'Literasi bahasa dan tata bahasa yang terstruktur membantu siswa memahami teks bahasa Arab secara akurat. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi siswa belajar membaca dan literasi bahasa',
              prompt: 'Flat vector Indonesian students studying language structure',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Kata kerja bahasa Arab yang tepat untuk melengkapi kalimat "أَنَا ... الدَّرْسَ الآنَ" (Saya sedang menulis pelajaran sekarang) adalah ....',
              benar: 'أَكْتُبُ (Aktubu)',
              salah: ['كَتَبَ (Kataba)', 'اُكْتُبْ (Uktub)', 'يَكْتُبُ (Yaktubu)'],
              pembahasan: 'Kata ganti أَنَا (Ana = saya) pada waktu sekarang (الآنَ) memakai Fi’il Mudhari’ berawalan hamzah: أَكْتُبُ.',
              level: 'sedang',
            },
            {
              soal: 'Bentuk Fi’il Amr (kata perintah) dari kata kerja "يَقْرَأُ" (membaca) yang tepat untuk laki-laki tunggal adalah ....',
              benar: 'اِقْرَأْ (Iqra’!)',
              salah: ['قَرَأَ (Qara’a)', 'نَقْرَأُ (Naqra’u)', 'تَقْرَأُ (Taqra’u)'],
              pembahasan: 'اِقْرَأْ (Iqra’!) adalah bentuk Fi’il Amr berharakat sukun di akhir yang artinya "Bacalah!".',
              level: 'mudah',
            },
            {
              soal: 'Kata kerja "ذَهَبَ" (dzahaba) pada kalimat "ذَهَبَ عَلِيٌّ إِلَى المَدْرَسَةِ أَمْسِ" tergolong jenis kata kerja ....',
              benar: 'Fi’il Madhi (kata kerja lampau)',
              salah: ['Fi’il Mudhari’ (kata kerja sekarang)', 'Fi’il Amr (kata perintah)', 'Isim Dhamir (kata ganti)'],
              pembahasan: 'ذَهَبَ dan keterangan waktu أَمْسِ (kemarin) menunjukkan peristiwa yang sudah selesai di masa lampau.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
