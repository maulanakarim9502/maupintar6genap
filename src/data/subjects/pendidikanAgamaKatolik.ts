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
          teksBacaan: {
            judul: 'Tabungan APP Clara untuk Banjir di Sekitar Sungai Porong',
            isi: [
              'Selama masa Prapaskah, Clara menyisihkan sebagian uang jajannya setiap hari ke dalam kotak Aksi Puasa Pembangunan (APP). Awalnya ia ingin membeli pensil warna baru yang lebih lengkap, namun ia memilih memakai pensil warna lamanya yang sebenarnya masih sangat bagus.',
              'Keputusan sederhana itu ia ambil setelah mendengarkan ajakan guru agama tentang makna berpuasa dan berpantang yang sejati. Bagi Clara, berpantang bukan hanya menahan keinginan pribadi, melainkan belajar peduli pada kebutuhan saudara-saudari yang sedang kesusahan.',
              'Setiap pekan, kotak APP dari seluruh siswa kelas VI dikumpulkan secara tertib di ruang kelas untuk dihitung bersama wali kelas. Tidak ada yang merasa terpaksa karena setiap anak menyisihkan uang sesuai kemampuan dan kerelaan hatinya masing-masing.',
              'Ketika beberapa desa di sekitar wilayah hilir Sungai Porong mengalami genangan banjir, dana APP tersebut bersama sumbangan siswa lain disalurkan berupa buku tulis, perlengkapan sekolah, dan makanan sehat tanpa membeda-bedakan penerima. Semua warga yang terdampak menerima bantuan dengan penuh sukacita.',
            ],
            sumber: 'Adaptasi Materi PA Katolik Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: 4 Pilar Karya Gereja & Semboyan 100% Katolik, 100% Indonesia',
            isi: [
              'Mgr. Albertus Soegijapranata mewariskan semboyan "100% Katolik, 100% Indonesia"—iman yang kuat harus diwujudkan dengan kecintaan nyata pada sesama warga bangsa Indonesia.',
              'Hafalkan 4 pilar tugas Gereja: Liturgia (ibadat/doa), Koinonia (persekutuan rukun), Diakonia (pelayanan kasih sosial/APP), dan Martyria (kesaksian hidup jujur tanpa menyontek).',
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
              soal: 'Berdasarkan cerita Clara di atas, makna Aksi Puasa Pembangunan (APP) yang dipraktikkan Clara adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Tabungan APP Clara',
                paragraf: [
                  'Clara menahan keinginan membeli pensil warna baru dan menyisihkan uang jajannya ke kotak APP untuk membantu anak-anak korban banjir mendapatkan perlengkapan sekolah.',
                ],
              },
              benar: 'Melatih pengendalian diri sekaligus mewujudkan solidaritas membantu sesama yang membutuhkan',
              salah: ['Membeli perlengkapan mahal hanya untuk dipakai sendiri', 'Menghindari tugas piket kebersihan di kelas', 'Menimbun tabungan tanpa mau berbagi dengan sesama'],
              pembahasan: 'APP menggabungkan pengendalian diri selama Prapaskah dengan pelayanan kasih nyata (diakonia).',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel 4 pilar karya Gereja di atas! Jika seorang siswa berkata jujur saat ulangan dan tidak pernah menyontek, ia sedang mengamalkan pilar ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Pilar Karya Gereja dan Contoh Anak SD',
                kolom: ['Pilar Pelayanan', 'Arti Singkat', 'Contoh Anak SD'],
                baris: [
                  ['Liturgia', 'Merayakan iman dan berdoa', 'Mengikuti Ekaristi dengan tertib'],
                  ['Koinonia', 'Persaudaraan rukun', 'Ramah kepada semua teman'],
                  ['Diakonia', 'Pelayanan kasih sosial', 'Menyisihkan uang jajan dalam kotak APP'],
                  ['Martyria', 'Saksi teladan hidup baik', 'Berkata jujur dan tidak menyontek'],
                ],
              },
              benar: 'Martyria (menjadi saksi teladan hidup baik)',
              salah: ['Liturgia', 'Koinonia', 'Diakonia'],
              pembahasan: 'Martyria berarti kesaksian hidup Kristiani yang tampak lewat kejujuran dan perilaku baik sehari-hari.',
              level: 'sedang',
            },
            {
              soal: 'Amati ilustrasi kerja sama dan gotong royong di atas! Semboyan terkenal Mgr. Albertus Soegijapranata yang memadukan keteguhan iman dan cinta tanah air adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Gotong Royong Masyarakat Indonesia',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Umat Katolik terlibat aktif membangun kerukunan dan kepedulian sosial di Indonesia.',
              },
              benar: '100% Katolik, 100% Indonesia',
              salah: ['Belajar tanpa pernah bekerja sama', 'Memisahkan diri dari kehidupan masyarakat', 'Mementingkan kelompok pribadi saja'],
              pembahasan: 'Mgr. Soegijapranata mengajarkan umat Katolik setia pada iman sekaligus cinta tanah air Indonesia.',
              level: 'mudah',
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
          teksBacaan: {
            judul: 'Talenta Melukis Yosef untuk Merawat Rumah Kita Bersama',
            isi: [
              'Yosef sangat gemar menggambar sejak duduk di bangku kelas 3, tetapi ia sempat merasa malu menunjukkan karyanya kepada orang lain. Ia sering menyimpan sketsa-sketsanya di dalam buku catatan karena takut gambarnya dianggap kurang rapi.',
              'Saat sekolah mengadakan pekan lingkungan hidup, guru mengajak Yosef menggambar poster tentang cara memilah sampah organik dan botol plastik. Mulanya Yosef ragu, namun dukungan guru dan sahabatnya membuatnya berani mencoba.',
              'Ia meluangkan waktu sepulang sekolah untuk menyusun komposisi warna yang cerah serta pesan singkat yang mudah dibaca oleh adik-adik kelas. Gambar tempat sampah hijau dan kuning buatannya tampak hidup dan menarik perhatian siapa saja yang lewat.',
              'Poster buatan Yosef dipasang di koridor sekolah dan membuat teman-temannya semakin tertib membuang sampah pada tempatnya. Yosef pun sadar bahwa bakat bukanlah untuk disembunyikan, melainkan dipakai demi kebaikan bersama dan kelestarian alam sebagai rumah kita bersama.',
            ],
            sumber: 'Adaptasi Materi PA Katolik Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Kembangkan Talenta dengan Integritas & Rawat Bumi',
            isi: [
              'Perumpamaan tentang Talenta mengingatkan tiga hal: setiap anak punya bakat berbeda dari Tuhan, bakat wajib dilatih dengan tekun serta jujur (berintegritas), dan bakat tidak boleh dikubur karena rasa takut atau malas.',
              'Hubungkan bakatmu dengan kepedulian pada "Rumah Kita Bersama" (bumi): yang pandai menulis membuat ajakan hemat air, yang pandai seni membuat kerajinan daur ulang sampah kertas/botol.',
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
              soal: 'Berdasarkan teks bacaan tentang Yosef di atas, manfaat positif dari keberanian Yosef mengembangkan talenta menggambarnya adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Talenta Melukis Yosef',
                paragraf: [
                  'Yosef membuat poster edukatif tentang pemilahan sampah organik dan plastik. Poster tersebut membuat siswa di sekolahnya lebih tertib menjaga kebersihan lingkungan.',
                ],
              },
              benar: 'Mengajak teman-teman sekolah lebih peduli memilah sampah demi keutuhan ciptaan',
              salah: ['Membuat Yosef merasa paling hebat dan enggan belajar kelompok', 'Menghabiskan kertas bersih secara sia-sia', 'Menghindari kegiatan kerja bakti di kelas'],
              pembahasan: 'Talenta yang dikembangkan untuk kebaikan bersama memberi manfaat nyata bagi sesama dan lingkungan.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel di atas! Jika seorang siswa memiliki talenta di bidang "Berhitung & Logika", bentuk manfaat bagi kebaikan bersama di sekolah adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Jenis Talenta dan Manfaatnya',
                kolom: ['Jenis Talenta', 'Cara Melatih', 'Manfaat Bersama'],
                baris: [
                  ['Menulis & Berbicara', 'Menulis ringkasan materi', 'Membuat artikel cinta Sungai Porong'],
                  ['Berhitung & Logika', 'Berlatih soal cerita bertahap', 'Membantu teman belajar di kelompok'],
                  ['Seni & Kerajinan', 'Berkreasi dengan bahan bekas', 'Mengolah limbah kertas jadi karya'],
                ],
              },
              benar: 'Membantu teman yang kesulitan memahami materi dalam kelompok belajar secara jujur',
              salah: ['Memberikan contekan jawaban saat ujian berlangsung', 'Menyimpan ilmunya sendiri tanpa mau berdiskusi', 'Mengejek teman yang masih keliru berhitung'],
              pembahasan: 'Membantu teman belajar dalam kelompok mengasah kemampuan logika sekaligus memupuk persaudaraan.',
              level: 'sedang',
            },
            {
              soal: 'Amati ilustrasi siswa membuat kerajinan daur ulang di atas! Kegiatan tersebut memadukan pengembangan kreativitas dengan tanggung jawab menjaga ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Kreativitas Ramah Lingkungan',
                gambarFile: GENERATED_IMAGES.kriyaDaurUlang,
                keterangan: 'Karya kreatif dari barang bekas menjaga kebersihan Rumah Kita Bersama.',
              },
              benar: 'Keutuhan ciptaan Tuhan (kelestarian lingkungan)',
              salah: ['Persaingan tidak sehat antarkelas', 'Kebiasaan membuang sampah sembarangan', 'Ketergantungan pada barang sekali pakai'],
              pembahasan: 'Kriya daur ulang mengurangi limbah dan menjaga keutuhan ciptaan.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
