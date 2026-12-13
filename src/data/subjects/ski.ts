import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_SKI: SumberMeta = {
  jenis: 'buku',
  judul: 'Sejarah Kebudayaan Islam (SKI) untuk Madrasah Ibtidaiyah (MI) Kelas VI',
  penulis: 'Direktorat KSKK Madrasah',
  penerbit: 'Kementerian Agama Republik Indonesia',
  tahun: 2020,
  halaman: 'Bab 5–9 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_SKI: MapelData = {
  id: 'ski',
  nama: 'Sejarah Kebudayaan Islam / SKI (MI)',
  singkatan: 'SKI',
  kategori: 'mi',
  jenisSekolah: 'Madrasah Ibtidaiyah (MI) / SDIT Kemenag',
  agama: 'Islam',
  warnaBlok: '#b45309',
  warnaAksen: '#f59e0b',
  ikon: 'buku',
  deskripsi: 'Sesuai buku Kemenag KMA 183 SKI MI Kelas VI Semester Genap: Peran dan keteladanan Wali Songo dalam berdakwah secara damai melalui pendidikan pesantren, seni budaya, dan kesejahteraan masyarakat di Jawa dan Nusantara.',
  bukuUtama: BUKU_SKI,
  cpUtama: 'Memahami biografi singkat, wilayah dakwah, media budaya, serta nilai keteladanan para tokoh Wali Songo dalam menyebarkan Islam secara santun dan damai di Nusantara.',
  bab: [
    {
      id: 'ski-b5',
      mapelId: 'ski',
      babNo: 5,
      judul: 'Dakwah Wali Songo di Jawa Timur (Gresik & Surabaya)',
      ringkasan: 'Mengenal perjuangan Maulana Malik Ibrahim, Sunan Ampel di Surabaya, dan Sunan Giri di Gresik dalam membangun pesantren, ekonomi, dan akhlak masyarakat Jawa Timur.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SKI MI Kelas VI KSKK Madrasah Kemenag (Maulana Malik Ibrahim, Sunan Ampel, Sunan Giri).',
      halamanBuku: 'Bab 5–7',
      subBab: [
        buildSubBab({
          id: 'ski-b5-s1',
          mapelId: 'ski',
          mapelNama: 'Sejarah Kebudayaan Islam / SKI (MI)',
          babNo: 5,
          babJudul: 'Dakwah Wali Songo di Jawa Timur (Gresik & Surabaya)',
          subBabNo: 1,
          subBabJudul: 'Keteladanan Maulana Malik Ibrahim, Sunan Ampel, dan Sunan Giri',
          halamanBuku: 'Bab 5–7',
          sumberBuku: { ...BUKU_SKI, halaman: 'Bab 5–7 (Semester Genap)' },
          cp: ['Mengidentifikasi peran Maulana Malik Ibrahim, Sunan Ampel, dan Sunan Giri dalam menyebarkan Islam melalui pendidikan, pengobatan, dan seni permainan anak.'],
          atp: [
            'Menjelaskan metode dakwah santun Maulana Malik Ibrahim di Gresik dan konsep Moh Limo oleh Sunan Ampel di Surabaya.',
            'Mengidentifikasi kiprah Sunan Giri sebagai pendidik melalui Pesantren Giri dan pencipta tembang anak-anak.',
          ],
          pengantarSuara: "Assalamu'alaikum pelajar sejarah! Di bab SKI ini kita menelusuri jejak dakwah penuh hikmah para Wali Songo langsung di tanah Jawa Timur, mulai dari Gresik hingga Surabaya dekat Sidoarjo!",
          pemantik: [
            'Mengapa ajaran Islam oleh para Wali Songo dapat diterima masyarakat Jawa dengan damai tanpa paksaan?',
            'Apa arti penting filosofi "Moh Limo" yang diajarkan Sunan Ampel bagi pembinaan akhlak anak muda?',
          ],
          pengertian: {
            istilahUtama: 'Dakwah Bil Hikmah Wali Songo di Jawa Timur',
            definisi: 'Strategi penyebaran Islam secara damai, bijaksana, dan menghargai budaya lokal oleh para wali penyebar Islam terkemuka di Jawa abad ke-15–16, diawali Maulana Malik Ibrahim, Sunan Ampel, dan Sunan Giri.',
            penekanan: 'Para wali memadukan pengajaran akidah dengan solusi nyata kebutuhan rakyat: pertanian, irigasi, pengobatan, pendidikan pesantren, hingga permainan tradisional anak.',
          },
          artikel: {
            judul: 'Artikel SIBER: Dari Pesantren Ampeldenta hingga Tembang Dolanan Giri',
            isi: [
              'Perjalanan dakwah Wali Songo berawal kuat di pesisir Jawa Timur yang sangat dekat dengan Sidoarjo. Maulana Malik Ibrahim (Sunan Gresik) datang ke Desa Leran dan Sembalo, membuka warung bahan pokok murah, mengobati masyarakat sakit, serta mengajarkan sistem pengairan sawah agar rakyat makmur sebelum mengenal ajaran Islam.',
              'Tongkat estafet diteruskan keponakannya, Raden Rahmat atau Sunan Ampel di Surabaya, yang mendirikan Pesantren Ampeldenta sebagai kawah candradimuka lahirnya wali-wali penerus. Sunan Ampel terkenal dengan ajaran Moh Limo—menolak lima perbuatan merusak masyarakat—sementara muridnya, Sunan Giri di Gresik, menciptakan permainan edukatif anak seperti Cublak-Cublak Suweng dan Jamuran.',
            ],
            pesanInti: 'Dakwah yang disertai keteladanan akhlak, pendidikan, dan kepedulian sosial menumbuhkan peradaban damai.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Mengambil teladan Moh Limo', uraian: 'Siswa Jawa Timur menjauhi pencurian, perjudian, dan pergaulan buruk sebagai warisan nasihat Sunan Ampel Surabaya.' },
            { konteks: 'Sekolah', judul: 'Bermain Cublak-Cublak Suweng saat istirahat', uraian: 'Memainkan permainan rakyat ciptaan Sunan Giri untuk melatih kejujuran dan kebersamaan antarteman.' },
            { konteks: 'Masyarakat', judul: 'Berziarah wisata religi dan sejarah', uraian: 'Mengenal situs Masjid Agung Sunan Ampel di Surabaya dan Giri Kedaton di Gresik sebagai cagar budaya Nusantara.' },
          ],
          kosakata: [
            { istilah: 'Wali Songo', arti: 'Sembilan tokoh penyebar Islam terkemuka di Pulau Jawa abad ke-15 hingga ke-16 dengan pendekatan budaya damai.', contohKalimat: 'Wali Songo menyebarkan Islam dengan santun melalui jalur pendidikan dan budaya.' },
            { istilah: 'Maulana Malik Ibrahim', arti: 'Wali tertua bergelar Sunan Gresik yang berdakwah lewat perdagangan jujur, pertanian, dan pengobatan.', contohKalimat: 'Maulana Malik Ibrahim mendirikan masjid pertama di Pesucinan Gresik.' },
            { istilah: 'Moh Limo', arti: 'Lima larangan akhlak ajaran Sunan Ampel: Moh Main (judi), Moh Ngombe (mabuk), Moh Maling (mencuri), Moh Madat (narkoba), Moh Madon (zina).', contohKalimat: 'Ajaran Moh Limo membentengi generasi muda dari kejahatan sosial.' },
            { istilah: 'Sunan Giri', arti: 'Raden Paku atau Ainul Yaqin, pemimpin Pesantren Giri Gresik yang dakwahnya meluas hingga Maluku dan menciptakan lagu anak.', contohKalimat: 'Tembang Lir-Ilir dan permainan Jamuran dikaitkan dengan tradisi pendidikan Sunan Giri.' },
            { istilah: 'Pesantren', arti: 'Lembaga pendidikan Islam tradisional khas Nusantara tempat santri belajar ilmu agama dan kemandirian.', contohKalimat: 'Pesantren Ampeldenta Surabaya menjadi pusat lahirnya para mubalig Nusantara.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Maulana Malik Ibrahim dan Sunan Ampel',
              paragraf: [
                'Maulana Malik Ibrahim (wafat 1419 M) memelopori dakwah ramah tanpa menghapus adat baik setempat. Kemudian Raden Rahmat (Sunan Ampel) membuka kawasan rawa Ampeldenta Surabaya menjadi pusat pendidikan Islam yang melahirkan Sunan Bonang, Sunan Drajat, Sunan Giri, dan Raden Patah.',
              ],
            },
            {
              subjudul: '2. Kiprah Pendidikan & Budaya Sunan Giri',
              paragraf: [
                'Sunan Giri (Raden Paku) mendirikan pesantren di perbukitan Sidomukti, Kebomas, Gresik. Beliau memadukan pelajaran akhlak dengan permainan dolanan anak seperti Jelungan, Jamuran, dan Cublak-Cublak Suweng sehingga anak-anak mencintai kebenaran dengan gembira.',
              ],
            },
          ],
          tabel: {
            judul: 'Profil Tiga Wali Pertama di Jawa Timur',
            kolom: ['Nama Wali', 'Nama Asli & Wilayah', 'Warisan Karya & Strategi Dakwah'],
            baris: [
              ['Sunan Gresik', 'Maulana Malik Ibrahim (Gresik)', 'Pertanian, pengobatan gratis, perdagangan jujur, pesantren awal'],
              ['Sunan Ampel', 'Raden Rahmat (Surabaya)', 'Pesantren Ampeldenta, Masjid Ampel, falsafah akhlak Moh Limo'],
              ['Sunan Giri', 'Raden Paku / Ainul Yaqin (Gresik)', 'Pesantren Giri Kedaton, dakwah hingga Indonesia Timur, dolanan anak'],
            ],
          },
          hafalkan: [
            { judul: 'Wali Tertua di Jawa', isi: 'Maulana Malik Ibrahim (Sunan Gresik), wafat tahun 1419 M.' },
            { judul: 'Ajaran Moh Limo', isi: 'Moh Main (judi), Moh Ngombe (mabuk), Moh Maling (mencuri), Moh Madat (candu), Moh Madon (asusila).' },
            { judul: 'Pendiri Ampeldenta', isi: 'Raden Rahmat atau Sunan Ampel di Kota Surabaya.' },
            { judul: 'Nama Kecil Sunan Giri', isi: 'Raden Paku atau Jaka Samudra, murid kesayangan Sunan Ampel.' },
            { judul: 'Karya Dolanan Sunan Giri', isi: 'Jamuran, Jelungan, Gendi Gerit, Cublak-Cublak Suweng.' },
          ],
          latihanBerpikir: [
            'Mengapa metode membantu pengobatan dan pengairan sawah oleh Maulana Malik Ibrahim lebih mudah membuka hati warga dibandingkan ceramah panjang saja?',
            'Jelaskan relevansi ajaran Moh Limo Sunan Ampel bagi pelajar zaman digital sekarang!',
          ],
          tahukahKamu: 'Silsilah keilmuan antara Jawa Timur dan kawasan Indonesia Timur terhubung erat melalui Pesantren Giri Gresik, tempat putra-putri bangsawan dari Lombok, Makassar, Ternate, hingga Tidore menuntut ilmu.',
          persiapanSMP: 'Mengenal sejarah Wali Songo menumbuhkan kebanggaan akan warisan peradaban Islam Nusantara yang damai, toleran, dan berakar pada budaya lokal.',
          rangkuman: [
            'Maulana Malik Ibrahim memadukan dakwah dengan pengobatan dan kesejahteraan ekonomi di Gresik.',
            'Sunan Ampel menanamkan prinsip moral Moh Limo dari Surabaya, sementara Sunan Giri mencerdaskan anak Nusantara lewat pesantren dan dolanan.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Permainan rakyat dan belajar bersama mencerminkan semangat pendidikan penuh kegembiraan warisan Wali Songo. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi anak-anak Indonesia belajar dan bermain bersama',
              prompt: 'Flat vector Indonesian children learning and playing harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Ajaran moral "Moh Limo" yang menolak berjudi, mabuk, mencuri, madat, dan berbuat asusila diajarkan oleh ....',
              benar: 'Sunan Ampel (Raden Rahmat)',
              salah: ['Sunan Muria', 'Sunan Kudus', 'Sunan Gunung Jati'],
              pembahasan: 'Sunan Ampel di Surabaya memperkenalkan falsafah Moh Limo untuk memperbaiki moralitas masyarakat.',
              level: 'mudah',
            },
            {
              soal: 'Wali Songo paling senior yang berdakwah di Gresik dengan membuka pengobatan gratis serta membantu pengairan pertanian warga adalah ....',
              benar: 'Maulana Malik Ibrahim (Sunan Gresik)',
              salah: ['Sunan Kalijaga', 'Sunan Bonang', 'Sunan Drajat'],
              pembahasan: 'Maulana Malik Ibrahim dikenal sebagai penyebar Islam perintis di Jawa yang berdakwah lewat empati sosial.',
              level: 'mudah',
            },
            {
              soal: 'Permainan tradisional anak seperti Jamuran dan Cublak-Cublak Suweng merupakan media dakwah edukatif yang dikembangkan oleh ....',
              benar: 'Sunan Giri (Raden Paku)',
              salah: ['Sunan Gresik', 'Sunan Gunung Jati', 'Pangeran Diponegoro'],
              pembahasan: 'Sunan Giri memanfaatkan tembang dolanan anak untuk menanamkan nilai kejujuran dan akhlak.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'ski-b8',
      mapelId: 'ski',
      babNo: 8,
      judul: 'Dakwah Wali Songo di Jawa Tengah & Jawa Barat',
      ringkasan: 'Mempelajari kiprah Sunan Bonang, Sunan Drajat, Sunan Kalijaga, Sunan Kudus, Sunan Muria, dan Sunan Gunung Jati dalam akulturasi seni dan pemerintahan.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SKI MI Kelas VI KSKK Madrasah Kemenag Bab 8–9.',
      halamanBuku: 'Bab 8–9',
      subBab: [
        buildSubBab({
          id: 'ski-b8-s1',
          mapelId: 'ski',
          mapelNama: 'Sejarah Kebudayaan Islam / SKI (MI)',
          babNo: 8,
          babJudul: 'Dakwah Wali Songo di Jawa Tengah & Jawa Barat',
          subBabNo: 1,
          subBabJudul: 'Sunan Bonang, Drajat, Kalijaga, Kudus, Muria, & Gunung Jati',
          halamanBuku: 'Bab 8–9',
          sumberBuku: { ...BUKU_SKI, halaman: 'Bab 8–9 (Semester Genap)' },
          cp: ['Mengenal metode dakwah seni budaya, kepedulian sosial, toleransi, dan tata pemerintahan oleh enam tokoh Wali Songo lainnya.'],
          atp: [
            'Membedakan media dakwah Sunan Bonang (gamelan bonang), Sunan Kalijaga (wayang kulit), dan Sunan Drajat (filosofi Catur Piwulang).',
            'Menjelaskan teladan toleransi Sunan Kudus, kesederhanaan Sunan Muria, dan kepemimpinan Sunan Gunung Jati.',
          ],
          pengantarSuara: 'Lanjutkan petualangan sejarah! Dari Tuban dan Lamongan hingga Demak, Kudus, dan Cirebon, kita mengenal enam Wali Songo hebat dengan keahlian seni, sosial, dan toleransi!',
          pemantik: [
            'Mengapa Sunan Kudus melarang penyembelihan sapi saat Idul Adha di Kudus dan menggantinya dengan kerbau?',
            'Apa makna nasihat terkenal Sunan Drajat: "Wenehono teken marang wong kang wuto"?',
          ],
          pengertian: {
            istilahUtama: 'Akulturasi Budaya dalam Dakwah Wali Songo',
            definisi: 'Perpaduan harmonis nilai-nilai ajaran Islam dengan tradisi budaya Nusantara (gamelan, wayang, arsitektur menara, tembang suluk) secara damai tanpa menghilangkan identitas keislaman maupun kerukunan warga.',
            penekanan: 'Keenam wali membuktikan bahwa dakwah dapat hadir lewat musik indah, pertunjukan wayang bermakna, penghormatan keyakinan tetangga, hingga pemberdayaan fakir miskin.',
          },
          artikel: {
            judul: 'Artikel SIBER: Toleransi Menara Kudus dan Kepedulian Sosial Sunan Drajat',
            isi: [
              'Di Kabupaten Lamongan—tidak jauh dari Gresik dan Sidoarjo—Raden Qasim atau Sunan Drajat mengajarkan filosofi kepedulian sosial Catur Piwulang: berilah tongkat kepada yang buta, makan kepada yang lapar, pakaian kepada yang telanjang, dan payung kepada yang kehujanan. Artinya, ilmu harus berujung pada pertolongan nyata bagi kaum lemah.',
              'Sementara itu, Sunan Kalijaga dan Sunan Bonang menggubah gamelan serta cerita wayang kulit menjadi syiar akhlak. Di Kudus, Ja’far Shadiq atau Sunan Kudus membangun Menara Kudus menyerupai candi dan mengimbau umat Islam menghormati umat Hindu setempat dengan tidak menyembelih sapi—wujud toleransi luhur bangsa Indonesia.',
            ],
            pesanInti: 'Dakwah Wali Songo mengajarkan seni yang mendidik, toleransi antarumat beragama, dan keberpihakan kepada rakyat kecil.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Menerapkan Catur Piwulang Sunan Drajat', uraian: 'Berbagi bekal kepada teman yang lupa membawa uang saku dan menolong siswa tunanetra atau teman yang kesulitan.' },
            { konteks: 'Masyarakat', judul: 'Meneladani toleransi Sunan Kudus', uraian: 'Menghargai tradisi dan keyakinan tetangga sekitar rumah agar suasana kampung tetap rukun.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Mengenal tembang suluk & wayang', uraian: 'Menyimak pesan moral tembang Tombo Ati karya Sunan Bonang maupun lakon pewayangan Jawa yang mendidik.' },
          ],
          kosakata: [
            { istilah: 'Sunan Bonang', arti: 'Raden Maulana Makhdum Ibrahim (putra Sunan Ampel) yang berdakwah di Tuban lewat gamelan bonang dan Suluk Wijil.', contohKalimat: 'Tembang Tombo Ati sering dikaitkan dengan warisan spiritual Sunan Bonang.' },
            { istilah: 'Sunan Drajat', arti: 'Raden Qasim di Lamongan yang terkenal dengan kepedulian sosial melalui ajaran Catur Piwulang.', contohKalimat: 'Sunan Drajat mengutamakan kesejahteraan fakir miskin dan anak yatim.' },
            { istilah: 'Sunan Kalijaga', arti: 'Raden Mas Syahid yang berdakwah lewat seni wayang kulit, ukir, dan tembang Jawa.', contohKalimat: 'Pementasan wayang oleh Sunan Kalijaga ditonton warga hanya dengan membaca syahadat.' },
            { istilah: 'Sunan Kudus', arti: 'Ja’far Shadiq, pendiri Masjid Menara Kudus yang sangat menghormati perasaan umat Hindu dengan memilih kerbau daripada sapi.', contohKalimat: 'Menara Kudus menjadi simbol arsitektur toleransi lintas budaya.' },
            { istilah: 'Sunan Muria & Gunung Jati', arti: 'Sunan Muria (Raden Umar Said) berdakwah di lereng pegunungan rakyat kecil; Sunan Gunung Jati (Syarif Hidayatullah) memimpin Kesultanan Cirebon dan Banten.', contohKalimat: 'Sunan Muria menciptakan tembang Sinom dan Kinanti di pegunungan.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Para Wali Jalur Seni dan Budaya',
              paragraf: [
                'Sunan Bonang memadukan instrumen gamelan Jawa terutama bonang dan menulis karya sastra suluk. Sunan Kalijaga menyempurnakan bentuk wayang kulit agar bernuansa dakwah yang menghibur sekaligus mendidik budi pekerti.',
              ],
            },
            {
              subjudul: '2. Toleransi Sosial hingga Kepemimpinan Adil',
              paragraf: [
                'Sunan Kudus menegakkan toleransi dengan arsitektur Menara Kudus dan larangan menyembelih sapi demi menghormati tetangga Hindu. Sunan Muria memilih tinggal di pedesaan gunung bersama petani dan nelayan, sedangkan Sunan Gunung Jati menjadi satu-satunya Wali Songo yang juga memimpin pemerintahan di Cirebon.',
              ],
            },
          ],
          tabel: {
            judul: 'Ringkasan Enam Wali Songo: Media Dakwah dan Nilai Teladan',
            kolom: ['Nama Wali', 'Wilayah Dakwah', 'Ciri Khas & Teladan Utama'],
            baris: [
              ['Sunan Bonang', 'Tuban, Jawa Timur', 'Gamelan bonang, Suluk Wijil, Tombo Ati'],
              ['Sunan Drajat', 'Lamongan, Jawa Timur', 'Ajaran sosial Catur Piwulang (menolong dhuafa)'],
              ['Sunan Kalijaga', 'Demak & Jawa Tengah', 'Wayang kulit, gamelan Sekaten, baju takwa'],
              ['Sunan Kudus', 'Kudus, Jawa Tengah', 'Menara Kudus & teladan toleransi beragama'],
              ['Sunan Muria', 'Gunung Muria, Jepara', 'Tembang Sinom–Kinanti & mendampingi rakyat kecil'],
              ['Sunan Gunung Jati', 'Cirebon & Banten', 'Pemimpin pemerintahan adil & pembangunan infrastruktur'],
            ],
          },
          hafalkan: [
            { judul: 'Pengubah Wayang Kulit', isi: 'Sunan Kalijaga (Raden Mas Syahid) di Demak dan sekitarnya.' },
            { judul: 'Wali Toleransi Sapi–Kerbau', isi: 'Sunan Kudus (Ja’far Shadiq) pendiri Menara Kudus.' },
            { judul: 'Wali Pencetus Catur Piwulang', isi: 'Sunan Drajat (Raden Qasim) dari Lamongan.' },
            { judul: 'Wali di Gunung & Pesisir', isi: 'Sunan Muria (Raden Umar Said), putra Sunan Kalijaga.' },
            { judul: 'Wali Pemimpin Kesultanan', isi: 'Sunan Gunung Jati (Syarif Hidayatullah) di Cirebon.' },
          ],
          latihanBerpikir: [
            'Mengapa dakwah Sunan Kalijaga menggunakan pertunjukan wayang kulit lebih cepat diterima masyarakat Jawa pada abad ke-15?',
            'Terjemahkan makna empat nasihat sosial Sunan Drajat ke dalam dua kegiatan bakti sosial yang cocok untuk siswa kelas 6!',
          ],
          tahukahKamu: 'Hingga kini masyarakat Kudus masih melestarikan tradisi menyembelih kerbau saat Idul Adha sebagai penghormatan terhadap pesan toleransi Sunan Kudus sejak lima abad silam.',
          persiapanSMP: 'Memahami akulturasi budaya Wali Songo memperkaya pelajaran Sejarah Kebudayaan Islam dan IPS Sejarah Indonesia di jenjang MTs dan SMP.',
          rangkuman: [
            'Para Wali Songo menempuh dakwah ramah melalui musik bonang, wayang kulit, tembang, karya sosial, hingga arsitektur damai.',
            'Nilai utama yang diwariskan adalah toleransi beragama, kepedulian terhadap fakir miskin, dan kecerdasan merangkul budaya bangsa.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.kriyaDaurUlang,
              caption: 'Seni tradisional Nusantara dan kreativitas karya budaya menjadi sarana dakwah damai para Wali Songo. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi seni dan kerajinan budaya Nusantara',
              prompt: 'Flat vector Indonesian students making cultural art crafts',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Wali Songo yang sangat terkenal menjunjung toleransi dengan membangun Menara Kudus serta mengimbau penyembelihan kerbau sebagai pengganti sapi adalah ....',
              benar: 'Sunan Kudus',
              salah: ['Sunan Gresik', 'Sunan Bonang', 'Sunan Ampel'],
              pembahasan: 'Ja’far Shadiq (Sunan Kudus) menghormati umat Hindu setempat dengan tidak menyembelih sapi saat berkurban.',
              level: 'mudah',
            },
            {
              soal: 'Ajaran kepedulian sosial "Catur Piwulang" (memberi tongkat bagi yang buta, pangan bagi yang lapar, sandang, dan payung) dipopulerkan oleh ....',
              benar: 'Sunan Drajat',
              salah: ['Sunan Kalijaga', 'Sunan Muria', 'Sunan Gunung Jati'],
              pembahasan: 'Raden Qasim (Sunan Drajat) di Lamongan terkenal karena keberpihakannya pada pengentasan kemiskinan melalui Catur Piwulang.',
              level: 'sedang',
            },
            {
              soal: 'Satu-satunya tokoh Wali Songo yang berkiprah di Jawa Barat serta merangkap sebagai pemimpin pemerintahan di Cirebon adalah ....',
              benar: 'Sunan Gunung Jati (Syarif Hidayatullah)',
              salah: ['Sunan Giri', 'Sunan Bonang', 'Sunan Kudus'],
              pembahasan: 'Sunan Gunung Jati berperan sebagai ulama sekaligus pemimpin Kesultanan Cirebon dan penyebar Islam ke Banten.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
