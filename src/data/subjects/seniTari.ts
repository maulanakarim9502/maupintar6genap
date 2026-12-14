import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_TARI: SumberMeta = {
  jenis: 'buku',
  judul: 'Buku Panduan Guru Seni Tari untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2021,
  halaman: 'Unit 3–4 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_SENI_TARI: MapelData = {
  id: 'seni-tari',
  nama: 'Seni Budaya: Seni Tari',
  singkatan: 'Seni Tari',
  kategori: 'seni',
  jenisSekolah: 'SD / MI · Pilihan Seni Budaya',
  warnaBlok: '#be185d',
  warnaAksen: '#f472b6',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI Seni Tari Kelas VI Semester Genap: Unsur utama dan pendukung tari, ragam pola lantai berkelompok, serta merancang tari kreasi daerah termasuk Tari Remo Jawa Timur.',
  bukuUtama: BUKU_TARI,
  cpUtama: 'Memahami dan memeragakan unsur gerak tari, pola lantai, busana, tata rias, serta berkreasi menyusun tari daerah secara berkelompok dengan menghormati budaya Nusantara.',
  bab: [
    {
      id: 'stari-b3',
      mapelId: 'seni-tari',
      babNo: 3,
      judul: 'Unsur Tari, Level Gerak, dan Pola Lantai',
      ringkasan: 'Memahami wiraga, wirama, wirasa serta merancang pola lantai garis lurus dan garis lengkung agar pementasan tari kelompok tampak dinamis.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Tari Kelas VI Unit 3 (Desain Lantai, Level Gerak, dan Unsur Tari).',
      halamanBuku: 'Unit 3',
      subBab: [
        buildSubBab({
          id: 'stari-b3-s1',
          mapelId: 'seni-tari',
          mapelNama: 'Seni Budaya: Seni Tari',
          babNo: 3,
          babJudul: 'Unsur Tari, Level Gerak, dan Pola Lantai',
          subBabNo: 1,
          subBabJudul: 'Wiraga, Wirama, Wirasa, dan Ragam Pola Lantai',
          halamanBuku: 'Unit 3',
          sumberBuku: { ...BUKU_TARI, halaman: 'Unit 3 (Semester Genap)' },
          cp: ['Mengidentifikasi unsur utama tari (wiraga, wirama, wirasa) serta mengaplikasikan pola lantai dan level gerak pada tari kelompok.'],
          atp: [
            'Menjelaskan perbedaan unsur wiraga, wirama, dan wirasa dalam pertunjukan tari.',
            'Menggambarkan serta mempraktikkan pola lantai horizontal, vertikal, diagonal, zig-zag, dan lingkaran.',
          ],
          pengantarSuara: 'Selamat menari! Di bab Seni Tari ini kita membedah tiga kunci penari hebat—wiraga, wirama, wirasa—serta mempelajari garis pola lantai di atas panggung!',
          pemantik: [
            'Mengapa penari dalam kelompok tidak hanya diam berjajar di satu tempat sepanjang pertunjukan?',
            'Bagaimana cara penonton menangkap apakah sebuah tarian menggambarkan kegembiraan atau keberanian?',
          ],
          pengertian: {
            istilahUtama: 'Unsur Utama Tari & Pola Lantai',
            definisi: 'Unsur utama tari terdiri atas gerak tubuh (wiraga), ketepatan irama (wirama), dan penghayatan ekspresi (wirasa), sedangkan pola lantai adalah garis imajiner yang dilalui penari saat berpindah posisi di panggung.',
            penekanan: 'Perpaduan gerak yang selaras dengan ketukan musik dan perpindahan pola lantai yang rapi membuat tarian hidup serta tidak membosankan.',
          },
          artikel: {
            judul: 'Artikel SIBER: Mengatur Panggung Agar Tarian Kelompok Terlihat Megah',
            isi: [
              'Pernahkah kamu melihat pementasan Tari Saman yang berbaris lurus rapat, lalu membandingkannya dengan Tari Kecak yang membentuk lingkaran besar? Bentuk barisan dan arah perpindahan penari itulah yang disebut pola lantai.',
              'Secara garis besar, pola lantai berasal dari dua bentuk dasar, yaitu garis lurus (horizontal, vertikal, diagonal, zig-zag, segitiga) yang memberi kesan tegas dan kuat, serta garis lengkung (lingkaran, angka delapan, lengkung depan/belakang) yang memberi kesan luwes, akrab, dan lembut.',
            ],
            pesanInti: 'Mengatur pola lantai dan variasi level (tinggi, sedang, rendah) menjaga panggung tetap seimbang dari awal hingga akhir tarian.',
          },
          teksBacaan: {
            judul: 'Latihan Formasi Tari Kelompok Kelas VI',
            isi: [
              'Enam penari kelas VI giat berlatih koreografi kelompok di pendopo sekolah untuk mempersiapkan penampilan acara pelepasan siswa akhir tahun. Pelatih tari mengingatkan sejak awal bahwa keindahan sebuah tarian bertumpu pada tiga unsur utama yang menyatu, yaitu keterampilan gerak tubuh (wiraga), ketepatan terhadap ketukan musik pengiring (wirama), serta penghayatan mimik ekspresi wajah (wirasa).',
              'Pada hitungan pembuka satu sampai delapan, keenam penari melangkah rapi berdiri sejajar menghadap ke arah depan penonton membentuk pola lantai horizontal. Susunan garis lurus mendatar tersebut dipilih untuk menampilkan kesan kekompakan, kebersamaan, dan kesiapan tim sebelum musik memasuki bagian utama.',
              'Ketika iringan kendang dan gamelan masuk ke tempo yang lebih cepat, tiga penari bergerak maju menyilang dari sudut kiri belakang menuju kanan depan panggung membentuk pola garis diagonal yang dinamis. Pada bagian ini, mereka turut memadukan variasi level gerak—ada penari yang berdiri tegak pada level tinggi sementara dua penari di depannya merendah pada posisi mendak atau duduk bersimpuh.',
              'Menjelang bagian penutup lagu daerah tersebut, seluruh penari bergeser halus mengikuti garis lengkung membentuk lingkaran penuh di tengah panggung. Perpindahan pola lantai yang terencana dari garis lurus ke lengkung lingkaran membuat pementasan tari kelompok tampak hidup, akrab, seimbang, dan memukau mata penonton.',
            ],
            sumber: 'Teks bacaan SIBER berbasis praktik seni tari sekolah.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Latihan formasi pentas perpisahan kelas 6', uraian: 'Enam penari membuka tarian dengan pola vertikal, berpindah menjadi diagonal, lalu menutup tarian dengan formasi lingkaran.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Mengamati formasi Tari Banjar Kemuning', uraian: 'Penari tarian pesisir khas Sidoarjo menggunakan pola garis lurus dan lengkung untuk menggambarkan ombak laut serta semangat nelayan.' },
            { konteks: 'Rumah', judul: 'Berlatih level gerak di cermin', uraian: 'Mencoba pose level tinggi (berjinjit), level sedang (berdiri lutut ditekuk/mendak), dan level rendah (duduk bersimpuh).' },
          ],
          kosakata: [
            { istilah: 'Wiraga', arti: 'Kemampuan dan ketrampilan penari dalam melakukan rangkaian gerak tubuh secara lentur dan tepat.', contohKalimat: 'Gerakan tangan yang tegas menunjukkan penguasaan wiraga penari.' },
            { istilah: 'Wirama', arti: 'Keselarasan antara gerak penari dengan ketukan irama atau musik pengiring.', contohKalimat: 'Penari menjaga wirama agar hentakan kaki tepat mengikuti bunyi kendang.' },
            { istilah: 'Wirasa', arti: 'Penghayatan ekspresi wajah dan perasaan penari sesuai tema tarian.', contohKalimat: 'Senyum ceria atau tatapan gagah adalah bagian penting dari wirasa.' },
            { istilah: 'Pola Lantai', arti: 'Garis imajiner di lantai panggung yang dibentuk oleh formasi dan perpindahan penari.', contohKalimat: 'Pola lantai diagonal membuat posisi penari tampak dinamis menyilang panggung.' },
            { istilah: 'Level Gerak', arti: 'Tingkatan tinggi rendah posisi tubuh penari dari permukaan lantai (tinggi, sedang, rendah).', contohKalimat: 'Variasi level duduk dan berdiri memberi kontras indah pada koreografi.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Tiga Pilar Utama dalam Tari',
              paragraf: [
                'Seorang penari tidak hanya menghafalkan urutan tangan dan kaki (wiraga), tetapi harus menyatu dengan ketukan musik pengiring (wirama) dan menghayati karakter yang dibawakan (wirasa). Ketiganya berjalan serempak dalam satu kesatuan.',
              ],
            },
            {
              subjudul: '2. Pola Garis Lurus dan Pola Garis Lengkung',
              paragraf: [
                'Pola horizontal (berjajar ke samping) cocok menunjukkan kebersamaan yang kokoh. Pola vertikal (memanjang ke belakang) memberi kesan sederhana namun tegas. Pola lingkaran menghadirkan rasa persatuan dan keakraban.',
              ],
            },
          ],
          tabel: {
            judul: 'Jenis Pola Lantai, Kesan Visual, dan Contoh Tarian Nusantara',
            kolom: ['Pola Lantai', 'Bentuk Dasar', 'Kesan & Contoh Tarian'],
            baris: [
              ['Horizontal', 'Garis Lurus', 'Kokoh & kompak — Tari Saman (Aceh), Tari Indang (Sumbar)'],
              ['Vertikal', 'Garis Lurus', 'Tegas & khidmat — Tari Yospan (Papua), Tari Baris (Bali)'],
              ['Diagonal & Zig-Zag', 'Garis Lurus', 'Dinamis & energik — Tari Gending Sriwijaya, Tari Pendet'],
              ['Lingkaran & Lengkung', 'Garis Lengkung', 'Luwes & akrab — Tari Kecak (Bali), Tari Maengket'],
            ],
          },
          hafalkan: [
            { judul: 'Wiraga', isi: 'Penguasaan gerak tubuh dan kelenturan dalam menari.' },
            { judul: 'Wirama', isi: 'Ketepatan gerak mengikuti tempo dan irama musik.' },
            { judul: 'Wirasa', isi: 'Penghayatan isi tari melalui ekspresi wajah dan jiwa.' },
            { judul: 'Pola Garis Lurus', isi: 'Horizontal, vertikal, diagonal, zig-zag — memberi kesan kuat dan jujur.' },
            { judul: 'Pola Garis Lengkung', isi: 'Lingkaran, lengkung ke depan/belakang, angka delapan — memberi kesan lembut.' },
          ],
          latihanBerpikir: [
            'Mengapa Tari Saman dari Aceh terlihat sangat serempak dan memukau walaupun penarinya duduk berjajar horizontal?',
            'Buatlah rancangan 3 pergantian pola lantai untuk kelompok berisi 5 penari dengan tema kegembiraan panen di desa!',
          ],
          tahukahKamu: 'Kabupaten Sidoarjo memiliki tari daerah kebanggaan bernama Tari Banjar Kemuning, yang terinspirasi dari ketangguhan masyarakat pesisir Desa Banjar Kemuning, Sedati.',
          persiapanSMP: 'Penguasaan pola lantai dan level gerak memudahkan siswa menyusun koreografi tari kreasi kelompok pada kegiatan seni budaya SMP.',
          rangkuman: [
            'Tiga unsur utama tari adalah wiraga (gerak), wirama (irama), dan wirasa (penghayatan).',
            'Pola lantai garis lurus dan garis lengkung mengatur formasi penari agar panggung terlihat teratur dan menarik.',
          ],
          gambar: [
            {
              file: '',
              svgKind: 'pola-lantai',
              caption: 'Diagram pola lantai tari kelompok: horizontal, diagonal, zig-zag, dan lingkaran.',
              alt: 'Diagram pola lantai tari horizontal, diagonal, zig-zag, dan lingkaran',
              prompt: 'SVG schematic stage dance floor patterns',
              model: 'Diagram Vektor Kurikulum SIBI',
              dibuatAI: false,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Unsur utama tari yang berkaitan dengan ketepatan gerak penari terhadap ketukan musik pengiring disebut ....',
              benar: 'Wirama',
              salah: ['Wiraga', 'Wirasa', 'Properti'],
              pembahasan: 'Wirama berasal dari kata irama, yakni kesesuaian gerak penari dengan tempo dan iringan musik.',
              level: 'mudah',
            },
            {
              soal: 'Pola lantai yang membentuk garis lurus menyudut dari pojok kanan depan ke kiri belakang panggung disebut pola ....',
              benar: 'Diagonal',
              salah: ['Horizontal', 'Lingkaran', 'Lengkung U'],
              pembahasan: 'Garis menyudut menyilang di lantai panggung disebut pola diagonal dan memberi kesan dinamis.',
              level: 'mudah',
            },
            {
              soal: 'Tari Kecak dari Bali sangat terkenal menggunakan pola lantai dasar berbentuk ....',
              benar: 'Lingkaran (garis lengkung)',
              salah: ['Vertikal satu kolom', 'Zig-zag bersilang', 'Segi empat terpisah'],
              pembahasan: 'Para penari Tari Kecak duduk melingkar mengelilingi pusat pertunjukan dengan irama vokal cak yang kompak.',
              level: 'sedang',
            },
            {
              soal: 'Perhatikan diagram pola lantai di atas! Garis yang dibentuk penari berbaris menyamping sejajar depan panggung (A) dan memutar tertutup (D) secara berurutan adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Diagram Pola Lantai Tari',
                svgKind: 'pola-lantai',
                keterangan: 'Diagram empat variasi pola lantai dasar pada pementasan tari kelompok.',
              },
              benar: 'Pola horizontal dan pola lingkaran',
              salah: ['Pola diagonal dan pola segitiga', 'Pola zig-zag dan pola vertikal', 'Pola miring dan pola acak'],
              pembahasan: 'Baris lurus sejajar ke samping disebut pola horizontal, sedangkan formasi melingkar adalah pola lingkaran.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan teks "Latihan Formasi Tari Kelompok Kelas VI", urutan perubahan pola lantai dari awal hingga penutup tarian adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Latihan Formasi Tari Kelompok Kelas VI',
                paragraf: [
                  'Pada hitungan pembuka mereka berdiri sejajar membentuk pola horizontal, lalu di tengah iringan membentuk pola diagonal, dan menjelang akhir membentuk lingkaran penuh.',
                ],
              },
              benar: 'Horizontal → Diagonal → Lingkaran',
              salah: ['Lingkaran → Zig-zag → Vertikal', 'Diagonal → Horizontal → Segitiga', 'Vertikal → Lingkaran → Horizontal'],
              pembahasan: 'Urutan dalam teks bacaan secara tepat ialah horizontal, kemudian diagonal, dan ditutup lingkaran.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'stari-b4',
      mapelId: 'seni-tari',
      babNo: 4,
      judul: 'Kreasi Tari Nusantara & Tari Khas Jawa Timur',
      ringkasan: 'Mengenal unsur pendukung tari (properti, tata rias, busana, iringan) serta proses merangkai karya tari kreasi daerah berbasis Tari Remo dan Banjar Kemuning.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Tari Kelas VI Unit 4 (Merangkai Gerak dan Pementasan Tari Kreasi).',
      halamanBuku: 'Unit 4',
      subBab: [
        buildSubBab({
          id: 'stari-b4-s1',
          mapelId: 'seni-tari',
          mapelNama: 'Seni Budaya: Seni Tari',
          babNo: 4,
          babJudul: 'Kreasi Tari Nusantara & Tari Khas Jawa Timur',
          subBabNo: 1,
          subBabJudul: 'Properti Tari, Tata Busana, dan Pementasan Tari Kreasi',
          halamanBuku: 'Unit 4',
          sumberBuku: { ...BUKU_TARI, halaman: 'Unit 4 (Semester Genap)' },
          cp: ['Merancang dan memeragakan tari kreasi berpola daerah dengan dukungan properti, iringan, tata busana, dan kerja sama tim.'],
          atp: [
            'Mengidentifikasi properti khas berbagai tari daerah Nusantara, khususnya Jawa Timur.',
            'Menjelaskan tahapan menyusun karya tari kreasi mulai dari eksplorasi gerak hingga pementasan.',
          ],
          pengantarSuara: 'Ayo berkreasi menjadi koreografer cilik! Di bab terakhir Seni Tari Kelas 6 ini kita merancang tari kreasi lengkap dengan properti seperti gongseng dan sampur!',
          pemantik: [
            'Apa bunyi khas di pergelangan kaki penari Tari Remo Jawa Timur ketika mengentakkan kakinya ke lantai?',
            'Mengapa properti seperti kipas, payung, atau piring harus menyatu dengan gerakan tangan penari?',
          ],
          pengertian: {
            istilahUtama: 'Tari Kreasi & Unsur Pendukung Tari',
            definisi: 'Tari kreasi adalah tarian yang gerak, iringan, atau bentuknya dikembangkan dari tradisi daerah maupun inovasi baru dengan tetap memelihara nilai budaya, didukung oleh tata busana, tata rias, iringan, dan properti.',
            penekanan: 'Properti tari bukan sekadar hiasan yang dipegang, melainkan alat bantu gerak yang memperkuat makna dan cerita tarian.',
          },
          artikel: {
            judul: 'Artikel SIBER: Pesona Tari Remo dan Tari Kreasi Siswa Sidoarjo',
            isi: [
              'Di Jawa Timur, khususnya wilayah Surabaya, Sidoarjo, Mojokerto, dan Jombang, Tari Remo dikenal sebagai tarian penyambutan penuh semangat kepahlawanan. Ciri khasnya adalah gerak kaki yang gagah diselingi gemerincing gelang kaki (gongseng) serta kibasan selendang (sampur) di pinggang.',
              'Saat membuat tari kreasi di kelas 6, siswa melalui empat tahap mudah: eksplorasi (mencoba gerak baru dari lingkungan sekitar, seperti gerak petani menanam padi atau ombak tambak), improvisasi (mengembangkan gerak spontan), evaluasi (memilih gerak terbaik), dan komposisi (merangkai gerak menjadi satu tarian utuh).',
            ],
            pesanInti: 'Memadukan gerak tradisi daerah dengan kreativitas siswa melestarikan budaya bangsa sekaligus melatih rasa percaya diri.',
          },
          teksBacaan: {
            judul: 'Gemerincing Gongseng di Panggung Tari Remo',
            isi: [
              'Ketika tabuhan musik gamelan dan kidungan jula-juli khas Jawa Timur mulai bergema di gedung pertunjukan, seorang penari Tari Remo melangkah masuk ke tengah panggung dengan langkah tegap penuh wibawa. Mengenakan busana adat lengkap beserta ikat kepala atau udeng berwarna merah menyala, sosok penari tersebut langsung menarik perhatian para siswa kelas VI yang menonton bersama guru seni budaya.',
              'Ciri paling memikat dari Tari Remo terlihat setiap kali kaki kanan penari melakukan gerakan hentakan mantap (gedrug) ke lantai panggung. Seketika itu juga, gelang berisi lonceng-lonceng kecil bernama gongseng yang terpasang di pergelangan kakinya berbunyi gemerincing nyaring, berpadu serasi dengan kibasan properti selendang merah atau sampur di pinggang dan bahunya.',
              'Guru pembimbing mengajak siswa mengamati bagaimana penari mempertahankan posisi tubuh seimbang pada level sedang (mendak) sambil mengolah tatapan mata serta ekspresi wirasa yang gagah berani. Mereka juga mempelajari bahwa tata rias panggung yang tegas dan properti tari bukan sekadar hiasan, melainkan unsur pendukung utama yang memperjelas karakter kepahlawanan Jawa Timur.',
              'Terinspirasi oleh keindahan Tari Remo dan Tari Banjar Kemuning dari pesisir Sidoarjo, kelompok kelas VI pun terdorong merancang tari kreasi daerah mereka sendiri. Mereka mulai menyusun ide dari tahap eksplorasi gerak lingkungan sekitar, mengembangkannya melalui improvisasi, mengevaluasi rangkaian gerak terbaik, hingga menyusun komposisi utuh beserta iringan musik eksternal.',
            ],
            sumber: 'Teks bacaan SIBER berbasis seni tradisi Jawa Timur.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Mengenal gongseng dan sampur Tari Remo', uraian: 'Memperhatikan bagaimana gelang lonceng kaki gongseng menghasilkan aksen ritme saat penari melakukan gerak gedrug.' },
            { konteks: 'Sekolah', judul: 'Tari kreasi bertema menjaga lingkungan', uraian: 'Kelompok kelas 6 menciptakan gerak menanam pohon dan menyapu dengan properti selendang hijau.' },
            { konteks: 'Masyarakat', judul: 'Menonton festival budaya daerah', uraian: 'Mengamati perbedaan properti Tari Piring (Sumbar), Tari Payung, dan Tari Gandrung (Banyuwangi).' },
          ],
          kosakata: [
            { istilah: 'Properti Tari', arti: 'Alat atau perlengkapan yang dimainkan atau dibawa penari selama pertunjukan berlangsung.', contohKalimat: 'Sampur dan keris merupakan bagian dari properti Tari Remo.' },
            { istilah: 'Gongseng', arti: 'Gelang berisi lonceng-lonceng kecil yang dipasang di pergelangan kaki kanan penari Remo.', contohKalimat: 'Bunyi gongseng terdengar nyaring setiap kali kaki dihentakkan.' },
            { istilah: 'Tata Busana', arti: 'Kostum atau pakaian yang dikenakan penari sesuai tema, karakter, dan asal daerah tarian.', contohKalimat: 'Tata busana harus nyaman dan tidak membatasi ruang gerak penari.' },
            { istilah: 'Tata Rias', arti: 'Penggunaan riasan wajah untuk memperjelas karakter tokoh dan garis ekspresi di panggung.', contohKalimat: 'Tata rias tegas membuat mimik penari terlihat jelas dari kursi penonton.' },
            { istilah: 'Eksplorasi Gerak', arti: 'Tahap awal mencari dan menjajal berbagai kemungkinan gerak tubuh berdasarkan rangsang ide.', contohKalimat: 'Siswa melakukan eksplorasi gerak menirukan kupu-kupu dan gelombang air.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Unsur Pendukung Pementasan Tari',
              paragraf: [
                'Selain gerak, tarian memerlukan musik iringan (eksternal seperti gamelan/rekaman atau internal seperti tepuk tangan dan nyanyian), tata rias, tata busana, tata pentas, serta properti tari yang fungsional.',
              ],
            },
            {
              subjudul: '2. Langkah Menyusun Karya Tari Kreasi Kelompok',
              paragraf: [
                'Pertama tentukan tema dan judul tarian. Kedua eksplorasi gerak dasar kepala, tangan, badan, dan kaki. Ketiga susun urutan gerak beserta pola lantainya, lalu pilih iringan dan properti yang ringan serta aman dipakai siswa.',
              ],
            },
          ],
          tabel: {
            judul: 'Properti Tari Khas dari Berbagai Daerah di Indonesia',
            kolom: ['Nama Tarian', 'Daerah Asal', 'Properti Khas yang Digunakan'],
            baris: [
              ['Tari Remo', 'Jawa Timur', 'Sampur (selendang), gongseng kaki, udeng/iket kepala'],
              ['Tari Piring', 'Sumatera Barat', 'Piring yang digenggam di kedua telapak tangan'],
              ['Tari Pakarena / Kipas', 'Sulawesi Selatan', 'Kipas lipat sebagai penguat gerak halus'],
              ['Tari Topeng Malangan', 'Malang (Jawa Timur)', 'Topeng kayu berkarakter tokoh Panji'],
            ],
          },
          hafalkan: [
            { judul: 'Properti Tari Remo', isi: 'Selendang (sampur) dan gelang lonceng kaki (gongseng).' },
            { judul: '4 Tahap Penciptaan Tari', isi: 'Eksplorasi gerak → Improvisasi → Evaluasi → Komposisi.' },
            { judul: 'Iringan Internal Tari', isi: 'Bunyi yang berasal dari tubuh penari sendiri, seperti tepuk tangan, siulan, atau nyanyian.' },
            { judul: 'Iringan Eksternal Tari', isi: 'Bunyi musik dari luar tubuh penari, seperti gamelan, gendang, atau musik rekaman.' },
            { judul: 'Syarat Properti Tari Siswa', isi: 'Ringan, aman tidak melukai, dan sesuai tema gerak tarian.' },
          ],
          latihanBerpikir: [
            'Apa perbedaan antara musik iringan internal (seperti pada Tari Saman) dan iringan eksternal (seperti pada Tari Remo)?',
            'Jika kamu menciptakan tari kreasi bertema "Nelayan Tambak Sidoarjo", properti apa yang paling aman dan kreatif untuk dipakai?',
          ],
          tahukahKamu: 'Dalam Tari Saman, tidak ada alat musik pengiring eksternal—seluruh irama dibentuk dari tepukan tangan, tepukan dada, dan lantunan syair para penarinya sendiri.',
          persiapanSMP: 'Memahami tahap eksplorasi hingga komposisi melatih kreativitas proyek seni pertunjukan lintas budaya di kelas VII SMP.',
          rangkuman: [
            'Pementasan tari kreasi memadukan unsur utama tari dengan tata busana, tata rias, iringan, serta properti yang tepat.',
            'Tari Remo dan Tari Banjar Kemuning merupakan warisan seni tari Jawa Timur yang kaya makna kepahlawanan dan ketekunan.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.budayaBatikRemo,
              caption: 'Ilustrasi budaya khas Jawa Timur: penari Tari Remo dengan sampur merah dan gongseng kaki bersama motif Batik Jetis. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi Tari Remo dan Batik Jetis Sidoarjo',
              prompt: 'Flat vector Tari Remo Jawa Timur and Batik Jetis Sidoarjo',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
            {
              file: GENERATED_IMAGES.tambakSidoarjo,
              caption: 'Kekayaan budaya dan alam pesisir Jawa Timur menjadi inspirasi banyak tari kreasi daerah, termasuk Tari Banjar Kemuning Sidoarjo. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi kehidupan pesisir dan tambak Sidoarjo',
              prompt: 'Flat vector Sidoarjo coastal pond harmony',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Tari daerah Jawa Timur yang memiliki ciri khas gerakan gagah dengan gelang lonceng gongseng di kaki adalah ....',
              benar: 'Tari Remo',
              salah: ['Tari Piring', 'Tari Tor-Tor', 'Tari Saman'],
              pembahasan: 'Tari Remo khas Jawa Timur memakai gongseng yang berbunyi gemerincing saat penari menghentakkan kaki.',
              level: 'mudah',
            },
            {
              soal: 'Bunyi tepukan dada dan lantunan syair yang dihasilkan langsung oleh penari pada Tari Saman termasuk iringan ....',
              benar: 'Internal',
              salah: ['Eksternal', 'Elektronik', 'Orkestra'],
              pembahasan: 'Iringan internal bersumber dari anggota tubuh atau suara penari sendiri tanpa alat musik terpisah.',
              level: 'sedang',
            },
            {
              soal: 'Urutan tahapan proses berkarya menyusun tari kreasi yang tepat adalah ....',
              benar: 'Eksplorasi, improvisasi, evaluasi, dan komposisi',
              salah: ['Pementasan, evaluasi, melupakan tema, dan penutupan', 'Tata rias dulu baru menentukan judul tarian', 'Menghafal busana tanpa merancang gerak'],
              pembahasan: 'Penari mencari ide gerak (eksplorasi), mengembangkan (improvisasi), menyeleksi (evaluasi), lalu menyusunnya (komposisi).',
              level: 'sedang',
            },
            {
              soal: 'Perhatikan gambar budaya Jawa Timur di atas! Properti selendang di pinggang dan gelang lonceng pada pergelangan kaki penari Tari Remo secara berturut-turut disebut ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Ilustrasi Penari Tari Remo',
                gambarFile: GENERATED_IMAGES.budayaBatikRemo,
                keterangan: 'Penari tradisional Jawa Timur mengenakan busana khas, sampur merah, dan gelang lonceng kaki.',
              },
              benar: 'Sampur dan gongseng',
              salah: ['Piring dan keris kayu', 'Kipas lipat dan tombak', 'Topeng kayu dan payung'],
              pembahasan: 'Penari Remo mengenakan selendang bernama sampur serta gelang lonceng kaki bernama gongseng.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel properti tari Nusantara di bawah ini, pasangan tarian asal Jawa Timur dan properti khasnya yang tepat adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Properti Tari Khas Nusantara',
                kolom: ['Nama Tarian', 'Daerah Asal', 'Properti Khas yang Digunakan'],
                baris: [
                  ['Tari Remo', 'Jawa Timur', 'Sampur (selendang), gongseng kaki, udeng'],
                  ['Tari Piring', 'Sumatera Barat', 'Piring yang digenggam kedua tangan'],
                  ['Tari Topeng Malangan', 'Malang (Jawa Timur)', 'Topeng kayu berkarakter tokoh Panji'],
                ],
              },
              benar: 'Tari Topeng Malangan menggunakan topeng kayu karakter tokoh Panji',
              salah: ['Tari Remo berasal dari Sumatera Barat memakai piring', 'Tari Piring berasal dari Jawa Timur memakai sampur', 'Tari Topeng Malangan memakai kipas lipat Sulawesi'],
              pembahasan: 'Sesuai tabel, Tari Topeng Malangan dari Jawa Timur menggunakan properti topeng kayu tokoh Panji.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
