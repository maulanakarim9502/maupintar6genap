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
          teksBacaan: {
            judul: 'Hadiah Selamat dari Dita saat Lomba Cerdas Cermat',
            isi: [
              'Dita dan Raka sama-sama berlatih keras selama berminggu-minggu untuk mengikuti lomba cerdas cermat tingkat kecamatan di Sidoarjo. Mereka sering belajar bersama di perpustakaan sekolah dan saling menguji pemahaman materi.',
              'Pada hari perlombaan, suasana babak final berlangsung menegangkan hingga pertanyaan terakhir. Saat dewan juri mengumumkan perolehan nilai akhir, Raka berhasil meraih juara pertama, sedangkan Dita memperoleh juara kedua dengan selisih poin yang tipis.',
              'Alih-alih merasa murung, kecewa, atau iri hati, Dita langsung tersenyum tulus, menjabat tangan Raka, dan mengucapkan selamat atas keberhasilan sahabatnya (Mudita). Ia ikut merasa bahagia melihat usaha keras Raka membuahkan hasil terbaik.',
              'Sepulang acara, ketika melihat seorang adik kelas terjatuh di koridor karena terburu-buru, Dita juga sigap menolong membawakan tasnya dan memastikan ia baik-baik saja dengan penuh belas kasih (Karuna). Perilaku Dita menjadi teladan indah bagi teman-teman sekolahnya.',
            ],
            sumber: 'Adaptasi Materi PA Buddha Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Hafal Cepat 4 Brahmavihara & Pancasila Buddhis',
            isi: [
              'Hafalkan 4 sifat Brahmavihara (M-K-M-U): Metta = cinta kasih universal (berharap semua bahagia); Karuna = belas kasih (menolong yang susah); Mudita = ikut senang atas sukses orang lain (obat iri hati); Upekkha = keseimbangan batin (tenang & adil).',
              'Imbangi batin luhur dengan 5 sila Pancasila Buddhis: tidak membunuh/menyakiti makhluk hidup, tidak mencuri, tidak berbuat asusila, tidak berbohong/fitnah, dan tidak mengonsumsi zat memabukkan.',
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
              soal: 'Berdasarkan cerita "Hadiah Selamat dari Dita", sikap Dita yang tulus memberi selamat kepada Raka meski mendapat juara kedua mencerminkan sifat Brahmavihara yaitu ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Sikap Terpuji Dita',
                paragraf: [
                  'Meskipun meraih juara kedua, Dita langsung tersenyum tulus dan memberi selamat kepada Raka sang juara pertama tanpa rasa iri sedikit pun.',
                ],
              },
              benar: 'Mudita (turut berbahagia atas keberhasilan orang lain)',
              salah: ['Iri hati dan dengki', 'Kesombongan batin', 'Kemarahan terpendam'],
              pembahasan: 'Mudita berarti perasaan simpati dan ikut bahagia atas prestasi serta kebahagiaan makhluk lain.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel Brahmavihara di atas! Jika seorang siswa tetap tenang, adil, dan tidak panik saat menerima hasil ujian, ia sedang melatih sifat ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Empat Sifat Brahmavihara',
                kolom: ['Istilah Pali', 'Arti', 'Contoh Sikap Siswa'],
                baris: [
                  ['Metta', 'Cinta kasih universal', 'Berharap semua makhluk bahagia'],
                  ['Karuna', 'Belas kasih', 'Menjenguk teman sakit & menolong'],
                  ['Mudita', 'Turut berbahagia', 'Memberi selamat pada teman juara'],
                  ['Upekkha', 'Keseimbangan batin / adil', 'Tetap tenang & objektif saat ujian'],
                ],
              },
              benar: 'Upekkha',
              salah: ['Metta', 'Karuna', 'Mudita'],
              pembahasan: 'Upekkha adalah keseimbangan batin sehingga tetap tenang, adil, dan tidak mudah goyah.',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi anak-anak Indonesia hidup rukun di atas! Sila dalam Pancasila Buddhis yang dijaga oleh siswa ketika mengembalikan uang kembalian jajan yang berlebih kepada ibu kantin adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Cinta Kasih dan Kejujuran di Sekolah',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Kejujuran dan kepedulian memperkuat persaudaraan di sekolah.',
              },
              benar: 'Tidak mengambil barang yang tidak diberikan (sila kedua / kejujuran)',
              salah: ['Menolak berteman dengan siswa kelas lain', 'Berlari kencang di lorong kelas', 'Memboroskan makanan di kantin'],
              pembahasan: 'Mengembalikan barang yang bukan haknya menjaga kemurnian sila kedua Pancasila Buddhis.',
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
          teksBacaan: {
            judul: 'Titik Balik Raja Ashoka Usai Perang Kalinga',
            isi: [
              'Pada mulanya, Raja Ashoka dari Dinasti Maurya dikenal luas sebagai pemimpin dan penakluk yang gagah berani namun sangat keras. Banyak wilayah berhasil dikuasainya melalui pertempuran besar yang menelan banyak korban.',
              'Namun setelah menyaksikan langsung ribuan korban luka dan penderitaan rakyat akibat Perang Kalinga, hatinya terguncang hebat dan ia menyesal sedalam-dalamnya. Ia menyadari bahwa kemenangan yang dibangun di atas kesedihan rakyat bukanlah kejayaan sejati.',
              'Sejak titik balik tersebut, Raja Ashoka berikrar meninggalkan perang bersenjata dan memilih memerintah berdasarkan kasih sayang serta kebijaksanaan (Dhamma). Perubahan sikapnya membawa kedamaian bagi seluruh rakyat di kerajaannya.',
              'Untuk mewujudkan tekadnya, beliau mendirikan rumah sakit untuk manusia maupun hewan, menanam pohon peneduh di tepi jalan, menggali sumur umum bagi musafir, serta memahatkan pesan toleransi dan kerukunan antarumat beragama di Pilar Ashoka yang dikenang sepanjang sejarah.',
            ],
            sumber: 'Adaptasi Buku PA Buddha Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Kebijakan Damai Raja Ashoka & Warisan Nusantara',
            isi: [
              'Poin wajib ingat Raja Ashoka: 1) Titik balik = Perang Kalinga; 2) Media maklumat = Pilar Batu Ashoka (isi: toleransi antaragama, sayang hewan, bakti orang tua); 3) Karya sosial = balai pengobatan manusia & satwa, sumur umum, pohon peneduh.',
              'Di Indonesia, warisan peradaban klasik Buddhis yang mendunia antara lain Candi Borobudur di Magelang (Dinasti Syailendra) serta Kerajaan maritim Sriwijaya di Palembang sebagai pusat ilmu pengetahuan.',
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
              soal: 'Berdasarkan teks bacaan di atas, peristiwa sejarah yang menyadarkan Raja Ashoka untuk menghentikan peperangan dan memilih jalan cinta kasih adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Titik Balik Raja Ashoka',
                paragraf: [
                  'Setelah menyaksikan penderitaan luar biasa para korban akibat Perang Kalinga, Raja Ashoka menyesal dan bertekad memerintah dengan kasih sayang serta toleransi.',
                ],
              },
              benar: 'Perang Kalinga',
              salah: ['Perang Diponegoro', 'Peristiwa Rengasdengklok', 'Perjanjian Giyanti'],
              pembahasan: 'Tragedi kemanusiaan pada Perang Kalinga menyentuh hati Raja Ashoka sehingga beralih menuju pemerintahan damai.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel di atas! Peninggalan sejarah berupa pusat ilmu pengetahuan dan persahabatan maritim abad ke-7 hingga ke-11 di Palembang, Sumatra Selatan adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Warisan Raja Ashoka dan Sejarah Nusantara',
                kolom: ['Tokoh / Situs', 'Wilayah', 'Pelajaran Penting'],
                baris: [
                  ['Raja Ashoka', 'India Kuno', 'Mengubah pemerintahan perang menjadi cinta damai'],
                  ['Candi Borobudur', 'Magelang, Jawa Tengah', 'Karya arsitektur & relief ajaran kebajikan'],
                  ['Kerajaan Sriwijaya', 'Palembang, Sumsel', 'Pusat ilmu pengetahuan & maritim internasional'],
                ],
              },
              benar: 'Kerajaan Sriwijaya',
              salah: ['Kerajaan Kutai', 'Kerajaan Tarumanegara', 'Kesultanan Cirebon'],
              pembahasan: 'Pada tabel tertulis jelas Kerajaan Sriwijaya di Palembang merupakan pusat pendidikan Dhamma dan maritim Nusantara.',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi lingkungan hijau dan damai di atas! Kebijakan Raja Ashoka yang sangat peduli pada kelestarian alam dan kesejahteraan makhluk hidup adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Kepedulian Sosial dan Alam',
                gambarFile: GENERATED_IMAGES.energiTerbarukan,
                keterangan: 'Pemimpin bijaksana merawat kelestarian alam dan kesejahteraan semua makhluk.',
              },
              benar: 'Menanam pohon peneduh jalan, menggali sumur umum, dan membangun balai pengobatan hewan',
              salah: ['Membuka perburuan satwa secara bebas di hutan', 'Menutup seluruh taman dan sumur desa', 'Mewajibkan rakyat bekerja tanpa waktu istirahat'],
              pembahasan: 'Raja Ashoka terkenal menanam pohon, membangun sumur, dan menyediakan pengobatan bagi manusia serta hewan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
