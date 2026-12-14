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
          teksBacaan: {
            judul: 'Zikir Tahlil Bersama dan Penguatan Tauhid di Porong',
            isi: [
              'Seusai menunaikan salat Duha berjemaah di musala madrasah, seluruh siswa kelas VI duduk rapi melafalkan zikir kalimat thayyibah Tahlil "Laa ilaaha illallah" dengan suara tenang dan khusyuk. Ustaz Fuad selaku pembimbing menjelaskan bahwa kalimat Tahlil tersebut merupakan seutama-utama zikir yang memurnikan keyakinan tauhid serta menanamkan kedamaian di dalam hati.',
              'Dalam pembinaan pagi itu, Ustaz Fuad juga mengupas tiga Asmaul Husna yang menegaskan keesaan Allah Swt., yakni Al-Wahid (Maha Esa tanpa tandingan dalam keteraturan ciptaan-Nya), Al-Ahad (Maha Tunggal secara mutlak sebagaimana tertera dalam Surah Al-Ikhlas ayat 1), dan Ash-Shamad (Maha Dibutuhkan tempat seluruh makhluk bergantung pada ayat kedua surah yang sama).',
              'Siswa kelas VI diajak menyadari bahwa keimanan kepada tiga Asmaul Husna tersebut bukan sekadar hafalan lisan, melainkan pelindung diri dari perbuatan syirik. Menjelang ujian akhir, pelajar beriman harus bersandar hanya kepada Allah Ash-Shamad melalui doa tulus dan belajar tekun, bukan mempercayai benda jimat, ramalan nasib, atau kekuatan gaib selain Allah.',
              'Lebih jauh lagi, meneladani Al-Wahid memupuk semangat persatuan antarteman di madrasah tanpa membeda-bedakan latar belakang keluarga, sedangkan meneladani Ash-Shamad mendorong setiap siswa ringan tangan membantu teman yang mengalami kesulitan. Dengan tauhid yang lurus, pelajar tumbuh menjadi pribadi jujur, berani dalam kebenaran, dan dapat diandalkan sesama.',
            ],
            sumber: 'Teks bacaan Akidah Akhlak MI Kelas VI tentang tauhid dan zikir.',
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
              soal: 'Berdasarkan teks "Zikir Tahlil Bersama dan Penguatan Tauhid di Porong", manfaat utama membiasakan zikir kalimat Tahlil bagi hati seorang muslim adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Zikir Tahlil Bersama dan Penguatan Tauhid di Porong',
                paragraf: [
                  'Ustaz Fuad menjelaskan bahwa kalimat Tahlil menanamkan ketenangan hati dan membersihkan akidah dari perbuatan syirik.',
                ],
              },
              benar: 'Menanamkan ketenangan hati dan membersihkan akidah dari syirik',
              salah: ['Mencari pujian dan ketenaran di hadapan warga sekolah', 'Mengabaikan ikhtiar belajar karena merasa sudah berzikir', 'Menghilangkan kewajiban mendirikan salat lima waktu'],
              pembahasan: 'Kalimat Tahlil memurnikan ketauhidan di dalam dada dan menenteramkan jiwa dari keraguan.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel makna Asmaul Husna di atas! Sikap terpuji seorang pelajar dalam meneladani Asmaul Husna "Ash-Shamad" adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Makna Asmaul Husna dan Sikap Teladan Siswa',
                kolom: ['Nama Asmaul Husna', 'Arti Bahasa', 'Teladan Sikap Pelajar'],
                baris: [
                  ['Al-Wahid', 'Maha Esa', 'Menjaga persatuan dan kesatuan antarteman'],
                  ['Ash-Shamad', 'Maha Dibutuhkan / Tempat Bergantung', 'Rajin berdoa memohon kepada Allah dan ringan menolong teman'],
                ],
              },
              benar: 'Rajin berdoa sebelum berikhtiar serta ringan membantu teman yang membutuhkan',
              salah: ['Mengandalkan jimat pensil saat ujian sekolah', 'Hanya mau berteman dengan teman yang kaya', 'Membuat perpecahan dan mengejek teman'],
              pembahasan: 'Meneladani Ash-Shamad diwujudkan dengan menyandarkan harapan hanya kepada Allah serta menjadi pribadi yang bermanfaat dan penolong bagi sesama.',
              level: 'mudah',
            },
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
          teksBacaan: {
            judul: 'Teladan Menyayangi Makhluk Hidup & Meredam Amarah',
            isi: [
              'Suatu siang sepulang dari madrasah di Kecamatan Porong, Farhan mendapati seekor anak kucing kecil mengeong lemah karena terjebak di selokan kering dekat pagar halaman rumah. Tanpa ragu, Farhan segera mengambil kardus bekas, mengangkat anak kucing tersebut perlahan agar tidak terkejut, lalu memberinya air minum bersih serta sedikit ikan sisa makan siang di piring kecil.',
              'Tindakan penuh kasih sayang itu mengingatkan Farhan pada pelajaran Akidah Akhlak tentang rahmatan lil ‘alamin terhadap hewan dan tumbuhan. Seorang muslim dilarang menyiksa hewan atau menelantarkan hewan peliharaan hingga kelaparan, dan juga wajib merawat tanaman agar subur tanpa mematahkan ranting secara sia-sia.',
              'Tidak lama setelah itu, adik Farhan berlari riang di ruang tengah dan tidak sengaja menyenggol gelas air hingga membasahi tumpukan buku tugas milik Farhan di meja. Sempat muncul rasa kesal yang memicu sifat pemarah (ghadhab), namun Farhan langsung teringat tuntunan hadis Nabi tentang pengendalian emosi bahwa orang yang kuat bukanlah yang menang bergulat, melainkan yang sanggup menahan amarahnya.',
              'Dengan segera Farhan membaca kalimat ta’awudz, menurunkan posisi tubuhnya dengan duduk tenang di kursi, menarik napas dalam, dan menasihati adiknya dengan lembut agar lebih berhati-hati saat bermain di dekat meja belajar. Sikap sabar dan adil tanpa sifat pemarah, perilaku fasik, ataupun pilih kasih itulah yang membuat suasana rumah kembali rukun dan damai.',
            ],
            sumber: 'Adaptasi Materi Akidah Akhlak MI Kelas VI Kemenag',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Kasih Sayang pada Alam & Kendali Emosi (Ghadhab)',
            isi: [
              'Islam mengajarkan bahwa menyayangi hewan (memberi makan, minum, tempat bersih) dan merawat tanaman bernilai pahala besar, sebagaimana kisah orang yang diampuni dosanya karena memberi minum anjing kehausan.',
              'Sebaliknya, pemarah (ghadhab), fasik (sengaja melanggar aturan Allah), dan pilih kasih merusak persahabatan. Kunci meredam marah sesuai hadis Nabi: 1) baca ta’awudz, 2) diam, 3) ubah posisi (duduk/berbaring), 4) berwudu.',
            ],
            pesanInti: 'Menjaga alam dengan kasih sayang dan menahan amarah serta pilih kasih mencerminkan akhlak pelajar beriman.',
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
              soal: 'Berdasarkan kisah Farhan di atas, langkah pengendalian amarah (ghadhab) yang langsung dilakukan Farhan ketika bukunya terkena air adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Penggalan Kisah Farhan',
                paragraf: [
                  'Adik Farhan tidak sengaja menyenggol buku tugas hingga basah. Farhan sempat merasa kesal, namun ia segera membaca ta’awudz, duduk sejenak, menarik napas, lalu menasihati adiknya dengan lembut.',
                ],
              },
              benar: 'Membaca ta’awudz, duduk untuk menenangkan diri, lalu menasihati dengan santun',
              salah: ['Memarahi adiknya dengan suara keras agar kapok', 'Menyuruh adiknya menyalin seluruh buku saat itu juga', 'Membanting botol minum di meja belajar'],
              pembahasan: 'Sesuai hadis Nabi, membaca ta’awudz dan mengubah posisi menjadi duduk efektif meredam luapan emosi ghadhab.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel di atas! Akhlak pengganti yang paling tepat untuk membiasakan diri menjauhi sifat "Pilih Kasih" dalam memimpin kelompok belajar adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Tabel Sikap Tercela dan Akhlak Pengganti',
                kolom: ['Sikap Tercela', 'Dampak Buruk', 'Akhlak Pengganti'],
                baris: [
                  ['Pemarah (Ghadhab)', 'Memicu pertengkaran', 'Sabar, ta’awudz, berwudu'],
                  ['Fasik', 'Sengaja melanggar perintah agama', 'Istiqamah salat & tobat'],
                  ['Pilih Kasih', 'Memicu kecemburuan teman', 'Bersikap adil (Al-‘Adlu)'],
                ],
              },
              benar: 'Bersikap adil (Al-‘Adlu) dan membagi tugas secara merata kepada semua anggota',
              salah: ['Memberi tugas ringan hanya untuk teman akrab', 'Mengerjakan semua tugas sendirian tanpa diskusi', 'Mengeluarkan teman yang berbeda pendapat'],
              pembahasan: 'Lawan dari pilih kasih adalah adil (Al-‘Adlu), yakni menghargai hak setiap teman secara seimbang.',
              level: 'sedang',
            },
            {
              soal: 'Amati ilustrasi lingkungan hijau di atas! Contoh perilaku akhlak terpuji terhadap tumbuhan yang paling sesuai dengan ilustrasi adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Lingkungan Asri dan Terawat',
                gambarFile: GENERATED_IMAGES.energiTerbarukan,
                keterangan: 'Lingkungan bersih dan hijau mencerminkan amanah menjaga ciptaan Allah.',
              },
              benar: 'Menyiram tanaman taman madrasah secara teratur dan tidak mematahkan rantingnya',
              salah: ['Memetik bunga sekolah untuk mainan lempar-lemparan', 'Membuang bungkus jajanan ke pot tanaman', 'Menginjak-injak rumput taman yang baru ditanam'],
              pembahasan: 'Merawat dan menyiram tanaman serta tidak merusaknya merupakan wujud akhlak mulia terhadap tumbuhan.',
              level: 'mudah',
            },
            {
              soal: 'Perbuatan sengaja meninggalkan perintah Allah atau melanggar larangan agama padahal sudah mengetahui hukumnya disebut ....',
              benar: 'Fasik',
              salah: ['Tawadhu', 'Qana’ah', 'Amanah'],
              pembahasan: 'Fasik adalah keluar dari ketaatan kepada Allah secara sadar setelah memahami syariat.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
