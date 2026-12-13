import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PAKAT: SumberMeta = {
  jenis: 'buku',
  judul: 'Pendidikan Agama Katolik dan Budi Pekerti untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2022,
  halaman: 'Bab 3–4 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_PA_KATOLIK: MapelData = {
  id: 'pakat',
  nama: 'Pendidikan Agama Katolik & Budi Pekerti',
  singkatan: 'PA Katolik',
  kategori: 'agama',
  jenisSekolah: 'SD Negeri / SD Katolik',
  agama: 'Katolik',
  warnaBlok: '#4338ca',
  warnaAksen: '#6366f1',
  ikon: 'buku',
  deskripsi: 'Sesuai buku SIBI PA Katolik Kelas VI Semester Genap: Gereja yang terlibat di masyarakat, karya amal kasih, serta mengembangkan talenta untuk kebaikan bersama.',
  bukuUtama: BUKU_PAKAT,
  cpUtama: 'Memahami panggilan sebagai anggota Gereja dan warga negara Indonesia untuk mewartakan kasih, menjaga keutuhan ciptaan, serta mengembangkan talenta demi kebaikan bersama.',
  bab: [
    {
      id: 'pakat-b3',
      mapelId: 'pakat',
      babNo: 3,
      judul: 'Gereja yang Peduli dan Terlibat dalam Masyarakat',
      ringkasan: 'Meneladani semangat pelayanan (diakonia), pewartaan kasih, dan keterlibatan umat Katolik membangun kerukunan serta kepedulian sosial.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Katolik Kelas VI Kemendikbudristek & CP Fase C.',
      halamanBuku: 'Bab 3 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pakat-b3-s1',
          mapelId: 'pakat',
          mapelNama: 'Pendidikan Agama Katolik & Budi Pekerti',
          babNo: 3,
          babJudul: 'Gereja yang Peduli dan Terlibat dalam Masyarakat',
          subBabNo: 1,
          subBabJudul: 'Berbagi Kasih, Pelayanan Sosial, dan Solidaritas Antarwarga',
          halamanBuku: 'Bab 3',
          sumberBuku: { ...BUKU_PAKAT, halaman: 'Bab 3 (Semester Genap)' },
          cp: ['Mewujudkan solidaritas, toleransi, dan pelayanan kasih di lingkungan gereja, sekolah, dan masyarakat.'],
          atp: [
            'Menjelaskan tugas perutusan umat Katolik dalam pelayanan (diakonia) dan persaudaraan (koinonia).',
            'Memberikan contoh karya kasih kepada warga yang sakit, miskin, atau terdampak musibah.',
          ],
          pengantarSuara: 'Salam damai teman-teman! Di Pendidikan Agama Katolik semester genap, kita belajar menjadi murid yang peduli, suka berbagi, dan aktif menjaga kerukunan di masyarakat!',
          pemantik: [
            'Mengapa umat Katolik diajak terlibat dalam kegiatan sosial di luar gedung gereja?',
            'Apa contoh solidaritas yang bisa dilakukan anak kelas 6 saat teman membutuhkan bantuan?',
          ],
          pengertian: {
            istilahUtama: 'Keterlibatan Sosial dan Solidaritas',
            definisi: 'Kesediaan anggota Gereja untuk hadir, peduli, dan bekerja sama dengan seluruh warga masyarakat dalam membantu sesama yang berkekurangan serta menjaga persaudaraan sejati.',
            penekanan: 'Sebagai warga Gereja sekaligus warga Indonesia ("100% Katolik, 100% Indonesia"), kita dipanggil membawa damai bagi semua golongan.',
          },
          artikel: {
            judul: 'Artikel SIBER: 100% Katolik, 100% Indonesia dalam Aksi Nyata',
            isi: [
              'Dalam tradisi Katolik di Indonesia, dikenal semboyan luhur dari Mgr. Albertus Soegijapranata: "100% Katolik, 100% Indonesia". Artinya, iman Katolik tidak pernah memisahkan kita dari tetangga atau bangsa sendiri, melainkan mendorong kita ikut berbuat baik bagi masyarakat sekitar.',
              'Anak kelas 6 dapat memulainya lewat aksi sederhana seperti Aksi Puasa Pembangunan (APP) dengan menyisihkan uang saku untuk membantu teman yang kurang mampu, mengunjungi panti asuhan bersama teman sekolah, dan ikut gotong royong di lingkungan RT di Sidoarjo.',
            ],
            pesanInti: 'Iman diwujudkan bukan hanya lewat doa, tetapi juga lewat solidaritas dan kerja sama dengan semua warga.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Gerakan berbagi alat tulis dan buku', uraian: 'Mengumpulkan buku bacaan dan alat tulis layak pakai untuk adik kelas atau sekolah yang membutuhkan.' },
            { konteks: 'Masyarakat', judul: 'Aksi sosial lintas warga', uraian: 'Membantu pembagian sembako atau bakti sosial kesehatan bersama warga sekitar tanpa membedakan agama.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Kerja bakti dan siskamling lingkungan', uraian: 'Berpartisipasi aktif menjaga kebersihan gang dan kerukunan antar-tetangga di wilayah Porong.' },
          ],
          kosakata: [
            { istilah: 'Koinonia', arti: 'Persekutuan atau persaudaraan yang erat antarumat dan sesama manusia.', contohKalimat: 'Pertemuan lingkungan memperkuat koinonia antarwarga.' },
            { istilah: 'Diakonia', arti: 'Pelayanan kasih secara nyata kepada orang lemah, sakit, dan miskin.', contohKalimat: 'Bakti sosial pengobatan gratis merupakan karya diakonia.' },
            { istilah: 'Solidaritas', arti: 'Rasa senasib sepenanggungan dan kesediaan saling menolong dalam kesulitan.', contohKalimat: 'Siswa kelas 6 menunjukkan solidaritas saat membantu korban bencana.' },
            { istilah: 'Aksi Puasa Pembangunan (APP)', arti: 'Gerakan berpuasa dan menyisihkan dana umat Katolik selama masa Prapaskah untuk karya amal.', contohKalimat: 'Tabungan APP dipakai untuk membantu pendidikan anak-anak kurang mampu.' },
            { istilah: 'Toleransi', arti: 'Sikap hormat-menghormati antarumat beragama demi persatuan bangsa.', contohKalimat: 'Toleransi mempererat persahabatan anak Indonesia.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Empat Tugas Pokok Gereja yang Dekat dengan Hidup Siswa',
              paragraf: [
                'Dalam kehidupan menggereja dikenal beberapa tugas pelayanan, antara lain Liturgia (ibadat/doa), Kerygma (pewartaan kabar baik), Koinonia (persekutuan), dan Diakonia (pelayanan sosial kepada sesama).',
              ],
            },
          ],
          tabel: {
            judul: 'Pilar Karya Gereja dan Contoh Nyata Siswa Kelas 6',
            kolom: ['Pilar Pelayanan', 'Arti Singkat', 'Contoh untuk Anak SD'],
            baris: [
              ['Liturgia', 'Merayakan iman dan berdoa bersama', 'Mengikuti perayaan Ekaristi dengan tertib dan khusyuk'],
              ['Koinonia', 'Membangun persaudaraan rukun', 'Ramah dan adil kepada semua teman bermain'],
              ['Diakonia', 'Melayani sesama yang kesusahan', 'Menyisihkan uang jajan dalam kotak APP atau bakti sosial'],
              ['Martyria', 'Menjadi saksi teladan hidup baik', 'Berkata jujur dan tidak menyontek saat ujian'],
            ],
          },
          hafalkan: [
            { judul: 'Semboyan Mgr. Soegijapranata', isi: '100% Katolik, 100% Indonesia (beriman teguh sekaligus cinta tanah air).' },
            { judul: 'Arti Diakonia', isi: 'Pelayanan kasih nyata kepada sesama yang menderita atau berkekurangan.' },
            { judul: 'Arti Koinonia', isi: 'Persekutuan dan persaudaraan yang rukun.' },
            { judul: 'Tujuan APP', isi: 'Melatih pengendalian diri selama Prapaskah dan berbagi kasih kepada yang membutuhkan.' },
            { judul: 'Sikap Warga Negara Baik', isi: 'Taat aturan, menjaga kebersihan umum, dan menghargai sesama warga.' },
          ],
          latihanBerpikir: [
            'Mengapa berdoa saja tanpa mau membantu teman yang kesulitan masih belum lengkap menurut ajaran kasih?',
            'Bagaimana cara menerapkan semangat "100% Katolik, 100% Indonesia" di sekolahmu?',
          ],
          tahukahKamu: 'Mgr. Albertus Soegijapranata adalah uskup pribumi pertama Indonesia yang juga ditetapkan sebagai Pahlawan Nasional berkat jasanya membela kemerdekaan Indonesia.',
          persiapanSMP: 'Pengalaman terlibat dalam kegiatan sosial dan kelompok belajar melatih kepemimpinanmu di OSIS atau kegiatan ekstrakurikuler SMP.',
          rangkuman: [
            'Umat Katolik dipanggil aktif melayani sesama (diakonia) dan membangun persaudaraan (koinonia) di tengah masyarakat.',
            'Keterlibatan sosial lintas agama dan budaya memperkuat persatuan bangsa Indonesia.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Ilustrasi semangat gotong royong dan solidaritas sosial anak-anak Indonesia. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Gotong royong dan solidaritas sosial',
              prompt: 'Flat vector Indonesian students helping community',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Semboyan terkenal Mgr. Albertus Soegijapranata yang memadukan iman dan cinta tanah air adalah ....',
              benar: '100% Katolik, 100% Indonesia',
              salah: ['Belajar tanpa pernah bekerja sama', 'Mementingkan kelompok sendiri saja', 'Berpisah dari kehidupan bermasyarakat'],
              pembahasan: 'Mgr. Soegijapranata mengajarkan umat Katolik harus setia kepada iman sekaligus setia membangun bangsa Indonesia.',
              level: 'mudah',
            },
            {
              soal: 'Karya pelayanan sosial untuk membantu sesama yang sakit, miskin, atau terkena musibah disebut ....',
              benar: 'Diakonia',
              salah: ['Egoisme', 'Kompetisi', 'Isolasi'],
              pembahasan: 'Diakonia berarti pelayanan kasih secara nyata kepada sesama.',
              level: 'sedang',
            },
            {
              soal: 'Menyisihkan sebagian uang jajan pada masa Prapaskah melalui kotak APP bertujuan untuk ....',
              benar: 'Melatih pengendalian diri sekaligus membantu sesama yang membutuhkan',
              salah: ['Membeli mainan mahal untuk diri sendiri', 'Menghindari piket kebersihan di kelas', 'Pamer kekayaan di depan teman'],
              pembahasan: 'Aksi Puasa Pembangunan (APP) menggabungkan matiraga/puasa dengan aksi solidaritas sosial.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pakat-b4',
      mapelId: 'pakat',
      babNo: 4,
      judul: 'Mengembangkan Talenta dan Menjaga Keutuhan Ciptaan',
      ringkasan: 'Menggali bakat (talenta) anugerah Tuhan untuk kebaikan bersama serta merawat kelestarian lingkungan hidup.',
      ikon: 'daun',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Katolik Kelas VI Bab 4 & Ensiklik kepedulian lingkungan.',
      halamanBuku: 'Bab 4 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pakat-b4-s1',
          mapelId: 'pakat',
          mapelNama: 'Pendidikan Agama Katolik & Budi Pekerti',
          babNo: 4,
          babJudul: 'Mengembangkan Talenta dan Menjaga Keutuhan Ciptaan',
          subBabNo: 1,
          subBabJudul: 'Mengembangkan Talenta dengan Jujur dan Merawat Alam Semesta',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_PAKAT, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Mengenali talenta pribadi, mengembangkannya secara jujur, dan bertanggung jawab menjaga keutuhan ciptaan Tuhan.'],
          atp: [
            'Menjelaskan pesan perumpamaan tentang talenta sebagai karunia Tuhan yang harus dikembangkan.',
            'Menghubungkan pengembangan bakat dengan upaya menjaga kelestarian alam sekitar.',
          ],
          pengantarSuara: 'Setiap anak diberi bakat istimewa oleh Tuhan! Yuk temukan talentamu dan gunakan untuk hal yang bermanfaat bagi sesama serta lingkungan!',
          pemantik: [
            'Mengapa talenta atau bakat yang kita miliki tidak boleh dipendam atau disia-siakan?',
            'Bagaimana bakat menggambar atau bernyanyi bisa dipakai untuk mengampanyekan pelestarian alam?',
          ],
          pengertian: {
            istilahUtama: 'Talenta dan Keutuhan Ciptaan',
            definisi: 'Talenta adalah kemampuan, bakat, dan kelebihan unik yang Tuhan anugerahkan kepada setiap orang untuk dilatih dan dimanfaatkan demi kebaikan sesama serta merawat bumi ("Rumah Kita Bersama").',
            penekanan: 'Berani berusaha mengembangkan bakat disertai kejujuran dan kepedulian alam adalah tanda syukur anak beriman.',
          },
          artikel: {
            judul: 'Artikel SIBER: Jangan Kubur Talentamu, Rawatlah Bumi Rumah Kita Bersama!',
            isi: [
              'Dalam perumpamaan tentang talenta, hamba yang rajin mengelola talenta mendapat pujian, sedangkan yang hanya mengubur talentanya di tanah karena takut dianggap tidak bertanggung jawab. Setiap siswa kelas 6 punya talenta berbeda: ada yang pandai berhitung, menulis cerita, melukis, olahraga, maupun merawat tanaman.',
              'Semua talenta itu semakin bernilai apabila dipakai menjaga "Rumah Kita Bersama" (bumi). Misalnya, anak yang pandai menggambar membuat poster ajakan hemat air; yang pandai berpidato mengajak teman-teman memilah sampah plastik di sekolah.',
            ],
            pesanInti: 'Latih bakatmu dengan disiplin, jangan pernah menyontek, dan gunakan kelebihanmu untuk menjaga sesama serta alam.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Poster menjaga kebersihan kelas', uraian: 'Siswa berbakat seni rupa membuat poster ajakan membuang sampah sesuai jenisnya.' },
            { konteks: 'Rumah', judul: 'Disiplin berlatih bakat tanpa mengabaikan belajar', uraian: 'Mengatur jadwal antara latihan musik/olahraga dan mengulang pelajaran kelas 6.' },
            { konteks: 'Lingkungan', judul: 'Menanam bibit tanaman di pot daur ulang', uraian: 'Memanfaatkan botol plastik bekas menjadi pot tanaman hias atau sayur di teras rumah.' },
          ],
          kosakata: [
            { istilah: 'Talenta', arti: 'Bakat atau kemampuan istimewa anugerah Tuhan yang perlu diasah.', contohKalimat: 'Bakat menulis puisi adalah talenta yang perlu terus dilatih.' },
            { istilah: 'Keutuhan Ciptaan', arti: 'Terjaganya keseimbangan alam (air, tanah, udara, flora, fauna) sesuai kehendak Sang Pencipta.', contohKalimat: 'Mengurangi plastik membantu menjaga keutuhan ciptaan.' },
            { istilah: 'Tekun', arti: 'Rajin dan tidak mudah menyerah saat berlatih memperbaiki kekurangan.', contohKalimat: 'Dengan tekun berlatih, soal matematika sulit bisa dikuasai.' },
            { istilah: 'Integritas', arti: 'Keselarasan antara ucapan, niat, dan perbuatan jujur.', contohKalimat: 'Mengerjakan ujian tanpa menyontek menunjukkan integritas tinggi.' },
            { istilah: 'Kebaikan Bersama', arti: 'Manfaat yang dirasakan oleh seluruh masyarakat, bukan diri sendiri saja.', contohKalimat: 'Taman sekolah dirawat demi kebaikan bersama seluruh warga sekolah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Mengenal dan Melatih Talenta Pribadi',
              paragraf: [
                'Talenta tidak tumbuh dalam semalam. Diperlukan rasa syukur, keberanian mencoba, latihan rutin, serta kerendahan hati menerima masukan dari orang tua dan guru.',
              ],
            },
          ],
          tabel: {
            judul: 'Contoh Talenta dan Manfaatnya bagi Sesama & Alam',
            kolom: ['Jenis Talenta', 'Cara Melatihnya', 'Manfaat untuk Kebaikan Bersama'],
            baris: [
              ['Menulis & Berbicara', 'Membaca buku dan menulis ringkasan materi', 'Membuat artikel ajakan menjaga Sungai Porong'],
              ['Berhitung & Logika', 'Rajin berlatih soal cerita bertahap', 'Membantu teman belajar di kelompok belajar'],
              ['Seni & Kerajinan', 'Berkreasi dengan bahan bekas pakai', 'Mengolah limbah kertas menjadi karya bermanfaat'],
            ],
          },
          hafalkan: [
            { judul: 'Makna Talenta', isi: 'Anugerah Tuhan yang berbeda pada tiap orang dan wajib dikembangkan.' },
            { judul: 'Cara Mengembangkan Talenta', isi: 'Bersyukur, berlatih tekun, rendah hati, dan jujur.' },
            { judul: 'Sikap yang Dihindari', isi: 'Iri hati pada bakat teman, malas berlatih, atau menyombongkan diri.' },
            { judul: 'Bumi Rumah Bersama', isi: 'Semua makhluk berbagi satu bumi sehingga wajib dirawat bersama-sama.' },
            { judul: 'Aksi Peduli Lingkungan', isi: 'Hemat air dan listrik, menanam pohon, serta mendaur ulang sampah.' },
          ],
          latihanBerpikir: [
            'Talenta apa yang paling kamu sukai pada dirimu saat ini, dan bagaimana cara kamu melatihnya untuk persiapan masuk SMP?',
            'Mengapa rasa iri terhadap kelebihan teman justru menghambat perkembangan diri kita sendiri?',
          ],
          tahukahKamu: 'Banyak benda sederhana seperti botol minuman bekas bisa diubah menjadi pot hidroponik hemat lahan di halaman sekolah!',
          persiapanSMP: 'Mengetahui minat dan bakat sejak kelas 6 memudahkanmu memilih kegiatan ekstrakurikuler yang tepat di SMP.',
          rangkuman: [
            'Setiap anak dianugerahi talenta unik untuk dilatih secara tekun dan rendah hati.',
            'Talenta terbaik adalah talenta yang membawa sukacita bagi sesama dan menjaga keutuhan ciptaan Tuhan.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.kriyaDaurUlang,
              caption: 'Ilustrasi pengembangan kreativitas siswa membuat kerajinan ramah lingkungan dari barang bekas. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Siswa berkarya dengan bahan daur ulang',
              prompt: 'Flat vector Indonesian students making eco crafts',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Menurut pesan perumpamaan tentang talenta, sikap terbaik terhadap bakat yang kita miliki adalah ....',
              benar: 'Mengembangkannya dengan tekun demi kebaikan sesama',
              salah: ['Menyembunyikannya karena takut gagal', 'Membandingkan diri lalu iri pada teman', 'Menggunakannya untuk merugikan orang lain'],
              pembahasan: 'Talenta diberikan agar dikembangkan melalui usaha yang jujur dan bermanfaat.',
              level: 'mudah',
            },
            {
              soal: 'Jika seorang siswa memiliki bakat menggambar, kontribusi terbaiknya bagi pelestarian alam sekolah adalah ....',
              benar: 'Membuat poster kampanye hemat air dan buang sampah pada tempatnya',
              salah: ['Mencoret-coret tembok kelas sembarangan', 'Membuang kertas gambar bersih ke tempat sampah', 'Enggan mengikuti kerja bakti karena takut kotor'],
              pembahasan: 'Poster edukatif memanfaatkan bakat seni sekaligus mengajak warga sekolah menjaga lingkungan.',
              level: 'sedang',
            },
            {
              soal: 'Salah satu sikap yang menunjukkan integritas saat mengembangkan kemampuan belajar adalah ....',
              benar: 'Mengerjakan ujian dengan jujur sesuai hasil belajar sendiri',
              salah: ['Menggunakan catatan rahasia saat ulangan', 'Menyalin jawaban teman sebangku', 'Mengaku-aku karya orang lain sebagai karyanya'],
              pembahasan: 'Integritas berarti jujur dan bertanggung jawab atas kemampuan diri sendiri.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
