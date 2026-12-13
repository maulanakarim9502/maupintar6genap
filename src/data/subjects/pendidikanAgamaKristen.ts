import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PAK: SumberMeta = {
  jenis: 'buku',
  judul: 'Pendidikan Agama Kristen dan Budi Pekerti untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2022,
  halaman: 'Pelajaran 7–12 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_PA_KRISTEN: MapelData = {
  id: 'pak',
  nama: 'Pendidikan Agama Kristen & Budi Pekerti',
  singkatan: 'PA Kristen',
  kategori: 'agama',
  jenisSekolah: 'SD Negeri / SD Kristen',
  agama: 'Kristen',
  warnaBlok: '#1d4ed8',
  warnaAksen: '#3b82f6',
  ikon: 'buku',
  deskripsi: 'Sesuai buku SIBI PA Kristen Kelas VI Semester Genap: Melayani sesama dalam kasih, hidup toleran di tengah keragaman, serta memelihara alam ciptaan Tuhan.',
  bukuUtama: BUKU_PAK,
  cpUtama: 'Memahami panggilan hidup mengasihi dan melayani sesama di sekolah serta masyarakat yang majemuk, serta bertanggung jawab menjaga kelestarian alam ciptaan Tuhan.',
  bab: [
    {
      id: 'pak-b7',
      mapelId: 'pak',
      babNo: 7,
      judul: 'Kasih dan Pelayanan dalam Masyarakat Majemuk',
      ringkasan: 'Memahami makna melayani sesama tanpa membeda-bedakan suku dan agama serta menjadi pembawa damai di lingkungan sekolah dan Sidoarjo.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan CP Fase C Pendidikan Agama Kristen (BSKAP No. 032/H/KR/2024) dan buku SIBI PA Kristen Kelas VI Semester Genap.',
      halamanBuku: 'Pelajaran 7–9',
      subBab: [
        buildSubBab({
          id: 'pak-b7-s1',
          mapelId: 'pak',
          mapelNama: 'Pendidikan Agama Kristen & Budi Pekerti',
          babNo: 7,
          babJudul: 'Kasih dan Pelayanan dalam Masyarakat Majemuk',
          subBabNo: 1,
          subBabJudul: 'Melayani Sesama dan Hidup Rukun dalam Keragaman',
          halamanBuku: 'Pelajaran 7–9',
          sumberBuku: { ...BUKU_PAK, halaman: 'Pelajaran 7–9 (Semester Genap)' },
          cp: ['Menerapkan sikap mengasihi, menolong, dan menghormati sesama yang berbeda latar belakang sebagai wujud iman Kristen.'],
          atp: [
            'Menjelaskan arti melayani sesama dengan tulus menurut teladan Yesus Kristus.',
            'Menunjukkan sikap toleransi dan tolong-menolong di sekolah maupun lingkungan masyarakat.',
          ],
          pengantarSuara: 'Shalom teman-teman! Di semester genap Pendidikan Agama Kristen ini kita belajar melayani sesama dengan kasih yang tulus dan hidup rukun di tengah keragaman!',
          pemantik: [
            'Bagaimana sikapmu ketika ada teman sekelas di Sidoarjo yang berbeda agama sedang merayakan hari rayanya?',
            'Mengapa menolong orang lain tidak boleh mengharapkan balasan?',
          ],
          pengertian: {
            istilahUtama: 'Pelayanan dan Kasih kepada Sesama',
            definisi: 'Tindakan nyata menolong, menghargai, dan memperhatikan kebutuhan orang lain dengan hati yang tulus tanpa memandang perbedaan suku, budaya, atau agama.',
            penekanan: 'Mengasihi Tuhan dibuktikan dengan mengasihi sesama manusia (Hukum Kasih) dan menjadi pembawa damai di mana pun berada.',
          },
          artikel: {
            judul: 'Artikel SIBER: Tangan Kecil yang Membawa Damai di Kelas dan Lingkungan',
            isi: [
              'Sebagai murid kelas 6, pelayanan tidak selalu berupa hal besar seperti menyumbang uang dalam jumlah banyak. Meminjamkan alat tulis kepada teman yang lupa, mendengarkan teman yang sedih, dan bekerja bakti membersihkan kelas juga termasuk pelayanan yang mulia.',
              'Dalam kehidupan sehari-hari di Indonesia yang beragam, siswa Kristen dipanggil menjadi sahabat bagi siapa saja. Ketika tetangga atau teman yang berbeda keyakinan merayakan hari besarnya, kita menjaga ketenangan, mengucapkan salam dengan santun, serta tetap bermain bersama dengan penuh persaudaraan.',
            ],
            pesanInti: 'Iman yang hidup tampak melalui perbuatan kasih yang nyata, jujur, dan ramah kepada semua orang.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Mengunjungi teman yang sakit', uraian: 'Siswa kelas 6 bersama wali kelas menjenguk dan mendoakan teman yang sedang dirawat tanpa membedakan latar belakangnya.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Kerja bakti antarwarga RT', uraian: 'Keluarga ikut kerja bakti membersihkan saluran air kampung dan saling membantu saat ada tetangga hajatan.' },
            { konteks: 'Rumah', judul: 'Berdoa dan membantu orang tua', uraian: 'Membantu adik belajar dan merapikan rumah dengan sukacita sebelum berangkat sekolah.' },
          ],
          kosakata: [
            { istilah: 'Diakonia (Pelayanan)', arti: 'Tindakan kasih nyata untuk menolong dan melayani sesama yang membutuhkan.', contohKalimat: 'Mengumpulkan donasi buku layak pakai adalah bentuk pelayanan siswa.' },
            { istilah: 'Toleransi', arti: 'Sikap saling menghormati dan menghargai perbedaan keyakinan, suku, dan kebiasaan.', contohKalimat: 'Toleransi membuat suasana belajar di kelas menjadi damai.' },
            { istilah: 'Majemuk', arti: 'Terdiri atas berbagai macam suku, budaya, bahasa, dan agama yang hidup bersama.', contohKalimat: 'Indonesia merupakan bangsa yang majemuk namun tetap bersatu.' },
            { istilah: 'Tulus', arti: 'Melakukan kebaikan dengan hati bersih tanpa mengharapkan pujian atau imbalan.', contohKalimat: 'Bantuan diberikan secara tulus untuk meringankan beban korban banjir.' },
            { istilah: 'Pembawa Damai', arti: 'Orang yang selalu berusaha mendamaikan perselisihan dan menjaga kerukunan.', contohKalimat: 'Pelajar Kristen dipanggil menjadi pembawa damai di sekolah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Makna Hukum Kasih dalam Kehidupan Sehari-hari',
              paragraf: [
                'Dalam ajaran Kristen, hukum yang terutama adalah mengasihi Tuhan dengan segenap hati dan mengasihi sesama manusia seperti diri sendiri. Artinya, kebaikan tidak hanya berhenti di gereja, tetapi dibawa ke rumah, sekolah, dan masyarakat.',
              ],
            },
            {
              subjudul: '2. Bersahabat dalam Perbedaan',
              paragraf: [
                'Menolong seperti kisah Orang Samaria yang Murah Hati mengajarkan bahwa setiap orang yang membutuhkan bantuan adalah sesama kita, meskipun berbeda latar belakang daerah atau keyakinannya.',
              ],
            },
          ],
          tabel: {
            judul: 'Wujud Kasih di Rumah, Sekolah, dan Masyarakat',
            kolom: ['Lingkungan', 'Bentuk Sikap Terpuji', 'Dampak Positif'],
            baris: [
              ['Rumah', 'Menghormati orang tua, membantu pekerjaan rumah', 'Keluarga hangat dan penuh syukur'],
              ['Sekolah', 'Berteman dengan semua siswa, tidak mengejek', 'Kelas aman, rukun, dan nyaman'],
              ['Masyarakat', 'Menghormati ibadah tetangga, ikut bakti sosial', 'Kerukunan antarumat beragama terjaga'],
            ],
          },
          hafalkan: [
            { judul: 'Inti Hukum Kasih', isi: 'Mengasihi Tuhan dengan segenap hati dan mengasihi sesama seperti diri sendiri.' },
            { judul: 'Arti Pelayanan', isi: 'Melayani dengan rendah hati dan tulus tanpa memilih-milih orang.' },
            { judul: 'Teladan Orang Samaria', isi: 'Menolong siapa saja yang kesusahan meskipun berbeda suku atau keyakinan.' },
            { judul: 'Sikap di Masyarakat Majemuk', isi: 'Saling menghargai, menjaga ucapan, dan bekerja sama dalam kebaikan.' },
            { judul: 'Buah Roh dalam Pergaulan', isi: 'Kasih, sukacita, damai sejahtera, kesabaran, kemurahan, dan kebaikan.' },
          ],
          latihanBerpikir: [
            'Mengapa sikap mengejek teman di sekolah bertentangan dengan ajaran kasih dalam Alkitab?',
            'Tuliskan dua contoh tindakan sederhana yang bisa kamu lakukan minggu ini untuk menolong teman di sekolah!',
          ],
          tahukahKamu: 'Istilah pelayanan sosial dalam gereja sering disebut Diakonia, yang berarti melayani meja atau membantu sesama secara langsung.',
          persiapanSMP: 'Memasuki jenjang SMP dengan teman dari berbagai sekolah dasar membutuhkan sikap toleran, ramah, dan siap bekerja sama.',
          rangkuman: [
            'Kasih kepada Tuhan diwujudkan melalui tindakan nyata menolong sesama dengan tulus.',
            'Perbedaan suku dan agama adalah kekayaan yang harus dirawat dengan toleransi dan persahabatan.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Ilustrasi kerukunan dan kerja sama anak-anak Indonesia dari beragam latar belakang. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Anak-anak Indonesia bekerja sama dengan rukun',
              prompt: 'Flat vector Indonesian students working together harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Perumpamaan tentang Orang Samaria yang Murah Hati mengajarkan bahwa sesama kita adalah ....',
              benar: 'Siapa saja yang membutuhkan pertolongan tanpa memandang suku atau agamanya',
              salah: ['Hanya teman dekat yang selalu memberi hadiah', 'Orang yang tinggal di satu desa yang sama saja', 'Orang yang memiliki nilai rapor tertinggi'],
              pembahasan: 'Orang Samaria menolong korban perampokan meski berbeda latar belakang, mengajarkan kasih yang melampaui sekat perbedaan.',
              level: 'mudah',
            },
            {
              soal: 'Ketika tetangga yang berbeda agama sedang beribadah, sikap terbaik seorang siswa kelas 6 adalah ....',
              benar: 'Menjaga ketenangan lingkungan sebagai wujud toleransi',
              salah: ['Menyalakan musik sekeras mungkin di depan rumah', 'Mengajak teman menertawakan ibadahnya', 'Menjauh dan tidak mau menyapa lagi'],
              pembahasan: 'Menghormati waktu ibadah orang lain adalah wujud nyata kerukunan di masyarakat majemuk.',
              level: 'sedang',
            },
            {
              soal: 'Tindakan nyata pelayanan (diakonia) yang paling tepat dilakukan siswa kelas 6 di sekolah adalah ....',
              benar: 'Membantu teman yang kesulitan belajar dan menjaga kebersihan kelas bersama',
              salah: ['Mengerjakan soal teman saat ulangan berlangsung', 'Menyombongkan kepintaran di depan kelas', 'Memilih teman hanya dari satu kelompok saja'],
              pembahasan: 'Pelayanan di sekolah diwujudkan lewat kepedulian yang jujur dan tidak menyimpang dari aturan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pak-b10',
      mapelId: 'pak',
      babNo: 10,
      judul: 'Bertanggung Jawab Memelihara Ciptaan Allah',
      ringkasan: 'Memahami tugas manusia merawat alam semesta sebagai ciptaan Tuhan yang baik serta menjaga kelestarian lingkungan di Sidoarjo.',
      ikon: 'daun',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Kristen Kelas VI Pelajaran 10–12 (Memelihara Alam Ciptaan Allah).',
      halamanBuku: 'Pelajaran 10–12',
      subBab: [
        buildSubBab({
          id: 'pak-b10-s1',
          mapelId: 'pak',
          mapelNama: 'Pendidikan Agama Kristen & Budi Pekerti',
          babNo: 10,
          babJudul: 'Bertanggung Jawab Memelihara Ciptaan Allah',
          subBabNo: 1,
          subBabJudul: 'Tugas Mengusahakan dan Memelihara Alam Ciptaan Tuhan',
          halamanBuku: 'Pelajaran 10–12',
          sumberBuku: { ...BUKU_PAK, halaman: 'Pelajaran 10–12 (Semester Genap)' },
          cp: ['Menjelaskan tanggung jawab manusia memelihara alam ciptaan Allah serta mempraktikkannya dalam aksi pelestarian lingkungan.'],
          atp: [
            'Menjelaskan arti mandat "mengusahakan dan memelihara" alam (bukan merusak).',
            'Memberikan contoh tindakan pelestarian air, tanaman, dan pengurangan sampah di rumah serta sekolah.',
          ],
          pengantarSuara: 'Alam yang indah adalah titipan Tuhan! Ayo pelajari bagaimana menjadi anak yang bertanggung jawab menjaga bumi tetap bersih dan lestari.',
          pemantik: [
            'Mengapa manusia diberi tugas memelihara tumbuhan dan hewan, bukan merusaknya?',
            'Apa dampak buruk jika sampah plastik terus dibuang ke sungai?',
          ],
          pengertian: {
            istilahUtama: 'Memelihara Ciptaan Allah',
            definisi: 'Mandat tanggung jawab yang diberikan Tuhan kepada manusia untuk merawat, melindungi, dan memanfaatkan alam ciptaan-Nya secara bijaksana tanpa merusak keseimbangan ekosistem.',
            penekanan: 'Merawat lingkungan adalah bentuk ucapan syukur kepada Sang Pencipta.',
          },
          artikel: {
            judul: 'Artikel SIBER: Menjaga Sungai, Pohon, dan Bumi Sebagai Ibadah Harian',
            isi: [
              'Sejak awal penciptaan, Tuhan memandang segala yang diciptakan-Nya itu sungguh amat baik. Manusia ditempatkan untuk mengusahakan dan memelihara taman kehidupan tersebut. Kata "memelihara" berarti merawat agar tetap subur dan tidak punah.',
              'Di Kabupaten Sidoarjo, memelihara ciptaan Tuhan dapat kita lakukan dengan cara nyata: menghemat air bersih, merawat tanaman halaman sekolah, tidak menyiksa hewan peliharaan, serta mengurangi botol plastik sekali pakai.',
            ],
            pesanInti: 'Memanfaatkan alam harus selalu diiringi tanggung jawab untuk melestarikannya bagi generasi mendatang.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Menanam pohon peneduh & menjaga sungai', uraian: 'Ikut gerakan menanam tanaman hijau di pekarangan dan menjaga saluran air tidak tersumbat sampah.' },
            { konteks: 'Sekolah', judul: 'Program hemat listrik dan kertas', uraian: 'Mematikan lampu kelas saat istirahat dan memakai kedua sisi kertas untuk catatan.' },
            { konteks: 'Rumah', judul: 'Merawat tanaman dan hewan dengan kasih', uraian: 'Menyiram tanaman setiap sore serta memberi makan dan minum hewan peliharaan secara teratur.' },
          ],
          kosakata: [
            { istilah: 'Mandat Penciptaan', arti: 'Tugas mulia dari Tuhan bagi manusia untuk mengelola dan memelihara bumi.', contohKalimat: 'Mandat memelihara bumi menuntut kita menolak pembalakan liar.' },
            { istilah: 'Ekosistem', arti: 'Hubungan timbal balik yang saling bergantung antara makhluk hidup dan lingkungannya.', contohKalimat: 'Ekosistem sungai tetap sehat jika airnya tidak tercemar limbah.' },
            { istilah: 'Lestari', arti: 'Keadaan alam yang tetap terjaga keutuhannya dan berkelanjutan.', contohKalimat: 'Reboisasi membantu menjaga hutan Indonesia tetap lestari.' },
            { istilah: 'Syukur', arti: 'Rasa berterima kasih kepada Tuhan atas segala berkat dan ciptaan-Nya.', contohKalimat: 'Tidak membuang-buang makanan adalah bentuk syukur atas hasil bumi.' },
            { istilah: 'Tanggung Jawab', arti: 'Kesadaran menanggung dan melaksanakan tugas merawat alam dengan sungguh-sungguh.', contohKalimat: 'Membuang sampah pada tempatnya adalah tanggung jawab setiap warga sekolah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Makna Mengusahakan dan Memelihara Alam',
              paragraf: [
                'Manusia boleh memanfaatkan air, kayu, dan hasil laut untuk kebutuhan hidup, tetapi tidak boleh serakah. Menebang pohon harus disertai menanam kembali (reboisasi), dan menangkap ikan tidak boleh menggunakan racun atau bahan peledak.',
              ],
            },
          ],
          tabel: {
            judul: 'Contoh Sikap Bertanggung Jawab terhadap Ciptaan Tuhan',
            kolom: ['Bidang Ciptaan', 'Sikap Merawat', 'Sikap yang Harus Dihindari'],
            baris: [
              ['Air & Sungai', 'Menutup keran selesai dipakai, tidak mencemari sungai', 'Membuang plastik dan deterjen berlebih ke sungai'],
              ['Tumbuhan', 'Menyiram taman, menanam pohon pelindung', 'Memetik bunga sembarangan atau menebang liar'],
              ['Hewan', 'Menyayangi dan memberi makan secara layak', 'Menyakiti hewan liar atau merusak sarangnya'],
            ],
          },
          hafalkan: [
            { judul: 'Tugas Manusia di Bumi', isi: 'Mengusahakan dan memelihara alam ciptaan Tuhan dengan bijaksana.' },
            { judul: 'Sikap terhadap Makhluk Lain', isi: 'Menyayangi hewan dan merawat tumbuhan sebagai sesama ciptaan Allah.' },
            { judul: 'Dampak Merusak Alam', isi: 'Menimbulkan banjir, kekeringan, tanah longsor, dan penderitaan manusia.' },
            { judul: 'Prinsip Hemat Sumber Daya', isi: 'Menggunakan air, listrik, dan makanan secukupnya tanpa mubazir.' },
            { judul: 'Aksi Nyata Siswa', isi: 'Membawa botol minum isi ulang, memilah sampah, dan menjaga kebersihan kelas.' },
          ],
          latihanBerpikir: [
            'Mengapa tindakan boros makanan dan air bersih dianggap tidak menghargai ciptaan Tuhan?',
            'Sebutkan 3 langkah yang dapat dilakukan kelasmu untuk mengurangi sampah plastik!',
          ],
          tahukahKamu: 'Satu pohon dewasa dapat menyerap karbon dioksida dan menghasilkan oksigen yang cukup untuk kebutuhan bernapas beberapa orang setiap hari.',
          persiapanSMP: 'Kesadaran menjaga lingkungan menjadi dasar gerakan cinta alam dan karya ilmiah remaja saat memasuki SMP.',
          rangkuman: [
            'Alam semesta adalah ciptaan Tuhan yang baik dan dititipkan kepada manusia untuk dirawat.',
            'Merawat air, tanah, tumbuhan, dan hewan merupakan bagian dari iman dan rasa syukur.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.kriyaDaurUlang,
              caption: 'Ilustrasi siswa memanfaatkan kembali barang bekas agar lingkungan tetap bersih dan lestari. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Siswa berkreasi dengan barang daur ulang ramah lingkungan',
              prompt: 'Flat vector Indonesian students doing eco craft recycling',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Perintah Tuhan agar manusia "mengusahakan dan memelihara" bumi berarti ....',
              benar: 'Memanfaatkan sumber daya alam secara bijak sambil menjaga kelestariannya',
              salah: ['Menguras seluruh isi hutan dan laut secepat mungkin', 'Membiarkan lingkungan kotor tanpa dibersihkan', 'Menganggap hewan dan tumbuhan tidak penting'],
              pembahasan: 'Memelihara ciptaan Tuhan berarti merawat keseimbangan ekosistem agar tetap lestari.',
              level: 'mudah',
            },
            {
              soal: 'Tindakan berikut ini yang mencerminkan rasa syukur atas karunia air bersih adalah ....',
              benar: 'Mematikan keran air hingga rapat setelah mencuci tangan',
              salah: ['Membiarkan air bak mandi meluap terbuang', 'Membuang sisa cat ke selokan air', 'Mencuci sepeda dengan air mengalir terus-menerus'],
              pembahasan: 'Menghemat air bersih menjaga ketersediaan air bagi semua makhluk hidup.',
              level: 'sedang',
            },
            {
              soal: 'Di bawah ini cara menangkap ikan di laut atau tambak yang ramah lingkungan adalah ....',
              benar: 'Memakai jala atau pancing yang tidak merusak terumbu karang dan benih ikan',
              salah: ['Menggunakan bahan peledak agar cepat banyak', 'Membuang racun kimia ke aliran sungai', 'Menangkap seluruh anak ikan kecil sampai habis'],
              pembahasan: 'Jala atau pancing ramah lingkungan menjaga kelangsungan populasi ikan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
