import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_TEATER: SumberMeta = {
  jenis: 'buku',
  judul: 'Buku Panduan Guru Seni Teater untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2021,
  halaman: 'Unit 3–4 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_SENI_TEATER: MapelData = {
  id: 'seni-teater',
  nama: 'Seni Budaya: Seni Teater',
  singkatan: 'Seni Teater',
  kategori: 'seni',
  jenisSekolah: 'SD / MI · Pilihan Seni Budaya',
  warnaBlok: '#9333ea',
  warnaAksen: '#c084fc',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI Seni Teater Kelas VI Semester Genap: Olah tubuh, olah vokal, ekspresi peran, serta penulisan naskah pendek, improvisasi, dan pementasan drama cerita rakyat.',
  bukuUtama: BUKU_TEATER,
  cpUtama: 'Mengembangkan kemampuan bermain peran melalui olah tubuh, olah vokal, dan olah rasa serta berkolaborasi mementaskan pertunjukan teater sederhana bertema cerita rakyat Nusantara.',
  bab: [
    {
      id: 'steater-b3',
      mapelId: 'seni-teater',
      babNo: 3,
      judul: 'Olah Tubuh, Olah Vokal, dan Ekspresi Pemeran',
      ringkasan: 'Melatih kelenturan tubuh, kejelasan artikulasi suara, mimik wajah, serta penghayatan watak tokoh protagonis, antagonis, dan tritagonis.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Teater Kelas VI Unit 3 (Dasar Pemeranan: Olah Tubuh, Vokal, dan Sukma).',
      halamanBuku: 'Unit 3',
      subBab: [
        buildSubBab({
          id: 'steater-b3-s1',
          mapelId: 'seni-teater',
          mapelNama: 'Seni Budaya: Seni Teater',
          babNo: 3,
          babJudul: 'Olah Tubuh, Olah Vokal, dan Ekspresi Pemeran',
          subBabNo: 1,
          subBabJudul: 'Latihan Pemeranan dan Penghayatan Karakter Tokoh',
          halamanBuku: 'Unit 3',
          sumberBuku: { ...BUKU_TEATER, halaman: 'Unit 3 (Semester Genap)' },
          cp: ['Mempraktikkan dasar-dasar pemeranan berupa olah tubuh, olah vokal, mimik, dan penghayatan karakter tokoh drama.'],
          atp: [
            'Melatih artikulasi, volume, dan intonasi dialog agar terdengar jelas di seluruh ruang panggung.',
            'Membedakan karakter tokoh protagonis, antagonis, dan tritagonis secara wajar dan ekspresif.',
          ],
          pengantarSuara: 'Selamat datang di panggung teater kelas 6! Hari ini kita berlatih menjadi pemeran hebat lewat olah tubuh, suara lantang yang jernih, dan mimik wajah ekspresif!',
          pemantik: [
            'Bagaimana cara penonton membedakan tokoh kakek bijaksana dengan anak kecil yang ceria hanya dari cara berjalan dan berbicara?',
            'Mengapa aktor teater tidak boleh berbicara menghadap membelakangi penonton atau menggumam?',
          ],
          pengertian: {
            istilahUtama: 'Dasar Pemeranan Teater',
            definisi: 'Keterampilan dasar seorang pemeran untuk menghidupkan tokoh cerita di atas panggung melalui tiga latihan utama: olah tubuh (gestur & blocking), olah vokal (suara & diksi), dan olah rasa/sukma (ekspresi emosi).',
            penekanan: 'Kejujuran penghayatan watak tokoh membuat dialog terasa alami, komunikatif, dan mudah dipahami penonton.',
          },
          artikel: {
            judul: 'Artikel SIBER: Tiga Senjata Utama Aktor Cilik di Atas Panggung',
            isi: [
              'Ketika mementaskan drama di aula sekolah tanpa mikrofon kepala, banyak pemain pemula berbicara pelan sehingga penonton barisan belakang tidak mendengar ceritanya. Melalui latihan olah vokal—seperti senam lidah dan melafalkan huruf hidup A-I-U-E-O dengan mulut terbuka—suara dapat diproyeksikan lantang tanpa harus berteriak kasar.',
              'Selain suara, gestur dan mimik juga berbicara. Pada teknik pantomin (teater gerak tanpa suara), seorang aktor cukup menggerakkan tangan dan mimik wajah untuk menunjukkan dirinya sedang mengangkat kotak berat atau kepanasan di tengah jalan.',
            ],
            pesanInti: 'Olah tubuh yang lentur, vokal yang jelas, dan olah rasa yang tulus adalah modal utama bermain teater.',
          },
          teksBacaan: {
            judul: 'Latihan Naskah Bawang Putih dan Bawang Merah',
            isi: [
              'Ruang serbaguna sekolah siang itu dipenuhi semangat siswa kelas VI yang sedang menjalani latihan membaca naskah drama cerita rakyat Nusantara berjudul "Bawang Putih dan Bawang Merah". Pada pembagian watak tokoh, Dina dipercaya memerankan Bawang Putih sebagai tokoh protagonis yang berhati sabar, jujur, dan ringan tangan menolong sesama sepanjang alur cerita.',
              'Sementara itu, Rina bertugas menghidupkan peran Bawang Merah sebagai tokoh antagonis yang pemarah dan egois guna memunculkan konflik dramatis yang memikat penonton. Untuk menjaga keseimbangan konflik, Pak Adi selaku pembina teater turut mencontohkan peran Tetua Desa sebagai tokoh tritagonis yang arif menengahi pertikaian dan memberi nasihat kebajikan.',
              'Sebelum memasuki latihan dialog penuh, pelatih teater memandu seluruh pemeran melakukan senam olah tubuh dan olah vokal agar suara mereka lantang menjangkau seluruh aula tanpa terdengar seperti berteriak kasar. Para pemain berlatih mengucapkan huruf vokal A-I-U-E-O dengan mulut terbuka jelas serta mengatur jeda dan mimik wajah saat senang, terkejut, maupun cemas.',
              'Pada sesi akhir latihan, pelatih menata posisi blocking di panggung dengan mengingatkan aturan penting agar pemain tidak berdiri membelakangi penonton atau saling menutupi rekan yang sedang berdialog. Seluruh anak pun menyadari bahwa keberhasilan lakon bergantung pada kerja sama olah tubuh, olah vokal, dan olah rasa yang kompak.',
            ],
            sumber: 'Teks bacaan SIBER berbasis latihan drama kelas VI.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Latihan pantomin mengangkat beban', uraian: 'Siswa berakting seolah mendorong pintu macet atau menarik tali tambang hanya lewat ketegangan otot tubuh.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Dialog bertokoh nelayan dan pedagang', uraian: 'Menyesuaikan nada bicara ramah dan bahasa tubuh yang luwes sesuai profesi tokoh dalam cerita rakyat Jawa Timur.' },
            { konteks: 'Rumah', judul: 'Membaca naskah dongeng di depan cermin', uraian: 'Berlatih mengubah mimik wajah senang, terkejut, cemas, dan kagum untuk menghidupkan dialog.' },
          ],
          kosakata: [
            { istilah: 'Olah Tubuh', arti: 'Latihan melenturkan dan mengendalikan gerak tubuh, postur, serta bahasa tubuh aktor.', contohKalimat: 'Pemanasan leher dan bahu termasuk latihan olah tubuh sebelum latihan drama.' },
            { istilah: 'Olah Vokal', arti: 'Latihan mengatur pernapasan, kejelasan artikulasi, tempo bicara, dan proyeksi suara di panggung.', contohKalimat: 'Olah vokal membantu dialog terdengar jernih sampai kursi paling belakang.' },
            { istilah: 'Mimik', arti: 'Perubahan ekspresi wajah (mata, alis, bibir) untuk menggambarkan perasaan tokoh.', contohKalimat: 'Mimik terkejut muncul saat tokoh melihat peti harta karun terbuka.' },
            { istilah: 'Protagonis', arti: 'Tokoh utama dalam drama yang biasanya membawa nilai kebaikan dan menjadi pusat simpati cerita.', contohKalimat: 'Ande-Ande Lumut atau Bawang Putih merupakan contoh tokoh protagonis.' },
            { istilah: 'Antagonis & Tritagonis', arti: 'Antagonis adalah tokoh penentang atau pemicu konflik, sedangkan tritagonis adalah tokoh penengah yang bijaksana.', contohKalimat: 'Pak Lurah yang menengahi pertengkaran warga berperan sebagai tritagonis.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Penguasaan Dialog: Artikulasi, Intonasi, dan Jeda',
              paragraf: [
                'Dalam drama, dialog harus diucapkan dengan artikulasi jelas dan intonasi berbeda saat bertanya, marah, sedih, atau gembira. Pemberian jeda sesaat membuat pesan dialog lebih berkesan bagi penonton.',
              ],
            },
            {
              subjudul: '2. Blocking (Tata Posisi Pemain di Panggung)',
              paragraf: [
                'Aturan penting di panggung adalah tidak membelakangi penonton terlalu lama dan tidak menutupi pemain lain yang sedang berbicara (cover). Pergerakan pemain selalu memiliki alasan sesuai alur adegan.',
              ],
            },
          ],
          tabel: {
            judul: 'Tiga Pilar Latihan Pemeran dan Jenis Peran dalam Drama',
            kolom: ['Aspek Pemeranan', 'Fokus Latihan', 'Tujuan di Panggung'],
            baris: [
              ['Olah Tubuh & Gestur', 'Kelenturan, sikap jalan tokoh, gerak bermakna', 'Memperlihatkan usia, sifat, dan aksi tokoh secara visual'],
              ['Olah Vokal & Diksi', 'Pernapasan diafragma, pengucapan A-I-U-E-O, intonasi', 'Dialog terdengar jernih, bertenaga, dan sesuai emosi'],
              ['Olah Rasa / Sukma', 'Konsentrasi, imajinasi, mimik wajah', 'Menghayati watak protagonis, antagonis, atau tritagonis'],
            ],
          },
          hafalkan: [
            { judul: 'Tiga Latihan Aktor', isi: 'Olah tubuh, olah vokal, dan olah rasa/sukma.' },
            { judul: 'Protagonis', isi: 'Tokoh utama pembawa misi kebaikan yang disukai penonton.' },
            { judul: 'Antagonis', isi: 'Tokoh penentang protagonis yang memunculkan konflik cerita.' },
            { judul: 'Tritagonis', isi: 'Tokoh penengah atau pembantu yang bijaksana mencari jalan damai.' },
            { judul: 'Pantomin', isi: 'Pertunjukan teater yang hanya mengandalkan gerak tubuh dan mimik tanpa dialog suara.' },
          ],
          latihanBerpikir: [
            'Bagaimana cara melatih suara agar tetap lantang saat memerankan tokoh tanpa berteriak hingga tenggorokan sakit?',
            'Mengapa dalam drama tidak boleh dua pemain berdiri tepat saling menutupi di garis pandang penonton?',
          ],
          tahukahKamu: 'Jawa Timur kaya akan teater rakyat tradisional bernama Ludruk, yang memadukan tari pembuka Remo, lawakan segar, nyanyian kidungan, dan cerita kehidupan sehari-hari.',
          persiapanSMP: 'Berani berbicara di depan umum dengan artikulasi mantap sangat menunjang kemampuan presentasi, debat, dan ekskul teater di SMP.',
          rangkuman: [
            'Kemampuan berakting dibangun melalui latihan olah tubuh, olah vokal, dan olah rasa.',
            'Pembagian karakter protagonis, antagonis, dan tritagonis membantu membangun alur konflik yang menarik.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Kerja sama tim dan komunikasi antarpemeran menentukan keberhasilan sebuah adegan teater. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi siswa berdiskusi dan bekerja sama',
              prompt: 'Flat vector Indonesian students collaborating happily',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Tokoh penengah yang berperan mendamaikan perselisihan antara tokoh protagonis dan antagonis dalam naskah drama disebut ....',
              benar: 'Tritagonis',
              salah: ['Sutradara', 'Koreografer', 'Figuran'],
              pembahasan: 'Tritagonis adalah tokoh ketiga yang sering bertugas sebagai penasihat atau penengah konflik cerita.',
              level: 'mudah',
            },
            {
              soal: 'Pertunjukan drama bisu yang hanya mengandalkan gerak tubuh, imajinasi, dan mimik wajah tanpa kata-kata adalah ....',
              benar: 'Pantomin',
              salah: ['Operet', 'Monolog puisi', 'Sandiwara radio'],
              pembahasan: 'Pantomin menyampaikan cerita sepenuhnya lewat ekspresi wajah dan gerakan tubuh yang terukur.',
              level: 'mudah',
            },
            {
              soal: 'Pengaturan posisi dan arah perpindahan para pemeran di atas panggung agar tidak saling menutupi disebut ....',
              benar: 'Blocking',
              salah: ['Artikulasi', 'Soliloquy', 'Aktor'],
              pembahasan: 'Blocking adalah tata letak posisi dan perpindahan pemain di area panggung selama pertunjukan.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Latihan Naskah Bawang Putih dan Bawang Merah", watak peran Dina, Rina, dan Pak Adi secara berurutan adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Latihan Naskah Bawang Putih dan Bawang Merah',
                paragraf: [
                  'Dina menjadi Bawang Putih yang baik hati, Rina menjadi Bawang Merah pemicu konflik, dan Pak Adi sebagai Tetua Desa yang bijak menengahi pertengkaran.',
                ],
              },
              benar: 'Protagonis, antagonis, dan tritagonis',
              salah: ['Antagonis, tritagonis, dan figuran', 'Sutradara, penata musik, dan penonton', 'Tritagonis, protagonis, dan narator'],
              pembahasan: 'Tokoh baik utama adalah protagonis, penentang pemicu konflik adalah antagonis, dan penengah bijak adalah tritagonis.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan tabel pilar latihan aktor di bawah ini, latihan pernapasan diafragma dan pengucapan huruf hidup A-I-U-E-O yang jernih termasuk aspek ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Tiga Pilar Latihan Pemeran',
                kolom: ['Aspek Pemeranan', 'Fokus Latihan', 'Tujuan di Panggung'],
                baris: [
                  ['Olah Tubuh', 'Kelenturan, sikap jalan tokoh', 'Menunjukkan karakter fisik tokoh'],
                  ['Olah Vokal', 'Pernapasan diafragma, A-I-U-E-O, intonasi', 'Dialog terdengar jernih dan bertenaga'],
                  ['Olah Rasa', 'Konsentrasi, imajinasi, mimik wajah', 'Menghayati emosi watak tokoh'],
                ],
              },
              benar: 'Olah vokal dan diksi',
              salah: ['Olah tubuh', 'Tata panggung kardus', 'Olah rasa mimik diam'],
              pembahasan: 'Sesuai tabel, pengucapan A-I-U-E-O dan proyeksi suara termasuk latihan olah vokal.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'steater-b4',
      mapelId: 'seni-teater',
      babNo: 4,
      judul: 'Improvisasi & Pementasan Teater Cerita Rakyat',
      ringkasan: 'Menulis kerangka naskah drama sederhana, melakukan improvisasi adegan, serta pembagian tugas sutradara, pemain, dan penata artistik saat pentas.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku SIBI Seni Teater Kelas VI Unit 4 (Berimprovisasi dan Mementaskan Cerita Rakyat).',
      halamanBuku: 'Unit 4',
      subBab: [
        buildSubBab({
          id: 'steater-b4-s1',
          mapelId: 'seni-teater',
          mapelNama: 'Seni Budaya: Seni Teater',
          babNo: 4,
          babJudul: 'Improvisasi & Pementasan Teater Cerita Rakyat',
          subBabNo: 1,
          subBabJudul: 'Menyusun Naskah, Improvisasi, dan Produksi Pementasan',
          halamanBuku: 'Unit 4',
          sumberBuku: { ...BUKU_TEATER, halaman: 'Unit 4 (Semester Genap)' },
          cp: ['Berkolaborasi menulis naskah sederhana, berimprovisasi, dan mementaskan cerita rakyat atau kisah teladan secara berkelompok.'],
          atp: [
            'Mengidentifikasi bagian-bagian struktur naskah drama (prolog, dialog, kramagung, epilog).',
            'Menjelaskan peran kru panggung dan tahapan persiapan pementasan teater kelompok.',
          ],
          pengantarSuara: 'Tirai panggung segera dibuka! Di bab penutup Seni Teater ini kita menyusun naskah drama cerita rakyat, berimprovisasi spontan, dan membagi tugas pentas yang kompak!',
          pemantik: [
            'Apa yang harus dilakukan seorang aktor jika temannya di panggung mendadak lupa satu baris kalimat dialognya?',
            'Selain pemain di depan panggung, peran apa saja di balik layar yang membuat drama berjalan lancar?',
          ],
          pengertian: {
            istilahUtama: 'Naskah Drama & Improvisasi Teater',
            definisi: 'Naskah drama adalah teks tertulis berisi dialog dan petunjuk laku (kramagung) untuk dipentaskan, sedangkan improvisasi adalah kemampuan bereaksi atau berbicara secara spontan di panggung sesuai situasi cerita.',
            penekanan: 'Teater adalah seni kolektif: keberhasilan pertunjukan bergantung pada kolaborasi sutradara, pemain, penata panggung, busana, dan bunyi.',
          },
          artikel: {
            judul: 'Artikel SIBER: Mementaskan Cerita Rakyat dengan Properti Daur Ulang',
            isi: [
              'Untuk mementaskan drama cerita rakyat seperti Keong Mas atau Timun Mas di kelas 6, sekolah tidak perlu menyewa dekorasi mahal. Kardus bekas dapat disulap menjadi pepohonan dan gapura istana, sedangkan kain jarik dan selendang orang tua menjadi kostum yang anggun.',
              'Hal terpenting dalam naskah drama adalah alur yang runtut: mulai dari pengenalan tokoh (prolog), munculnya masalah hingga puncak konflik (klimaks), sampai penyelesaian dan pesan moral (epilog). Apabila ada dialog yang terlupa, teknik improvisasi menyelamatkan adegan tanpa membuat penonton bingung.',
            ],
            pesanInti: 'Persiapan naskah yang rapi, properti kreatif, dan improvisasi cerdas menjadikan pementasan teater hidup serta mendidik.',
          },
          teksBacaan: {
            judul: 'Saat Properti Pohon Kardus Terjatuh di Panggung',
            isi: [
              'Tirai panggung aula sekolah dibuka perlahan mengawali pementasan drama cerita rakyat Timun Mas karya kelompok kelas VI. Sebelumnya tim produksi teater telah membagi tugas secara terstruktur: ada sutradara yang mengarahkan penafsiran naskah, para aktor yang menghafal dialog wawancang beserta petunjuk lakuan kramagung, serta tim tata artistik yang menyulap kardus bekas menjadi latar pepohonan hutan yang indah.',
              'Ketika adegan kejar-kejaran di tengah hutan sedang mencapai puncak ketegangan, hembusan angin kencang dari kipas pendingin aula tiba-tiba membuat salah satu properti pohon kardus di sudut kanan panggung terjatuh. Suasana penonton sempat terhenyak khawatir pementasan akan terhenti karena gangguan tak terduga tersebut.',
              'Alih-alih panik terdiam atau memarahi kru di balik layar, siswa pemeran Raksasa langsung bereaksi cerdas memanfaatkan teknik improvisasi spontan yang sesuai dengan watak tokohnya. Sambil membangunkan kembali pohon kardus itu dengan gerak dramatis, ia berucap lantang: "Wah, bahkan angin badai hutan ini pun tunduk oleh derap langkahku!"',
              'Di sisi panggung, sutradara langsung mengacungkan kedua ibu jarinya sementara penata suara segera memutar efek suara gemuruh angin agar suasana adegan makin menyatu. Pertunjukan pun mengalir lancar hingga epilog penutup, membuktikan bahwa latihan improvisasi serta kekompakan aktor dan kru di balik panggung merupakan kunci sukses seni teater.',
            ],
            sumber: 'Teks bacaan SIBER berbasis pementasan teater sekolah.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Pementasan drama perpisahan kelas 6', uraian: 'Siswa membagi tim menjadi sutradara, 5 pemeran, pembuat latar kardus, dan pemutar musik efek.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Mengangkat kisah legenda lokal', uraian: 'Mengadaptasi cerita rakyat Jawa Timur dengan pesan moral jujur, pantang menyerah, dan menjaga alam.' },
            { konteks: 'Rumah', judul: 'Bermain tebak adegan spontan', uraian: 'Berlatih improvisasi dengan kartu situasi, misalnya bereaksi saat tiba-tiba turun hujan lebat di taman.' },
          ],
          kosakata: [
            { istilah: 'Prolog & Epilog', arti: 'Prolog adalah kata pembuka pengantar cerita, sedangkan epilog adalah penutup berisi simpulan atau amanat cerita.', contohKalimat: 'Narator membacakan prolog sebelum tirai adegan pertama dibuka.' },
            { istilah: 'Kramagung (Petunjuk Lakuan)', arti: 'Teks dalam tanda kurung pada naskah drama yang menjelaskan gerak, suasana, atau ekspresi pemain.', contohKalimat: 'Tulisan "(tersenyum sambil melambaikan tangan)" dalam naskah disebut kramagung.' },
            { istilah: 'Improvisasi', arti: 'Penciptaan gerak atau dialog spontan di atas panggung tanpa menghafal teks sebelumnya.', contohKalimat: 'Aktor berimprovisasi saat properti kecil terjatuh agar cerita tetap mengalir.' },
            { istilah: 'Sutradara', arti: 'Pemimpin artistik yang mengarahkan penafsiran naskah, akting pemain, dan jalannya pementasan.', contohKalimat: 'Sutradara memberi masukan tentang tempo dialog kepada para pemeran.' },
            { istilah: 'Tata Artistik (Setting)', arti: 'Penataan dekorasi latar tempat, cahaya, suara, dan kostum agar suasana panggung meyakinkan.', contohKalimat: 'Tim tata artistik mengecat kardus bekas menjadi latar hutan belantara.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Mengenal Struktur Naskah Drama',
              paragraf: [
                'Dalam teks drama terdapat nama tokoh, dialog yang diucapkan langsung (wawancang), serta petunjuk gerak atau ekspresi di dalam tanda kurung (kramagung). Pada awal pementasan dapat disertai prolog dan di akhir ditutup epilog.',
              ],
            },
            {
              subjudul: '2. Kolaborasi Tim Produksi Pementasan',
              paragraf: [
                'Produksi teater sekolah berjalan tertib apabila setiap siswa menghargai tugas timnya—mulai dari pimpinan produksi, sutradara, pemain, penata rias-busana, hingga tim properti dan musik pengiring.',
              ],
            },
          ],
          tabel: {
            judul: 'Pembagian Peran Tim Pementasan Teater Kelas',
            kolom: ['Jabatan / Bagian', 'Tugas Utama Sebelum Pentas', 'Tugas Saat Pentas'],
            baris: [
              ['Sutradara', 'Memilih naskah, membagi peran, melatih akting', 'Memantau jalannya adegan dari sisi panggung'],
              ['Pemeran (Aktor)', 'Menghafal dialog, latihan blocking & olah vokal', 'Memainkan peran penuh penghayatan dan fokus'],
              ['Penata Panggung & Properti', 'Menyiapkan latar tempat dan benda adegan', 'Mengganti dekorasi antarbabak dengan cepat'],
              ['Penata Musik & Suara', 'Memilih efek suara alam, petir, atau musik latar', 'Memutar efek suara tepat pada momennya'],
            ],
          },
          hafalkan: [
            { judul: 'Wawancang', isi: 'Kalimat dialog yang diucapkan langsung oleh tokoh di panggung.' },
            { judul: 'Kramagung', isi: 'Petunjuk laku atau ekspresi tokoh dalam tanda kurung pada naskah.' },
            { judul: 'Prolog & Epilog', isi: 'Prolog di awal pengantar pementasan; epilog di akhir penutup amanat.' },
            { judul: 'Fungsi Improvisasi', isi: 'Menjaga adegan tetap mengalir alami secara spontan sesuai situasi cerita.' },
            { judul: 'Tugas Sutradara', isi: 'Mengarahkan pemain, menafsirkan naskah, dan menyatukan seluruh tim artistik.' },
          ],
          latihanBerpikir: [
            'Tuliskan dua baris dialog singkat antara dua sahabat di sekolah lengkap dengan kramagung dalam tanda kurung!',
            'Jika tim penata suara terlambat memutar suara petir saat adegan badai, apa langkah improvisasi yang dapat dilakukan pemeran di panggung?',
          ],
          tahukahKamu: 'Istilah drama berasal dari bahasa Yunani "draomai" yang berarti berbuat, bertindak, atau beraksi di hadapan penonton.',
          persiapanSMP: 'Pengalaman menulis naskah dan bekerja dalam tim produksi teater mengasah kreativitas berbahasa, kepemimpinan, serta manajemen acara di SMP.',
          rangkuman: [
            'Naskah drama memuat tokoh, dialog (wawancang), petunjuk laku (kramagung), prolog, dan epilog.',
            'Pertunjukan teater yang sukses adalah hasil kerja sama harmonis antara aktor di panggung dan tim artistik di balik layar.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.kriyaDaurUlang,
              caption: 'Kardus dan bahan bekas dapat dikreasikan menjadi dekorasi latar serta properti pementasan teater sekolah. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi kerajinan properti dari bahan daur ulang',
              prompt: 'Flat vector students crafting cardboard stage props',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Petunjuk gerak atau ekspresi pemain yang ditulis di dalam tanda kurung pada naskah drama disebut ....',
              benar: 'Kramagung',
              salah: ['Prolog', 'Monolog', 'Epilog'],
              pembahasan: 'Kramagung adalah petunjuk laku/akting untuk membantu pemain dan sutradara memahami tindakan di panggung.',
              level: 'mudah',
            },
            {
              soal: 'Pihak yang bertanggung jawab mengarahkan akting pemeran serta menyatukan visi pementasan teater disebut ....',
              benar: 'Sutradara',
              salah: ['Penata rias', 'Narator pembuka', 'Penonton'],
              pembahasan: 'Sutradara adalah pemimpin artistik yang mengatur jalannya latihan dan penafsiran naskah drama.',
              level: 'mudah',
            },
            {
              soal: 'Kemampuan aktor merespons keadaan panggung secara spontan tanpa teks tertulis agar cerita tetap hidup disebut ....',
              benar: 'Improvisasi',
              salah: ['Artikulasi', 'Resonansi', 'Deklamasi'],
              pembahasan: 'Improvisasi adalah keterampilan bertindak atau berdialog spontan sesuai logika karakter dan adegan.',
              level: 'sedang',
            },
            {
              soal: 'Berdasarkan teks "Saat Properti Pohon Kardus Terjatuh di Panggung", alasan sutradara mengacungkan jempol kepada pemeran Raksasa adalah karena ia ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Saat Properti Pohon Kardus Terjatuh di Panggung',
                paragraf: [
                  'Ketika properti pohon kardus roboh tertiup angin, pemeran Raksasa berucap spontan sesuai cerita sambil mendirikannya kembali sehingga alur drama tetap mengalir lancar.',
                ],
              },
              benar: 'Melakukan improvisasi cerdas yang menjaga alur adegan tetap hidup',
              salah: ['Membatalkan pementasan lalu keluar panggung', 'Memarahi penata panggung di hadapan penonton', 'Melupakan seluruh naskah karena tertawa keras'],
              pembahasan: 'Aktor berimprovisasi spontan sesuai situasi tokohnya agar drama terus berjalan wajar.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel tim produksi teater di bawah ini, pihak yang bertugas mempersiapkan efek suara alam, petir, dan musik pengiring pementasan adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Pembagian Peran Tim Pementasan Teater Kelas',
                kolom: ['Jabatan / Bagian', 'Tugas Utama Sebelum Pentas', 'Tugas Saat Pentas'],
                baris: [
                  ['Sutradara', 'Memilih naskah dan melatih akting', 'Memantau jalannya adegan'],
                  ['Penata Panggung', 'Menyiapkan latar dan properti', 'Mengganti dekorasi antarbabak'],
                  ['Penata Musik & Suara', 'Memilih efek suara alam & latar', 'Memutar efek suara tepat waktu'],
                ],
              },
              benar: 'Penata musik dan suara',
              salah: ['Pemeran figuran', 'Penonton baris depan', 'Penata rias wajah'],
              pembahasan: 'Sesuai tabel, tugas menyiapkan dan memutar efek suara alam serta musik latar berada di bagian Penata Musik & Suara.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
