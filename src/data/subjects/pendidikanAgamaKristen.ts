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
          teksBacaan: {
            judul: 'Kisah Belajar Bersama di Kelas VI-B Porong',
            isi: [
              'Kelas VI-B di salah satu SD di Porong terdiri atas murid-murid yang berasal dari beragam suku, budaya, dan agama. Suatu hari, Rudi tidak bisa masuk sekolah selama tiga hari berturut-turut karena sakit demam, padahal ujian praktik kelompok sudah semakin dekat.',
              'Rudi sempat merasa cemas karena tertinggal penjelasan materi dan belum mengetahui pembagian tugas praktik. Melihat kondisi itu, Damar segera mengajak teman-teman sekelompoknya untuk membantu Rudi agar tidak merasa sendirian.',
              'Sepulang sekolah, Damar bersama teman-temannya berinisiatif menyalin catatan penting dari papan tulis, mengantarkannya ke rumah Rudi bersama wali kelas, serta mendoakan kesembuhannya. Mereka juga membawakan buah segar hasil patungan sukarela kelas sebagai wujud kasih kepada sesama.',
              'Setibanya di rumah Rudi, mereka tetap menjaga ketenangan dan berbicara dengan sopan ketika tetangga di gang rumah Rudi sedang beribadah. Sikap saling mengasihi dan menghormati antarumat beragama itu membuat suasana lingkungan terasa rukun dan penuh damai.',
            ],
            sumber: 'Adaptasi Materi PA Kristen Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Melayani dengan Kasih & Hidup Toleran (Diakonia)',
            isi: [
              'Inti Hukum Kasih Kristen ada dua: mengasihi Tuhan dengan segenap hati dan mengasihi sesama manusia seperti diri sendiri. Pelayanan (diakonia) di kelas 6 dimulai dari hal sederhana: membantu teman yang kesulitan, berkata jujur, dan tidak membeda-bedakan latar belakang teman.',
              'Teladan Orang Samaria yang Murah Hati mengingatkan bahwa sesama kita adalah siapa pun yang membutuhkan pertolongan tanpa memandang perbedaan agama, suku, maupun daerah asal.',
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
              soal: 'Berdasarkan cerita "Kisah Belajar Bersama di Kelas VI-B Porong" di atas, tindakan pelayanan (diakonia) yang ditunjukkan Damar dan teman-temannya adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Kisah Kelas VI-B Porong',
                paragraf: [
                  'Ketika Rudi sakit selama tiga hari, Damar dan teman-temannya menyalin catatan penting, mengantarkannya ke rumah Rudi, serta mendoakan kesembuhannya tanpa membeda-bedakan latar belakang.',
                ],
              },
              benar: 'Menyalin catatan pelajaran, menjenguk, dan mendoakan Rudi yang sakit dengan tulus',
              salah: ['Membiarkan Rudi tertinggal pelajaran karena sedang sakit', 'Mengerjakan soal ujian milik Rudi agar cepat selesai', 'Menjauhi rumah Rudi karena berbeda daerah asal'],
              pembahasan: 'Membantu teman yang sakit dengan catatan dan doa merupakan wujud diakonia (pelayanan kasih) yang jujur dan tulus.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel di atas! Dampak positif apabila siswa menerapkan sikap ramah, tidak mengejek, dan berteman dengan semua murid di lingkungan sekolah adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Wujud Kasih di Rumah, Sekolah, dan Masyarakat',
                kolom: ['Lingkungan', 'Sikap Terpuji', 'Dampak Positif'],
                baris: [
                  ['Rumah', 'Membantu orang tua', 'Keluarga hangat & penuh syukur'],
                  ['Sekolah', 'Berteman dengan semua siswa, tidak mengejek', 'Kelas aman, rukun, dan nyaman'],
                  ['Masyarakat', 'Menghormati ibadah tetangga', 'Kerukunan antarumat terjaga'],
                ],
              },
              benar: 'Suasana belajar di kelas menjadi aman, rukun, dan nyaman bagi semua siswa',
              salah: ['Siswa menjadi bersaing secara tidak sehat', 'Terjadi pertengkaran antarkelompok', 'Siswa enggan mengikuti kerja bakti'],
              pembahasan: 'Berdasarkan tabel, sikap saling menghargai di sekolah menciptakan suasana kelas yang aman, rukun, dan nyaman.',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi anak-anak Indonesia bekerja sama di atas! Perumpamaan Alkitab yang mengajarkan menolong siapa saja tanpa memandang suku atau agamanya adalah kisah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Kerukunan dalam Keberagaman',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Kasih dan gotong royong melampaui sekat suku maupun keyakinan.',
              },
              benar: 'Orang Samaria yang Murah Hati',
              salah: ['Orang kaya yang menimbun harta', 'Pohon ara yang tidak berbuah', 'Hamba yang menyembunyikan uangnya'],
              pembahasan: 'Orang Samaria menolong korban yang berbeda bangsa/keyakinan dengannya sebagai teladan kasih universal.',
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
          teksBacaan: {
            judul: 'Aksi "Sabtu Hijau" Memelihara Sungai dan Taman Sekolah',
            isi: [
              'Setiap akhir pekan, murid-murid kelas VI SD di Kecamatan Porong melaksanakan kegiatan rutin bertajuk "Sabtu Hijau". Mereka membawa botol minum isi ulang dari rumah untuk mengurangi sampah plastik sekali pakai di lingkungan sekolah.',
              'Selain membawa tumbler sendiri, para siswa dibagi menjadi beberapa regu kerja bakti sesuai jadwal piket. Regu pertama membersihkan saluran air sekolah agar tidak tersumbat saat musim hujan, sedangkan regu kedua menanam bibit tanaman toga di botol bekas yang sudah dicat rapi.',
              'Regu ketiga bertugas memberi makan ikan di kolam sekolah dan memastikan tidak ada hewan peliharaan maupun burung liar yang terganggu. Melalui pembiasaan kecil tersebut, anak-anak belajar bahwa merawat lingkungan harus dilakukan secara nyata, bukan sekadar diucapkan.',
              'Guru agama mengingatkan bahwa menjaga kebersihan sungai dan menyayangi hewan di sekitar bukan sekadar aturan tata tertib sekolah, melainkan tanggung jawab manusia untuk mengusahakan dan memelihara alam ciptaan Tuhan yang sangat baik dengan penuh syukur.',
            ],
            sumber: 'Adaptasi Materi PA Kristen Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Mandat Memelihara Alam Ciptaan Tuhan',
            isi: [
              'Mandat "mengusahakan dan memelihara" bumi berarti memanfaatkan air, tanaman, dan laut secara bijaksana sekaligus melestarikannya agar tidak rusak atau punah.',
              'Tiga langkah praktis pelajar setiap hari: 1) Hemat air & listrik (matikan keran/lampu selesai dipakai), 2) Kurangi sampah plastik & lakukan daur ulang, 3) Sayangi hewan serta lakukan penghijauan.',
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
              soal: 'Berdasarkan teks bacaan "Aksi Sabtu Hijau" di atas, cara sederhana murid kelas VI mengurangi timbunan sampah plastik di sekolah adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Aksi Sabtu Hijau Kelas VI',
                paragraf: [
                  'Murid kelas VI membawa botol minum isi ulang dari rumah serta mengolah botol bekas menjadi pot tanaman toga di taman sekolah.',
                ],
              },
              benar: 'Membawa botol minum isi ulang dari rumah dan mengolah botol bekas menjadi pot',
              salah: ['Membeli minuman kemasan plastik baru setiap jam istirahat', 'Membakar semua botol plastik di sudut halaman sekolah', 'Membuang sampah kemasan ke saluran air belakang kelas'],
              pembahasan: 'Menggunakan botol isi ulang dan mendaur ulang botol bekas efektif menekan limbah plastik.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel di atas! Tindakan yang menunjukkan sikap bertanggung jawab menjaga ciptaan Tuhan pada bidang "Air & Sungai" adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Sikap Bertanggung Jawab terhadap Ciptaan Tuhan',
                kolom: ['Bidang Ciptaan', 'Sikap Merawat', 'Sikap yang Dihindari'],
                baris: [
                  ['Air & Sungai', 'Menutup keran selesai dipakai, tidak mencemari sungai', 'Membuang plastik ke sungai'],
                  ['Tumbuhan', 'Menyiram taman & menanam pohon', 'Menebang liar'],
                  ['Hewan', 'Memberi makan & menyayangi', 'Menyakiti satwa'],
                ],
              },
              benar: 'Menutup keran rapat selesai digunakan dan tidak membuang limbah ke sungai',
              salah: ['Membiarkan keran terus mengalir saat tidak dipakai', 'Membuang sisa plastik ke selokan kampung', 'Menangkap semua ikan memakai racun kimia'],
              pembahasan: 'Menghemat pemakaian air dan menjaga sungai bebas sampah menjaga kelangsungan ekosistem.',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi siswa mendaur ulang barang bekas di atas! Mengapa kegiatan daur ulang tersebut termasuk wujud ucapan syukur atas ciptaan Tuhan?',
              stimulus: {
                jenis: 'gambar',
                judul: 'Kriya Daur Ulang Ramah Lingkungan',
                gambarFile: GENERATED_IMAGES.kriyaDaurUlang,
                keterangan: 'Barang bekas dapat dimanfaatkan kembali agar bumi tetap bersih dan lestari.',
              },
              benar: 'Karena mengurangi pencemaran lingkungan sehingga alam titipan Tuhan tetap terjaga bersih',
              salah: ['Karena membuat siswa tidak perlu lagi belajar di kelas', 'Karena menghabiskan lebih banyak sumber daya alam baru', 'Karena hanya berguna untuk hiasan saat lomba saja'],
              pembahasan: 'Mengurangi limbah dan merawat lingkungan adalah wujud nyata syukur dan tanggung jawab atas bumi ciptaan Tuhan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
