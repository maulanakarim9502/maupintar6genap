import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_FIKIH: SumberMeta = {
  jenis: 'buku',
  judul: 'Fikih untuk Madrasah Ibtidaiyah (MI) Kelas VI',
  penulis: 'Direktorat KSKK Madrasah',
  penerbit: 'Kementerian Agama Republik Indonesia',
  tahun: 2020,
  halaman: 'Bab 3–6 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_FIKIH: MapelData = {
  id: 'fikih',
  nama: 'Fikih / Fiqih (MI / SDIT)',
  singkatan: 'Fikih',
  kategori: 'mi',
  jenisSekolah: 'Madrasah Ibtidaiyah (MI) / SDIT Kemenag',
  agama: 'Islam',
  warnaBlok: '#0f766e',
  warnaAksen: '#2dd4bf',
  ikon: 'buku',
  deskripsi: 'Sesuai buku Kemenag KMA 183 Fikih MI Kelas VI: Memahami ketentuan makanan dan minuman halal-haram, serta aturan muamalah jual beli, pinjam-meminjam (‘ariyah), larangan ghashab, dan barang temuan (luqathah).',
  bukuUtama: BUKU_FIKIH,
  cpUtama: 'Memahami serta mempraktikkan ketentuan syariat tentang konsumsi makanan halal-thayyib dan adab muamalah jujur dalam jual beli, pinjam-meminjam, serta barang temuan.',
  bab: [
    {
      id: 'fikih-b3',
      mapelId: 'fikih',
      babNo: 3,
      judul: 'Makanan dan Minuman Halal serta Haram',
      ringkasan: 'Membedakan makanan dan minuman yang halal dan thayyib dengan yang haram baik secara zatnya maupun cara memperolehnya.',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku Fikih MI Kelas VI KSKK Madrasah Kemenag (Ketentuan Makanan dan Minuman Halal–Haram).',
      halamanBuku: 'Bab 1–2 / Genap',
      subBab: [
        buildSubBab({
          id: 'fikih-b3-s1',
          mapelId: 'fikih',
          mapelNama: 'Fikih / Fiqih (MI / SDIT)',
          babNo: 3,
          babJudul: 'Makanan dan Minuman Halal serta Haram',
          subBabNo: 1,
          subBabJudul: 'Kriteria Halal, Thayyib, dan Macam Makanan–Minuman Haram',
          halamanBuku: 'Bab 1–2',
          sumberBuku: { ...BUKU_FIKIH, halaman: 'Bab Makanan Halal & Haram' },
          cp: ['Mengidentifikasi syarat makanan-minuman halal dan thayyib serta menghindari makanan yang haram zat maupun cara memperolehnya.'],
          atp: [
            'Menjelaskan pengertian halal lidzatihi (halal zatnya), halal cara memperoleh, dan thayyib (baik/bergizi).',
            'Menyebutkan jenis bangkai dan hewan yang halal maupun haram dikonsumsi dalam Fikih Islam.',
          ],
          pengantarSuara: "Assalamu'alaikum sahabat Fikih! Hari ini kita menelaah aturan penting memilih jajanan dan makanan yang halal sekaligus thayyib agar tubuh sehat dan ibadah berkah!",
          pemantik: [
            'Mengapa kue yang terbuat dari tepung dan buah halal bisa tetap menjadi haram jika dibeli dengan uang hasil mencuri?',
            'Apa dua jenis bangkai yang dikecualikan dan tetap halal dimakan menurut hadis Nabi?',
          ],
          pengertian: {
            istilahUtama: 'Halal dan Thayyib (حلالاً طيباً)',
            definisi: 'Halal berarti dibenarkan oleh syariat Islam baik dari sisi zat bahan maupun cara mendapatkannya, sedangkan thayyib berarti bersih, sehat, bergizi, dan tidak membahayakan tubuh.',
            penekanan: 'Makanan dapat menjadi haram karena dua sebab: haram zatnya (haram lidzatihi, seperti babi, darah, khamar) atau haram cara memperolehnya (haram lighairihi, seperti hasil curian atau suap).',
          },
          artikel: {
            judul: 'Artikel SIBER: Cerdas Cek Label Halal saat Membeli Jajanan Sekolah',
            isi: [
              'Ketika jajan di kantin atau minimarket dekat sekolah, pelajar MI dan SDIT tidak cukup hanya melihat tampilan kemasan yang lucu. Pastikan kemasan memiliki logo Halal resmi, memeriksa komposisi bahan, serta mengecek tanggal kedaluwarsa agar makanan benar-benar halal dan thayyib.',
              'Perintah Q.S. Al-Baqarah ayat 168 menyerukan seluruh manusia mengonsumsi apa yang ada di bumi secara "halalan thayyiban". Tubuh yang tumbuh dari makanan halal dan bergizi akan lebih bersemangat belajar, beribadah, dan mudah dikabulkan doanya.',
            ],
            pesanInti: 'Pastikan setiap makanan dan minuman memenuhi tiga syarat: halal zatnya, halal cara mendapatkannya, dan thayyib bagi kesehatan.',
          },
          teksBacaan: {
            judul: 'Memilih Jajanan Halal dan Thayyib di Pasar Porong',
            isi: [
              'Saat jam pulang madrasah tiba, Hasan dan Farhan mampir sebentar ke sentra kuliner tradisional dekat Pasar Porong untuk membeli oleh-oleh bagi keluarga di rumah. Mereka memilih stan olahan kerupuk ikan dan bandeng presto khas Sidoarjo yang sudah memasang sertifikat Halal resmi dari Kementerian Agama dan BPJPH.',
              'Sebelum membayar, Farhan selalu memeriksa tanggal kedaluwarsa, komposisi bahan, dan kondisi kemasan makanan agar tidak rusak, bocor, atau berjamur. Ia teringat penjelasan pelajaran Fikih bahwa ikan merupakan salah satu bangkai yang dikecualikan hukumnya dalam hadis Nabi bersama belalang, sehingga tetap halal dimakan walaupun sudah mati tanpa disembelih.',
              'Hasan pun menambahkan bahwa seorang muslim wajib memastikan makanan yang masuk ke dalam tubuhnya berstatus halalan thayyiban sebagaimana perintah Surah Al-Baqarah ayat 168. Makanan tidak cukup hanya halal zatnya (bukan haram lidzatihi seperti daging babi, darah cair, atau khamar), tetapi juga harus thayyib—bersih, higienis, dan bergizi bagi tubuh.',
              'Selain itu, cara memperoleh makanan tersebut wajib berasal dari harta jujur dan bukan hasil mencuri atau menipu agar tidak berubah menjadi haram lighairihi. Dengan menjaga diri dari makanan haram, tubuh menjadi sehat bersemangat belajar serta doa-doa yang dipanjatkan lebih mudah dikabulkan oleh Allah Swt.',
            ],
            sumber: 'Teks bacaan Fikih MI Kelas VI berkonteks pasar tradisional Sidoarjo.',
          },
          contoh: [
            { konteks: 'Sidoarjo / Porong', judul: 'Olahan bandeng dan udang tambak', uraian: 'Ikan bandeng asap dan kerupuk udang Sidoarjo halal dikonsumsi meski ikan sudah mati di darat tanpa disembelih.' },
            { konteks: 'Sekolah', judul: 'Memeriksa label Halal & tanggal kedaluwarsa', uraian: 'Membaca kemasan minuman kotak di kantin madrasah sebelum membayar kepada penjual.' },
            { konteks: 'Rumah', judul: 'Menyembelih ayam dengan menyebut basmalah', uraian: 'Memastikan unggas yang disembelih memenuhi syarat penyembelihan syar’i.' },
          ],
          kosakata: [
            { istilah: 'Halalan Thayyiban', arti: 'Makanan yang dibolehkan secara hukum agama sekaligus baik, higienis, dan sehat bagi badan.', contohKalimat: 'Sayuran segar yang dibeli dengan uang halal termasuk makanan halalan thayyiban.' },
            { istilah: 'Haram Lidzatihi', arti: 'Haram karena substansi/zat bendanya memang dilarang oleh nash Al-Qur’an atau hadis.', contohKalimat: 'Bangkai hewan darat, darah mengalir, daging babi, dan khamar adalah haram lidzatihi.' },
            { istilah: 'Haram Lighairihi', arti: 'Makanan yang zat asalnya halal, tetapi menjadi haram karena cara memperoleh atau pengolahannya melanggar syariat.', contohKalimat: 'Buah mangga halal menjadi haram lighairihi bila dipetik dari kebun tetangga tanpa izin.' },
            { istilah: 'Khamar', arti: 'Segala jenis minuman atau zat yang memabukkan dan merusak akal sehat.', contohKalimat: 'Semua minuman beralkohol yang memabukkan termasuk khamar yang haram.' },
            { istilah: 'Bangkai Halal', arti: 'Dua jenis hewan yang mati tanpa disembelih tetapi tetap halal dimakan menurut hadis, yaitu ikan dan belalang.', contohKalimat: 'Ikan lele dan udang tetap halal dimakan meski mati setelah ditangkap dari kolam.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Empat Jenis Makanan Haram Pokok dalam Q.S. Al-Maidah: 3',
              paragraf: [
                'Allah melarang bangkai (al-maitah), darah yang mengalir (ad-dam), daging babi, dan hewan yang disembelih atas nama selain Allah. Adapun dua bangkai yang dihalalkan menurut hadis Ibnu Majah adalah ikan (termasuk hewan laut) dan belalang, serta dua jenis darah halal yaitu hati dan limpa.',
              ],
            },
            {
              subjudul: '2. Akibat Buruk Mengonsumsi Makanan dan Minuman Haram',
              paragraf: [
                'Dari sisi rohani, makanan haram menghalangi terkabulnya doa dan mengeraskan hati. Dari sisi jasmani, minuman memabukkan (khamar) dan makanan kotor/kedaluwarsa merusak kesehatan organ tubuh serta kesadaran belajar.',
              ],
            },
          ],
          tabel: {
            judul: 'Klasifikasi Halal dan Haram dalam Hukum Fikih',
            kolom: ['Kategori', 'Penjelasan Fikih', 'Contoh Nyata'],
            baris: [
              ['Halal & Thayyib', 'Halal zat, halal perolehan, bersih & bergizi', 'Nasi, ikan bandeng, ayam sembelih syar’i, buah segar'],
              ['Halal Pengecualian', 'Dua bangkai dan dua darah yang dihalalkan hadis', 'Bangkai ikan & belalang; hati dan limpa'],
              ['Haram Lidzatihi', 'Dilarang karena zat aslinya haram', 'Daging babi, darah cair, bangkai ayam, minuman keras'],
              ['Haram Lighairihi', 'Zatnya halal namun didapat dengan cara batil', 'Makanan hasil mencuri, menipu, atau uang haram'],
            ],
          },
          hafalkan: [
            { judul: 'Dua Bangkai Halal', isi: 'Bangkai ikan (hewan air) dan bangkai belalang.' },
            { judul: 'Dua Darah Halal', isi: 'Hati (al-kabid) dan limpa (ath-thihal).' },
            { judul: 'Arti Thayyib', isi: 'Bersih, sehat, tidak menjijikkan, dan menyehatkan tubuh.' },
            { judul: 'Haram Lidzatihi', isi: 'Haram karena sifat asli zatnya (babi, khamar, bangkai darat).' },
            { judul: 'Haram Lighairihi', isi: 'Haram karena cara memperoleh atau menyembelihnya salah.' },
          ],
          latihanBerpikir: [
            'Mengapa minuman jus buah murni yang sudah kedaluwarsa dan berjamur tidak layak dikonsumsi meskipun zat asalnya halal?',
            'Tuliskan dua alasan mengapa siswa wajib membiasakan diri memeriksa logo halal dan izin edar pada jajanan kemasan!',
          ],
          tahukahKamu: 'Di Indonesia, jaminan sertifikasi produk halal diawasi oleh Badan Penyelenggara Jaminan Produk Halal (BPJPH) Kementerian Agama sehingga masyarakat mudah mengenalinya lewat Logo Halal Indonesia.',
          persiapanSMP: 'Kesadaran memilih konsumsi halal-thayyib melatih kehati-hatian pelajar ketika jajan mandiri atau mengikuti kegiatan perkemahan sekolah.',
          rangkuman: [
            'Makanan yang dikonsumsi wajib memenuhi kriteria halal zat, halal cara memperoleh, dan thayyib (baik untuk kesehatan).',
            'Ikan dan belalang adalah dua bangkai yang halal, sedangkan hati dan limpa adalah dua darah yang halal menurut hadis.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.tambakSidoarjo,
              caption: 'Hasil perikanan tambak seperti bandeng dan udang Sidoarjo termasuk makanan yang dihalalkan syariat Islam meski tidak disembelih. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi tambak ikan di Sidoarjo',
              prompt: 'Flat vector Sidoarjo fishpond harvest',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan teks "Memilih Jajanan Halal dan Thayyib di Pasar Porong", dua tindakan cermat yang dilakukan oleh Farhan sebelum membeli jajanan adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Memilih Jajanan Halal dan Thayyib di Pasar Porong',
                paragraf: [
                  'Mereka memilih stan olahan kerupuk ikan dan bandeng presto yang memasang sertifikat Halal resmi dari Kemenag. Farhan juga memeriksa tanggal kedaluwarsa dan kemasan makanan agar tidak rusak atau berjamur.',
                ],
              },
              benar: 'Memilih produk bersertifikat Halal dan memeriksa tanggal kedaluwarsa kemasan',
              salah: ['Memilih jajanan termurah tanpa melihat label halal', 'Membeli makanan yang kemasannya sudah rusak', 'Meminta diskon besar tanpa memeriksa mutu makanan'],
              pembahasan: 'Sikap teliti seorang muslim ditunjukkan dengan memeriksa sertifikat Halal resmi dan masa kedaluwarsa kemasan.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel klasifikasi halal dan haram di atas! Makanan yang zat asalnya halal tetapi menjadi haram karena didapat melalui cara yang melanggar syariat (seperti mencuri) disebut ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Klasifikasi Halal dan Haram dalam Hukum Fikih',
                kolom: ['Kategori', 'Penjelasan Fikih', 'Contoh Nyata'],
                baris: [
                  ['Haram Lidzatihi', 'Dilarang karena zat aslinya haram', 'Daging babi, darah cair, minuman keras'],
                  ['Haram Lighairihi', 'Zatnya halal namun didapat dengan cara batil', 'Makanan hasil mencuri, menipu, uang haram'],
                ],
              },
              benar: 'Haram lighairihi',
              salah: ['Haram lidzatihi', 'Halalan thayyiban', 'Halal mutlaqan'],
              pembahasan: 'Haram lighairihi adalah makanan yang zatnya halal namun berubah haram karena cara perolehannya melanggar syariat.',
              level: 'mudah',
            },
            {
              soal: 'Menurut hadis Nabi Muhammad saw., dua jenis bangkai hewan yang tetap halal dikonsumsi meskipun mati tanpa disembelih adalah ....',
              benar: 'Ikan dan belalang',
              salah: ['Ayam dan bebek', 'Kambing dan sapi', 'Burung merpati dan kelinci'],
              pembahasan: 'Hadis riwayat Ibnu Majah menyebutkan dihalalkan dua bangkai (ikan dan belalang) serta dua darah (hati dan limpa).',
              level: 'mudah',
            },
            {
              soal: 'Buah mangga yang dipetik secara diam-diam dari kebun milik tetangga tanpa izin hukumnya menjadi haram dikonsumsi karena termasuk ....',
              benar: 'Haram lighairihi (cara memperolehnya tidak halal)',
              salah: ['Haram lidzatihi', 'Halal thayyiban', 'Mubah mutlak'],
              pembahasan: 'Buah mangga zatnya halal, namun menjadi haram karena diambil tanpa hak atau izin pemiliknya.',
              level: 'sedang',
            },
            {
              soal: 'Makna kata "thayyib" dalam perintah mengonsumsi makanan halalan thayyiban adalah ....',
              benar: 'Bersih, sehat, bergizi, dan tidak membahayakan tubuh',
              salah: ['Mahal harganya dan dijual di toko besar', 'Harus berwarna mencolok agar menarik', 'Tahan lama karena banyak bahan pengawet'],
              pembahasan: 'Thayyib menekankan mutu kebersihan, keamanan, dan gizi baik bagi kesehatan jasmani.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'fikih-b5',
      mapelId: 'fikih',
      babNo: 5,
      judul: 'Jual Beli, Pinjam-Meminjam (‘Ariyah), Ghashab & Luqathah',
      ringkasan: 'Mempelajari rukun dan syarat jual beli yang jujur, etika pinjam-meminjam (‘ariyah), larangan merampas hak orang (ghashab), dan aturan barang temuan (luqathah).',
      ikon: 'buku',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku Fikih MI Kelas VI Semester Genap Kemenag (Jual Beli, ‘Ariyah, Ghashab, Luqathah).',
      halamanBuku: 'Bab 4–6',
      subBab: [
        buildSubBab({
          id: 'fikih-b5-s1',
          mapelId: 'fikih',
          mapelNama: 'Fikih / Fiqih (MI / SDIT)',
          babNo: 5,
          babJudul: 'Jual Beli, Pinjam-Meminjam (‘Ariyah), Ghashab & Luqathah',
          subBabNo: 1,
          subBabJudul: 'Muamalah Jujur: Jual Beli, ‘Ariyah, Larangan Ghashab, & Luqathah',
          halamanBuku: 'Bab 4–6',
          sumberBuku: { ...BUKU_FIKIH, halaman: 'Bab Jual Beli hingga Luqathah' },
          cp: ['Memahami ketentuan syariat tentang jual beli, pinjam-meminjam (‘ariyah), larangan ghashab, dan adab terhadap barang temuan (luqathah).'],
          atp: [
            'Menyebutkan rukun jual beli dan membedakan jual beli sah dengan jual beli yang dilarang.',
            'Menjelaskan perbedaan ‘ariyah (meminjam dengan izin), ghashab (memakai tanpa izin), dan kewajiban menjaga barang temuan (luqathah).',
          ],
          pengantarSuara: 'Selamat belajar muamalah! Di bab ini kita belajar cara bertransaksi jujur di kantin, adab meminjam barang teman agar tidak jatuh ke ghashab, serta tindakan benar saat menemukan barang tercecer!',
          pemantik: [
            'Apa bedanya meminjam penghapus teman dengan izin (‘ariyah) dan memakainya diam-diam tanpa izin (ghashab)?',
            'Jika kamu menemukan uang atau jam tangan di halaman sekolah, tindakan Fikih apa yang harus segera dilakukan?',
          ],
          pengertian: {
            istilahUtama: 'Muamalah Halal dalam Fikih',
            definisi: 'Aturan syariat yang mengatur hubungan antarsesama dalam urusan harta dan barang, meliputi jual beli yang sukarela tanpa tipuan, pinjam-meminjam halal (‘ariyah), penghindaran pemakaian tanpa izin (ghashab), dan amanah pada barang temuan (luqathah).',
            penekanan: 'Inti seluruh muamalah adalah kerelaan kedua pihak (‘an taradhin), kejujuran, dan menghormati hak kepemilikan orang lain.',
          },
          artikel: {
            judul: 'Artikel SIBER: Kantin Kejujuran dan Amanah Pinjam-Meminjam di Kelas 6',
            isi: [
              'Di banyak madrasah dan SDIT, siswa berlatih melakukan jual beli yang sah setiap hari. Agar jual beli sah, harus terpenuhi rukunnya: adanya penjual dan pembeli yang berakal, barang yang diperjualbelikan halal serta jelas wujudnya, alat tukar sah, dan ijab kabul (serah terima kesepakatan). Mengurangi timbangan atau menyembunyikan cacat barang termasuk praktik terlarang.',
              'Hal penting lain di kelas adalah etika meminjam alat tulis (‘ariyah). Jika butuh penggaris teman, mintalah izin terlebih dahulu dan kembalikan utuh tepat waktu. Mengambil dan memakai sandal atau pulpen teman tanpa izin—meski berniat mengembalikan—termasuk perbuatan ghashab yang berdosa.',
            ],
            pesanInti: 'Kejujuran dalam transaksi dan rasa hormat terhadap barang milik orang lain menjaga kepercayaan dan keberkahan hidup.',
          },
          teksBacaan: {
            judul: 'Etika Muamalah Jujur di Koperasi Madrasah Porong',
            isi: [
              'Setiap jam istirahat, koperasi madrasah di Porong selalu ramai oleh siswa kelas VI yang bertugas piket bergiliran melayani teman-temannya membeli buku tulis, pensil, dan perlengkapan sekolah. Di tempat itu mereka mempraktikkan langsung rukun jual beli yang sah: ada penjual dan pembeli yang berakal, barang halal yang jelas keadaannya, uang pembayaran resmi, serta akad ijab kabul yang penuh kerelaan.',
              'Pengurus koperasi selalu jujur menerangkan mutu barang dagangannya dan memperbolehkan pembeli memanfaatkan hak khiyar apabila di rumah ditemukan cacat tersembunyi pada alat tulis yang baru dibeli. Ketika seorang teman lupa membawa penggaris, mereka membiasakan etika ‘ariyah dengan meminta izin secara santun dan merawat penggaris pinjaman itu sebelum dikembalikan.',
              'Suatu siang saat merapikan meja koperasi setelah bel masuk berbunyi, seorang siswa kelas VI bernama Zainal menemukan sebuah tempat pensil bermerek tertinggal di pojok kursi pembeli. Alih-alih membawanya pulang atau memakainya diam-diam tanpa izin seperti perbuatan ghashab yang dilarang agama, ia segera mengamankannya.',
              'Zainal menyerahkan barang temuan atau luqathah tersebut kepada pengurus piket koperasi dan guru piket madrasah agar segera diumumkan melalui pengeras suara setelah salat Zuhur. Tidak lama berselang, pemilik tempat pensil datang mengambilnya dengan wajah lega, membuktikan bahwa kejujuran muamalah menciptakan madrasah yang amanah dan saling percaya.',
            ],
            sumber: 'Teks bacaan Fikih Muamalah MI Kelas VI tentang jual beli dan luqathah.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Kantin kejujuran & koperasi siswa', uraian: 'Siswa mengambil jajanan, membayar pas sesuai harga label, dan tidak menyembunyikan barang.' },
            { konteks: 'Rumah', judul: 'Mengembalikan barang pinjaman (‘ariyah)', uraian: 'Meminjam buku cerita kakak lalu merawatnya agar tidak terlipat dan mengembalikan sesuai janji.' },
            { konteks: 'Masyarakat', judul: 'Menyerahkan barang temuan (luqathah)', uraian: 'Saat menemukan dompet di masjid atau halaman madrasah, segera mengumumkan dan menitipkan kepada takmir atau guru piket.' },
          ],
          kosakata: [
            { istilah: 'Jual Beli (Al-Bai’)', arti: 'Tukar-menukar harta dengan harta lain atas dasar kerelaan bersama untuk kepemilikan selamanya.', contohKalimat: 'Jual beli dikatakan sah jika barangnya halal dan jelas kondisi mutunya.' },
            { istilah: 'Khiyar', arti: 'Hak memilih bagi penjual atau pembeli untuk meneruskan atau membatalkan transaksi jual beli sesuai syarat.', contohKalimat: 'Pembeli berhak memakai khiyar aib jika menemukan barang yang dibeli ternyata cacat.' },
            { istilah: '‘Ariyah (Pinjam-Meminjam)', arti: 'Memberikan izin kepada orang lain mengambil manfaat suatu benda halal tanpa mengubah atau merusaknya lalu dikembalikan.', contohKalimat: 'Meminjamkan pensil kepada teman yang lupa membawanya adalah ‘ariyah berpahala.' },
            { istilah: 'Ghashab', arti: 'Mengambil atau memakai hak/barang milik orang lain secara paksa atau tanpa izin meskipun tidak berniat mencurinya selamanya.', contohKalimat: 'Memakai sandal teman ke luar masjid tanpa permisi termasuk perbuatan ghashab.' },
            { istilah: 'Luqathah', arti: 'Barang berharga yang ditemukan di tempat umum dan tidak diketahui pemiliknya pada saat itu.', contohKalimat: 'Penemu luqathah berkewajiban mengumumkan barang tersebut agar kembali kepada pemilik sahnya.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Rukun Jual Beli dan Larangan Penipuan',
              paragraf: [
                'Rukun jual beli terdiri atas penjual, pembeli, barang yang diperjualbelikan (ma’qud alaih), nilai tukar/uang, dan ijab kabul (lisan maupun perbuatan/mu’athah seperti di supermarket). Jual beli benda haram, mengandung riba, atau penuh ketidakjelasan (gharar) hukumnya batal.',
              ],
            },
            {
              subjudul: '2. Menjaga Amanah: ‘Ariyah, Ghashab, dan Luqathah',
              paragraf: [
                'Peminjam (‘musta’ir’) wajib menjaga barang ‘ariyah dengan hati-hati dan menanggung ganti rugi bila rusak karena kecerobohan. Sementara itu, ghashab wajib dihindari karena melanggar hak izin pemilik. Jika menemukan luqathah di sekolah, serahkan segera ke guru atau bagian tata usaha untuk diumumkan.',
              ],
            },
          ],
          tabel: {
            judul: 'Perbandingan Konsep Muamalah dalam Fikih MI Kelas VI',
            kolom: ['Istilah Muamalah', 'Pengertian Singkat', 'Hukum & Adab Utama'],
            baris: [
              ['Jual Beli (Al-Bai’)', 'Tukar barang dengan uang secara sukarela', 'Halal jika jujur, jelas barangnya, dan tidak menipu'],
              ['‘Ariyah', 'Meminjam barang dengan izin pemilik', 'Dianjurkan tolong-menolong; wajib dirawat dan dikembalikan'],
              ['Ghashab', 'Mengambil/memakai hak orang tanpa izin', 'Haram/berdosa; wajib segera mengembalikan barangnya'],
              ['Luqathah', 'Barang temuan di tempat umum', 'Wajib diumumkan; serahkan ke pengurus bila ditemukan di sekolah'],
            ],
          },
          hafalkan: [
            { judul: 'Rukun Jual Beli', isi: 'Penjual, pembeli, barang halal, nilai tukar/harga, dan ijab kabul.' },
            { judul: 'Arti Khiyar', isi: 'Hak memilih untuk melanjutkan atau membatalkan transaksi jual beli.' },
            { judul: 'Pengertian ‘Ariyah', isi: 'Pinjam-meminjam barang halal atas izin pemiliknya tanpa imbalan.' },
            { judul: 'Pengertian Ghashab', isi: 'Menguasai atau memakai barang orang lain tanpa izin meski berniat mengembalikan.' },
            { judul: 'Sikap atas Luqathah', isi: 'Menjaga amanah barang temuan dan mengumumkannya kepada pemiliknya.' },
          ],
          latihanBerpikir: [
            'Mengapa meminjam sepeda teman tanpa memberi tahu padahal nanti akan dikembalikan tetap dilarang oleh hukum Fikih?',
            'Jika kamu membeli botol minum lalu sampai di rumah tutupnya retak tersembunyi sejak di toko, hak apa yang berlaku dalam Fikih jual beli?',
          ],
          tahukahKamu: 'Dalam Fikih klasik, barang temuan bernilai sangat kecil dan cepat busuk (seperti sebutir kurma atau makanan ringan) berbeda ketentuannya dengan barang berharga yang wajib diumumkan hingga satu tahun.',
          persiapanSMP: 'Penerapan etika jual beli, ‘ariyah, dan antipenipuan melatih integritas siswa dalam berorganisasi maupun mengelola bazar sekolah di SMP/MTs.',
          rangkuman: [
            'Jual beli yang sah membutuhkan kerelaan, barang halal, kejujuran mutu, dan ijab kabul yang jelas.',
            '‘Ariyah menumbuhkan tolong-menolong, ghashab dilarang keras karena melanggar hak izin, dan luqathah wajib diumumkan kepada pemiliknya.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Kerja sama, kejujuran, dan tolong-menolong dalam pinjam-meminjam menciptakan suasana belajar madrasah yang aman dan terpercaya. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi kejujuran dan tolong-menolong siswa',
              prompt: 'Flat vector Indonesian students cooperating honestly',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan teks "Etika Muamalah Jujur di Koperasi Madrasah Porong", tindakan siswa yang menemukan tempat pensil di meja koperasi dan menyerahkannya ke pengurus merupakan contoh penanganan ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Etika Muamalah Jujur di Koperasi Madrasah Porong',
                paragraf: [
                  'Seorang siswa menemukan sebuah tempat pensil tertinggal di atas meja koperasi. Alih-alih membawanya pulang, ia segera menyerahkan barang temuan (luqathah) tersebut kepada pengurus koperasi untuk diumumkan kepada pemiliknya.',
                ],
              },
              benar: 'Barang temuan (luqathah) yang wajib diumumkan',
              salah: ['Barang pinjaman (‘ariyah) yang boleh dimiliki bebas', 'Perbuatan ghashab yang dihalalkan', 'Hadiah cuma-cuma dari pengurus koperasi'],
              pembahasan: 'Barang yang tercecer dan tidak diketahui pemiliknya disebut luqathah, wajib dijaga dan diumumkan agar kembali ke pemiliknya.',
              level: 'mudah',
            },
            {
              soal: 'Berdasarkan tabel perbandingan konsep muamalah di atas, perbuatan mengambil atau memakai barang milik orang lain tanpa izin meskipun berniat mengembalikannya disebut ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Perbandingan Konsep Muamalah Fikih',
                kolom: ['Istilah Muamalah', 'Pengertian Singkat', 'Hukum & Adab Utama'],
                baris: [
                  ['‘Ariyah', 'Meminjam barang dengan izin pemilik', 'Dianjurkan; wajib dirawat dan dikembalikan'],
                  ['Ghashab', 'Mengambil/memakai hak orang tanpa izin', 'Haram/berdosa; wajib segera dikembalikan'],
                  ['Luqathah', 'Barang temuan di tempat umum', 'Wajib diumumkan kepada pemiliknya'],
                ],
              },
              benar: 'Ghashab',
              salah: ['‘Ariyah', 'Jual beli', 'Mudharabah'],
              pembahasan: 'Ghashab adalah memanfaatkan hak milik orang lain tanpa izin, hukumnya haram dan berdosa.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan gambar ilustrasi tolong-menolong siswa di atas! Nilai utama yang mendasari akad pinjam-meminjam (‘ariyah) antar-teman adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Amati Ilustrasi Kejujuran Siswa',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Kerja sama, tolong-menolong, dan saling menjaga amanah di madrasah.',
              },
              benar: 'Tolong-menolong dalam kebaikan dan menjaga amanah barang pinjaman',
              salah: ['Mencari keuntungan uang sewa dari teman', 'Memakai barang teman hingga rusak lalu ditinggalkan', 'Menolak meminjamkan barang selamanya'],
              pembahasan: 'Akad ‘ariyah dibangun atas dasar ta’awun (tolong-menolong) tanpa pamrih dan menjaga keutuhan barang.',
              level: 'sedang',
            },
            {
              soal: 'Memakai sandal atau alat tulis teman tanpa meminta izin terlebih dahulu meskipun berniat akan mengembalikannya disebut perbuatan ....',
              benar: 'Ghashab',
              salah: ['‘Ariyah', 'Khiyar', 'Wadi’ah'],
              pembahasan: 'Ghashab adalah menguasai atau memanfaatkan milik orang lain tanpa seizin pemiliknya, dan hukumnya haram.',
              level: 'mudah',
            },
            {
              soal: 'Apabila seorang pelajar menemukan jam tangan tertinggal di selasar masjid sekolah, maka barang temuan tersebut dalam Fikih disebut ....',
              benar: 'Luqathah',
              salah: ['Qiradh', 'Riba', 'Hibah'],
              pembahasan: 'Luqathah adalah barang temuan yang tidak diketahui pemiliknya dan wajib diumumkan/diserahkan kepada pengurus agar kembali ke pemiliknya.',
              level: 'mudah',
            },
            {
              soal: 'Salah satu praktik jual beli yang sah dan diridai dalam Islam adalah transaksi yang memenuhi unsur ....',
              benar: 'Kerelaan kedua belah pihak, barang halal, dan tidak menyembunyikan cacat',
              salah: ['Mengurangi timbangan sedikit demi keuntungan lebih', 'Menjual barang yang belum jelas kepemilikannya', 'Memaksa pembeli membayar tanpa ijab kabul'],
              pembahasan: 'Transaksi jual beli wajib jujur, halal barangnya, serta didasari kerelaan penjual dan pembeli.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
