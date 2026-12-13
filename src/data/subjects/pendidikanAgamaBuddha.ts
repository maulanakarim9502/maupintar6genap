import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PAB: SumberMeta = {
  jenis: 'buku',
  judul: 'Pendidikan Agama Buddha dan Budi Pekerti untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2022,
  halaman: 'Bab 4–5 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_PA_BUDDHA: MapelData = {
  id: 'pab',
  nama: 'Pendidikan Agama Buddha & Budi Pekerti',
  singkatan: 'PA Buddha',
  kategori: 'agama',
  jenisSekolah: 'SD Negeri / SD Buddha',
  agama: 'Buddha',
  warnaBlok: '#b45309',
  warnaAksen: '#f59e0b',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI PA Buddha Kelas VI Semester Genap: Brahmavihara (empat sifat luhur), Pancasila Buddhis & Panca Dhamma, serta teladan kebijaksanaan Raja Ashoka.',
  bukuUtama: BUKU_PAB,
  cpUtama: 'Memahami dan mengamalkan Brahmavihara (Metta, Karuna, Mudita, Upekkha), Pancasila Buddhis, serta meneladani pemimpin bijaksana dan cinta damai seperti Raja Ashoka.',
  bab: [
    {
      id: 'pab-b4',
      mapelId: 'pab',
      babNo: 4,
      judul: 'Empat Sifat Luhur (Brahmavihara) & Pancasila Buddhis',
      ringkasan: 'Mengembangkan cinta kasih (Metta), belas kasih (Karuna), simpati bahagia (Mudita), keseimbangan batin (Upekkha), serta lima latihan moral.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Buddha Kelas VI Kemendikbudristek & CP Fase C.',
      halamanBuku: 'Bab 4 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pab-b4-s1',
          mapelId: 'pab',
          mapelNama: 'Pendidikan Agama Buddha & Budi Pekerti',
          babNo: 4,
          babJudul: 'Empat Sifat Luhur (Brahmavihara) & Pancasila Buddhis',
          subBabNo: 1,
          subBabJudul: 'Mengamalkan Metta, Karuna, Mudita, dan Upekkha dalam Hidup',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_PAB, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Menerapkan ajaran Brahmavihara dan Pancasila Buddhis dalam pergaulan sekolah dan masyarakat.'],
          atp: [
            'Menyebutkan 4 bagian Brahmavihara (Metta, Karuna, Mudita, Upekkha) beserta artinya.',
            'Memberikan contoh pengendalian ucapan dan perbuatan berdasarkan Pancasila Buddhis.',
          ],
          pengantarSuara: 'Namo Buddhaya teman-teman! Mari kita pelajari empat sifat luhur Brahmavihara agar hati kita penuh cinta kasih, senang melihat teman sukses, dan selalu damai!',
          pemantik: [
            'Apa perasaan yang seharusnya muncul ketika teman sekelas meraih nilai terbaik di ujian?',
            'Mengapa kita tidak boleh menyakiti hewan kecil sekalipun?',
          ],
          pengertian: {
            istilahUtama: 'Brahmavihara (Empat Kediaman Luhur)',
            definisi: 'Empat sifat batin mulia yang harus dikembangkan oleh setiap umat Buddha dalam hidup sehari-hari, yaitu Metta (cinta kasih universal), Karuna (belas kasih), Mudita (turut berbahagia atas kebahagiaan orang lain), dan Upekkha (keseimbangan batin).',
            penekanan: 'Melatih Brahmavihara menjauhkan kita dari rasa benci, iri hati, dan kemarahan.',
          },
          artikel: {
            judul: 'Artikel SIBER: Rahasia Hati Tenang dengan Empat Sifat Luhur',
            isi: [
              'Pernahkah kalian merasa kesal melihat teman mendapat juara atau pujian? Dalam ajaran Buddha, rasa iri seperti itu dapat diobati dengan Mudita, yaitu ikut merasa senang saat orang lain berhasil dan berbahagia!',
              'Sementara ketika melihat teman jatuh, sakit, atau hewan telantar, kita melatih Karuna (belas kasih) dengan menolongnya. Dan jika ada masalah, kita berusaha tetap tenang, adil, dan tidak panik—itulah Upekkha.',
            ],
            pesanInti: 'Cinta kasih (Metta), belas kasih (Karuna), turut bahagia (Mudita), dan keseimbangan batin (Upekkha) menjaga perdamaian di sekolah.',
          },
          contoh: [
            { konteks: 'Sekolah', judul: 'Memberi selamat kepada teman juara (Mudita)', uraian: 'Ikut tersenyum dan mengucapkan selamat dengan tulus tanpa rasa iri kepada teman berprestasi.' },
            { konteks: 'Rumah', judul: 'Menyayangi semua makhluk (Metta)', uraian: 'Tidak menyiksa semut atau kucing di halaman dan membiasakan ucapan lembut kepada keluarga.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Menghimpun bantuan kemanusiaan (Karuna)', uraian: 'Berbagi sembako atau perlengkapan sekolah bagi keluarga yang sedang kesusahan.' },
          ],
          kosakata: [
            { istilah: 'Metta', arti: 'Cinta kasih universal yang berharap semua makhluk hidup berbahagia.', contohKalimat: 'Memancarkan Metta membuat kita ramah kepada siapa saja.' },
            { istilah: 'Karuna', arti: 'Belas kasih atau keinginan tulus untuk meringankan penderitaan makhluk lain.', contohKalimat: 'Membantu teman yang sakit adalah wujud Karuna.' },
            { istilah: 'Mudita', arti: 'Rasa turut berbahagia atau simpati tulus atas keberhasilan dan kebahagiaan orang lain.', contohKalimat: 'Mudita menjadi obat ampuh untuk menghilangkan rasa iri hati.' },
            { istilah: 'Upekkha', arti: 'Keseimbangan batin yang tenang, adil, dan tidak mudah goyah.', contohKalimat: 'Saat menerima kekalahan dalam lomba, kita menjaga Upekkha.' },
            { istilah: 'Pancasila Buddhis', arti: 'Lima latihan moral: tidak membunuh, tidak mencuri, tidak berbuat asusila, tidak berbohong, dan tidak mabuk-mabukan.', contohKalimat: 'Berkata jujur setiap hari adalah bagian dari Pancasila Buddhis.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Keterkaitan Brahmavihara dengan Pancasila Buddhis',
              paragraf: [
                'Seseorang yang hatinya penuh Metta dan Karuna tidak akan melukai makhluk hidup (sila pertama) dan tidak akan mengambil hak orang lain (sila kedua) maupun berbohong (sila keempat).',
              ],
            },
          ],
          tabel: {
            judul: 'Empat Sifat Brahmavihara dan Penerapannya',
            kolom: ['Istilah Pali', 'Arti Bahasa Indonesia', 'Contoh Sikap Siswa Kelas 6'],
            baris: [
              ['Metta', 'Cinta kasih universal', 'Mengharapkan semua makhluk hidup berbahagia dan damai'],
              ['Karuna', 'Belas kasih (menolong yang susah)', 'Menjenguk teman sakit dan berbagi bekal'],
              ['Mudita', 'Turut berbahagia atas sukses orang lain', 'Memberi selamat kepada teman yang menang lomba'],
              ['Upekkha', 'Keseimbangan batin / adil', 'Tetap tenang dan objektif saat menghadapi ujian'],
            ],
          },
          hafalkan: [
            { judul: 'Empat Bagian Brahmavihara', isi: '1) Metta, 2) Karuna, 3) Mudita, 4) Upekkha.' },
            { judul: 'Makna Mudita', isi: 'Turut berbahagia atas keberhasilan orang lain (lawan dari iri hati).' },
            { judul: 'Makna Karuna', isi: 'Belas kasih yang mendorong kita menolong makhluk yang menderita.' },
            { judul: 'Sila Ke-1 Pancasila Buddhis', isi: 'Bertekad melatih diri menghindari pembunuhan atau menyakiti makhluk hidup.' },
            { judul: 'Sila Ke-4 Pancasila Buddhis', isi: 'Bertekad menghindari ucapan yang tidak benar (bohong/fitnah).' },
          ],
          latihanBerpikir: [
            'Mengapa sikap Mudita penting sekali dimiliki siswa dalam sebuah kelas?',
            'Bagaimana cara menerapkan sila keempat (ucapan jujur) saat ujian sekolah berlangsung?',
          ],
          tahukahKamu: 'Dalam tradisi Buddhis, ucapan pengharapan baik yang sering diucapkan adalah "Sabbe satta bhavantu sukhitatta" yang artinya "Semoga semua makhluk hidup berbahagia."',
          persiapanSMP: 'Pengendalian emosi dan keseimbangan batin (Upekkha) sangat membantu kamu menjaga fokus belajar dan persahabatan di SMP.',
          rangkuman: [
            'Brahmavihara terdiri atas Metta (cinta kasih), Karuna (belas kasih), Mudita (simpati bahagia), dan Upekkha (keseimbangan batin).',
            'Pancasila Buddhis menjadi pedoman perilaku jujur, tidak menyakiti, dan hidup tertib.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Ilustrasi penerapan cinta kasih (Metta) dan kepedulian sosial di lingkungan sekolah. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Siswa berbagi dan menjaga lingkungan dengan cinta kasih',
              prompt: 'Flat vector Indonesian students helping each other harmoniously',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Sifat turut merasa senang dan memberi selamat dengan tulus ketika teman sekelas menjadi juara lomba disebut ....',
              benar: 'Mudita',
              salah: ['Iri hati', 'Dendam', 'Kemarahan'],
              pembahasan: 'Mudita berarti perasaan turut berbahagia atas keberhasilan dan kebahagiaan makhluk lain.',
              level: 'mudah',
            },
            {
              soal: 'Keinginan tulus untuk menolong meringankan penderitaan makhluk lain yang sedang kesulitan merupakan wujud ....',
              benar: 'Karuna',
              salah: ['Keserakahan', 'Kebencian', 'Kebodohan batin'],
              pembahasan: 'Karuna adalah belas kasih nyata untuk mengurangi kesedihan atau kesulitan makhluk lain.',
              level: 'mudah',
            },
            {
              soal: 'Perbuatan mengembalikan uang kembalian jajan yang berlebih kepada ibu kantin sesuai dengan Pancasila Buddhis terutama sila tentang ....',
              benar: 'Tidak mengambil barang yang tidak diberikan (kejujuran)',
              salah: ['Menghindari olahraga berat', 'Menolak belajar kelompok', 'Menyimpan rahasia pribadi'],
              pembahasan: 'Mengembalikan barang bukan milik kita menjaga kemurnian sila kedua dan kejujuran.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pab-b5',
      mapelId: 'pab',
      babNo: 5,
      judul: 'Keteladanan Raja Ashoka & Warisan Sejarah Nusantara',
      ringkasan: 'Meneladani perubahan diri Raja Ashoka menjadi pemimpin cinta damai serta mengenal warisan budaya Buddhis di Indonesia (Candi Borobudur & Muara Takus).',
      ikon: 'mahkota',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Buddha Kelas VI Semester Genap & sejarah Nusantara.',
      halamanBuku: 'Bab 5 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pab-b5-s1',
          mapelId: 'pab',
          mapelNama: 'Pendidikan Agama Buddha & Budi Pekerti',
          babNo: 5,
          babJudul: 'Keteladanan Raja Ashoka & Warisan Sejarah Nusantara',
          subBabNo: 1,
          subBabJudul: 'Kepemimpinan Damai Raja Ashoka & Kelestarian Candi Nusantara',
          halamanBuku: 'Bab 5',
          sumberBuku: { ...BUKU_PAB, halaman: 'Bab 5 (Semester Genap)' },
          cp: ['Meneladani kepemimpinan yang welas asih dari Raja Ashoka dan menjaga peninggalan sejarah Buddhis di Indonesia.'],
          atp: [
            'Menceritakan perubahan sikap Raja Ashoka setelah Perang Kalinga menuju pemerintahan penuh welas asih.',
            'Menyebutkan peninggalan bersejarah Buddhis di Nusantara (Borobudur, Mendut, Pawon, Muara Takus, Sriwijaya).',
          ],
          pengantarSuara: 'Raja Ashoka terkenal karena berani bertobat dari perang dan berubah menjadi pelindung rakyat serta alam! Ayo kita teladani kisahnya!',
          pemantik: [
            'Peristiwa besar apakah yang menyadarkan Raja Ashoka untuk menghentikan peperangan?',
            'Candi Buddha terbesar di dunia yang ada di Jawa Tengah Indonesia bernama apa?',
          ],
          pengertian: {
            istilahUtama: 'Keteladanan Raja Ashoka',
            definisi: 'Kisah pemimpin besar India kuno (Dinasti Maurya) yang menyadari penderitaan akibat Perang Kalinga, lalu memerintah dengan prinsip Dhamma, keadilan, toleransi, serta mendirikan rumah sakit manusia dan hewan.',
            penekanan: 'Kesalahan masa lalu dapat diperbaiki melalui kesadaran diri dan tekad berbuat kebajikan bagi semua makhluk.',
          },
          artikel: {
            judul: 'Artikel SIBER: Dari Kegelapan Perang Menuju Cahaya Kedamaian dan Toleransi',
            isi: [
              'Setelah menyaksikan penderitaan luar biasa dalam Perang Kalinga, Raja Ashoka menyesal dan bertekad tidak lagi menaklukkan wilayah dengan kekerasan. Ia menuliskan pesan-pesan kedamaian pada pilar-pilar batu (Prasasti Ashoka) yang menganjurkan rakyat menghormati semua ajaran agama dan menyayangi hewan.',
              'Di Indonesia, semangat keluhuran seni dan spiritualitas masa lampau diwariskan melalui Candi Borobudur yang dibangun pada masa Dinasti Syailendra, serta pusat pendidikan terkenal pada masa Kerajaan Sriwijaya.',
            ],
            pesanInti: 'Pemimpin sejati melindungi yang lemah, menghargai perbedaan keyakinan, dan merawat kehidupan.',
          },
          contoh: [
            { konteks: 'Masyarakat', judul: 'Toleransi antarumat dalam prasasti kuno', uraian: 'Raja Ashoka memelopori penghormatan terhadap berbagai keyakinan yang hidup berdampingan.' },
            { konteks: 'Sekolah', judul: 'Mengakui kesalahan dan memperbaiki diri', uraian: 'Jika melakukan kekeliruan saat diskusi kelompok, siswa berani meminta maaf dan memperbaikinya.' },
            { konteks: 'Lingkungan', judul: 'Menanam pohon peneduh di jalan', uraian: 'Raja Ashoka membangun sumur dan menanam pohon peneduh di tepi jalan umum bagi musafir dan satwa.' },
          ],
          kosakata: [
            { istilah: 'Perang Kalinga', arti: 'Peperangan besar yang menjadi titik balik Raja Ashoka memilih jalan damai.', contohKalimat: 'Setelah Perang Kalinga, Raja Ashoka mengutamakan cinta kasih.' },
            { istilah: 'Pilar Ashoka', arti: 'Tugu batu berisi maklumat moral, perdamaian, dan toleransi yang didirikan Raja Ashoka.', contohKalimat: 'Maklumat pada Pilar Ashoka mengajarkan penghormatan kepada semua makhluk.' },
            { istilah: 'Candi Borobudur', arti: 'Monumen candi Buddha terbesar di dunia yang berada di Magelang, Jawa Tengah.', contohKalimat: 'Candi Borobudur diakui sebagai warisan budaya dunia oleh UNESCO.' },
            { istilah: 'Kerajaan Sriwijaya', arti: 'Kerajaan maritim besar di Sumatra yang menjadi pusat pembelajaran Dhamma di Asia Tenggara.', contohKalimat: 'Banyak pelajar dari mancanegara datang menuntut ilmu ke Sriwijaya.' },
            { istilah: 'Welas Asih', arti: 'Perasaan kasih sayang yang dalam disertai keinginan melindungi.', contohKalimat: 'Kepemimpinan berlandaskan welas asih membawa ketenteraman rakyat.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Jasa Raja Ashoka bagi Kemanusiaan dan Alam',
              paragraf: [
                'Di masa damainya, Raja Ashoka mendirikan balai pengobatan tidak hanya bagi manusia tetapi juga bagi hewan, menggali sumur umum di jalan raya, serta melarang pembantaian satwa tanpa alasan.',
              ],
            },
          ],
          tabel: {
            judul: 'Warisan Nilai Raja Ashoka & Peninggalan Buddhis Nusantara',
            kolom: ['Tokoh / Situs', 'Asal / Wilayah', 'Makna & Pelajaran Penting'],
            baris: [
              ['Raja Ashoka', 'India Kuno (Dinasti Maurya)', 'Mengubah pemerintahan perang menjadi pemerintahan cinta damai & toleransi'],
              ['Candi Borobudur', 'Magelang, Jawa Tengah', 'Puncak karya arsitektur dan relief ajaran kebajikan Dinasti Syailendra'],
              ['Kerajaan Sriwijaya', 'Palembang, Sumatra Selatan', 'Pusat ilmu pengetahuan dan persahabatan maritim internasional'],
            ],
          },
          hafalkan: [
            { judul: 'Titik Balik Raja Ashoka', isi: 'Berhenti berperang setelah melihat penderitaan besar dalam Perang Kalinga.' },
            { judul: 'Kebijakan Sosial Ashoka', isi: 'Membangun rumah sakit manusia & hewan, menanam pohon, dan menggali sumur umum.' },
            { judul: 'Nilai Pilar Ashoka', isi: 'Menghormati orang tua, berlaku adil, dan bertoleransi antarumat beragama.' },
            { judul: 'Candi Borobudur', isi: 'Terletak di Magelang, Jawa Tengah, dibangun pada era Dinasti Syailendra.' },
            { judul: 'Kerajaan Sriwijaya', isi: 'Pusat pembelajaran agama Buddha terkenal pada abad ke-7 hingga ke-11 di Nusantara.' },
          ],
          latihanBerpikir: [
            'Pelajaran apa yang bisa kita teladani dari keberanian Raja Ashoka mengakui kesalahannya?',
            'Bagaimana cara melestarikan Candi Borobudur dan situs sejarah di Indonesia saat berkunjung?',
          ],
          tahukahKamu: 'Relief dinding di Candi Borobudur terdiri atas ribuan panel batu yang mengisahkan ajaran moral dan kehidupan masyarakat Nusantara kuno secara berurutan.',
          persiapanSMP: 'Kisah Sriwijaya, Dinasti Syailendra, dan jaringan persahabatan Asia kuno akan dibahas lebih mendalam dalam pelajaran Sejarah di SMP.',
          rangkuman: [
            'Raja Ashoka adalah teladan pemimpin yang berubah menuju kasih sayang, toleransi, dan kepedulian alam.',
            'Indonesia memiliki warisan agung masa klasik seperti Candi Borobudur dan Kerajaan Sriwijaya yang wajib dijaga bersama.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.energiTerbarukan,
              caption: 'Ilustrasi kehidupan harmonis masyarakat modern yang meneladani semangat menjaga alam dan perdamaian. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Ilustrasi lingkungan asri dan masyarakat harmonis',
              prompt: 'Flat vector clean green environment and harmony',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Peristiwa yang menyadarkan Raja Ashoka untuk menghentikan peperangan dan memilih jalan cinta kasih adalah ....',
              benar: 'Perang Kalinga',
              salah: ['Perang Diponegoro', 'Perjanjian Giyanti', 'Peristiwa Rengasdengklok'],
              pembahasan: 'Besarnya penderitaan korban Perang Kalinga menyentuh hati nurani Raja Ashoka untuk bertobat.',
              level: 'mudah',
            },
            {
              soal: 'Candi Buddha terbesar di dunia yang dibangun pada masa Dinasti Syailendra terletak di ....',
              benar: 'Magelang, Jawa Tengah',
              salah: ['Porong, Sidoarjo', 'Bandung, Jawa Barat', 'Denpasar, Bali'],
              pembahasan: 'Candi Borobudur berdiri megah di Kabupaten Magelang, Jawa Tengah.',
              level: 'mudah',
            },
            {
              soal: 'Berikut ini adalah kebijakan kemanusiaan terkenal yang dilakukan Raja Ashoka setelah memilih jalan damai, yaitu ....',
              benar: 'Menyediakan balai pengobatan bagi manusia dan hewan serta menanam pohon peneduh jalan',
              salah: ['Menutup semua sekolah rakyat', 'Melarang warga melakukan ibadah', 'Memperluas wilayah dengan senjata baru'],
              pembahasan: 'Raja Ashoka memajukan kesejahteraan rakyat, satwa, dan kelestarian lingkungan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
