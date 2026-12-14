import { GENERATED_IMAGES } from '../../config/appConfig';
import type { MapelData, SumberMeta } from '../../types/curriculum';
import { buildSubBab } from '../builder';

const BUKU_PAKH: SumberMeta = {
  jenis: 'buku',
  judul: 'Pendidikan Agama Konghucu dan Budi Pekerti untuk SD Kelas VI',
  penulis: 'Tim Pusat Perbukuan Kemendikbudristek',
  penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
  tahun: 2022,
  halaman: 'Bab 4–5 (Semester Genap)',
  url: 'https://buku.kemdikbud.go.id',
};

export const MAPEL_PA_KONGHUCU: MapelData = {
  id: 'pakh',
  nama: 'Pendidikan Agama Konghucu & Budi Pekerti',
  singkatan: 'PA Konghucu',
  kategori: 'agama',
  jenisSekolah: 'SD Negeri / SD Swasta · Konghucu',
  agama: 'Konghucu',
  warnaBlok: '#991b1b',
  warnaAksen: '#ef4444',
  ikon: 'bintang',
  deskripsi: 'Sesuai buku SIBI PA Konghucu Kelas VI Semester Genap: Delapan Kebajikan (Ba De), Bakti kepada orang tua (Xiao), serta hari raya syukur dan kerukunan.',
  bukuUtama: BUKU_PAKH,
  cpUtama: 'Memahami dan membiasakan Delapan Kebajikan (Ba De) dan Lima Sifat Mulia (Wu Chang), melaksanakan bakti kepada orang tua (Xiao), serta memahami makna hari raya agama Konghucu.',
  bab: [
    {
      id: 'pakh-b4',
      mapelId: 'pakh',
      babNo: 4,
      judul: 'Delapan Kebajikan (Ba De) & Bakti kepada Orang Tua (Xiao)',
      ringkasan: 'Memahami nilai luhur Ba De (Xiao, Ti, Zhong, Xin, Li, Yi, Lian, Chi) dan penerapannya sebagai siswa berbakti dan jujur.',
      ikon: 'bintang',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Konghucu Kelas VI Kemendikbudristek & CP Fase C.',
      halamanBuku: 'Bab 4 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pakh-b4-s1',
          mapelId: 'pakh',
          mapelNama: 'Pendidikan Agama Konghucu & Budi Pekerti',
          babNo: 4,
          babJudul: 'Delapan Kebajikan (Ba De) & Bakti kepada Orang Tua (Xiao)',
          subBabNo: 1,
          subBabJudul: 'Mengamalkan Ba De dan Lima Kebajikan (Wu Chang) Sehari-hari',
          halamanBuku: 'Bab 4',
          sumberBuku: { ...BUKU_PAKH, halaman: 'Bab 4 (Semester Genap)' },
          cp: ['Menjelaskan makna Ba De dan Wu Chang serta mempraktikkan sikap bakti, jujur, dan sopan santun.'],
          atp: [
            'Menyebutkan nilai-nilai dalam Delapan Kebajikan (Ba De), khususnya Xiao (bakti) dan Xin (dapat dipercaya).',
            'Menunjukkan sikap Junzi (pribadi berbudi luhur) di keluarga dan sekolah.',
          ],
          pengantarSuara: 'Wei De Dong Tian! Mari kita pelajari Delapan Kebajikan dan teladan bakti kepada orang tua agar menjadi anak berbudi luhur!',
          pemantik: [
            'Mengapa bakti kepada ayah dan ibu (Xiao) disebut sebagai pokok dari segala kebajikan?',
            'Bagaimana cara membuktikan bahwa kita memiliki sifat dapat dipercaya (Xin) di kelas?',
          ],
          pengertian: {
            istilahUtama: 'Delapan Kebajikan (Ba De)',
            definisi: 'Delapan pedoman perilaku luhur dalam ajaran Konghucu, yaitu Xiao (bakti), Ti (rendah hati/persaudaraan), Zhong (setia), Xin (dapat dipercaya), Li (susila/sopan), Yi (kebenaran/keadilan), Lian (suci hati/tidak serakah), dan Chi (tahu malu berbuat salah).',
            penekanan: 'Hanya kebajikan yang berkenan di hadirat Tian (Tuhan Yang Maha Esa) — Wei De Dong Tian.',
          },
          teksBacaan: {
            judul: 'Amanah Buku Kelas dan Bakti Budi di Rumah',
            isi: [
              'Sepulang sekolah, Budi selalu membiasakan diri merapikan sepatu di rak depan, menyapa ayah dan ibu dengan sopan, lalu membantu mengelap meja makan sebelum beristirahat (Xiao). Ia tahu bahwa berbakti kepada orang tua merupakan pangkal dari segala kebajikan dalam kehidupan.',
              'Tidak hanya di rumah, sikap terpuji itu juga ia tunjukkan saat bergaul di lingkungan sekolah. Keesokan harinya, wali kelas menitipkan amplop surat edaran lomba antar-SD kepada Budi untuk diserahkan langsung kepada wali kelas lain.',
              'Budi segera mengantarkan surat tersebut dalam keadaan tersegel rapi tanpa membuka ataupun menunda-nunda tugasnya. Saat mengerjakan latihan soal di kelas, guru juga mengingatkan seluruh siswa agar bekerja secara mandiri tanpa menyontek pekerjaan teman.',
              'Budi menjaga amanah tersebut dengan jujur dan penuh tanggung jawab (Xin), serta menjauhi perbuatan tercela karena memiliki rasa malu apabila berbuat salah (Chi). Sikapnya membuat guru dan teman-teman semakin menaruh kepercayaan kepadanya.',
            ],
            sumber: 'Adaptasi Materi PA Konghucu Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Delapan Kebajikan (Ba De) & Ciri Pribadi Junzi',
            isi: [
              'Delapan Kebajikan (Ba De): Xiao (bakti pada orang tua), Ti (rukun persaudaraan), Zhong (setia), Xin (dapat dipercaya/jujur), Li (susila/sopan), Yi (kebenaran/adil), Lian (suci hati), dan Chi (tahu malu berbuat salah).',
              'Tambahkan 5 sifat kekal (Wu Chang): Ren (kasih), Yi (benar/adil), Li (sopan), Zhi (bijaksana), Xin (dapat dipercaya). Semboyan pengingat: "Wei De Dong Tian" (hanya kebajikan yang berkenan kepada Tuhan Yang Maha Esa).',
            ],
            pesanInti: 'Bakti di rumah, jujur di sekolah, dan sopan di masyarakat adalah ciri pelajar berbudi luhur.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Berpamitan santun kepada orang tua (Xiao)', uraian: 'Mengucapkan salam saat berangkat dan pulang sekolah serta merawat orang tua yang sedang sakit.' },
            { konteks: 'Sekolah', judul: 'Menjaga ucapan yang dapat dipercaya (Xin)', uraian: 'Menepati janji dalam tugas kelompok dan mengerjakan ujian dengan jujur.' },
            { konteks: 'Masyarakat', judul: 'Sopan santun dan hidup rukun (Li & Ti)', uraian: 'Menyapa tetangga yang lebih tua dengan hormat dan menjaga ketertiban umum di Sidoarjo.' },
          ],
          kosakata: [
            { istilah: 'Xiao', arti: 'Berbakti dan menghormati orang tua serta leluhur.', contohKalimat: 'Merawat orang tua dengan kasih sayang adalah wujud Xiao.' },
            { istilah: 'Xin', arti: 'Dapat dipercaya, jujur, dan menepati janji.', contohKalimat: 'Siswa yang memiliki sifat Xin disukai teman dan dipercaya guru.' },
            { istilah: 'Li', arti: 'Kesusilaan, tata krama, dan sopan santun.', contohKalimat: 'Berbicara lembut kepada orang yang lebih tua mencerminkan Li.' },
            { istilah: 'Yi', arti: 'Kebenaran dan rasa keadilan dalam bertindak.', contohKalimat: 'Membela teman yang tidak bersalah menunjukkan keberanian dalam Yi.' },
            { istilah: 'Junzi', arti: 'Orang yang beriman teguh, berilmu, dan berbudi pekerti luhur.', contohKalimat: 'Belajar rajin sambil memperbaiki akhlak melatih kita menjadi pribadi Junzi.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Mengenal Lima Sifat Mulia (Wu Chang)',
              paragraf: [
                'Selain Ba De, dikenal juga Wu Chang (Lima Sifat Kekal/Mulia): Ren (cinta kasih), Yi (kebenaran/keadilan), Li (kesusilaan), Zhi (kebijaksanaan), dan Xin (dapat dipercaya). Kelima sifat ini berpadu menjadi pedoman akhlak sehari-hari.',
              ],
            },
          ],
          tabel: {
            judul: 'Nilai Kebajikan Ba De dalam Kehidupan Siswa',
            kolom: ['Nilai Kebajikan', 'Arti Singkat', 'Contoh Penerapan Siswa Kelas 6'],
            baris: [
              ['Xiao (Bakti)', 'Hormat dan kasih kepada orang tua', 'Membantu pekerjaan rumah, mendengarkan nasihat ayah-ibu'],
              ['Ti (Persaudaraan)', 'Rukun dengan saudara dan teman', 'Saling membantu antara kakak dan adik di rumah'],
              ['Xin (Dapat Dipercaya)', 'Jujur dan menepati janji', 'Tidak berbohong dan tidak menyontek saat ujian'],
              ['Lian & Chi', 'Suci hati dan tahu malu berbuat buruk', 'Tidak mengambil barang milik orang lain'],
            ],
          },
          hafalkan: [
            { judul: 'Delapan Kebajikan (Ba De)', isi: 'Xiao, Ti, Zhong, Xin, Li, Yi, Lian, Chi.' },
            { judul: 'Makna Xiao', isi: 'Berbakti dan memuliakan orang tua dengan tulus.' },
            { judul: 'Makna Wei De Dong Tian', isi: 'Hanya kebajikan yang berkenan dan menggerakkan Tian (Tuhan Yang Maha Esa).' },
            { judul: 'Lima Kebajikan (Wu Chang)', isi: 'Ren (kasih), Yi (kebenaran), Li (susila), Zhi (bijaksana), Xin (dapat dipercaya).' },
            { judul: 'Arti Junzi', isi: 'Insan berbudi pekerti luhur yang selalu membina diri.' },
          ],
          latihanBerpikir: [
            'Mengapa kejujuran (Xin) dan rasa malu berbuat salah (Chi) sangat penting bagi seorang pelajar?',
            'Tuliskan dua contoh perbuatan bakti (Xiao) yang kamu lakukan minggu ini kepada orang tuamu!',
          ],
          tahukahKamu: 'Salam umat Konghucu "Wei De Dong Tian" dijawab "Xian You Yi De" (Sungguh, milikilah satu kebajikan), yang saling mengingatkan untuk selalu berbuat baik.',
          persiapanSMP: 'Pembiasaan jujur, sopan, dan menghargai orang tua akan membuatmu mudah beradaptasi dan dipercaya di lingkungan SMP.',
          rangkuman: [
            'Ba De (8 Kebajikan) dan Wu Chang (5 Sifat Mulia) menuntun umat Konghucu menjadi pribadi Junzi.',
            'Bakti kepada orang tua (Xiao) dan kejujuran (Xin) merupakan dasar perilaku pelajar yang baik.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.gotongRoyong,
              caption: 'Ilustrasi kerukunan dan sopan santun siswa dalam kehidupan sehari-hari. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Siswa hidup rukun dan sopan santun',
              prompt: 'Flat vector Indonesian students helping community politely',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan cerita Budi di atas, sikap Budi yang langsung menyapa sopan dan membantu orang tua sepulang sekolah merupakan wujud pengamalan kebajikan ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Bakti Budi di Rumah',
                paragraf: [
                  'Sepulang sekolah, Budi merapikan sepatunya, menyapa ayah dan ibu dengan hormat, lalu membantu membersihkan meja makan sebelum beristirahat.',
                ],
              },
              benar: 'Xiao (berbakti dan menghormati orang tua)',
              salah: ['Chi (tahu malu)', 'Egois (mementingkan diri)', 'Malas membantu'],
              pembahasan: 'Xiao adalah fondasi utama Delapan Kebajikan berupa bakti dan kasih hormat kepada orang tua.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel Ba De di atas! Kebajikan yang mencegah seorang siswa menyontek atau mengambil barang milik teman di kelas karena suci hati dan tahu malu berbuat buruk adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Nilai Kebajikan Ba De',
                kolom: ['Nilai', 'Arti Singkat', 'Contoh Penerapan'],
                baris: [
                  ['Xiao', 'Bakti pada orang tua', 'Membantu pekerjaan rumah'],
                  ['Ti', 'Rukun persaudaraan', 'Menolong adik atau kakak'],
                  ['Xin', 'Dapat dipercaya / jujur', 'Menepati janji & berkata jujur'],
                  ['Lian & Chi', 'Suci hati & tahu malu', 'Tidak mengambil barang orang lain'],
                ],
              },
              benar: 'Lian & Chi',
              salah: ['Xiao', 'Ti', 'Yinli'],
              pembahasan: 'Sesuai tabel, Lian berarti suci hati (tidak serakah) dan Chi berarti tahu malu berbuat salah.',
              level: 'sedang',
            },
            {
              soal: 'Amati ilustrasi kerukunan dan sopan santun anak Indonesia di atas! Semboyan keimanan umat Konghucu yang berarti "Hanya kebajikan yang berkenan kepada Tian" adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Sopan Santun Pribadi Junzi',
                gambarFile: GENERATED_IMAGES.gotongRoyong,
                keterangan: 'Pembinaan diri menjadi pribadi berbudi luhur (Junzi) dimulai dari rumah dan sekolah.',
              },
              benar: 'Wei De Dong Tian',
              salah: ['Tri Hita Karana', 'Moh Limo', 'Catur Piwulang'],
              pembahasan: 'Wei De Dong Tian mengingatkan umat Konghucu bahwa hanya kebajikan yang menggerakkan Tian (Tuhan YME).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'pakh-b5',
      mapelId: 'pakh',
      babNo: 5,
      judul: 'Hari Raya Syukur & Tradisi Sembahyang kepada Tian',
      ringkasan: 'Mengenal makna perayaan Tahun Baru Imlek, Cap Go Meh, dan Qingming sebagai wujud syukur kepada Tian serta bakti kepada leluhur.',
      ikon: 'lampu',
      verifikasi: true,
      catatanVerifikasi: 'Selaras dengan buku SIBI PA Konghucu Kelas VI Bab 5 Semester Genap.',
      halamanBuku: 'Bab 5 (Semester Genap)',
      subBab: [
        buildSubBab({
          id: 'pakh-b5-s1',
          mapelId: 'pakh',
          mapelNama: 'Pendidikan Agama Konghucu & Budi Pekerti',
          babNo: 5,
          babJudul: 'Hari Raya Syukur & Tradisi Sembahyang kepada Tian',
          subBabNo: 1,
          subBabJudul: 'Makna Tahun Baru Imlek, Cap Go Meh, dan Qingming (Cengbeng)',
          halamanBuku: 'Bab 5',
          sumberBuku: { ...BUKU_PAKH, halaman: 'Bab 5 (Semester Genap)' },
          cp: ['Memahami makna ibadah dan hari-hari besar agama Konghucu sebagai ungkapan syukur kepada Tian dan penghormatan leluhur.'],
          atp: [
            'Menjelaskan makna perayaan Tahun Baru Imlek (Xin Nian) dan Cap Go Meh (Yuan Xiao).',
            'Menjelaskan tujuan peringatan Qingming (Cengbeng) sebagai wujud bakti mengenang jasa leluhur.',
          ],
          pengantarSuara: 'Banyak hari raya Konghucu jatuh di semester genap! Yuk kenali makna syukur Tahun Baru Imlek, Cap Go Meh, dan tradisi Qingming!',
          pemantik: [
            'Apa makna sejati dari perayaan Tahun Baru Imlek dan saling berbagi ucapan damai?',
            'Mengapa keluarga berziarah dan membersihkan makam leluhur saat Hari Qingming?',
          ],
          pengertian: {
            istilahUtama: 'Hari Raya Keagamaan Konghucu',
            definisi: 'Perayaan keagamaan berdasarkan penanggalan Yinli (Imlek) dan Yangli yang bertujuan memanjatkan syukur kepada Tian (Tuhan Yang Maha Esa), mempererat kasih keluarga, serta mengenang budi baik leluhur.',
            penekanan: 'Hari raya bukan sekadar pesta atau lampion, melainkan pembaruan tekad untuk berbuat lebih bijak dan rukun.',
          },
          teksBacaan: {
            judul: 'Tradisi Malam Kekeluargaan Imlek dan Bakti Qingming',
            isi: [
              'Menjelang Tahun Baru Imlek yang jatuh pada tanggal 1 bulan 1 penanggalan Yinli, keluarga besar Lina berkumpul untuk makan malam bersama di rumah kakek. Suasana terasa hangat karena setiap anggota keluarga saling menyapa dengan ramah dan menjaga kerukunan.',
              'Pada malam kekeluargaan itu, mereka memanjatkan rasa syukur kepada Tian serta saling memaafkan segala kekhilafan demi menyongsong tahun baru yang lebih baik. Lima belas hari kemudian, tepat pada malam bulan purnama pertama, dirayakan Cap Go Meh sebagai penutup rangkaian perayaan Imlek.',
              'Selain tradisi awal tahun tersebut, keluarga Lina juga selalu menantikan datangnya bulan keempat Masehi. Memasuki awal bulan April, seluruh anggota keluarga kembali berkumpul untuk menunjukkan bakti dalam peringatan Qingming atau Cengbeng.',
              'Dalam tradisi Qingming tersebut, mereka berziarah membersihkan makam kakek-nenek dan mendoakan leluhur dengan khidmat. Kegiatan itu menjadi pengingat penting bagi generasi muda agar senantiasa menghormati serta tidak melupakan jasa orang tua dan para pendahulu.',
            ],
            sumber: 'Adaptasi Materi PA Konghucu Kelas VI Kemendikbudristek',
          },
          artikel: {
            judul: 'Ringkasan Pintar: Hari Raya Konghucu Semester Genap & Tempat Ibadahnya',
            isi: [
              'Tiga peringatan penting Semester Genap: 1) Tahun Baru Imlek (1 bulan 1 Yinli = syukur kepada Tian & kebersamaan keluarga); 2) Cap Go Meh (15 bulan 1 Yinli = purnama pertama penutup Imlek & berbagi); 3) Qingming/Cengbeng (awal April = ziarah membersihkan makam & mengenang leluhur).',
              'Tempat ibadah umat Konghucu disebut Lithang (atau Kelenteng) dan kalender tradisional peredaran Bulan disebut Yinli.',
            ],
            pesanInti: 'Perayaan keagamaan mengajarkan rasa syukur, kebersamaan keluarga, dan penghormatan kepada leluhur.',
          },
          contoh: [
            { konteks: 'Rumah', judul: 'Makan malam keluarga menjelang Imlek', uraian: 'Keluarga berkumpul, saling memaafkan, dan bersyukur sebelum memulai tahun yang baru.' },
            { konteks: 'Sidoarjo / Porong', judul: 'Silaturahmi dan berbagi antarwarga', uraian: 'Mengantarkan kue atau ucapan selamat kepada tetangga sehingga suasana kampung terasa hangat dan rukun.' },
            { konteks: 'Masyarakat', judul: 'Ziarah bersih makam saat Qingming', uraian: 'Membersihkan rumput liar dan mendoakan leluhur dengan penuh hormat pada awal April.' },
          ],
          kosakata: [
            { istilah: 'Tahun Baru Imlek', arti: 'Hari pertama bulan ke-1 penanggalan Yinli sebagai ungkapan syukur kepada Tian dan awal pembaruan diri.', contohKalimat: 'Saat Tahun Baru Imlek kita memohon bimbingan agar lebih baik sepanjang tahun.' },
            { istilah: 'Cap Go Meh', arti: 'Perayaan hari ke-15 setelah Tahun Baru Imlek (malam bulan purnama pertama).', contohKalimat: 'Cap Go Meh dirayakan dengan doa harapan baik dan berbagi sesama.' },
            { istilah: 'Qingming (Cengbeng)', arti: 'Hari peringatan bakti untuk membersihkan makam dan mengenang jasa leluhur.', contohKalimat: 'Pada hari Qingming, keluarga berziarah bersama dengan tertib.' },
            { istilah: 'Lithang', arti: 'Tempat ibadah atau kebaktian umat Konghucu.', contohKalimat: 'Umat berkumpul di Lithang untuk sembahyang bersama dan belajar firman.' },
            { istilah: 'Yinli', arti: 'Kalender atau penanggalan tradisional berdasarkan peredaran Bulan.', contohKalimat: 'Tanggal perayaan Imlek dan Cap Go Meh dihitung memakai kalender Yinli.' },
          ],
          penjelasan: [
            {
              subjudul: '1. Makna Penghormatan Leluhur dalam Agama Konghucu',
              paragraf: [
                'Dalam ajaran Konghucu, menghormati orang tua tidak berhenti setelah mereka tiada. Ziarah pada hari Qingming adalah cara agar generasi muda tidak melupakan asal-usul serta perjuangan orang tua dan kakek-neneknya.',
              ],
            },
          ],
          tabel: {
            judul: 'Hari Raya Penting Konghucu di Semester Genap',
            kolom: ['Nama Peringatan', 'Waktu Perkiraan', 'Makna Utama'],
            baris: [
              ['Tahun Baru Imlek', 'Tanggal 1 bulan 1 Yinli (Jan–Feb)', 'Syukur kepada Tian atas tahun baru dan kebersamaan keluarga'],
              ['Cap Go Meh (Yuan Xiao)', 'Tanggal 15 bulan 1 Yinli', 'Purnama pertama penutup rangkaian Imlek, doa kedamaian bersama'],
              ['Qingming (Cengbeng)', 'Awal April (4 atau 5 April)', 'Bakti membersihkan makam dan mengenang budi baik leluhur'],
            ],
          },
          hafalkan: [
            { judul: 'Tempat Ibadah Konghucu', isi: 'Lithang atau Kelenteng tempat kebaktian umat.' },
            { judul: 'Makna Tahun Baru Imlek', isi: 'Mengucap syukur kepada Tian dan memperbarui tekad berbuat kebajikan.' },
            { judul: 'Arti Cap Go Meh', isi: 'Malam ke-15 (purnama pertama) setelah Tahun Baru Imlek.' },
            { judul: 'Makna Qingming', isi: 'Hari bakti mengenang jasa leluhur dan membersihkan makam keluarga.' },
            { judul: 'Makna Silaturahmi Hari Raya', isi: 'Mempererat kasih keluarga dan kerukunan antarwarga masyarakat.' },
          ],
          latihanBerpikir: [
            'Mengapa tradisi ziarah dan membersihkan makam di Indonesia (baik Qingming maupun tradisi daerah lainnya) memiliki nilai moral yang sama tentang rasa hormat kepada orang tua?',
            'Bagaimana sikap toleransi kita saat menyaksikan perayaan hari besar keagamaan di daerah kita?',
          ],
          tahukahKamu: 'Di Kabupaten Sidoarjo, perayaan hari besar lintas agama sering dihadiri tetangga sekitar sebagai bentuk persaudaraan dan kerukunan warga Kota Delta!',
          persiapanSMP: 'Memahami makna keragaman hari raya keagamaan di Indonesia memperkaya wawasan kebangsaanmu di pelajaran PPKn dan Agama di SMP.',
          rangkuman: [
            'Tahun Baru Imlek, Cap Go Meh, dan Qingming jatuh pada Semester Genap dengan nilai syukur kepada Tian dan bakti keluarga.',
            'Umat Konghucu beribadah di Lithang serta terus memupuk persaudaraan di tengah masyarakat.',
          ],
          gambar: [
            {
              file: GENERATED_IMAGES.tambakSidoarjo,
              caption: 'Ilustrasi kehidupan masyarakat Sidoarjo yang rukun dan saling menghormati keragaman tradisi. Ilustrasi dibuat dengan AI (Gemini Nano Banana).',
              alt: 'Kehidupan harmonis masyarakat Sidoarjo',
              prompt: 'Flat vector Sidoarjo harmony community',
              model: 'Gemini Nano Banana (generate_image)',
              dibuatAI: true,
              statusCek: 'ok',
            },
          ],
          pilganKhusus: [
            {
              soal: 'Berdasarkan teks bacaan tentang keluarga Lina di atas, tujuan tradisi Qingming (Cengbeng) yang dilaksanakan setiap awal April adalah ....',
              stimulus: {
                jenis: 'teks',
                judul: 'Tradisi Bakti Qingming',
                paragraf: [
                  'Pada awal April, keluarga Lina berziarah membersihkan makam kakek-nenek dan mendoakan leluhur agar selalu mengingat jasa para pendahulu.',
                ],
              },
              benar: 'Berbakti mengenang jasa leluhur sambil membersihkan makam keluarga dengan hormat',
              salah: ['Merayakan pergantian tahun baru pada bulan Januari', 'Menghabiskan waktu libur tanpa berdoa', 'Melupakan sejarah keluarga besar'],
              pembahasan: 'Qingming (Cengbeng) merupakan wujud bakti (Xiao) untuk membersihkan makam dan mengenang jasa leluhur.',
              level: 'mudah',
            },
            {
              soal: 'Perhatikan tabel hari raya di atas! Perayaan yang jatuh tepat pada tanggal 15 bulan 1 kalender Yinli saat bulan purnama pertama sebagai penutup rangkaian Imlek adalah ....',
              stimulus: {
                jenis: 'tabel',
                judul: 'Hari Raya Konghucu Semester Genap',
                kolom: ['Nama Peringatan', 'Waktu', 'Makna Utama'],
                baris: [
                  ['Tahun Baru Imlek', '1 bulan 1 Yinli', 'Syukur kepada Tian & kebersamaan keluarga'],
                  ['Cap Go Meh (Yuan Xiao)', '15 bulan 1 Yinli', 'Purnama pertama & doa kedamaian bersama'],
                  ['Qingming (Cengbeng)', 'Awal April', 'Ziarah makam & mengenang leluhur'],
                ],
              },
              benar: 'Cap Go Meh (Yuan Xiao)',
              salah: ['Qingming', 'Tahun Baru Masehi', 'Hari Pendidikan Nasional'],
              pembahasan: 'Sesuai tabel, Cap Go Meh jatuh pada tanggal 15 bulan 1 Yinli sebagai purnama pertama penutup rangkaian Imlek.',
              level: 'mudah',
            },
            {
              soal: 'Amati ilustrasi kehidupan masyarakat Sidoarjo yang rukun di atas! Makna utama perayaan hari-hari besar keagamaan bersama tetangga sekitar adalah ....',
              stimulus: {
                jenis: 'gambar',
                judul: 'Silaturahmi dan Kerukunan Warga',
                gambarFile: GENERATED_IMAGES.tambakSidoarjo,
                keterangan: 'Silaturahmi hari raya mempererat kerukunan antarwarga Sidoarjo.',
              },
              benar: 'Mengucap syukur kepada Tian sekaligus mempererat persaudaraan dan toleransi warga',
              salah: ['Menjauhkan diri dari tetangga berbeda keyakinan', 'Mengabaikan ketertiban umum di lingkungan kampung', 'Menolak belajar dan bekerja sama di sekolah'],
              pembahasan: 'Tradisi silaturahmi memperkuat kerukunan dan toleransi antarmasyarakat.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
