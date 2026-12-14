import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_MUSIK: SumberMeta = {
  jenis: 'buku',
  judul: 'Buku Panduan Guru Seni Musik untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2021,
  halaman: 'Unit 3–4 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_SENI_MUSIK: MapelData = {
  id: 'seni-musik',
  nama: 'Seni Budaya: Seni Musik',
  singkatan: 'Seni Musik',
  kategori: 'seni',
  jenisSekolah: 'SD / MI · Pilihan Seni Budaya',
  warnaBlok: '#0284c7',
  warnaAksen: '#38bdf8',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI Seni Musik Kelas VI Semester Genap: Apresiasi musik tradisional dan modern, menyanyi lagu daerah dan nasional, serta ansambel alat musik melodis dan ritmis.',
  bukuUtama: BUKU_MUSIK,
  cpUtama: 'Mengalami, merefleksikan, dan mengekspresikan karya musik melalui teknik vokal bernyanyi dengan intonasi tepat serta permainan alat musik ansambel secara harmonis.',
  bab: [
    {
      id: 'smusik-b3',
      mapelId: 'seni-musik',
      babNo: 3,
      judul: 'Apresiasi Musik & Bernyanyi Lagu Daerah–Nasional',
      ringkasan: 'Mengenal tangganada, teknik pernapasan diafragma, artikulasi, intonasi, dan mengekspresikan lagu daerah Jawa Timur maupun lagu wajib nasional.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Musik Kelas VI Unit 3 (Apresiasi dan Bernyanyi Lagu Daerah/Nasional).',
      halamanBuku: 'Unit 3',
      subBab: [
        buildSubBab({
          id: 'smusik-b3-s1',
          mapelId: 'seni-musik',
          mapelNama: 'Seni Budaya: Seni Musik',
          babNo: 3,
          babJudul: 'Apresiasi Musik & Bernyanyi Lagu Daerah–Nasional',
          subBabNo: 1,
          subBabJudul: 'Notasi Angka, Tangga Nada, dan Teknik Vokal',
          halamanBuku: 'Unit 3',
          sumberBuku: { ...BUKU_MUSIK, halaman: 'Unit 3 (Semester Genap)' },
          cp: ['Membaca notasi angka dan notasi balok sederhana serta menerapkan teknik pernapasan diafragma dalam bernyanyi.'],
          atp: [
            'Membedakan tangga nada diatonis mayor dan minor beserta nuansa lagunya.',
            'Menerapkan teknik intonasi, artikulasi, dan phrasering saat menyanyikan lagu daerah dan nasional.',
          ],
          pengantarSuara: 'Salam nada ceria! Di bab Seni Musik Semester Genap ini kita akan mengenal tangga nada, notasi angka dan balok, serta cara bernyanyi merdu dengan pernapasan diafragma!',
          pemantik: [
            'Mengapa lagu wajib seperti Maju Tak Gentar terdengar bersemangat, sedangkan lagu Syukur terasa khidmat dan syahdu?',
            'Apa perbedaan bunyi yang kamu dengar ketika bernyanyi memakai napas bahu dibanding napas diafragma?',
          ],
          pengertian: {
            istilahUtama: 'Tangga Nada & Teknik Vokal',
            definisi: 'Tangga nada adalah susunan berjenjang nada-nada pokok suatu sistem nada, sedangkan teknik vokal adalah cara memproduksi suara manusia secara benar melalui pernapasan, artikulasi, dan intonasi.',
            penekanan: 'Bernyanyi yang baik membutuhkan ketepatan nada (intonasi), kejelasan pengucapan huruf (artikulasi), pemenggalan kalimat lagu (phrasering), dan penjiwaan (ekspresi).',
          },
          artikel: {
            judul: 'Artikel SIBER: Rahasia Paduan Suara Sekolah Terdengar Kompak dan Merdu',
            isi: [
              'Ketika mengikuti upacara bendera hari Senin di sekolah, kita sering kagum mendengar tim paduan suara menyanyikan lagu nasional dan lagu daerah seperti Rek Ayo Rek dengan suara bulat dan tidak sumbang. Kuncinya bukan sekadar suara keras, melainkan latihan pemanasan vokal dan penguasaan pernapasan diafragma.',
              'Pada pernapasan diafragma, bahu tetap rileks sementara rongga perut bagian bawah mengembang saat menghirup udara dan mengempis teratur ketika mengeluarkan suara. Dengan dukungan napas diafragma, nada tinggi tidak terasa tercekik dan kalimat lagu tidak terputus di tengah kata.',
            ],
            pesanInti: 'Ketepatan intonasi, kejelasan artikulasi, dan pernapasan diafragma membuat nyanyian terdengar harmonis baik solo maupun paduan suara.',
          },
          teksBacaan: {
            judul: 'Latihan Solfeggio Paduan Suara Kelas VI',
            isi: [
              'Sore itu Bu Laras memulai latihan tim paduan suara kelas VI di ruang kesenian dengan sesi pemanasan vokal dan teknik pernapasan diafragma. Setiap siswa diminta meletakkan telapak tangan di perut bagian bawah supaya terasa mengembang teratur ketika menghirup udara sementara posisi kedua bahu tetap santai dan tidak terangkat ke atas.',
              'Dengan topangan napas diafragma yang stabil, suara nyanyian tidak terdengar tercekik di tenggorokan saat menjangkau nada-nada tinggi. Selanjutnya seluruh siswa melafalkan latihan solfeggio membaca tangga nada diatonis C Mayor dengan notasi angka 1-2-3-4-5-6-7-1 tinggi sambil menjaga ketepatan tinggi rendah nada (intonasi) pada setiap ketukan.',
              'Bu Laras juga melatih kejelasan pengucapan huruf hidup A-I-U-E-O dan konsonan (artikulasi) serta memandu letak pengambilan napas yang benar sesuai pemenggalan kalimat syair (phrasering). Berbekal teknik tersebut, lirik lagu daerah Jawa Timur seperti Rek Ayo Rek maupun lagu wajib nasional dapat terdengar jelas sampai kursi penonton paling belakang.',
              'Pada akhir sesi latihan, para siswa membandingkan suasana dua karakter tangga nada berbeda. Ketika menyanyikan lagu Maju Tak Gentar bertangga nada diatonis mayor suasana terasa riang dan bersemangat, sedangkan saat membawakan lagu Syukur bertangga nada diatonis minor seluruh kelas menjiwainya dengan penghayatan yang lembut, syahdu, dan penuh rasa khidmat.',
            ],
            sumber: 'Teks bacaan SIBER berbasis kegiatan seni musik sekolah.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Latihan paduan suara upacara', uraian: 'Siswa kelas 6 menyanyikan lagu Hari Merdeka dengan tempo cepat, dinamika tegas, dan artikulasi vokal yang bulat.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Menyanyikan lagu Rek Ayo Rek', uraian: 'Menampilkan lagu daerah Jawa Timur bertangga nada mayor ceria dengan iringan tepuk ritmis.' },
            { konteks: 'Rumah', judul: 'Membaca partitur pianika sederhana', uraian: 'Membaca notasi angka 1 2 3 4 5 6 7 1 tinggi sebelum meniup pianika.' },
          ],
          kosakata: [
            { istilah: 'Intonasi', arti: 'Ketepatan tinggi rendahnya bunyi setiap nada yang dinyanyikan atau dimainkan.', contohKalimat: 'Latihan solfeggio membantu memperbaiki intonasi penyanyi.' },
            { istilah: 'Artikulasi', arti: 'Kejelasan pengucapan kata dan huruf vokal serta konsonan saat bernyanyi.', contohKalimat: 'Artikulasi yang jelas membuat pesan lagu mudah dipahami pendengar.' },
            { istilah: 'Phrasering', arti: 'Aturan pemenggalan kalimat lagu agar sesuai dengan makna lirik dan tarikan napas.', contohKalimat: 'Jangan mengambil napas di tengah kata agar phrasering tetap utuh.' },
            { istilah: 'Diatonis Mayor', arti: 'Tangga nada tujuh nada berjarak 1-1-1/2-1-1-1-1/2 yang umumnya bernuansa gembira dan bersemangat.', contohKalimat: 'Lagu Garuda Pancasila menggunakan tangga nada diatonis mayor.' },
            { istilah: 'Diatonis Minor', arti: 'Tangga nada tujuh nada berjarak 1-1/2-1-1-1/2-1-1 yang umumnya bernuansa syahdu atau haru.', contohKalimat: 'Lagu Mengheningkan Cipta berkarakter diatonis minor.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Membaca Notasi Angka dan Notasi Balok',
              paragraf: [
                'Notasi angka memakai simbol 1 (do), 2 (re), 3 (mi), 4 (fa), 5 (sol), 6 (la), 7 (si). Titik di atas angka menandakan nada oktaf lebih tinggi, sedangkan titik di bawah menandakan oktaf lebih rendah.',
                'Notasi balok ditulis di atas lima garis paranada beserta tanda kunci G (treble clef), sehingga posisi tinggi-rendah nada dan nilai ketukannya tampak secara visual.',
              ],
            },
            {
              subjudul: '2. Tiga Teknik Pernapasan dalam Bernyanyi',
              paragraf: [
                'Pernapasan dada dan bahu cepat membuat lelah karena kapasitas udara sedikit. Teknik terbaik untuk bernyanyi adalah pernapasan diafragma karena otot sekat rongga dada membantu mengontrol aliran udara secara stabil.',
              ],
            },
          ],
          tabel: {
            judul: 'Perbandingan Karakter Tangga Nada Mayor, Minor, dan Pentatonis',
            kolom: ['Jenis Tangga Nada', 'Susunan / Ciri', 'Contoh Lagu'],
            baris: [
              ['Diatonis Mayor', 'Interval 1-1-1/2-1-1-1-1/2, bersemangat & riang', 'Maju Tak Gentar, Rek Ayo Rek'],
              ['Diatonis Minor', 'Interval 1-1/2-1-1-1/2-1-1, syahdu & khidmat', 'Syukur, Gugur Bunga'],
              ['Pentatonis (Slendro / Pelog)', 'Lima nada pokok khas karawitan Nusantara', 'Suwe Ora Jamu, Gundul-Gundul Pacul'],
            ],
          },
          hafalkan: [
            { judul: 'Urutan Not Angka C = Do', isi: '1 (Do), 2 (Re), 3 (Mi), 4 (Fa), 5 (Sol), 6 (La), 7 (Si), 1̇ (Do tinggi).' },
            { judul: 'Pernapasan Terbaik Bernyanyi', isi: 'Pernapasan diafragma karena menampung udara lebih banyak dan stabil.' },
            { judul: 'Ciri Lagu Mayor', isi: 'Bersifat riang gembira, bersemangat, biasanya diawali dan diakhiri nada do.' },
            { judul: 'Ciri Lagu Minor', isi: 'Bersifat sedih, syahdu, atau khidmat, biasanya diawali dan diakhiri nada la.' },
            { judul: 'Makna Dinamika', isi: 'Keras lembutnya bunyi musik (piano = lembut, forte = keras).' },
          ],
          latihanBerpikir: [
            'Mengapa penyanyi paduan suara harus menghindari bernyanyi sambil mengangkat bahu tinggi-tinggi?',
            'Tuliskan dua contoh lagu daerah Jawa Timur dan tentukan apakah karakter musiknya ceria atau syahdu!',
          ],
          tahukahKamu: 'Banyak lagu daerah Nusantara di Jawa dan Bali memakai tangga nada pentatonis berjumlah 5 nada (pelog dan slendro) yang telah diwariskan berabad-abad lamanya.',
          persiapanSMP: 'Penguasaan notasi angka, balok, dan vokal menjadi dasar kegiatan ansambel musik dan paduan suara di jenjang SMP.',
          rangkuman: [
            'Notasi angka dan balok membantu musisi membaca tinggi rendah nada dan ketukan secara seragam.',
            'Teknik vokal yang baik memadukan pernapasan diafragma, intonasi tepat, artikulasi jelas, dan ekspresi sesuai isi lagu.',
          ],
          gambar: [
            {
              file: '',
              svgKind: 'notasi-musik',
              caption: 'Diagram tangga nada C Mayor dalam notasi balok paranada dan padanan notasi angka 1–7.',
              alt: 'Diagram tangga nada notasi musik balok dan angka',
              prompt: 'SVG schematic musical staff C major scale',
              model: 'Diagram Vektor Kurikulum SIBI',
              dibuatAI: false,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Teknik pernapasan yang paling dianjurkan dalam bernyanyi karena menghasilkan suara stabil dan tidak cepat lelah adalah ....',
              benar: 'Pernapasan diafragma',
              salah: ['Pernapasan bahu atas', 'Pernapasan leher tegang', 'Pernapasan tergesa-gesa'],
              pembahasan: 'Pernapasan diafragma memanfaatkan otot sekat antara rongga dada dan perut sehingga kontrol udara lebih panjang dan stabil.',
              level: 'mudah',
            },
            {
              soal: 'Lagu wajib nasional yang memiliki karakter tangga nada diatonis minor dan bernuansa syahdu adalah ....',
              benar: 'Syukur dan Mengheningkan Cipta',
              salah: ['Maju Tak Gentar dan Halo-Halo Bandung', 'Garuda Pancasila dan Berkibarlah Benderaku', 'Hari Merdeka dan Dari Sabang Sampai Merauke'],
              pembahasan: 'Lagu Syukur dan Mengheningkan Cipta menggunakan tangga nada minor yang khidmat.',
              level: 'sedang',
            },
            {
              soal: 'Aturan pemenggalan kalimat lagu saat bernyanyi agar pesan syair tidak terputus disebut ....',
              benar: 'Phrasering',
              salah: ['Resonansi', 'Ambitus', 'Tempo'],
              pembahasan: 'Phrasering mengatur ketepatan berhenti dan mengambil napas sesuai kesatuan kalimat lirik lagu.',
              level: 'sedang',
            },
            {
              soal: 'Perhatikan diagram paranada notasi balok C Mayor di atas! Urutan nama nada untuk angka 1–3–5 (akor dasar mayor) adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Diagram Tangga Nada C Mayor',
                svgKind: 'notasi-musik',
                keterangan: 'Paranada notasi balok beserta padanan notasi angka 1 sampai 7 dan 1 tinggi.',
              },
              benar: 'Do – Mi – Sol',
              salah: ['Re – Fa – La', 'Mi – Sol – Si', 'Fa – La – Do tinggi'],
              pembahasan: 'Pada tangga nada C = Do, angka 1 adalah Do, angka 3 adalah Mi, dan angka 5 adalah Sol.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel karakter tangga nada di bawah ini, lagu daerah Jawa Timur "Rek Ayo Rek" berkarakter riang gembira karena memakai tangga nada ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Karakter Tangga Nada',
                kolom: ['Jenis Tangga Nada', 'Susunan / Ciri', 'Contoh Lagu'],
                baris: [
                  ['Diatonis Mayor', 'Interval 1-1-1/2-1-1-1-1/2, riang & bersemangat', 'Maju Tak Gentar, Rek Ayo Rek'],
                  ['Diatonis Minor', 'Interval 1-1/2-1-1-1/2-1-1, syahdu & khidmat', 'Syukur, Gugur Bunga'],
                  ['Pentatonis', 'Lima nada khas karawitan Nusantara', 'Suwe Ora Jamu'],
                ],
              },
              benar: 'Diatonis mayor',
              salah: ['Diatonis minor', 'Kromatis delapan belas nada', 'Pentatonis minor sedih'],
              pembahasan: 'Sesuai tabel, lagu yang bersemangat dan riang gembira menggunakan tangga nada diatonis mayor.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'smusik-b4',
      mapelId: 'seni-musik',
      babNo: 4,
      judul: 'Alat Musik & Pementasan Ansambel Musik',
      ringkasan: 'Mengklasifikasikan alat musik ritmis, melodis, dan harmonis serta memainkan musik ansambel campuran secara kompak.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Musik Kelas VI Unit 4 (Bermain Alat Musik dan Ansambel).',
      halamanBuku: 'Unit 4',
      subBab: [
        buildSubBab({
          id: 'smusik-b4-s1',
          mapelId: 'seni-musik',
          mapelNama: 'Seni Budaya: Seni Musik',
          babNo: 4,
          babJudul: 'Alat Musik & Pementasan Ansambel Musik',
          subBabNo: 1,
          subBabJudul: 'Jenis Alat Musik dan Bermain Ansambel Campuran',
          halamanBuku: 'Unit 4',
          sumberBuku: { ...BUKU_MUSIK, halaman: 'Unit 4 (Semester Genap)' },
          cp: ['Memainkan alat musik ritmis dan melodis sederhana secara bersama-sama dalam bentuk ansambel sejenis maupun campuran.'],
          atp: [
            'Mengelompokkan alat musik berdasarkan fungsinya (ritmis, melodis, harmonis) dan cara memainkannya.',
            'Menunjukkan kerja sama menjaga tempo dan keseimbangan volume saat bermain ansambel.',
          ],
          pengantarSuara: 'Siapkan pianika, rekorder, atau kendang kecilmu! Hari ini kita belajar meramu bunyi berbagai alat musik agar berpadu indah dalam pertunjukan ansambel!',
          pemantik: [
            'Apa yang terjadi jika dalam kelompok musik semua pemain memainkan nada berbeda dan temponya tidak sama?',
            'Mengapa alat musik seperti tamborin dan kendang tetap penting meski tidak punya tangga nada do-re-mi?',
          ],
          pengertian: {
            istilahUtama: 'Musik Ansambel',
            definisi: 'Permainan musik secara bersama-sama dengan menggunakan beberapa alat musik sejenis maupun campuran sambil membaca aransemen lagu tertentu.',
            penekanan: 'Kunci keberhasilan ansambel bukan menonjolkan diri sendiri, melainkan kedisiplinan mengikuti tempo, dinamika, dan pembagian peran instrumen.',
          },
          artikel: {
            judul: 'Artikel SIBER: Merangkai Harmoni dengan Alat Musik di Sekolah',
            isi: [
              'Di ruang kesenian SD, siswa kelas 6 dapat membentuk ansambel campuran sederhana tanpa harus membeli alat mahal. Rekorder dan pianika memainkan melodi utama lagu daerah, gitar atau ukulele mengisi akor pengiring, sedangkan kendang, marakas, atau botol berisi kerikil menjaga ketukan ritme.',
              'Agar bunyi ansambel terdengar rapi, dibutuhkan seorang dirigen atau pemimpin ketukan dan latihan mendengarkan bunyi teman di samping kita. Dari latihan ansambel, siswa belajar tanggung jawab, kesabaran, dan saling menghargai peran masing-masing.',
            ],
            pesanInti: 'Ansambel campuran menyatukan fungsi ritmis, melodis, dan harmonis dalam satu kesatuan irama yang teratur.',
          },
          teksBacaan: {
            judul: 'Pertunjukan Ansambel Lagu Daerah di Aula Sekolah',
            isi: [
              'Dalam rangka memeriahkan pentas seni akhir semester, regu musik kelas VI tampil membawakan aransemen lagu daerah Nusantara di aula utama sekolah. Kelompok tersebut membentuk ansambel campuran yang memadukan beberapa alat musik dengan pembagian fungsi yang jelas agar bunyinya terdengar harmonis dan tidak saling menenggelamkan.',
              'Di barisan depan, tiga siswa meniup pianika secara kompak untuk membawakan rangkaian nada atau melodi utama lagu sebagai bagian alat musik melodis. Di samping mereka, seorang siswa memetik gitar akustik yang berfungsi sebagai alat musik harmonis guna mengisi akor pengiring sehingga suara melodi terdengar lebih kaya dan berpadu hangat.',
              'Sementara itu di barisan belakang, dua siswa memainkan kendang dan marakas buatan dari botol berisi biji-bijian sebagai kelompok alat musik ritmis. Meskipun tidak memiliki tangga nada do-re-mi seperti pianika, instrumen ritmis memegang peran vital mengawal kestabilan irama serta menjaga ketukan birama dari bait pembuka sampai penutup lagu.',
              'Sepanjang pementasan berlangsung, seluruh anggota regu selalu mengarahkan pandangannya kepada ayunan tangan seorang dirigen di depan panggung. Berkat kepatuhan menjaga tempo, keseimbangan volume antarpemain, serta kebersihan merawat alat tiup setelah dipakai, pementasan ansambel campuran tersebut mendapat tepuk tangan meriah dari seluruh hadirin.',
            ],
            sumber: 'Teks bacaan SIBER berbasis kegiatan pentas musik kelas VI.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Ansambel campuran kelas 6', uraian: 'Pianika membawakan melodi Ampar-Ampar Pisang sementara kendang dan triangle menjaga ketukan birama 4/4.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Mengenal karawitan dan angklung', uraian: 'Mengamati kelompok musik tradisional yang memadukan bonang, saron, dan kendang dengan tempo terpadu.' },
            { konteks: 'Rumah', judul: 'Membuat perkusi daur ulang', uraian: 'Membuat marakas sederhana dari botol bekas berisi biji kacang hijau untuk latihan pola ketukan.' },
          ],
          kosakata: [
            { istilah: 'Alat Musik Ritmis', arti: 'Alat musik yang tidak memiliki nada tinggi-rendah tetap dan berfungsi menjaga irama atau ketukan.', contohKalimat: 'Kendang, drum, tamborin, dan triangle termasuk alat musik ritmis.' },
            { istilah: 'Alat Musik Melodis', arti: 'Alat musik yang memiliki susunan nada sehingga dapat memainkan melodi utama lagu.', contohKalimat: 'Pianika, rekorder, seruling, dan biola adalah contoh alat musik melodis.' },
            { istilah: 'Alat Musik Harmonis', arti: 'Alat musik yang mampu memainkan akor pengiring beberapa nada sekaligus.', contohKalimat: 'Gitar, piano, dan sasando sering dipakai sebagai alat musik harmonis.' },
            { istilah: 'Ansambel Sejenis', arti: 'Kelompok musik yang memainkan satu jenis alat musik yang sama bersama-sama.', contohKalimat: 'Kelompok bermain angklung atau paduan rekorder adalah ansambel sejenis.' },
            { istilah: 'Dirigen (Konduktor)', arti: 'Pemimpin pertunjukan musik atau paduan suara yang memberi aba-aba tempo dan dinamika.', contohKalimat: 'Seluruh pemain ansambel memperhatikan ayunan tangan dirigen.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Pengelompokan Alat Musik Menurut Fungsinya',
              paragraf: [
                'Dalam sebuah pementasan, alat musik ritmis bertugas mengawal ketukan agar lagu tidak melambat atau terburu-buru. Alat musik melodis membawakan rangkaian nada pokok lagu, sedangkan alat musik harmonis mengisi bunyi akor yang memperkaya suasana.',
              ],
            },
            {
              subjudul: '2. Etika dan Kerja Sama Saat Bermain Ansambel',
              paragraf: [
                'Setiap pemain wajib menjaga kebersihan alat musik (misalnya mengeringkan selang tiup pianika setelah dipakai) serta menjaga keseimbangan volume agar suara alat ritmis tidak menenggelamkan melodi.',
              ],
            },
          ],
          tabel: {
            judul: 'Klasifikasi Fungsi Alat Musik dan Contohnya',
            kolom: ['Kelompok Fungsi', 'Peran dalam Ansambel', 'Contoh Alat Musik'],
            baris: [
              ['Ritmis', 'Pengatur irama dan ketukan dasar lagu', 'Kendang, tifa, tamborin, triangle, ketipung'],
              ['Melodis', 'Pembawa rangkaian nada utama lagu', 'Pianika, rekorder, suling bambu, biola, saron'],
              ['Harmonis', 'Pengiring akor dan pengisi harmoni nada', 'Gitar, sasando, kolintang, piano, keyboard'],
            ],
          },
          hafalkan: [
            { judul: 'Fungsi Alat Musik Ritmis', isi: 'Mengatur irama dan ketukan, contohnya kendang, tifa, tamborin, dan marakas.' },
            { judul: 'Fungsi Alat Musik Melodis', isi: 'Memainkan melodi utama lagu, contohnya pianika, rekorder, dan seruling.' },
            { judul: 'Fungsi Alat Musik Harmonis', isi: 'Memainkan akor pengiring, contohnya gitar, piano, dan sasando.' },
            { judul: 'Ansambel Campuran', isi: 'Permainan bersama yang memadukan berbagai jenis alat musik sekaligus.' },
            { judul: 'Tugas Dirigen', isi: 'Memberi aba-aba mulai, berhenti, tempo, dan dinamika pertunjukan.' },
          ],
          latihanBerpikir: [
            'Jika kelompokmu hanya punya 3 pianika, 1 gitar, dan 2 botol marakas, bagaimana pembagian peran masing-masing fungsi alat musiknya?',
            'Mengapa alat musik tiup seperti rekorder tidak boleh saling dipinjamkan tanpa dibersihkan lebih dulu?',
          ],
          tahukahKamu: 'Angklung tradisional dari Jawa Barat telah diakui UNESCO sebagai Warisan Budaya Takbenda Dunia sejak tahun 2010 dan dimainkan secara ansambel bergotong royong.',
          persiapanSMP: 'Pengalaman memadukan peran ritmis, melodis, dan harmonis melatih koordinasi gerak, telinga musikal, dan keterampilan tampil di acara pentas seni SMP.',
          rangkuman: [
            'Alat musik dikelompokkan berdasarkan fungsinya menjadi ritmis, melodis, dan harmonis.',
            'Bermain ansambel menuntut kekompakan tempo, kepekaan mendengar permainan teman, dan kepatuhan pada aba-aba dirigen.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Kerja sama dan kekompakan siswa saat berlatih bersama menjadi inti pertunjukan ansambel musik. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi kekompakan siswa dalam kegiatan bersama',
              prompt: 'Flat vector Indonesian students practicing together harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Alat musik berikut yang semuanya berfungsi sebagai alat musik melodis adalah ....',
              benar: 'Pianika, rekorder, dan seruling bambu',
              salah: ['Kendang, triangle, dan marakas', 'Tamborin, ketipung, dan tifa', 'Gendang, gong, dan simbal'],
              pembahasan: 'Pianika, rekorder, dan seruling memiliki tangga nada lengkap untuk memainkan melodi lagu.',
              level: 'mudah',
            },
            {
              soal: 'Pertunjukan musik bersama yang memadukan rekorder, gitar, pianika, dan tamborin sekaligus disebut ....',
              benar: 'Ansambel campuran',
              salah: ['Ansambel sejenis', 'Resital tunggal', 'Monolog musikal'],
              pembahasan: 'Ansambel campuran menggunakan lebih dari satu jenis alat musik dengan fungsi yang saling melengkapi.',
              level: 'sedang',
            },
            {
              soal: 'Alat musik tradisional asal Nusa Tenggara Timur yang dipetik dan berfungsi sebagai alat musik harmonis sekaligus melodis adalah ....',
              benar: 'Sasando',
              salah: ['Tifa', 'Angklung', 'Ketipung'],
              pembahasan: 'Sasando merupakan alat musik petik berdawai khas Rote, NTT, dengan resonator anyaman daun lontar.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Pertunjukan Ansambel Lagu Daerah di Aula Sekolah", peran gitar akustik dan marakas dalam regu musik kelas VI secara berurutan adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Pertunjukan Ansambel Lagu Daerah di Aula Sekolah',
                paragraf: [
                  'Pianika memainkan melodi utama, gitar mengiringi akor lagu, sedangkan kendang dan marakas menjaga ketukan birama.',
                ],
              },
              benar: 'Gitar sebagai pengiring harmonis dan marakas sebagai pengatur ritmis',
              salah: ['Gitar sebagai ritmis dan marakas sebagai melodi utama', 'Keduanya hanya hiasan panggung tanpa suara', 'Marakas sebagai dirigen pemimpin tempo'],
              pembahasan: 'Gitar memainkan akor pengiring (harmonis) sementara marakas menjaga ketukan (ritmis).',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel klasifikasi fungsi alat musik di bawah ini, pasangan kelompok alat musik yang seluruhnya berfungsi menjaga ketukan ritmis adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Klasifikasi Fungsi Alat Musik',
                kolom: ['Kelompok Fungsi', 'Peran dalam Ansambel', 'Contoh Alat Musik'],
                baris: [
                  ['Ritmis', 'Pengatur irama dan ketukan dasar', 'Kendang, tifa, tamborin, triangle'],
                  ['Melodis', 'Pembawa rangkaian nada utama', 'Pianika, rekorder, suling bambu'],
                  ['Harmonis', 'Pengiring akor dan harmoni nada', 'Gitar, sasando, kolintang'],
                ],
              },
              benar: 'Kendang, tifa, dan triangle',
              salah: ['Pianika, gitar, dan suling', 'Sasando, rekorder, dan tamborin', 'Kolintang, pianika, dan biola'],
              pembahasan: 'Sesuai tabel, kendang, tifa, tamborin, dan triangle termasuk kelompok alat musik ritmis.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
