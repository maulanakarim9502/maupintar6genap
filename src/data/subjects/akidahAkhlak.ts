import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_AA: SumberMeta = {
  jenis: 'buku',
  judul: 'Akidah Akhlak untuk Madrasah Ibtidaiyah (MI) Kelas VI',
  penulis: 'Direktorat KSKK Madrasah',
  penerbit: 'Kementerian Agama Republik Indonesia',
  tahun: 2020,
  halaman: 'Bab 5–8 (Semester Genap)',
  url: 'https://madrasah.kemenag.go.id',
};

export const MAPEL_AKIDAH_AKHLAK: MapelData = {
  id: 'akidah-akhlak',
  nama: 'Akidah Akhlak (MI / SDIT)',
  singkatan: 'Akidah Akhlak',
  kategori: 'mi',
  jenisSekolah: 'Madrasah Ibtidaiyah (MI) / SDIT Kemenag',
  agama: 'Islam',
  warnaBlok: '#059669',
  warnaAksen: '#10b981',
  ikon: 'buku',
  deskripsi: 'Sesuai buku Kemenag KMA 183 MI Kelas VI Semester Genap: Mengimani makna kalimat Tahlil serta Asmaul Husna Al-Wahid, Al-Ahad, Ash-Shamad, membiasakan akhlak terhadap hewan dan tumbuhan, serta menjauhi sifat pemarah, fasik, dan pilih kasih.',
  bukuUtama: BUKU_AA,
  cpUtama: 'Menghayati makna tauhid melalui kalimat Tahlil dan Asmaul Husna serta membiasakan akhlak karimah terhadap makhluk hidup dan menjauhi akhlak tercela.',
  bab: [
    {
      id: 'aa-b5',
      mapelId: 'akidah-akhlak',
      babNo: 5,
      judul: 'Kalimat Tahlil & Asmaul Husna (Al-Wahid, Al-Ahad, Ash-Shamad)',
      ringkasan: 'Memahami inti tauhid dalam kalimat Laa ilaaha illallah serta keteladanan Asmaul Husna Al-Wahid, Al-Ahad, dan Ash-Shamad.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku Akidah Akhlak MI Kelas VI Semester Genap Kemenag.',
      halamanBuku: 'Bab 5–6',
      subBab: [
        buildSubBab({
          id: 'aa-b5-s1',
          mapelId: 'akidah-akhlak',
          mapelNama: 'Akidah Akhlak (MI / SDIT)',
          babNo: 5,
          babJudul: 'Kalimat Tahlil & Asmaul Husna (Al-Wahid, Al-Ahad, Ash-Shamad)',
          subBabNo: 1,
          subBabJudul: 'Memaknai Kalimat Tahlil dan Asmaul Husna Ketunggalan Allah',
          halamanBuku: 'Bab 5–6',
          sumberBuku: { ...BUKU_AA, halaman: 'Bab 5–6 (Semester Genap)' },
          cp: ['Menghayati makna kalimat thayyibah Tahlil serta mengimani sifat Allah Al-Wahid, Al-Ahad, dan Ash-Shamad dalam perilaku sehari-hari.'],
          atp: [
            'Melafalkan dan mengartikan kalimat Tahlil beserta keutamaan zikirnya.',
            'Menjelaskan arti dan perbedaan makna Asmaul Husna Al-Wahid, Al-Ahad, dan Ash-Shamad.',
          ],
          pengantarSuara: "Assalamu'alaikum sahabat beriman! Di bab Akidah Akhlak Semester Genap ini kita memperdalam makna kalimat tauhid Tahlil serta tiga Asmaul Husna mulia tentang keesaan Allah!",
          pemantik: [
            'Mengapa kalimat Tahlil disebut sebagai seutama-utama zikir dan inti seluruh ajaran para rasul?',
            'Bagaimana cara siswa meneladani sifat Ash-Shamad (Allah tempat bergantung segala sesuatu) dalam hidup bermasyarakat?',
          ],
          pengertian: {
            istilahUtama: 'Kalimat Tahlil & Asmaul Husna Tauhid',
            definisi: 'Kalimat Tahlil (Laa ilaaha illallah: tiada tuhan selain Allah) adalah ikrar pemurnian tauhid, sedangkan Al-Wahid (Maha Esa), Al-Ahad (Maha Tunggal), dan Ash-Shamad (Tempat Bergantung/Meminta) menegaskan keesaan Allah yang sempurna.',
            penekanan: 'Mengakui keesaan Allah mendorong siswa hanya berdoa dan memohon pertolongan kepada Allah, jujur meski tak ada yang melihat, serta ringan membantu sesama.',
          },
          artikel: {
            judul: 'Artikel SIBER: Tauhid yang Menumbuhkan Keberanian dan Kemandirian Siswa',
            isi: [
              'Ketika kita melafalkan kalimat Tahlil "Laa ilaaha illallah", kita tidak hanya berzikir di lisan, tetapi meneguhkan keyakinan bahwa tidak ada makhluk yang berhak disembah atau ditakuti melebihi Allah. Pelajar yang kuat tauhidnya akan berani berkata jujur dan menjauhi perbuatan syirik seperti percaya ramalan atau jimat.',
              'Sementara itu, meneladani Asmaul Husna Al-Wahid dan Al-Ahad menginspirasi persatuan (ukhuwah) dan kesungguhan fokus beribadah. Adapun meneladani Ash-Shamad membiasakan diri berdoa memohon kepada Allah sebelum belajar sekaligus menjadi pribadi yang dapat diandalkan teman saat dibutuhkan.',
            ],
            pesanInti: 'Tauhid melalui kalimat Tahlil dan Asmaul Husna melahirkan hati yang tenang, jujur, bebas dari takhayul, dan bermanfaat bagi sesama.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Membiasakan zikir Tahlil selesai salat', uraian: 'Mengucapkan Laa ilaaha illallah dengan khusyuk setelah salat lima waktu bersama keluarga.' },
            { konteks: 'Sekolah', judul: 'Menjadi teman yang dapat diandalkan', uraian: 'Menjalankan tugas piket kelas dengan penuh amanah sebagai wujud meneladani sifat Ash-Shamad sesuai kapasitas manusia.' },
            { konteks: 'Masyarakat', judul: 'Menjauhi kepercayaan benda keramat', uraian: 'Menyakini kesuksesan ujian datang dari doa kepada Allah dan rajin belajar, bukan dari benda jimat.' },
          ],
          kosakata: [
            { istilah: 'Kalimat Tahlil', arti: 'Bacaan kalimat thayyibah "Laa ilaaha illallah" yang artinya tiada tuhan yang berhak disembah selain Allah.', contohKalimat: 'Kalimat tahlil menjadi inti persaksian keimanan seorang muslim.' },
            { istilah: 'Al-Wahid (الواحد)', arti: 'Allah Maha Esa; tidak terbagi, tiada tandingan, dan menyatukan keteraturan ciptaan-Nya.', contohKalimat: 'Keteraturan peredaran tata surya membuktikan keesaan Al-Wahid.' },
            { istilah: 'Al-Ahad (الأحد)', arti: 'Allah Maha Tunggal secara mutlak dalam zat, sifat, dan perbuatan-Nya tanpa beranak atau diperanakkan.', contohKalimat: 'Sifat Al-Ahad tercantum jelas dalam Surah Al-Ikhlas ayat pertama.' },
            { istilah: 'Ash-Shamad (الصمد)', arti: 'Allah Maha Dibutuhkan atau tempat seluruh makhluk bergantung dan memohon pertolongan.', contohKalimat: 'Hanya kepada Allah Ash-Shamad kita memohon kesembuhan dan kemudahan.' },
            { istilah: 'Tauhid', arti: 'Keyakinan mengesakan Allah Swt. dan menjauhkan diri dari menyekutukan-Nya (syirik).', contohKalimat: 'Tauhid menuntun manusia beribadah ikhlas semata-mata karena Allah.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Keutamaan Kalimat Thayyibah Tahlil',
              paragraf: [
                'Dalam sebuah hadis riwayat Tirmidzi disebutkan bahwa seutama-utama zikir adalah Laa ilaaha illallah. Membacanya dengan tulus memperbarui iman dan menenangkan jiwa saat menghadapi kesedihan ataupun kesulitan.',
              ],
            },
            {
              subjudul: '2. Meneladani Al-Wahid, Al-Ahad, dan Ash-Shamad',
              paragraf: [
                'Al-Wahid dan Al-Ahad sama-sama tertera dalam Q.S. Al-Ikhlas dan Q.S. Al-Baqarah: 163. Meneladaninya membuat siswa mengutamakan persatuan kelas, tidak menduakan niat ibadah, dan bergantung hanya kepada Allah Ash-Shamad melalui doa dan ikhtiar.',
              ],
            },
          ],
          tabel: {
            judul: 'Makna Asmaul Husna dan Sikap Teladan Siswa',
            kolom: ['Nama Asmaul Husna', 'Arti Bahasa', 'Teladan Sikap Pelajar'],
            baris: [
              ['Al-Wahid', 'Maha Esa / Tunggal dalam kesatuan', 'Menjaga persatuan dan kesatuan antarteman di sekolah'],
              ['Al-Ahad', 'Maha Tunggal secara mutlak (Q.S. Al-Ikhlas: 1)', 'Beribadah ikhlas hanya kepada Allah dan menjauhi syirik'],
              ['Ash-Shamad', 'Maha Dibutuhkan / Tempat Bergantung', 'Rajin berdoa sebelum ikhtiar serta ringan menolong teman yang membutuhkan'],
            ],
          },
          hafalkan: [
            { judul: 'Bunyi Kalimat Tahlil', isi: 'Laa ilaaha illallah (Tiada Tuhan selain Allah).' },
            { judul: 'Arti Al-Wahid', isi: 'Allah Maha Esa, tiada sekutu bagi-Nya.' },
            { judul: 'Arti Al-Ahad', isi: 'Allah Maha Tunggal (tercantum pada Q.S. Al-Ikhlas ayat 1).' },
            { judul: 'Arti Ash-Shamad', isi: 'Allah tempat bergantungnya segala sesuatu (Q.S. Al-Ikhlas ayat 2).' },
            { judul: 'Lawan Tauhid', isi: 'Syirik, yakni menyekutukan Allah dengan benda atau kekuatan lain.' },
          ],
          latihanBerpikir: [
            'Mengapa seseorang yang mengimani sifat Ash-Shamad tetap wajib belajar dan berusaha sungguh-sungguh selain berdoa?',
            'Tuliskan dua contoh sikap menjaga persatuan di madrasah sebagai cerminan iman kepada Al-Wahid!',
          ],
          tahukahKamu: 'Surah Al-Ikhlas disebut sepertiga Al-Qur’an karena secara khusus menjelaskan prinsip kemurnian tauhid, termasuk menyebut Al-Ahad pada ayat 1 dan Ash-Shamad pada ayat 2.',
          persiapanSMP: 'Pondasi akidah tauhid membentengi pelajar dari pengaruh pergaulan negatif dan menumbuhkan kepercayaan diri saat memasuki masa remaja.',
          rangkuman: [
            'Kalimat Tahlil Laa ilaaha illallah adalah seutama-utama zikir yang memurnikan ketauhidan.',
            'Mengimani Al-Wahid, Al-Ahad, dan Ash-Shamad melahirkan sikap ikhlas, bersatu, jujur, dan bersandar hanya kepada Allah.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Persatuan dan kepedulian saling membantu antarsiswa adalah teladan nyata keimanan kepada Al-Wahid dan Ash-Shamad. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi siswa menjaga persatuan dan tolong-menolong',
              prompt: 'Flat vector Indonesian students helping each other harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Asmaul Husna yang artinya "Allah adalah tempat bergantung dan meminta segala makhluk-Nya" dan termaktub dalam Q.S. Al-Ikhlas ayat 2 adalah ....',
              benar: 'Ash-Shamad',
              salah: ['Al-Ghafur', 'Al-Muntaqim', 'Al-Qabidh'],
              pembahasan: 'Pada Surah Al-Ikhlas ayat 2 "Allahush-shamad" bermakna Allah tempat bergantungnya segala sesuatu.',
              level: 'mudah',
            },
            {
              soal: 'Bacaan zikir yang disebut dalam hadis sebagai seutama-utama zikir dan merupakan inti kalimat Tahlil adalah ....',
              benar: 'Laa ilaaha illallah',
              salah: ['Astaghfirullahal ‘azhim', 'Subhanallahi wa bihamdihi', 'Inna lillahi wa inna ilaihi raji’un'],
              pembahasan: 'Kalimat Tahlil adalah "Laa ilaaha illallah" yang menegaskan ketiadaan sesembahan selain Allah.',
              level: 'mudah',
            },
            {
              soal: 'Perilaku seorang siswa yang mencerminkan keyakinan terhadap sifat Allah Al-Wahid dan Al-Ahad di sekolah adalah ....',
              benar: 'Berdoa memohon pertolongan hanya kepada Allah dan belajar dengan tekun',
              salah: ['Membawa pensil jimat agar mendapat nilai sempurna', 'Menyombongkan ibadah kepada semua teman', 'Membeda-bedakan teman berdasarkan kekayaan'],
              pembahasan: 'Meyakini keesaan Allah mencegah perbuatan syirik seperti mempercayai jimat atau kekuatan selain Allah.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'aa-b7',
      mapelId: 'akidah-akhlak',
      babNo: 7,
      judul: 'Akhlak terhadap Hewan–Tumbuhan & Menjauhi Sifat Tercela',
      ringkasan: 'Membiasakan kasih sayang merawat hewan dan tumbuhan serta menghindari akhlak tercela seperti sifat pemarah, fasik, dan pilih kasih.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan Buku Akidah Akhlak MI Kelas VI Bab 7–8 (Akhlak Terpuji Lingkungan & Akhlak Tercela).',
      halamanBuku: 'Bab 7–8',
      subBab: [
        buildSubBab({
          id: 'aa-b7-s1',
          mapelId: 'akidah-akhlak',
          mapelNama: 'Akidah Akhlak (MI / SDIT)',
          babNo: 7,
          babJudul: 'Akhlak terhadap Hewan–Tumbuhan & Menjauhi Sifat Tercela',
          subBabNo: 1,
          subBabJudul: 'Menyayangi Hewan–Tumbuhan serta Menjauhi Pemarah, Fasik, & Pilih Kasih',
          halamanBuku: 'Bab 7–8',
          sumberBuku: { ...BUKU_AA, halaman: 'Bab 7–8 (Semester Genap)' },
          cp: ['Membiasakan akhlak menyayangi hewan serta tumbuhan sebagai ciptaan Allah, serta menghindari sifat pemarah, fasik, dan pilih kasih.'],
          atp: [
            'Memberikan contoh sikap ramah dan bertanggung jawab terhadap hewan peliharaan dan tanaman sekitar.',
            'Menjelaskan bahaya dan cara mengendalikan sifat pemarah, perilaku fasik, serta sikap pilih kasih dalam pergaulan.',
          ],
          pengantarSuara: 'Ayo wujudkan akhlak rahmatan lil alamin! Hari ini kita belajar merawat hewan serta tanaman dengan penuh kasih sekaligus cara mengendalikan amarah dan bersikap adil!',
          pemantik: [
            'Mengapa dalam Islam seorang mukmin dilarang memelihara hewan lalu membiarkannya kelaparan?',
            'Bagaimana cara meredam rasa marah sesuai tuntunan hadis Rasulullah saw. saat sedang tersulut emosi?',
          ],
          pengertian: {
            istilahUtama: 'Akhlak Lingkungan & Pengendalian Diri',
            definisi: 'Perilaku mulia memelihara kesejahteraan hewan dan kelestarian tumbuhan sebagai amanah khalifah di bumi, diimbangi pengendalian diri untuk menjauhi sifat pemarah (ghadhab), kefasikan, dan pilih kasih.',
            penekanan: 'Orang yang kuat bukanlah yang pandai bergulat, melainkan yang sanggup menahan amarahnya ketika marah; sementara keadilan menuntut tidak bersikap pilih kasih.',
          },
          artikel: {
            judul: 'Artikel SIBER: Kasih Sayang pada Alam, Damai di Hati Pelajar',
            isi: [
              'Islam mengajarkan bahwa menyayangi sesama makhluk bernilai pahala besar. Memberi minum kucing yang kehausan, menyiram tanaman di taman madrasah, dan tidak mematahkan ranting pohon sembarangan merupakan bukti syukur atas ciptaan Allah yang menjaga keseimbangan alam Sidoarjo.',
              'Sebaliknya, sifat pemarah (ghadhab), fasik (sengaja melanggar perintah agama setelah mengetahuinya), dan pilih kasih (diskriminatif) merusak persahabatan. Ketika mulai merasa marah, tuntunan nabi mengajarkan untuk segera diam, membaca ta’awudz, duduk jika berdiri atau berbaring, lalu berwudu agar hati kembali sejuk.',
            ],
            pesanInti: 'Menjaga alam dengan kasih sayang dan menjaga hati dari amarah serta pilih kasih mencerminkan kedewasaan akhlak muslim.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Merawat kucing dan menyiram tanaman', uraian: 'Memberi makan dan air bersih teratur kepada hewan peliharaan serta merawat tanaman pekarangan agar subur.' },
            { konteks: 'Sekolah', judul: 'Adil berteman tanpa pilih kasih', uraian: 'Mengajak seluruh teman sekelas bermain atau bekerja kelompok tanpa mengecualikan siapa pun.' },
            { konteks: 'Lingkungan', judul: 'Tidak menebang atau merusak tanaman umum', uraian: 'Menjaga kebersihan taman kota Sidoarjo dan tidak melempari hewan liar di pinggir jalan.' },
          ],
          kosakata: [
            { istilah: 'Ghadhab (Pemarah)', arti: 'Luapan emosi tidak terkendali yang dapat mendorong ucapan kasar dan perbuatan menyakiti.', contohKalimat: 'Mengucapkan ta’awudz dan berwudu membantu meredakan sifat ghadhab.' },
            { istilah: 'Fasik', arti: 'Sifat atau perbuatan keluar dari ketaatan kepada Allah dengan sengaja melakukan dosa padahal sudah tahu aturannya.', contohKalimat: 'Pelajar beriman menjauhi sikap fasik seperti berbohong dan meninggalkan salat.' },
            { istilah: 'Pilih Kasih', arti: 'Sikap memihak atau memperlakukan seseorang secara tidak adil hanya karena kedekatan atau kesukaan pribadi.', contohKalimat: 'Ketua kelas tidak boleh bersikap pilih kasih saat membagi tugas piket.' },
            { istilah: 'Rahmatan lil ‘Alamin', arti: 'Kasih sayang bagi seluruh alam semesta, meliputi sesama manusia, hewan, dan tumbuhan.', contohKalimat: 'Menanam pohon pelindung adalah wujud akhlak rahmatan lil ‘alamin.' },
            { istilah: 'Sabar (Hilm)', arti: 'Keteguhan hati menahan emosi, ujian, dan tetap taat menjalankan kewajiban.', contohKalimat: 'Sifat sabar menjaga persahabatan tetap harmonis meski ada perbedaan pendapat.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Adab Islam terhadap Hewan dan Tumbuhan',
              paragraf: [
                'Dalam hadis shahih, seorang perempuan diazab karena mengurung kucing hingga mati kelaparan, sedangkan orang yang memberi minum anjing kehausan diampuni dosanya. Terhadap tumbuhan, Nabi melarang menebang pohon produktif atau merusak ladang tanpa manfaat.',
              ],
            },
            {
              subjudul: '2. Cara Mengobati Sifat Pemarah, Fasik, dan Pilih Kasih',
              paragraf: [
                'Menahan amarah dimulai dengan membaca "A’udzu billahi minasy-syaithanir rajim", menurunkan posisi tubuh (duduk jika berdiri), diam sejenak, dan berwudu. Menjauhi fasik ditempuh dengan menjaga salat lima waktu serta berteman dengan anak saleh. Menjauhi pilih kasih dilakukan dengan menimbang hak semua teman secara adil.',
              ],
            },
          ],
          tabel: {
            judul: 'Perbandingan Akhlak Terpuji dan Akhlak Tercela yang Harus Dijauhi',
            kolom: ['Sikap Tercela', 'Bahaya yang Ditimbulkan', 'Akhlak Pengganti yang Dianjurkan'],
            baris: [
              ['Pemarah (Ghadhab)', 'Menyakiti perasaan teman, memicu perkelahian', 'Sabar, berwudu, pemaaf (Al-‘Afwu)'],
              ['Fasik', 'Melalaikan kewajiban agama, hati menjadi keras', 'Istiqamah taat salat, jujur, dan gemar bertobat'],
              ['Pilih Kasih', 'Menimbulkan kecemburuan sosial dan perpecahan', 'Adil (Al-‘Adlu) dan menghargai hak setiap orang'],
            ],
          },
          hafalkan: [
            { judul: 'Cara Meredam Amarah', isi: 'Membaca ta’awudz, diam, mengubah posisi (duduk), dan berwudu.' },
            { judul: 'Arti Orang Kuat (Hadis)', isi: 'Orang yang mampu mengendalikan dirinya saat sedang marah.' },
            { judul: 'Arti Fasik', isi: 'Keluar dari garis ketaatan kepada Allah secara sadar.' },
            { judul: 'Kewajiban Memelihara Hewan', isi: 'Memberi makan, minum, tempat bersih, dan tidak menyiksa.' },
            { judul: 'Kewajiban pada Tumbuhan', isi: 'Merawat, menyiram, serta tidak merusak ranting atau bunga.' },
          ],
          latihanBerpikir: [
            'Mengapa pemimpin kelompok atau ketua kelas yang bersikap pilih kasih cepat kehilangan kepercayaan teman-temannya?',
            'Jika kamu melihat teman yang sedang mematahkan dahan pohon sekolah untuk mainan, nasihat santun apa yang sebaiknya kamu sampaikan?',
          ],
          tahukahKamu: 'Rasulullah saw. bersabda bahwa seorang muslim yang menanam pohon atau tanaman lalu dimakan burung atau manusia, maka setiap buah yang dimakan bernilai sedekah baginya.',
          persiapanSMP: 'Kecerdasan mengendalikan emosi dan sikap adil menghindarkan siswa dari perundungan (bullying) saat beradaptasi di lingkungan SMP/MTs.',
          rangkuman: [
            'Menyayangi hewan dan memelihara tumbuhan adalah wujud iman dan syukur atas nikmat ciptaan Allah.',
            'Pelajar muslim wajib membentengi diri dari sifat pemarah, fasik, dan pilih kasih agar hidup damai serta dicintai sesama.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.energiTerbarukan,
              caption: 'Lingkungan yang hijau dan terjaga mencerminkan pelaksanaan akhlak terpuji manusia terhadap alam dan tumbuhan. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi lingkungan hijau yang lestari',
              prompt: 'Flat vector green environment cared by Indonesian students',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Langkah pertama yang diajarkan Rasulullah saw. apabila seseorang merasa sangat marah dalam posisi berdiri adalah ....',
              benar: 'Membaca ta’awudz, duduk, dan menenangkan diri atau berwudu',
              salah: ['Berteriak sekeras mungkin agar semua takut', 'Melempar barang di dekatnya sampai pecah', 'Langsung memukul teman yang berbeda pendapat'],
              pembahasan: 'Mengubah posisi menjadi duduk, membaca ta’awudz, dan berwudu meredam luapan emosi ghadhab.',
              level: 'mudah',
            },
            {
              soal: 'Perbuatan sengaja meninggalkan perintah Allah atau melanggar larangan agama padahal sudah mengetahui hukumnya disebut ....',
              benar: 'Fasik',
              salah: ['Tawadhu', 'Qana’ah', 'Amanah'],
              pembahasan: 'Fasik adalah keluar dari ketaatan kepada Allah secara sadar setelah memahami syariat.',
              level: 'sedang',
            },
            {
              soal: 'Sikap ketua regu piket yang hanya memberi tugas ringan kepada sahabat dekatnya dan membebankan tugas berat kepada teman lain termasuk sifat ....',
              benar: 'Pilih kasih (tidak adil)',
              salah: ['Dermawan', 'Tawakal', 'Istiqamah'],
              pembahasan: 'Memperlakukan teman secara tidak seimbang karena kedekatan pribadi merupakan bentuk pilih kasih yang merusak keadilan.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
