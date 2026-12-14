import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_INF: SumberMeta = {
  jenis: 'kurikulum',
  judul: 'Panduan Mata Pelajaran Pilihan Koding dan Kecerdasan Artifisial (KKA) & Informatika Fase C (Kelas VI)',
  penulis: 'Tim Pusat Kurikulum dan Pembelajaran Kemendikdasmen',
  penerbit: 'BSKAP Kemendikdasmen RI (SIBI)',
  tahun: 2025,
  halaman: 'Modul 3–4 (Semester Genap)',
  url: 'https://kurikulum.kemdikbud.go.id',
};

export const MAPEL_INFORMATIKA: MapelData = {
  id: 'informatika',
  nama: 'Informatika / Koding & Kecerdasan Artifisial',
  singkatan: 'Informatika / KKA',
  kategori: 'mulok',
  jenisSekolah: 'SD / MI · Mapel Pilihan KKA',
  opsional: true,
  warnaBlok: '#4338ca',
  warnaAksen: '#818cf8',
  ikon: 'bintang',
  deskripsi: 'Sesuai Kurikulum Koding & Kecerdasan Artifisial (KKA) Fase C Kelas VI Semester Genap: Berpikir komputasional, algoritma blok pemrograman (Scratch), literasi keamanan digital, dan etika memanfaatkan AI secara jujur.',
  bukuUtama: BUKU_INF,
  cpUtama: 'Menerapkan berpikir komputasional untuk memecahkan masalah sederhana dengan algoritma blok (urutan, percabangan, perulangan) serta memahami keamanan digital dan penggunaan AI yang etis.',
  bab: [
    {
      id: 'inf-b3',
      mapelId: 'inf-b3'.startsWith('inf') ? 'informatika' : 'informatika',
      babNo: 3,
      judul: 'Berpikir Komputasional & Pemrograman Blok (Algoritma)',
      ringkasan: 'Memecahkan masalah dengan dekomposisi, pengenalan pola, abstraksi, dan menyusun algoritma blok Scratch menggunakan input, percabangan if-else, serta perulangan (loop).',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Capaian Pembelajaran Fase C Koding & Kecerdasan Artifisial Kemendikdasmen.',
      halamanBuku: 'Modul 3',
      subBab: [
        buildSubBab({
          id: 'inf-b3-s1',
          mapelId: 'informatika',
          mapelNama: 'Informatika / Koding & Kecerdasan Artifisial',
          babNo: 3,
          babJudul: 'Berpikir Komputasional & Pemrograman Blok (Algoritma)',
          subBabNo: 1,
          subBabJudul: 'Algoritma Blok, Percabangan (If-Else), dan Perulangan (Loop)',
          halamanBuku: 'Modul 3',
          sumberBuku: { ...BUKU_INF, halaman: 'Modul 3 (Semester Genap)' },
          cp: ['Merancang solusi persoalan sehari-hari menggunakan prinsip berpikir komputasional dan menyusunnya menjadi algoritma blok berurutan, bercabang, dan berulang.'],
          atp: [
            'Menjelaskan empat pilar berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, algoritma).',
            'Membedakan fungsi blok urutan, kondisi if-else, dan perulangan (repeat/loop) dalam pemrograman visual.',
          ],
          pengantarSuara: 'Halo coder muda kelas 6! Di bab Informatika dan Koding ini kita melatih logika berpikir komputasional serta menyusun blok algoritma pintar tanpa harus pusing mengetik kode rumit!',
          pemantik: [
            'Mengapa resep memasak nasi goreng harus ditulis urut langkah demi langkah agar hasilnya berhasil?',
            'Bagaimana cara agar robot penyiram tanaman di kebun sekolah menyiram otomatis hanya jika tanahnya kering?',
          ],
          pengertian: {
            istilahUtama: 'Berpikir Komputasional & Algoritma Blok',
            definisi: 'Berpikir komputasional adalah cara merumuskan dan memecahkan masalah secara logis dan terstruktur menggunakan dekomposisi, pengenalan pola, abstraksi, dan penyusunan algoritma langkah-langkah.',
            penekanan: 'Komputer bekerja sangat patuh mengikuti urutan instruksi algoritma; kesalahan kecil (bug) pada urutan atau syarat kondisi membuat hasil program keliru.',
          },
          artikel: {
            judul: 'Artikel SIBER: Belajar Logika Koding Lewat Jadwal Harian dan Gim Edukasi',
            isi: [
              'Pemrograman komputer tidak melulu mengetik ratusan baris teks bahasa Inggris. Siswa kelas 6 di berbagai sekolah dasar dan madrasah memulai koding lewat pemrograman blok visual seperti Scratch atau Blockly—menyusun balok instruksi seperti kepingan puzzle.',
              'Supaya logika program ringkas dan efisien, programmer memakai blok Loop (perulangan) ketika instruksi yang sama perlu dijalankan berulang kali—misalnya menggambar keempat sisi persegi dengan "Ulangi 4 kali: maju 100 langkah, belok kanan 90 derajat"—serta blok If-Else untuk mengambil keputusan berdasarkan kondisi sensor atau skor.',
            ],
            pesanInti: 'Empat pilar berpikir komputasional membantu siswa menyelesaikan masalah besar dengan memecahnya menjadi langkah kecil yang terukur.',
          },
          teksBacaan: {
            judul: 'Simulasi Palang Pintu Kereta Api Porong di Scratch',
            isi: [
              'Kelompok koding kelas VI di sebuah sekolah dasar di Kecamatan Porong bekerja sama merancang proyek simulasi palang pintu kereta api otomatis menggunakan aplikasi pemrograman blok visual Scratch. Pertama-tama, mereka menerapkan pilar dekomposisi dengan memecah tugas proyek besar tersebut menjadi empat bagian kerja yang terukur: menggambar latar rel perlintasan, memasang sensor jarak kereta, merekam bunyi sirine peringatan, dan mengatur animasi naik-turun palang pintu.',
              'Setelah seluruh bagian siap, tim mulai menyusun logika program memakai blok percabangan If-Else dan blok perulangan (Loop). Apabila sensor mendeteksi kereta api sedang mendekat, program menjalankan perintah berulang untuk membunyikan sirine peringatan sekaligus menurunkan palang pintu secara perlahan; sebaliknya jika jalur rel terpantau kosong, kondisi Else membiarkan palang tetap terbuka bagi pengendara.',
              'Saat uji coba pertama dijalankan, sempat muncul bug kecil karena palang pintu justru bergerak naik menghadap ke langit ketika sensor berbunyi. Melalui proses debugging yang sabar, mereka menelusuri susunan balok kode dan menyadari angka derajat putaran sudut seharusnya bernilai negatif agar palang turun menutup jalan.',
              'Akhirnya simulasi berhasil berjalan mulus di depan kelas dan memukau teman-teman sekelasnya. Proyek sederhana ini membuktikan bahwa pengenalan pola, abstraksi informasi penting, dan urutan algoritma yang runtut mampu memecahkan persoalan keselamatan sehari-hari secara kreatif.',
            ],
            sumber: 'Teks bacaan SIBER berbasis pembelajaran KKA Fase C.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Membuat kuis interaktif di Scratch', uraian: 'Menggunakan blok If-Else: jika jawaban benar skor tambah 10, jika salah tampilkan pesan coba lagi.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Simulasi palang pintu kereta api otomatis', uraian: 'Merancang logika: Jika sensor mendeteksi kereta mendekat, bunyikan sirine dan turunkan palang.' },
            { konteks: 'Rumah', judul: 'Dekomposisi merapikan kamar', uraian: 'Memecah tugas besar menjadi langkah kecil: rapikan buku meja → lipat selimut → sapu lantai.' },
          ],
          kosakata: [
            { istilah: 'Dekomposisi', arti: 'Memecah masalah besar dan kompleks menjadi bagian-bagian kecil agar lebih mudah diselesaikan.', contohKalimat: 'Membuat acara pentas kelas dimulai dengan dekomposisi tugas dekorasi, konsumsi, dan MC.' },
            { istilah: 'Algoritma', arti: 'Urutan langkah-langkah logis yang disusun secara runtut untuk menyelesaikan suatu tugas.', contohKalimat: 'Algoritma menghitung luas persegi panjang dimulai dari memasukkan panjang dan lebar.' },
            { istilah: 'Loop (Perulangan)', arti: 'Struktur perintah pemrograman untuk mengulang sekumpulan instruksi beberapa kali atau selama kondisi terpenuhi.', contohKalimat: 'Blok Repeat 4 kali membuat karakter menggambar segi empat secara otomatis.' },
            { istilah: 'Percabangan (If-Else)', arti: 'Struktur keputusan yang menjalankan aksi berbeda bergantung pada benar atau salahnya suatu syarat.', contohKalimat: 'Jika nilai >= 75 maka tampilkan Lulus, selain itu tampilkan Belajar Lagi.' },
            { istilah: 'Debugging', arti: 'Proses mencari, melacak, dan memperbaiki kesalahan logika (bug) pada program agar berjalan semestinya.', contohKalimat: 'Siswa melakukan debugging ketika karakter gim berjalan menembus dinding.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Empat Pilar Berpikir Komputasional',
              paragraf: [
                'Pertama, Dekomposisi (memecah masalah). Kedua, Pengenalan Pola (mencari kesamaan antarbagian). Ketiga, Abstraksi (memilih informasi penting dan mengabaikan detail tidak perlu). Keempat, Algoritma (menyusun instruksi langkah demi langkah).',
              ],
            },
            {
              subjudul: '2. Struktur Kontrol Dasar: Sekuensial, Percabangan, Perulangan',
              paragraf: [
                'Sekuensial menjalankan perintah berurutan dari atas ke bawah. Percabangan (If-Then-Else) memilih jalur berdasarkan syarat. Perulangan (Loop) menghemat jumlah blok sehingga program lebih ringkas.',
              ],
            },
          ],
          tabel: {
            judul: 'Empat Pilar Berpikir Komputasional dan Contoh Penerapan Siswa',
            kolom: ['Pilar', 'Pengertian Ringkas', 'Contoh di Kehidupan Siswa'],
            baris: [
              ['Dekomposisi', 'Memecah persoalan besar jadi sub-masalah kecil', 'Membagi proyek majalah dinding menjadi artikel, ilustrasi, dan judul'],
              ['Pengenalan Pola', 'Menemukan kemiripan atau keteraturan data', 'Mengenali pola bilangan 2, 4, 6, 8 selalu bertambah 2'],
              ['Abstraksi', 'Fokus pada inti penting dan saring hal tak relevan', 'Menggambar denah jalan sekolah tanpa menggambar semua daun pohon'],
              ['Algoritma', 'Menyusun urutan instruksi logis yang pasti', 'Menulis diagram alir atau blok kode langkah permainan kuis'],
            ],
          },
          hafalkan: [
            { judul: '4 Pilar Komputasional', isi: 'Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma.' },
            { judul: 'Fungsi If-Else', isi: 'Mengambil keputusan berdasarkan suatu kondisi benar atau salah.' },
            { judul: 'Fungsi Loop / Repeat', isi: 'Mengulang perintah sejenis agar kode singkat dan efisien.' },
            { judul: 'Arti Bug', isi: 'Kesalahan atau cacat logika pada kode yang membuat hasil program keliru.' },
            { judul: 'Arti Debugging', isi: 'Kegiatan menemukan dan memperbaiki bug dalam program.' },
          ],
          latihanBerpikir: [
            'Susunlah algoritma sederhana (4 langkah) untuk menentukan apakah seseorang harus membawa payung sebelum berangkat sekolah!',
            'Mengapa blok Repeat (Loop) jauh lebih efisien daripada menumpuk 100 blok gerakan yang sama?',
          ],
          tahukahKamu: 'Istilah komputer "bug" populer pada tahun 1947 setelah tim insinyur Grace Hopper menemukan seekor ngengat nyata terjebak di dalam relai komputer Mark II yang menyebabkan gangguan mesin.',
          persiapanSMP: 'Logika berpikir komputasional dan pemrograman blok adalah fondasi langsung mata pelajaran Informatika wajib di jenjang SMP/MTs.',
          rangkuman: [
            'Berpikir komputasional melatih cara memecahkan persoalan melalui dekomposisi, pola, abstraksi, dan algoritma.',
            'Struktur urutan, percabangan If-Else, dan perulangan Loop merupakan blok penyusun utama program komputer.',
          ],
          gambar: [
            {
              file: '',
              svgKind: 'algoritma-blok',
              caption: 'Diagram alur algoritma blok: Input data, percabangan kondisi If-Else, perulangan Loop, hingga Output.',
              alt: 'Diagram algoritma blok komputer',
              prompt: 'SVG schematic block algorithm flowchart',
              model: 'Diagram Vektor Kurikulum KKA',
              dibuatAI: false,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Teknik berpikir komputasional dengan cara memecah masalah besar menjadi bagian-bagian kecil agar mudah dikerjakan disebut ....',
              benar: 'Dekomposisi',
              salah: ['Abstraksi', 'Debugging', 'Enkripsi'],
              pembahasan: 'Dekomposisi adalah langkah mengurai persoalan kompleks menjadi sub-masalah kecil yang lebih mudah ditangani.',
              level: 'mudah',
            },
            {
              soal: 'Jika kita ingin karakter gim Scratch berjalan maju 10 langkah dan mengulanginya sebanyak 8 kali tanpa menulis blok berulang, blok yang dipakai adalah ....',
              benar: 'Loop / Repeat',
              salah: ['If-Else (percabangan)', 'Stop All', 'Delete Variable'],
              pembahasan: 'Blok Repeat/Loop mengeksekusi rangkaian instruksi di dalamnya secara berulang sesuai jumlah hitungan.',
              level: 'mudah',
            },
            {
              soal: 'Kegiatan memeriksa ulang susunan balok perintah karena skor kuis tidak bertambah saat jawaban benar disebut proses ....',
              benar: 'Debugging',
              salah: ['Broadcasting', 'Downloading', 'Uploading'],
              pembahasan: 'Debugging adalah proses melacak dan memperbaiki kesalahan logika (bug) pada program.',
              level: 'sedang',
            },
            {
              soal: 'Perhatikan diagram alur algoritma blok di atas! Apabila nilai syarat kondisi (If) terpenuhi "BENAR" vs "SALAH", fungsi percabangan tersebut dalam program adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Diagram Alur Algoritma Blok',
                svgKind: 'algoritma-blok',
                keterangan: 'Alur pemrograman visual: Input, Percabangan If-Else, Perulangan Loop, dan Output.',
              },
              benar: 'Memilih jalur aksi berbeda bergantung pada terpenuhi atau tidaknya suatu syarat',
              salah: ['Menghapus seluruh blok kode secara permanen', 'Mematikan layar komputer tanpa menyimpan file', 'Mengacak warna latar belakang setiap detik'],
              pembahasan: 'Percabangan If-Else mengarahkan komputer memilih tindakan berdasarkan hasil evaluasi syarat benar atau salah.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Simulasi Palang Pintu Kereta Api Porong di Scratch", langkah siswa membagi proyek besar menjadi desain rel, sensor, sirine, dan palang merupakan penerapan pilar ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Simulasi Palang Pintu Kereta Api Porong di Scratch',
                paragraf: [
                  'Kelompok koding kelas VI melakukan pemecahan tugas proyek menjadi desain rel, sensor kereta, sirine, dan animasi palang sebelum menyusun blok kode.',
                ],
              },
              benar: 'Dekomposisi',
              salah: ['Phishing', 'Enkripsi', 'Halusinasi AI'],
              pembahasan: 'Dekomposisi adalah teknik memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah ditangani.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'inf-b4',
      mapelId: 'informatika',
      babNo: 4,
      judul: 'Keamanan Digital & Etika Memanfaatkan Kecerdasan Artifisial (AI)',
      ringkasan: 'Menjaga data pribadi, membuat kata sandi kuat, mengenali berita hoaks/phishing, serta menggunakan Kecerdasan Artifisial (AI) secara jujur, kritis, dan bertanggung jawab.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Modul Literasi Digital dan Kecerdasan Artifisial Fase C Kemendikdasmen.',
      halamanBuku: 'Modul 4',
      subBab: [
        buildSubBab({
          id: 'inf-b4-s1',
          mapelId: 'informatika',
          mapelNama: 'Informatika / Koding & Kecerdasan Artifisial',
          babNo: 4,
          babJudul: 'Keamanan Digital & Etika Memanfaatkan Kecerdasan Artifisial (AI)',
          subBabNo: 1,
          subBabJudul: 'Keamanan Siber Anak & Penggunaan AI Secara Bijak dan Jujur',
          halamanBuku: 'Modul 4',
          sumberBuku: { ...BUKU_INF, halaman: 'Modul 4 (Semester Genap)' },
          cp: ['Menjaga keamanan data pribadi di ruang digital, memverifikasi kebenaran informasi, serta memahami cara kerja dasar dan etika pemanfaatan AI.'],
          atp: [
            'Mengidentifikasi informasi pribadi sensitif yang tidak boleh dibagikan ke internet dan ciri tautan phishing.',
            'Menjelaskan bahwa AI adalah alat bantu belajar dari pola data sehingga hasilnya wajib diverifikasi dan tidak boleh dipakai untuk menyontek.',
          ],
          pengantarSuara: 'Selamat datang di era digital cerdas! Di bab ini kita belajar melindungi akun serta data pribadi dari kejahatan siber dan memanfaatkan kecerdasan artifisial sebagai teman belajar yang jujur!',
          pemantik: [
            'Mengapa kita tidak boleh sembarangan mengklik tautan pesan asing yang menjanjikan kuota atau hadiah gratis?',
            'Jika sebuah AI menjawab pertanyaan pelajaranmu, mengapa kamu tetap wajib memeriksa ulang kebenarannya dengan buku paket?',
          ],
          pengertian: {
            istilahUtama: 'Keamanan Digital & Etika AI',
            definisi: 'Kesadaran melindungi privasi data dan akun di internet dari ancaman penipuan (seperti phishing atau perundungan siber), serta kemampuan memahami batasan dan etika dalam menggunakan teknologi Kecerdasan Artifisial (AI).',
            penekanan: 'AI bekerja mempelajari pola dari data latih dan bukan sumber kebenaran mutlak; tanggung jawab kejujuran akademik tetap di tangan pelajar.',
          },
          artikel: {
            judul: 'Artikel SIBER: Menggunakan AI sebagai Tutor Belajar, Bukan Mesin Menyalin Jawaban',
            isi: [
              'Kecerdasan Artifisial (AI) kini hadir dalam bentuk penerjemah bahasa, pengenal suara, hingga aplikasi tanya jawab pintar. Bagi siswa kelas 6, AI dapat menjadi teman diskusi yang menjelaskan langkah penyelesaian soal pecahan atau merapikan kerangka karangan. Namun, menyalin bulat-bulat jawaban AI untuk tugas tanpa memahami isinya adalah tindakan tidak jujur dan menghambat kecerdasan diri.',
              'Selain bijak memakai AI, keselamatan siber juga wajib dijaga. Jangan pernah membagikan alamat rumah lengkap, kata sandi, kode OTP, atau foto kartu pelajar ke orang asing di media sosial. Selalu gunakan kata sandi kuat yang menggabungkan huruf besar, huruf kecil, angka, dan simbol.',
            ],
            pesanInti: 'Lindungi data pribadimu di dunia maya, cek fakta sebelum menyebar berita, dan gunakan AI secara jujur serta terverifikasi.',
          },
          teksBacaan: {
            judul: 'Pesan Hadiah Mencurigakan di Ponsel Raka',
            isi: [
              'Suatu sore sepulang bimbingan belajar, ponsel Raka menerima pesan singkat dari nomor tidak dikenal yang mengatasnamakan penyedia layanan seluler resmi. Pesan tersebut memuat tautan mencurigakan dengan janji klaim paket internet gratis sebesar 50 GB bagi pelajar, asalkan penerima segera mengisi nomor ponsel, tanggal lahir, alamat rumah, serta kode OTP yang masuk melalui SMS.',
              'Untungnya, Raka langsung teringat materi literasi keamanan digital yang baru saja dipelajari di kelas VI. Ia mengenali ciri khas penipuan phishing dari desakan hadiah mendadak dan permintaan data pribadi sensitif, sehingga ia tidak mengeklik tautan asing itu dan menjaga kerahasiaan kode OTP dari siapa pun.',
              'Raka segera menunjukkan layar pesan tersebut kepada ayahnya untuk diblokir serta memperbarui kata sandi akun belajarnya memakai kombinasi huruf kapital, huruf kecil, angka, dan simbol yang kuat. Langkah bijak ini penting agar jejak digital dan akun pribadinya tidak disalahgunakan oleh pelaku kejahatan siber.',
              'Keesokan harinya, Raka menceritakan pengalamannya di kelas sambil mengingatkan teman-teman agar selalu menyaring informasi sebelum mengeklik tautan atau membagikan kabar di grup percakapan. Kesadaran menjaga privasi dan bersikap kritis menjadi perisai utama pelajar saat beraktivitas maupun belajar dengan bantuan AI secara jujur.',
            ],
            sumber: 'Teks bacaan SIBER literasi keamanan digital pelajar.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Menjaga kode OTP & kata sandi', uraian: 'Menolak permintaan nomor OTP yang masuk lewat SMS dari penelepon tidak dikenal yang mengaku panitia undian.' },
            { konteks: 'Sekolah', judul: 'Diskusi belajar jujur dengan panduan buku', uraian: 'Menggunakan kamus digital untuk memahami arti kosakata sulit lalu menuliskan ulang kesimpulan dengan bahasa sendiri.' },
            { konteks: 'Sehari-hari', judul: 'Saring sebelum sharing di grup keluarga', uraian: 'Memeriksa sumber resmi berita tentang jadwal libur atau bencana sebelum meneruskannya ke grup kelas.' },
          ],
          kosakata: [
            { istilah: 'Data Pribadi Sensitif', arti: 'Informasi identitas penting seperti NIK, alamat lengkap, nomor ponsel, kata sandi, dan kode OTP yang harus dirahasiakan.', contohKalimat: 'Pelajar dilarang mengunggah foto kartu identitas dan alamat rumah di profil publik.' },
            { istilah: 'Phishing', arti: 'Upaya penipuan digital dengan menyamar sebagai pihak resmi untuk mencuri kata sandi atau data lewat tautan palsu.', contohKalimat: 'Pesan berhadiah yang meminta klik tautan aneh dan mengisi PIN merupakan modus phishing.' },
            { istilah: 'Kecerdasan Artifisial (AI)', arti: 'Teknologi komputer yang dirancang meniru kemampuan belajar, mengenali pola, dan mengambil keputusan berdasarkan data.', contohKalimat: 'Penerjemah otomatis dan pengenal wajah di ponsel bekerja menggunakan AI.' },
            { istilah: 'Halusinasi AI', arti: 'Kondisi ketika sistem AI menghasilkan informasi yang tampak meyakinkan tetapi keliru atau tidak berdasar fakta.', contohKalimat: 'Verifikasi buku paket mencegah siswa tertipu oleh halusinasi AI.' },
            { istilah: 'Jejak Digital', arti: 'Rekaman seluruh aktivitas, komentar, foto, dan riwayat unggahan seseorang yang tertinggal di internet.', contohKalimat: 'Berkomentar santun membangun jejak digital yang positif hingga dewasa.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Ciri Kata Sandi Kuat dan Pencegahan Phishing',
              paragraf: [
                'Hindari memakai tanggal lahir atau "123456" sebagai kata sandi. Gunakan kombinasi minimal 8–12 karakter berisi huruf kapital, huruf kecil, angka, dan tanda baca, serta aktifkan pengawasan orang tua saat memasang aplikasi baru.',
              ],
            },
            {
              subjudul: '2. Tiga Aturan Emas Etika Menggunakan AI bagi Pelajar',
              paragraf: [
                'Pertama, kejujuran: jangan mengaku karya buatan AI sepenuhnya sebagai hasil tulisan tangan sendiri. Kedua, verifikasi: cek kembali angka, tanggal sejarah, dan hukum sains pada buku resmi SIBI. Ketiga, privasi: jangan memasukkan data rahasia keluarga ke layanan AI publik.',
              ],
            },
          ],
          tabel: {
            judul: 'Kebiasaan Aman vs Kebiasaan Berisiko di Ruang Digital',
            kolom: ['Situasi Digital', 'Tindakan Aman & Etis', 'Tindakan Berisiko (Hindari)'],
            baris: [
              ['Membuat kata sandi akun', 'Campuran huruf besar-kecil, angka, dan simbol rahasia', 'Memakai tanggal lahir atau berbagi sandi dengan teman'],
              ['Menerima pesan tautan hadiah', 'Abaikan, jangan klik, dan laporkan kepada orang tua', 'Mengklik tautan lalu mengisi nomor HP dan kode OTP'],
              ['Memakai bantuan AI belajar', 'Meminta penjelasan langkah lalu cek ke buku paket', 'Menyalin langsung jawaban ujian tanpa memahami materi'],
            ],
          },
          hafalkan: [
            { judul: 'Syarat Kata Sandi Kuat', isi: 'Gabungan huruf besar, huruf kecil, angka, dan simbol (bukan tanggal lahir).' },
            { judul: 'Arti Phishing', isi: 'Penipuan pencurian data/sandi melalui pesan atau situs palsu berkedok pihak resmi.' },
            { judul: 'Aturan Kode OTP', isi: 'Rahasia mutlak dan tidak boleh diberikan kepada siapa pun yang menelepon.' },
            { judul: 'Sifat Jawaban AI', isi: 'Berdasarkan pola data latih, bisa keliru (halusinasi), sehingga wajib diverifikasi.' },
            { judul: 'Makna Jejak Digital', isi: 'Segala komentar dan unggahan di internet tercatat lama dan mencerminkan karakter kita.' },
          ],
          latihanBerpikir: [
            'Mengapa mengirim komentar kasar atau mengejek teman di grup chat kelas tetap berdampak buruk meski pesannya nanti dihapus?',
            'Bagaimana cara memanfaatkan teknologi AI agar kamu makin paham pelajaran Matematika tanpa melanggar kejujuran?',
          ],
          tahukahKamu: 'Jejak digital bersifat sangat sulit dihapus sepenuhnya karena data di internet dapat tersimpan di server cadangan atau tangkapan layar orang lain—sebab itu prinsip "Saring Sebelum Sharing" sangat penting.',
          persiapanSMP: 'Literasi keamanan siber dan etika AI membekali siswa menghadapi tugas riset digital serta pergaulan media sosial di tingkat SMP dengan aman.',
          rangkuman: [
            'Keamanan digital dijaga dengan merahasiakan data pribadi dan kode OTP, memakai kata sandi kuat, serta mewaspadai tautan phishing.',
            'AI adalah alat bantu belajar yang harus digunakan secara jujur, menjaga privasi data, dan selalu dicek kebenarannya terhadap sumber terpercaya.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.literasiDigital,
              caption: 'Pelajar Indonesia berdiskusi memanfaatkan teknologi digital secara bijak, aman, dan berintegritas. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi pelajar menggunakan literasi digital dengan aman',
              prompt: 'Flat vector Indonesian students practicing safe digital literacy',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Upaya kejahatan siber dengan mengirim tautan palsu berkedok hadiah atau bank resmi untuk mencuri PIN dan kata sandi disebut ....',
              benar: 'Phishing',
              salah: ['Debugging', 'Looping', 'Streaming'],
              pembahasan: 'Phishing adalah modus penipuan digital untuk memancing korban menyerahkan data pribadi sensitif.',
              level: 'mudah',
            },
            {
              soal: 'Sikap paling etis dan jujur bagi siswa kelas 6 ketika memakai bantuan kecerdasan artifisial (AI) untuk belajar adalah ....',
              benar: 'Meminta penjelasan konsep lalu mengecek kebenarannya ke buku paket sebelum menulis sendiri',
              salah: ['Menyalin jawaban AI secara utuh saat ulangan berlangsung', 'Memasukkan alamat rumah lengkap dan nomor KK ke situs AI publik', 'Langsung mempercayai semua angka sejarah dari AI tanpa memeriksa buku'],
              pembahasan: 'AI berpotensi mengalami halusinasi atau keliru fakta, sehingga siswa harus mengecek sumber resmi dan menjaga kejujuran belajar.',
              level: 'sedang',
            },
            {
              soal: 'Kombinasi kata sandi berikut yang paling aman dan kuat untuk melindungi akun belajar online adalah ....',
              benar: 'Bintang6#Sidoarjo!26',
              salah: ['12345678', 'password', 'ahmad2014'],
              pembahasan: 'Kata sandi kuat memadukan huruf kapital, huruf kecil, angka, serta simbol dan tidak memakai kata umum atau tanggal lahir.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan teks "Pesan Hadiah Mencurigakan di Ponsel Raka", alasan tepat Raka menolak mengisi kode OTP ke tautan asing tersebut adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Pesan Hadiah Mencurigakan di Ponsel Raka',
                paragraf: [
                  'Nomor asing mengirim tautan hadiah kuota gratis yang meminta pengisian data diri dan kode OTP SMS; Raka menolak mengklik dan melapor ke ayah.',
                ],
              },
              benar: 'Pesan tersebut merupakan modus phishing pencurian akun dan kode OTP bersifat rahasia mutlak',
              salah: ['Karena ponsel Raka kehabisan ruang penyimpanan', 'Karena Raka belum punya akun email kelas', 'Supaya kuota gratis bisa diberikan ke teman lain'],
              pembahasan: 'Permintaan OTP dari tautan hadiah palsu adalah ciri khas serangan phishing.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel kebiasaan digital di bawah ini, tindakan tepat pelajar saat memakai AI untuk memahami soal Matematika sulit adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Kebiasaan Aman vs Berisiko di Ruang Digital',
                kolom: ['Situasi Digital', 'Tindakan Aman & Etis', 'Tindakan Berisiko'],
                baris: [
                  ['Membuat kata sandi', 'Campuran huruf besar-kecil, angka, simbol', 'Tanggal lahir atau 123456'],
                  ['Memakai bantuan AI belajar', 'Meminta penjelasan langkah lalu cek ke buku paket', 'Menyalin langsung jawaban ujian tanpa memahami'],
                ],
              },
              benar: 'Meminta penjelasan langkah penyelesaiannya lalu memverifikasi rumus ke buku paket',
              salah: ['Menyalin langsung seluruh teks AI saat ujian berlangsung', 'Mengirim foto identitas keluarga ke kolom chat AI publik', 'Mempercayai semua angka tanpa memeriksa ulang'],
              pembahasan: 'Sesuai tabel, AI digunakan untuk membantu memahami langkah konsep sambil tetap mengecek buku paket.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
