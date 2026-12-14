import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PLH: SumberMeta = {
  jenis: 'modul-lokal',
  judul: 'Pendidikan Lingkungan Hidup (PLH) & Sekolah Adiwiyata SD/MI Jawa Timur Kelas VI',
  penulis: 'Tim Guru Adiwiyata Dinas Lingkungan Hidup & Dinas Pendidikan Jawa Timur',
  penerbit: 'Modul Mulok & Program Adiwiyata SD/MI Jawa Timur',
  tahun: 2024,
  halaman: 'Bab 3–4 (Semester Genap)',
  url: 'https://dispendik.sidoarjokab.go.id',
};

export const MAPEL_PLH: MapelData = {
  id: 'plh',
  nama: 'Pendidikan Lingkungan Hidup (PLH / Adiwiyata)',
  singkatan: 'PLH / Adiwiyata',
  kategori: 'mulok',
  jenisSekolah: 'SD / MI Adiwiyata · Mulok',
  opsional: true,
  warnaBlok: '#15803d',
  warnaAksen: '#4ade80',
  ikon: 'lingkungan',
  deskripsi: 'Sesuai muatan lokal PLH dan program Sekolah Adiwiyata Jawa Timur & Sidoarjo Kelas VI Semester Genap: Pengelolaan sampah terpadu 3R, kompos & eco-enzyme, bank sampah sekolah, konservasi air bersih, energi ramah lingkungan, serta pelestarian mangrove pesisir Sidoarjo.',
  bukuUtama: BUKU_PLH,
  cpUtama: 'Mempraktikkan gaya hidup berkelanjutan melalui pemilahan dan daur ulang sampah 3R, pembuatan kompos, konservasi air serta energi bersih, dan kepedulian ekosistem pesisir Sidoarjo.',
  bab: [
    {
      id: 'plh-b3',
      mapelId: 'plh',
      babNo: 3,
      judul: 'Pengelolaan Sampah 3R, Bank Sampah & Kompos Sekolah',
      ringkasan: 'Memilah sampah organik, anorganik, dan B3, menerapkan prinsip Reduce–Reuse–Recycle, serta mengolah sampah organik menjadi kompos atau eco-enzyme.',
      ikon: 'lingkungan',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan kurikulum Sekolah Adiwiyata Nasional dan Muatan Lokal PLH SD/MI Jawa Timur.',
      halamanBuku: 'Bab 3',
      subBab: [
        buildSubBab({
          id: 'plh-b3-s1',
          mapelId: 'plh',
          mapelNama: 'Pendidikan Lingkungan Hidup (PLH / Adiwiyata)',
          babNo: 3,
          babJudul: 'Pengelolaan Sampah 3R, Bank Sampah & Kompos Sekolah',
          subBabNo: 1,
          subBabJudul: 'Pemilahan Sampah, Bank Sampah, Kompos, dan Eco-Enzyme',
          halamanBuku: 'Bab 3',
          sumberBuku: { ...BUKU_PLH, halaman: 'Bab 3 (Semester Genap)' },
          cp: ['Mengklasifikasikan jenis sampah serta mengaplikasikan pengelolaan 3R (Reduce, Reuse, Recycle), kompos, dan bank sampah sekolah.'],
          atp: [
            'Membedakan tiga wadah sampah utama: organik (hijau), anorganik (kuning), dan B3 berbahaya (merah).',
            'Menjelaskan proses pembuatan kompos sederhana dari daun gugur taman sekolah dan manfaat bank sampah.',
          ],
          pengantarSuara: 'Salam lestari pejuang Adiwiyata! Di bab PLH ini kita belajar mengubah tumpukan sampah sekolah menjadi kompos subur, tabungan bank sampah, dan karya bermanfaat lewat gerakan 3R!',
          pemantik: [
            'Mengapa membakar sampah plastik di halaman sekolah sangat berbahaya bagi pernapasan dan lingkungan?',
            'Apa perbedaan antara Reduce (mengurangi) dan Reuse (menggunakan ulang) saat membawa bekal ke sekolah?',
          ],
          pengertian: {
            istilahUtama: 'Prinsip 3R & Pemilahan Sampah',
            definisi: 'Sistem pengelolaan limbah ramah lingkungan dimulai dari pemilahan sumber (organik, anorganik, B3) diikuti tiga langkah utama: Reduce (mengurangi timbulan sampah), Reuse (memakai kembali), dan Recycle (mendaur ulang menjadi produk baru).',
            penekanan: 'Langkah paling ramah lingkungan adalah Reduce: mencegah terciptanya sampah plastik sekali pakai dengan membawa botol minum dan kotak bekal sendiri.',
          },
          artikel: {
            judul: 'Artikel SIBER: Dari Kotak Bekal Kelas 6 Menuju Sekolah Adiwiyata Mandiri',
            isi: [
              'Banyak sekolah dasar dan madrasah di Kabupaten Sidoarjo meraih predikat Sekolah Adiwiyata karena membiasakan siswanya bertanggung jawab atas sampah masing-masing. Di halaman sekolah tersedia tiga jenis tempat sampah: tempat sampah hijau untuk daun dan sisa makanan (organik), tempat sampah kuning untuk botol plastik dan kertas bersih (anorganik), serta tempat sampah merah untuk baterai bekas atau pecahan kaca (B3).',
              'Sampah daun dari halaman sekolah dikumpulkan ke dalam komposter atau lubang biopori untuk diurai mikroorganisme menjadi pupuk kompos bagi tanaman toga dan kebun sekolah. Sementara botol plastik bersih ditabung ke Bank Sampah sekolah dan hasilnya dicatat di buku tabungan siswa.',
            ],
            pesanInti: 'Memilah sampah sejak dari sumber dan membawa wadah guna ulang mencegah pencemaran tanah, sungai, serta selokan kota.',
          },
          teksBacaan: {
            judul: 'Aksi Bank Sampah dan Biopori di Sekolah Adiwiyata Porong',
            isi: [
              'Setiap Jumat pagi sebelum kegiatan olahraga bersama dimulai, para kader lingkungan kelas VI di sebuah SD Adiwiyata Porong bersiap di pos Bank Sampah sekolah. Mereka menimbang setoran botol plastik minuman bersih dan kardus bekas yang sudah dilipat rapi dari masing-masing kelas, lalu mencatat perolehan saldo ke buku tabungan lingkungan.',
              'Sebelum diterima ke wadah daur ulang berwarna kuning, botol plastik harus dikosongkan dari sisa air serta dilepas tutupnya agar nilai jual dan mutu daur ulangnya meningkat. Siswa juga memisahkan limbah berbahaya seperti baterai jam dinding bekas ke tempat sampah merah khusus B3 supaya tidak mencemari tanah sekolah.',
              'Di sisi lain halaman, regu kebun mengumpulkan daun mangga dan ranting kecil yang gugur untuk dimasukkan ke delapan lubang resapan biopori dan komposter kelas. Sampah organik dari wadah hijau tersebut akan diurai secara alami oleh cacing tanah dan mikroorganisme hingga berubah menjadi pupuk kompos subur bagi tanaman obat keluarga.',
              'Berkat kebiasaan memilah sampah sejak dari sumber dan membawa kotak bekal serta botol minum sendiri (prinsip Reduce dan Reuse), halaman sekolah tidak lagi tergenang air saat hujan lebat. Seluruh warga sekolah merasakan suasana belajar yang bersih, sejuk, dan bebas dari timbunan sampah plastik.',
            ],
            sumber: 'Teks bacaan SIBER berbasis program Adiwiyata Sidoarjo.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Membawa tumbler dan kotak bekal guna ulang', uraian: 'Mengurangi puluhan kemasan plastik dan sedotan sekali pakai setiap pekan sebagai wujud nyata prinsip Reduce.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Mengelola Bank Sampah & lubang resapan biopori', uraian: 'Mengisi lubang biopori halaman sekolah dengan daun gugur agar menjadi kompos sekaligus mempercepat resapan air hujan.' },
            { konteks: 'Rumah', judul: 'Membuat eco-enzyme dari kulit buah', uraian: 'Memfermentasi sisa kulit jeruk atau nanas bersama gula merah dan air menjadi cairan pembersih lantai alami.' },
          ],
          kosakata: [
            { istilah: 'Sampah Organik', arti: 'Sampah berasal dari sisa makhluk hidup (daun kering, sisa sayur, kulit buah) yang mudah membusuk terurai secara alami.', contohKalimat: 'Sampah organik diolah menjadi pupuk kompos yang menyuburkan taman sekolah.' },
            { istilah: 'Sampah Anorganik', arti: 'Sampah buatan manusia seperti plastik, kaleng, kaca, dan logam yang sulit terurai tanah dalam waktu singkat.', contohKalimat: 'Botol minuman bekas termasuk sampah anorganik yang dapat disetor ke bank sampah.' },
            { istilah: 'Limbah B3', arti: 'Bahan Berbahaya dan Beracun seperti baterai bekas, lampu neon pecah, dan kaleng obat nyamuk yang harus dipisah khusus.', contohKalimat: 'Baterai bekas tidak boleh dibuang ke tempat sampah biasa karena mencemari air tanah.' },
            { istilah: 'Reduce & Reuse', arti: 'Reduce berarti mengurangi penggunaan barang sekali pakai; Reuse berarti memakai ulang wadah atau benda yang masih layak.', contohKalimat: 'Membawa tas kain saat belanja adalah contoh Reduce sekaligus Reuse.' },
            { istilah: 'Biopori & Komposter', arti: 'Biopori adalah lubang resapan silindris di tanah yang diisi sampah organik untuk meresapkan air hujan dan membuat kompos.', contohKalimat: 'Lubang biopori membantu mencegah genangan banjir di halaman sekolah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Kode Warna Pemilahan Sampah Sekolah Adiwiyata',
              paragraf: [
                'Warna hijau menampung sampah organik basah/kering yang mudah terurai. Warna kuning menampung sampah anorganik kering layak daur ulang (plastik bersih, kardus, kertas). Warna merah menampung limbah B3 yang membutuhkan penanganan aman khusus.',
              ],
            },
            {
              subjudul: '2. Mengenal Bank Sampah dan Daur Ulang Kreatif (Recycle)',
              paragraf: [
                'Di Bank Sampah, sampah anorganik terpilah ditimbang dan dihargai sesuai nilai ekonomi, melatih jiwa menabung sekaligus menjaga kebersihan. Barang bekas yang masih kuat dapat pula didaur ulang menjadi pot tanaman hias atau kerajinan ecobrick.',
              ],
            },
          ],
          tabel: {
            judul: 'Panduan Pemilahan dan Pengolahan Sampah Berkelanjutan',
            kolom: ['Jenis Sampah', 'Warna Wadah Umum', 'Cara Pengolahan Terbaik'],
            baris: [
              ['Organik (daun, sisa buah/sayur)', 'Hijau', 'Komposter, lubang biopori, atau cairan eco-enzyme'],
              ['Anorganik (botol PET, kardus, kaleng)', 'Kuning', 'Setor ke Bank Sampah atau kerajinan daur ulang (Recycle)'],
              ['Limbah B3 (baterai, lampu neon, pecahan kaca)', 'Merah', 'Kumpulkan terpisah ke pengelola limbah berizin, jangan dibakar'],
            ],
          },
          hafalkan: [
            { judul: '3R', isi: 'Reduce (Kurangi), Reuse (Gunakan kembali), Recycle (Daur ulang).' },
            { judul: 'Wadah Sampah Hijau', isi: 'Khusus sampah organik yang mudah membusuk menjadi kompos.' },
            { judul: 'Wadah Sampah Kuning', isi: 'Khusus sampah anorganik layak daur ulang (plastik, kertas, logam).' },
            { judul: 'Wadah Sampah Merah', isi: 'Khusus limbah B3 (Bahan Berbahaya dan Beracun) seperti baterai.' },
            { judul: 'Manfaat Biopori', isi: 'Mencegah genangan air hujan sekaligus memproduksi kompos tanah.' },
          ],
          latihanBerpikir: [
            'Mengapa kantong plastik atau botol air minum yang sudah dibuang ke sungai butuh waktu ratusan tahun untuk hancur dan merusak ekosistem tambak?',
            'Rancanglah satu program aksi pengurangan sampah plastik selama satu minggu di kelasmu!',
          ],
          tahukahKamu: 'Satu botol plastik PET memerlukan sekitar 450 tahun untuk terurai di alam bebas, namun dapat langsung didaur ulang menjadi serat benang pakaian atau pot tanaman jika dipilah bersih sejak dari sekolah.',
          persiapanSMP: 'Kebiasaan memilah sampah dan mengelola program bank sampah sekolah menjadi bekal aktivitas kader lingkungan Adiwiyata tingkat SMP.',
          rangkuman: [
            'Pemilahan sampah organik (hijau), anorganik (kuning), dan B3 (merah) mencegah pencemaran tanah dan perairan.',
            'Prinsip 3R, lubang biopori, komposter, serta Bank Sampah menjadikan sekolah bersih sekaligus bernilai edukatif.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.kriyaDaurUlang,
              caption: 'Siswa mempraktikkan prinsip 3R dan mengolah barang bekas menjadi karya bernilai di sekolah Adiwiyata. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi siswa melakukan daur ulang sampah',
              prompt: 'Flat vector Indonesian students recycling materials creatively',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Membawa botol minum isi ulang (tumbler) dan kotak makan sendiri ke sekolah untuk menghindari kemasan sekali pakai merupakan contoh penerapan prinsip ....',
              benar: 'Reduce dan Reuse',
              salah: ['Pembakaran terbuka', 'Pembuangan B3', 'Pencemaran sungai'],
              pembahasan: 'Memakai tumbler mengurangi (reduce) timbulnya sampah kemasan baru dan menggunakan kembali (reuse) wadah yang sama setiap hari.',
              level: 'mudah',
            },
            {
              soal: 'Dalam standar tempat sampah terpilah Sekolah Adiwiyata, limbah baterai bekas, pecahan bohlam lampu, dan kaleng obat nyamuk harus dimasukkan ke wadah berwarna ....',
              benar: 'Merah (Limbah B3)',
              salah: ['Hijau (Organik)', 'Kuning (Anorganik bersih)', 'Biru (Sisa makanan)'],
              pembahasan: 'Limbah Bahan Berbahaya dan Beracun (B3) ditempatkan pada wadah merah dan tidak boleh dicampur kompos.',
              level: 'mudah',
            },
            {
              soal: 'Manfaat ganda pembuatan lubang resapan biopori yang diisi sampah daun gugur di halaman sekolah adalah ....',
              benar: 'Mempercepat penyerapan air hujan ke tanah dan menghasilkan kompos alami',
              salah: ['Mempercepat pembakaran plastik bekas', 'Menghasilkan energi listrik tegangan tinggi', 'Meningkatkan kadar racun air tanah'],
              pembahasan: 'Lubang biopori meningkatkan daya serap tanah saat hujan deras sekaligus mengomposkan daun gugur.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Aksi Bank Sampah dan Biopori di Sekolah Adiwiyata Porong", jenis sampah yang dimasukkan kader kebun ke dalam lubang biopori adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Aksi Bank Sampah dan Biopori di Sekolah Adiwiyata Porong',
                paragraf: [
                  'Botol plastik bersih disetor ke Bank Sampah, sedangkan daun mangga gugur dimasukkan ke lubang biopori di taman sekolah.',
                ],
              },
              benar: 'Daun mangga gugur (sampah organik)',
              salah: ['Botol plastik minuman', 'Baterai jam dinding bekas', 'Pecahan kaca jendela'],
              pembahasan: 'Lubang biopori diisi sampah organik seperti dedaunan gugur yang mudah terurai menjadi kompos.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel pemilahan sampah di bawah ini, pasangan jenis sampah dan warna wadah Adiwiyata yang tepat adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Panduan Pemilahan Sampah Sekolah Adiwiyata',
                kolom: ['Jenis Sampah', 'Warna Wadah', 'Cara Pengolahan'],
                baris: [
                  ['Organik (daun, sisa buah)', 'Hijau', 'Komposter atau lubang biopori'],
                  ['Anorganik (botol PET, kardus)', 'Kuning', 'Bank Sampah atau daur ulang'],
                  ['Limbah B3 (baterai, pecahan kaca)', 'Merah', 'Kumpulkan terpisah ke pengelola berizin'],
                ],
              },
              benar: 'Sampah organik ke wadah hijau, anorganik ke kuning, dan limbah B3 ke merah',
              salah: ['Baterai bekas ke wadah hijau untuk kompos', 'Daun kering ke wadah merah sebagai limbah beracun', 'Botol plastik ke wadah merah untuk dibakar'],
              pembahasan: 'Sesuai tabel: hijau untuk organik, kuning untuk anorganik bersih, dan merah untuk limbah B3.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'plh-b4',
      mapelId: 'plh',
      babNo: 4,
      judul: 'Konservasi Air, Energi Bersih & Mangrove Pesisir Sidoarjo',
      ringkasan: 'Memahami cara menghemat air dan listrik di sekolah maupun rumah serta peran vital hutan bakau (mangrove) di pesisir timur Sidoarjo dalam mencegah abrasi dan menjaga tambak.',
      ikon: 'lingkungan',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Pendidikan Lingkungan Hidup Muatan Lokal Jawa Timur / Kabupaten Sidoarjo.',
      halamanBuku: 'Bab 4',
      subBab: [
        buildSubBab({
          id: 'plh-b4-s1',
          mapelId: 'plh',
          mapelNama: 'Pendidikan Lingkungan Hidup (PLH / Adiwiyata)',
          babNo: 4,
          babJudul: 'Konservasi Air, Energi Bersih & Mangrove Pesisir Sidoarjo',
          subBabNo: 1,
          subBabJudul: 'Hemat Air–Energi dan Pelestarian Mangrove Pesisir',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_PLH, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Menunjukkan perilaku hemat air bersih dan energi listrik serta menjelaskan peran ekosistem mangrove bagi kawasan pesisir.'],
          atp: [
            'Menerapkan perilaku konservasi air bersih dan hemat energi di rumah serta sekolah.',
            'Menjelaskan manfaat ekologis dan ekonomi hutan bakau (mangrove) di pesisir Sidoarjo bagi kehidupan masyarakat.',
          ],
          pengantarSuara: 'Mari jaga air bersih, listrik kita, dan benteng hijau pesisir Sidoarjo! Hari ini kita belajar peran penting pohon bakau (mangrove) dan kebiasaan hemat energi setiap hari!',
          pemantik: [
            'Mengapa daerah pesisir seperti Sedati, Buduran, dan Jabon di Sidoarjo sangat membutuhkan sabuk hijau hutan mangrove?',
            'Apa kebiasaan kecil di ruang kelas sebelum pulang sekolah yang bisa menghemat banyak energi listrik?',
          ],
          pengertian: {
            istilahUtama: 'Konservasi Air, Energi & Ekosistem Mangrove',
            definisi: 'Upaya pelestarian sumber daya air bersih agar tidak terbuang atau tercemar, efisiensi pemakaian energi listrik menuju sumber terbarukan, serta perlindungan hutan bakau (mangrove) sebagai penyangga garis pantai dari abrasi.',
            penekanan: 'Akar tunjang pohon mangrove mampu meredam gelombang pasang, menahan pengikisan pantai (abrasi), menjadi tempat pemijahan ikan dan kepiting, serta menyerap karbon.',
          },
          artikel: {
            judul: 'Artikel SIBER: Sabuk Hijau Mangrove Pesisir Sidoarjo Penjaga Tambak dan Laut',
            isi: [
              'Sebagai wilayah delta sungai di pesisir timur Jawa Timur, Kabupaten Sidoarjo memiliki kawasan tambak produktif dan hutan mangrove penting—mulai dari wilayah Sedati, Tlocor di Jabon, hingga Kepetingan. Hutan bakau dengan akar kuatnya berfungsi sebagai benteng alami yang menahan abrasi gelombang laut sekaligus mencegah intrusi air laut asin masuk ke air sumur warga.',
              'Selain menjaga pesisir, konservasi dimulai dari ruang kelas masing-masing: mematikan keran air wudu rapat-rapat setelah selesai, mematikan kipas angin serta lampu kelas saat cahaya matahari sudah cukup terang, dan menanam tanaman pelindung di sekitar pagar sekolah.',
            ],
            pesanInti: 'Menjaga alam pesisir dengan menanam mangrove serta menghemat air dan listrik merupakan tanggung jawab bersama warga Jawa Timur.',
          },
          teksBacaan: {
            judul: 'Kunjungan Edukasi Mangrove Pesisir Tlocor Sidoarjo',
            isi: [
              'Pagi itu rombongan siswa kelas VI mengikuti kegiatan wisata edukasi lingkungan dengan menanam ratusan bibit pohon bakau atau mangrove di kawasan pesisir Tlocor, Kecamatan Jabon, Kabupaten Sidoarjo. Setibanya di lokasi dermaga pesisir, pemandu lapangan mengajak siswa mengamati deretan akar tunjang pohon bakau yang mencengkeram kuat tanah lumpur pasang surut.',
              'Pemandu menjelaskan bahwa sabuk hijau hutan mangrove bekerja sebagai benteng alami yang meredam hantaman gelombang laut sehingga tanggul tambak milik warga pesisir terlindung dari bahaya pengikisan pantai atau abrasi. Selain menahan ombak, ekosistem bakau yang lebat juga membantu menyaring lumpur sungai dan mencegah masuknya intrusi air laut asin ke sumur penduduk.',
              'Ketika berjalan menyusuri jembatan kayu di sela-sela rimbunan mangrove, siswa melihat langsung banyak kepiting bakau merayap di akar serta anak ikan bandeng dan udang kecil berlindung di perairan payau yang tenang. Mereka juga belajar bahwa kawasan bakau mampu menyerap gas karbon dioksida berkali-kali lipat lebih banyak daripada hutan daratan biasa.',
              'Pengalaman langsung di pesisir Tlocor menumbuhkan kesadaran mendalam bagi para siswa bahwa menjaga kelestarian mangrove berarti ikut menjaga sumber penghidupan para petambak Sidoarjo. Sepulang kunjungan, mereka berjanji menerapkan aksi konservasi sehari-hari dengan tidak membuang sampah plastik ke sungai, menutup keran air rapat, serta mematikan lampu kelas yang tidak dipakai.',
            ],
            sumber: 'Teks bacaan SIBER berbasis lingkungan pesisir Kabupaten Sidoarjo.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Ekosistem mangrove kawasan Tlocor & Sedati', uraian: 'Akar mangrove menjadi tempat hidup kepiting bakau, udang, dan ikan kecil sebelum berpindah ke tambak warga.' },
            { konteks: 'Sekolah', judul: 'Piket duta hemat air dan listrik', uraian: 'Ketua regu piket memastikan semua keran toilet tertutup rapat dan seluruh sakelar lampu dimatikan sepulang sekolah.' },
            { konteks: 'Rumah', judul: 'Menampung air hujan untuk menyiram tanaman', uraian: 'Memanfaatkan air bilasan cucian sayur/buah untuk menyiram tanaman pot pekarangan.' },
          ],
          kosakata: [
            { istilah: 'Mangrove (Bakau)', arti: 'Tumbuhan pesisir berpohon akar tunjang/napas yang tumbuh di kawasan pasang surut air payau.', contohKalimat: 'Penanaman bibit mangrove rutin dilakukan warga di pesisir Tlocor, Jabon, Sidoarjo.' },
            { istilah: 'Abrasi', arti: 'Pengikisan wilayah daratan pantai oleh hantaman gelombang laut dan arus pasang surut yang terus-menerus.', contohKalimat: 'Hutan mangrove yang lebat mampu mengurangi laju abrasi garis pantai.' },
            { istilah: 'Intrusi Air Laut', arti: 'Peresapan air laut yang asin ke lapisan air tawar di daratan sehingga air sumur menjadi payau.', contohKalimat: 'Menjaga tutupan mangrove dan mengurangi sedot air tanah berlebih mencegah intrusi air laut.' },
            { istilah: 'Konservasi Air', arti: 'Pengelolaan dan penghematan pemakaian air bersih agar cadangan air tanah tetap lestari.', contohKalimat: 'Menutup keran saat menyabuni tangan adalah langkah nyata konservasi air.' },
            { istilah: 'Energi Bersih', arti: 'Sumber energi ramah lingkungan yang tidak cepat habis dan rendah emisi karbon, seperti energi surya dan angin.', contohKalimat: 'Lampu penerangan jalan tenaga surya memakai energi bersih dari cahaya matahari.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Lima Manfaat Besar Hutan Mangrove bagi Warga Pesisir',
              paragraf: [
                'Pertama, menahan gelombang laut dan mencegah abrasi pantai. Kedua, menyaring lumpur dan limbah sebelum ke laut lepas. Ketiga, menjadi habitat alami ikan, udang, dan kepiting (silvofishery). Keempat, menyerap gas karbon dioksida jauh lebih besar dibanding hutan darat biasa. Kelima, sumber ekowisata edukatif bagi pelajar.',
              ],
            },
            {
              subjudul: '2. Langkah Konservasi Air dan Listrik di Kelas',
              paragraf: [
                'Gunakan air secukupnya saat berwudu atau mencuci tangan, manfaatkan ventilasi jendela dan pencahayaan alami siang hari sebelum menyalakan lampu atau AC, dan cabut steker alat elektronik yang tidak dipakai.',
              ],
            },
          ],
          tabel: {
            judul: 'Aksi Konservasi Lingkungan di Sekolah, Rumah, dan Wilayah Pesisir',
            kolom: ['Bidang Konservasi', 'Masalah Lingkungan', 'Solusi Nyata Pelajar & Warga'],
            baris: [
              ['Air Bersih', 'Keran bocor & pemborosan air sumur', 'Tutup keran rapat, manfaatkan air bilasan bersih, buat biopori'],
              ['Energi Listrik', 'Lampu & kipas menyala di ruang kosong', 'Matikan sakelar saat istirahat/pulang, buka tirai jendela siang'],
              ['Pesisir & Tambak', 'Abrasi garis pantai dan rusaknya habitat ikan', 'Tanam dan rawat mangrove tanpa membuang sampah ke sungai'],
            ],
          },
          hafalkan: [
            { judul: 'Fungsi Utama Akar Mangrove', isi: 'Menahan abrasi gelombang laut dan menjadi tempat hidup biota laut muda.' },
            { judul: 'Pengertian Abrasi', isi: 'Pengikisan pantai akibat hantaman ombak dan arus air laut.' },
            { judul: 'Pengertian Intrusi Air Laut', isi: 'Masuknya air asin ke lapisan air tawar daratan.' },
            { judul: 'Cara Hemat Listrik Kelas', isi: 'Memanfaatkan cahaya matahari alami siang hari dan mematikan lampu saat ruangan kosong.' },
            { judul: 'Hubungan Mangrove & Tambak', isi: 'Sistem silvofishery memadukan perlindungan mangrove dengan budidaya ikan/udang sehat.' },
          ],
          latihanBerpikir: [
            'Mengapa menebang seluruh hutan mangrove di tepi tambak justru merugikan para petambak dalam jangka panjang?',
            'Jika listrik sekolah sebagian besar berasal dari pembangkit batu bara, jelaskan hubungan kebiasaan mematikan kipas kosong dengan pengurangan polusi udara!',
          ],
          tahukahKamu: 'Hutan mangrove mampu menyimpan karbon dioksida hingga tiga sampai lima kali lebih banyak per hektare dibandingkan hutan hujan tropis daratan—karenanya dijuluki penjaga Karbon Biru (Blue Carbon).',
          persiapanSMP: 'Pemahaman tentang konservasi sumber daya alam, abrasi, dan energi bersih memperkuat pembelajaran IPA Biologi serta IPS Geografi lingkungan di jenjang SMP.',
          rangkuman: [
            'Konservasi air dan energi dimulai dari kedisiplinan menutup keran serta mematikan alat listrik saat tidak digunakan.',
            'Ekosistem mangrove di pesisir Sidoarjo berfungsi vital mencegah abrasi, menahan intrusi air laut, menjaga biota tambak, dan menyerap karbon.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.energiTerbarukan,
              caption: 'Penggunaan energi bersih ramah lingkungan dan kepedulian pelajar terhadap alam menjaga kelestarian bumi masa depan. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi energi bersih ramah lingkungan',
              prompt: 'Flat vector renewable energy and green school landscape',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Pengikisan garis pantai daratan oleh hantaman ombak dan arus laut yang dapat dicegah dengan menanam hutan mangrove disebut ....',
              benar: 'Abrasi',
              salah: ['Erupsi', 'Kondensasi', 'Reboisasi'],
              pembahasan: 'Abrasi adalah pengikisan daratan pantai oleh tenaga gelombang laut; akar bakau sangat efektif meredam hantamannya.',
              level: 'mudah',
            },
            {
              soal: 'Berikut merupakan manfaat ekologis hutan mangrove di pesisir timur Kabupaten Sidoarjo, KECUALI ....',
              benar: 'Meningkatkan suhu udara pantai dan memicu kekeringan tambak',
              salah: ['Menahan abrasi gelombang laut', 'Menjadi habitat pengasuhan udang, ikan, dan kepiting muda', 'Mencegah intrusi air laut asin ke air tanah daratan'],
              pembahasan: 'Mangrove justru menyejukkan iklim mikro pesisir, mencegah abrasi, dan menjaga kesuburan biota tambak.',
              level: 'sedang',
            },
            {
              soal: 'Tindakan hemat energi listrik dan air yang paling tepat diterapkan petugas piket kelas sebelum pulang sekolah adalah ....',
              benar: 'Memastikan semua keran air tertutup rapat serta sakelar lampu dan kipas dalam posisi mati',
              salah: ['Membiarkan kipas angin berputar semalaman agar kelas dingin', 'Membuka keran toilet terus-menerus supaya lantai basah', 'Menyalakan semua lampu meski matahari masih terik'],
              pembahasan: 'Memastikan seluruh keran tertutup dan listrik mati saat ruang tak terpakai merupakan langkah konkret konservasi energi.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan teks "Kunjungan Edukasi Mangrove Pesisir Tlocor Sidoarjo", dua manfaat langsung hutan bakau yang diamati siswa adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Kunjungan Edukasi Mangrove Pesisir Tlocor Sidoarjo',
                paragraf: [
                  'Akar tunjang bakau menahan hantaman gelombang agar tambak tidak abrasi, serta menjadi tempat berlindung kepiting dan anak ikan.',
                ],
              },
              benar: 'Menahan abrasi gelombang laut serta menjadi habitat perlindungan kepiting dan anak ikan',
              salah: ['Menghasilkan batu bara dan menaikkan gelombang pasang', 'Menyumbat aliran sungai agar tambak kekeringan', 'Menjadikan air sumur warga semakin asin'],
              pembahasan: 'Akar bakau melindungi tambak dari abrasi sekaligus menjadi tempat asuhan biota laut muda.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel aksi konservasi di bawah ini, langkah paling tepat menghemat energi listrik kelas pada siang hari cerah adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Aksi Konservasi di Sekolah dan Pesisir',
                kolom: ['Bidang Konservasi', 'Masalah Lingkungan', 'Solusi Nyata Pelajar'],
                baris: [
                  ['Air Bersih', 'Keran bocor & boros air', 'Tutup keran rapat, buat biopori'],
                  ['Energi Listrik', 'Lampu & kipas menyala di ruang kosong', 'Matikan sakelar saat kosong, buka tirai jendela siang'],
                  ['Pesisir & Tambak', 'Abrasi garis pantai', 'Tanam dan rawat mangrove tanpa buang sampah ke sungai'],
                ],
              },
              benar: 'Membuka tirai jendela memanfaatkan cahaya matahari dan mematikan lampu saat kelas kosong',
              salah: ['Menutup rapat jendela lalu menyalakan seluruh lampu ruangan', 'Menghidupkan kipas angin sepanjang jam istirahat kosong', 'Membuang sampah plastik ke sungai agar cepat hanyut ke laut'],
              pembahasan: 'Sesuai tabel, pencahayaan alami siang hari dan mematikan sakelar saat ruang kosong menghemat energi listrik.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
