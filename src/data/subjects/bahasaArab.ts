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
          teksBacaan: {
            judul: "Hiwar (Percakapan) Singkat Tema Al-'Uthlah (Liburan)",
            isi: [
              'حَسَنُ : السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ، إِلَى أَيْنَ ذَهَبْتَ فِي العُطْلَةِ المَاضِيَةِ؟ (Hasan: Assalamu’alaikum wahai Ahmad, ke mana kamu pergi pada hari liburan yang lalu?)',
              'أَحْمَدُ : وَعَلَيْكُمُ السَّلَامُ، ذَهَبْتُ مَعَ أُسْرَتِي إِلَى حَدِيْقَةِ الحَيَوَانَاتِ بِالحَافِلَةِ. رَأَيْنَا هُنَاكَ فِيْلًا كَبِيْرًا وَأَسَدًا وَزَرَافَةً طَوِيْلَةً. (Ahmad: Wa’alaikumussalam, saya pergi bersama keluargaku ke kebun binatang dengan naik bus. Kami melihat di sana gajah yang besar, singa, dan jerapah yang tinggi.)',
              'حَسَنُ : مَا شَاءَ اللهُ! وَمَاذَا فَعَلْتَ بَعْدَ النُّزْهَةِ؟ هَلْ ذَهَبْتَ إِلَى شَاطِئِ البَحْرِ أَوْ الجَبَلِ أَيْضًا؟ (Hasan: MasyaAllah! Dan apa yang kamu lakukan setelah rekreasi? Apakah kamu juga pergi ke pantai atau gunung?)',
              'أَحْمَدُ : نَعَمْ، فِي اليَوْمِ الثَّانِي ذَهَبْنَا إِلَى شَاطِئِ البَحْرِ لِنَرَى السَّمَكَ وَالأَمْوَاجَ، ثُمَّ رَجَعْتُ إِلَى البَيْتِ لِأُسَاعِدَ أُمِّي وَأَقْرَأَ الكُتُبَ النَّافِعَةَ. (Ahmad: Ya, pada hari kedua kami pergi ke tepi pantai untuk melihat ikan dan ombak, kemudian saya pulang ke rumah untuk membantu ibu dan membaca buku yang bermanfaat.)',
            ],
            sumber: 'Adaptasi Buku Bahasa Arab MI Kelas VI KMA 183 Kemenag RI',
          },
          artikel: {
            judul: "Ringkasan Pintar: Rumus Cepat Kalimat Wisata Al-'Uthlah & Al-Nuzhah",
            isi: [
              "Cara cepat menyusun kalimat liburan dalam Bahasa Arab: [Kata Kerja ذَهَبْتُ = saya pergi] + [مَعَ أُسْرَتِي = bersama keluarga] + [إِلَى + tempat wisata] + [بِـ + kendaraan]. Contoh: ذَهَبْتُ إِلَى شَاطِئِ البَحْرِ بِالحَافِلَةِ.",
              'Hafalkan 4 tempat utama: شَاطِئُ البَحْرِ (pantai), الجَبَلُ (gunung), حَدِيْقَةُ الحَيَوَانَاتِ (kebun binatang), الشَّلَّالُ (air terjun), serta 2 kendaraan utama: الحَافِلَةُ (bus) dan القِطَارُ (kereta api).',
            ],
            pesanInti: 'Menghafal mufradat berpasangan dengan huruf sambungnya (ila = ke, bi = dengan) membuat siswa lancar membaca teks Arab pendek.',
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
              soal: 'Berdasarkan percakapan di atas, tempat yang dikunjungi Ahmad bersama keluarganya pada saat liburan adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: "Hiwar Liburan (العُطْلَة)",
                paragraf: [
                  'أَحْمَدُ : ذَهَبْتُ مَعَ أُسْرَتِي إِلَى حَدِيْقَةِ الحَيَوَانَاتِ بِالحَافِلَةِ. رَأَيْنَا هُنَاكَ فِيْلًا وَأَسَدًا.',
                ],
              },
              benar: 'Kebun binatang dengan menaiki kendaraan bus',
              salah: ['Pantai tepi laut menggunakan kereta api', 'Air terjun di pegunungan dengan pesawat', 'Perpustakaan kota naik sepeda'],
              pembahasan: 'حَدِيْقَةُ الحَيَوَانَاتِ (Hadiqatul hayawanat) berarti kebun binatang, dan بِالحَافِلَةِ berarti dengan naik bus.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel kamus mini di atas! Jika seorang siswa hendak berekreasi ke pantai menggunakan kereta api, ungkapan Arab yang tepat untuk "pantai" dan "kereta api" adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Kamus Mini Wisata & Transportasi',
                kolom: ['Tulisan Arab', 'Transliterasi', 'Arti'],
                baris: [
                  ['شَاطِئُ البَحْرِ', "Syathi'ul Bahri", 'Pantai'],
                  ['الجَبَلُ', 'Al-Jabalu', 'Gunung'],
                  ['الحَافِلَةُ', 'Al-Hafilatu', 'Bus'],
                  ['القِطَارُ', 'Al-Qitharu', 'Kereta Api'],
                ],
              },
              benar: "Syathi'ul Bahri dan Al-Qitharu",
              salah: ['Al-Jabalu dan Al-Hafilatu', 'Hadiqatul Hayawanat dan Al-Hafilatu', 'Al-Mazra’atu dan Al-Qitharu'],
              pembahasan: "Pada tabel tertulis jelas: شَاطِئُ البَحْرِ (Syathi'ul Bahri) = pantai, dan القِطَارُ (Al-Qitharu) = kereta api.",
              level: 'sedang',
            },
            {
              soal: 'Amati ilustrasi pemandangan pesisir di atas! Mufradat bahasa Arab yang tepat untuk menyebut tepi laut/pantai tempat berwisata tersebut adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Wisata Alam Pesisir (Al-Nuzhah)',
                gambarFile: GENERATED_IMAGES.tambakSidoarjo,
                keterangan: 'Suasana alam pesisir dan perairan sebagai tema cerita liburan.',
              },
              benar: "شَاطِئُ البَحْرِ (Syathi'ul bahri)",
              salah: ['مَكْتَبَةُ المَدْرَسَةِ (Perpustakaan sekolah)', 'مُسْتَشْفَى (Rumah sakit)', 'فَصْلٌ دِرَاسِيٌّ (Ruang kelas)'],
              pembahasan: "Syathi'ul bahri adalah kosakata bahasa Arab untuk pantai atau tepi laut.",
              level: 'mudah',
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
          teksBacaan: {
            judul: 'Catatan Harian Yusuf: Kemarin, Sekarang, dan Pesan Guru',
            isi: [
              'أَمْسِ ذَهَبَ يُوْسُفُ إِلَى المَكْتَبَةِ المَدْرَسِيَّةِ وَقَرَأَ كِتَابَ التَّارِيْخِ الإِسْلَامِيِّ مَعَ صَدِيْقِهِ. (Kemarin Yusuf telah pergi ke perpustakaan madrasah dan telah membaca buku sejarah Islam bersama temannya—menggunakan Fi’il Madhi untuk peristiwa yang sudah selesai dikerjakan.)',
              'الآنَ يَجْلِسُ يُوْسُفُ عَلَى الكُرْسِيِّ وَيَكْتُبُ خُلَاصَةَ الدَّرْسِ فِي الفَصْلِ الدِّرَاسِيِّ بِهُدُوْءٍ. (Sekarang Yusuf sedang duduk di atas kursi dan sedang menulis ringkasan pelajaran di dalam ruang kelas dengan tenang—kata kerja diawali huruf ي sebagai penanda Fi’il Mudhari’.)',
              'نَحْنُ نَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ كُلَّ يَوْمٍ وَأَنَا أَكْتُبُ المُفْرَدَاتِ الجَدِيْدَةَ فِي الدَّفْتَرِ لِأَفْهَمَ القُرْآنَ الكَرِيْمَ. (Kami sedang belajar bahasa Arab setiap hari dan saya menulis kosakata baru di buku tulis agar memahami Al-Qur’an—memakai awalan ن untuk nahnu dan أ untuk ana.)',
              'ثُمَّ دَخَلَ الأُسْتَاذُ الفَصْلَ وَقَالَ لِلتَّلَامِيْذِ: يَا يُوْسُفُ، اِقْرَأْ كِتَابَكَ بِاجْتِهَادٍ وَاُكْتُبْ وَاجِبَكَ بِخَطٍّ جَمِيْلٍ! (Kemudian guru masuk kelas dan berkata kepada para siswa: Wahai Yusuf, bacalah bukumu dengan sungguh-sungguh dan tulislah tugasmu dengan tulisan yang indah—menggunakan Fi’il Amr berakhiran sukun.)',
            ],
            sumber: 'Adaptasi Buku Bahasa Arab MI Kelas VI KMA 183 Kemenag RI',
          },
          artikel: {
            judul: "Ringkasan Pintar: Trik Rumus ANAYTA untuk Membedakan 3 Jenis Fi'il",
            isi: [
              "Cara super cepat membedakan tiga fi'il Arab: 1) Fi'il Madhi = lampau/sudah selesai (pola dasar 3 huruf: كَتَبَ, قَرَأَ, ذَهَبَ), sering bersama أَمْسِ (kemarin); 2) Fi'il Mudhari' = sedang/akan dikerjakan, PASTI diawali huruf ANAYTA (أ، ن، ي، ت) dan sering bersama الآنَ (sekarang); 3) Fi'il Amr = kata perintah, berakhiran sukun (اُكْتُبْ, اِقْرَأْ, اِجْلِسْ).",
              'Untuk subjek أَنَا (saya), pakai awalan hamzah أَ (أَكْتُبُ); untuk نَحْنُ (kami), pakai نَ (نَكْتُبُ); untuk هُوَ (dia lk), pakai يَ (يَكْتُبُ).',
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
              soal: 'Berdasarkan catatan harian Yusuf di atas, kata kerja yang menunjukkan perintah guru kepada Yusuf ("Bacalah!") adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Catatan Harian Yusuf',
                paragraf: [
                  'أَمْسِ ذَهَبَ يُوْسُفُ إِلَى المَكْتَبَةِ. الآنَ يَكْتُبُ الدَّرْسَ، ثُمَّ قَالَ الأُسْتَاذُ: اِقْرَأْ كِتَابَكَ!',
                ],
              },
              benar: "اِقْرَأْ (Iqra'!) sebagai Fi'il Amr",
              salah: ["ذَهَبَ (Dzahaba) sebagai Fi'il Mudhari'", 'يَكْتُبُ (Yaktubu) sebagai kata benda', 'أَمْسِ (Amsi) sebagai kata kerja perintah'],
              pembahasan: "Kata اِقْرَأْ (Iqra'!) berharakat sukun di akhir merupakan Fi'il Amr (kata kerja perintah) yang berarti 'Bacalah!'.",
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel tasrif di atas! Jika seorang guru meminta siswa menulis di buku catatan ("Tulislah!"), bentuk Fi’il Amr yang tepat adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: "Tabel Tasrif Fi'il Dasar",
                kolom: ['Arti', "Fi'il Madhi", "Fi'il Mudhari'", "Fi'il Amr"],
                baris: [
                  ['Menulis', 'كَتَبَ', 'يَكْتُبُ', 'اُكْتُبْ'],
                  ['Membaca', 'قَرَأَ', 'يَقْرَأُ', 'اِقْرَأْ'],
                  ['Duduk', 'جَلَسَ', 'يَجْلِسُ', 'اِجْلِسْ'],
                ],
              },
              benar: 'اُكْتُبْ (Uktub!)',
              salah: ['كَتَبَ (Kataba)', 'يَجْلِسُ (Yajlisu)', 'قَرَأَ (Qara’a)'],
              pembahasan: 'Pada baris Menulis kolom Fi’il Amr tertulis اُكْتُبْ (Uktub!) yang berarti "Tulislah!".',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi belajar literasi di atas! Kata kerja yang tepat untuk melengkapi kalimat "أَنَا ... الدَّرْسَ الآنَ" (Saya sedang menulis pelajaran sekarang) adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Kegiatan Menulis di Kelas',
                gambarFile: GENERATED_IMAGES.literasiDigital,
                keterangan: 'Aktivitas belajar yang sedang dilakukan sekarang memakai pola Fi’il Mudhari’.',
              },
              benar: 'أَكْتُبُ (Aktubu)',
              salah: ['كَتَبَ (Kataba)', 'اُكْتُبْ (Uktub)', 'يَكْتُبُ (Yaktubu)'],
              pembahasan: 'Untuk subjek أَنَا (Ana = saya) pada waktu sekarang (الآنَ), Fi’il Mudhari’ diawali huruf hamzah أَ menjadi أَكْتُبُ.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
