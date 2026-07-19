// DATA MASTER: 35 SISWA KELAS XII DKV 3
const DATA_SISWA = [
    { no: 1, nis: "9828/0208.111", nisn: "0076428939", jk: "L", nama: "ACHMAD RAFI ALUTFI ZULFIKAR", wali: "Nur Hamidah", foto: "aset/Achmad.png", jabatan: "Siswa", ig: "https://instagram.com/username_rafi", tiktok: "-", linkedin: "-", wa_siswa: "6281233586545", wa_wali: "628135757326", pkl_nama: "JDM", pkl_alamat: "Ds. Sidogede Perning Kec. Jetis Kab. Mojokerto" },
    { no: 2, nis: "9829/0209.111", nisn: "3081482751", jk: "L", nama: "AFGAN GALANG TRIYANTO", wali: "EDIYANTO", foto: "aset/Afgan.jpg", jabatan: "Siswa", ig: "https://instagram.com/afgan_galang", tiktok: "-", linkedin: "-", wa_siswa: "6285604795243", wa_wali: "6281215786663", pkl_nama: "Karunia Foto", pkl_alamat: "Jl. Majapihit No.274 Sentanan Kota Mojokerto" },
    { no: 3, nis: "9831/0211.111", nisn: "3092834778", jk: "P", nama: "AGITHA CHINTYA RAHIM", wali: "Mei Winarti", foto: "aset/Agitha.png", jabatan: "Bendahara 2", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285733315211", wa_wali: "6285730090705", pkl_nama: "Pandawa Printing", pkl_alamat: "Jl. PB Sudirman No.47f, Mergelo, Jagalan, Kec. Magersari, Kota Mojokerto, Jawa Timur 61312" },
    { no: 4, nis: "9839/0219.111", nisn: "0089323934", jk: "P", nama: "ANISA TRI AGUSTIN", wali: "KASROTIN", foto: "aset/Anisa.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6287870896579", wa_wali: "6283875740929 ", pkl_nama: "Leo Printing", pkl_alamat: "Singogalih RT 06 RW 03 Kec. Tarik Kab. Sidoarjo" },
    { no: 5, nis: "9840/0220.111", nisn: "3095719102", jk: "P", nama: "ANNISA APRILIA PUTRI", wali: "Siti Djamilah", foto: "aset/Annisa.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285607259273", wa_wali: "6285755488034", pkl_nama: "Karunia Foto", pkl_alamat: "Jl. Majapahit No.274 Sentanan Kota Mojokerto" },
    { no: 6, nis: "9851/0231.111", nisn: "0081300488", jk: "P", nama: "CITRA AYUNDA NANA DESTIANA", wali: "Sunarsih", foto: "aset/Citra.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285732018408", wa_wali: "6285755788086", pkl_nama: "Printerku", pkl_alamat: "Jl. Raya Jabon Kab. Mojokerto" },
    { no: 7, nis: "9854/0234.111", nisn: "0084040700", jk: "P", nama: "DESINTA KURNIA PUTRI", wali: "SUNTORO", foto: "aset/Desinta.jpeg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285790591704", wa_wali: "6285746024572", pkl_nama: "Sinar Sulung Paperpen", pkl_alamat: "Jl. Raya Kedungsari, Kota Mojokerto" },
    { no: 8, nis: "9860/0240.111", nisn: "0086100166", jk: "P", nama: "EMILY APRILIANA KARTIKA AYU", wali: "RATNA AYU", foto: "aset/em.jpg", jabatan: "Bendahara 1", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285236515893", wa_wali: "6285706029536", pkl_nama: "Karunia Foto", pkl_alamat: "Jl. Majapahit No.274 Sentanan Kota Mojokerto" },
    { no: 9, nis: "9861/0241.111", nisn: "0087160459", jk: "P", nama: "ERLYTHA CAHYA RAHMADANI", wali: "SUSAN", foto: "aset/Erlytha.jpg", jabatan: "Sekretaris 2", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6289514505542", wa_wali: "6281217226482", pkl_nama: "Yayasan Permata", pkl_alamat: "Jl. Tropodo No. 847 A Meri Magersari Mergelo Kec. Magersari Kota Mojokerto" },
    { no: 10, nis: "9864/0244.111", nisn: "0084954671", jk: "P", nama: "FADHILA BERLIANTI SAVITRI", wali: "Nur Azizah", foto: "aset/Fadhila.png", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6283833876683", wa_wali: "6282322189102", pkl_nama: "Humas Skanesa", pkl_alamat: "Jl. Raya Kedungsari, Kota Mojokerto" },
    { no: 11, nis: "9867/0247.111", nisn: "0096475264", jk: "P", nama: "FARINSHA JAFNA SELYA PUTRI", wali: "Reni Fatmawati", foto: "aset/Farinsha.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6287894048764", wa_wali: "6287762752675", pkl_nama: "Kano Printing", pkl_alamat: "Jl. Pemuda Kota Mojokerto" },
    { no: 12, nis: "9871/0251.111", nisn: "0099219049", jk: "P", nama: "HANIN ARUM MELATI", wali: "Anik Indahwati", foto: "aset/Hanin.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285117090262", wa_wali: "6285117234514", pkl_nama: "Dee Print", pkl_alamat: "Jl. Raya Meri No.328, Mergelo, Meri, Kec. Magersari, Kota Mojokerto, Jawa Timur 61315" },
    { no: 13, nis: "9878/0258.111", nisn: "3091699791", jk: "P", nama: "JIHAN IZAH NUR KUMALASARI", wali: "WIRANTI", foto: "aset/Jihan.png", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62881036502551", wa_wali: "62881026571510", pkl_nama: "JDM", pkl_alamat: "Ds. Sidogede Perning Kec. Jetis Kab. Mojokerto" },
    { no: 14, nis: "9882/0262.111", nisn: "0088760642", jk: "P", nama: "KEYNA ZAHVA PUTRI ANDRIYAN", wali: "Isbandiah ", foto: "aset/Keyna.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285604772853", wa_wali: "6281615564110", pkl_nama: "Kano Printing", pkl_alamat: "Jl. Pemuda Kota Mojokerto" },
    { no: 15, nis: "9885/0265.111", nisn: "0097040384", jk: "P", nama: "LINGGAR KAISTAVANI DENIANTI", wali: "Iput Lidia", foto: "aset/Linggar.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285857593950", wa_wali: "6285704166126", pkl_nama: "Kano Printing", pkl_alamat: "Jl. Pemuda Kota Mojokerto" },
    { no: 16, nis: "9886/0266.111", nisn: "0083721444", jk: "P", nama: "MAFATICHATUS SAFINATUL JAMILAH", wali: "Choirun Nisah", foto: "aset/Mafatichatus.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6289648333500", wa_wali: "62895405942435", pkl_nama: "Sensatype", pkl_alamat: "Jl. RA Basuni 55Z, Sooko, Kab. Mojokerto" },
    { no: 17, nis: "9895/0275.111", nisn: "0098956451", jk: "P", nama: "NABILA PUTRI ANGGRAINI", wali: "Reni Zaniarti", foto: "aset/Nabila.png", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285800788220", wa_wali: "6281556667195", pkl_nama: "Dee Print", pkl_alamat: "Jl. Raya Meri No.328, Mergelo, Meri, Kec. Magersari, Kota Mojokerto, Jawa Timur 61315" },
    { no: 18, nis: "9896/0276.111", nisn: "3083663389", jk: "P", nama: "NABILLA FAKHRA DHIVA", wali: "EVA", foto: "aset/default.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "-", wa_wali: "6285806477390", pkl_nama: "Yayasan Permata", pkl_alamat: "Jl. Tropodo No. 847 A Meri Magersari Mergelo Kec. Magersari Kota Mojokerto" },
    { no: 19, nis: "9898/0278.111", nisn: "0088172965", jk: "P", nama: "NAJAH SYARIFAH", wali: "Mulyati", foto: "aset/Najah.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285895027585", wa_wali: "6285785708961", pkl_nama: "JDM", pkl_alamat: "Ds. Sidogede Perning Kec. Jetis Kab. Mojokerto" },
    { no: 20, nis: "9899/0279.111", nisn: "0092698638", jk: "P", nama: "NASYWAA DZAKIYYAH ZULFAA", wali: "EKA ANISA", foto: "aset/Nasywaa.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285785708218", wa_wali: "6285735772412", pkl_nama: "Dee Print", pkl_alamat: "Jl. Raya Meri No.328, Mergelo, Meri, Kec. Magersari, Kota Mojokerto, Jawa Timur 61315" },
    { no: 21, nis: "9901/0281.111", nisn: "3083121136", jk: "P", nama: "NAYLA RAMADANI", wali: "M.SAIFUL AZIS", foto: "aset/Nayla.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62882009106692", wa_wali: "6285850347752", pkl_nama: "Leo Printing", pkl_alamat: "Singogalih RT 06 RW 03 Kec. Tarik Kab. Sidoarjo" },
    { no: 22, nis: "9905/0285.111", nisn: "0083657874", jk: "P", nama: "NEYZA TITANIA NAZALA SALSYABILA", wali: "IVA VAURISKA", foto: "aset/Neyza.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285732324218", wa_wali: "62882009269404", pkl_nama: "Rumah Kemasan", pkl_alamat: "Gedung Rumah Besar Kemasan, Amandipa Garden No.B1 - B3, Bedok, Mlaten, Kec. Puri, Kabupaten Mojokerto, Jawa Timur 61363" },
    { no: 23, nis: "9907/0287.111", nisn: "0081061151", jk: "P", nama: "NOVICA SESILA", wali: "NURKAYAH", foto: "aset/Novica.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62881036932569", wa_wali: "6285808435804", pkl_nama: "Rumah Kemasan", pkl_alamat: "Gedung Rumah Besar Kemasan, Amandipa Garden No.B1 - B3, Bedok, Mlaten, Kec. Puri, Kabupaten Mojokerto, Jawa Timur 61363" },
    { no: 24, nis: "9909/0289.111", nisn: "0091805669", jk: "P", nama: "PUTRI VELLISYA MARGARETHA", wali: "Eniwati", foto: "aset/Putri.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62895410071391", wa_wali: "6289678077618", pkl_nama: "Leo Printing", pkl_alamat: "Singogalih RT 06 RW 03 Kec. Tarik Kab. Sidoarjo" },
    { no: 25, nis: "9911/0291.111", nisn: "0085673512", jk: "L", nama: "RANDY FEBRIYAND LASMONO PUTRO", wali: "JEMI LASMONO", foto: "aset/Randy.jpg", jabatan: "Ketua Kelas", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62816590350", wa_wali: "6285852025932", pkl_nama: "Sensatype", pkl_alamat: "Jl. RA Basuni 55Z, Sooko, Kab. Mojokerto" },
    { no: 26, nis: "9913/0293.111", nisn: "0091322065", jk: "P", nama: "RESKI PUTRI NINGTYAS", wali: "NINGTYAS", foto: "aset/Reski.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285812374703", wa_wali: "-", pkl_nama: "Yayasan Permata", pkl_alamat: "Jl. Tropodo No. 847 A Meri Magersari Mergelo Kec. Magersari Kota Mojokerto" },
    { no: 27, nis: "9914/0294.111", nisn: "0082699590", jk: "P", nama: "REVICA LEYRIA RAMADHANI", wali: "LAILI USMANIYAH", foto: "aset/Revica.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6287892527643", wa_wali: "6285855240450", pkl_nama: "Rumah Kemasan", pkl_alamat: "Gedung Rumah Besar Kemasan, Amandipa Garden No.B1 - B3, Bedok, Mlaten, Kec. Puri, Kabupaten Mojokerto, Jawa Timur 61363" },
    { no: 28, nis: "9915/0295.111", nisn: "0091109197", jk: "P", nama: "RIZKA ANANDA MARTCELLINA", wali: "NIKE", foto: "aset/Rizka.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285850003863", wa_wali: "6285646444389", pkl_nama: "Romeo Printing", pkl_alamat: "Jl. Raya Ijen No. 95 Kota Mojokerto" },
    { no: 29, nis: "9920/0300.111", nisn: "0094997178", jk: "P", nama: "SEPTIANSA MOZA RAMADHANA", wali: "Jamianah ", foto: "aset/Septiansa.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285606294249", wa_wali: "6285815193117", pkl_nama: "Romeo Printing", pkl_alamat: "Jl. Raya Ijen No. 95 Kota Mojokerto" },
    { no: 30, nis: "9921/0301.111", nisn: "0087605960", jk: "P", nama: "SHILVIA SUCI RAMADHANI PUJA", wali: "Hartutik ", foto: "aset/Shilvia.png", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285749479358", wa_wali: "6288805805235", pkl_nama: "Savana Mediatama", pkl_alamat: "Perum Krian Indah Regency Blok B.9 No 15 Kemasan, Kec. Krian Kab. Sidoarjo" },
    { no: 31, nis: "9925/0305.111", nisn: "0097415017", jk: "P", nama: "TANIA MALIKA AZZAHRO", wali: "Linda Novita", foto: "aset/Tania.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285117564148", wa_wali: "6281546596887", pkl_nama: "Yayasan Permata", pkl_alamat: "Jl. Tropodo No. 847 A Meri Magersari Mergelo Kec. Magersari Kota Mojokerto" },
    { no: 32, nis: "9929/0309.111", nisn: "0081228723", jk: "L", nama: "VANES ANDREYONO", wali: "MANIS RATNASARI", foto: "aset/Vanes.jpg", jabatan: "Wakil Ketua Kelas", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "62881026277273", wa_wali: "62882010110224", pkl_nama: "Sensatype", pkl_alamat: "Jl. RA Basuni 55Z, Sooko, Kab. Mojokerto" },
    { no: 33, nis: "9930/0310.111", nisn: "0092997221", jk: "P", nama: "VANIA NESHA GHAISANI", wali: "Wiwit Agustina", foto: "aset/Vania.jpg", jabatan: "Sekretaris 1", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6285748061405", wa_wali: "6289677651720", pkl_nama: "Pandawa Printing", pkl_alamat: "Jl. PB Sudirman No.47f, Mergelo, Jagalan, Kec. Magersari, Kota Mojokerto, Jawa Timur 61312" },
    { no: 34, nis: "9933/0313.111", nisn: "3087162246", jk: "P", nama: "ZAHRA CARRISA APSARI", wali: "ISMAWATI", foto: "aset/Zahra.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "6287763229559", wa_wali: "6285712053912", pkl_nama: "Romeo Printing", pkl_alamat: "Jl. Raya Ijen No. 95 Kota Mojokerto" },
    { no: 35, nis: "9935/0315.111", nisn: "0087958322", jk: "L", nama: "ZIDAN SYIHABUDDIN BISARONI", wali: "M. Saroni", foto: "aset/Zidan.jpg", jabatan: "Siswa", ig: "-", tiktok: "-", linkedin: "-", wa_siswa: "628563849087", wa_wali: "6285796271309", pkl_nama: "Sensatype", pkl_alamat: "Jl. RA Basuni 55Z, Sooko, Kab. Mojokerto" }
];

// DATA MASTER GURU & MANAJEMEN
const DATA_GURU_MANAJEMEN = [
    { no: 1, nama: "HIDAYAT, S.Pd., M.Pd", kode: "1", nip: "19720124 199802 1 002", tugas: "Kepala Sekolah", mapel: "-", foto: "aset/kepalasekolah.png" },
    { no: 2, nama: "KHOIRUL IKHSAN FAKEH, S.ST", kode: "38", nip: "19800327 200903 1 001", tugas: "Waka Kurikulum", mapel: "-", foto: "aset/wakakur.jpg" },
    { no: 3, nama: "MOH. YUSUF UTOMO, S.Pd.", kode: "45", nip: "19790222 200801 1 010", tugas: "Waka Kesiswaan", mapel: "-", foto: "aset/Yusuf.jpg" },
    { no: 4, nama: "HASAN ISMAIL, S.Kom.", kode: "26", nip: "19810201 200903 1 001", tugas: "Waka Humas dan Industri", mapel: "Produktif DKV", foto: "aset/hasan.jpg" },
    { no: 5, nama: "ULIN NUHA, S.Pd.", kode: "17", nip: "19740520 200711 1 022", tugas: "Waka Sarana Prasarana", mapel: "-", foto: "aset/ulin.jpg" },
    { no: 6, nama: "AGUS RAHMAT, SE", kode: "-", nip: "19780925 201408 1 001", tugas: "Kepala Tenaga Administrasi Sekolah", mapel: "-", foto: "aset/Agus.jpg" },
    { no: 7, nama: "DIYAH INDARWATI, S.Pd, M.Pd", kode: "3", nip: "19690228 200112 2 002", tugas: "Kepala Perpustakaan", mapel: "-", foto: "aset/DSC09334.jpg" },
    { no: 8, nama: "AMRIZA KURNIA, S.Pd.", kode: "-", nip: "19950506 202521 2 142", tugas: "Teller Bank Mini", mapel: "-", foto: "aset/Amriza.jpg" },
    { no: 9, nama: "TRIADI ANGGORO, S.Pd.", kode: "44", nip: "19811215 200903 1 004", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09287.jpg" },
    { no: 10, nama: "MOH. AGUS SHOFIYULLOH, S.Pd.", kode: "60", nip: "19880813 202221 1 009", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09281.jpg" },
    { no: 11, nama: "IKE MEITA RAHMAWATI, S.Pd", kode: "70", nip: "19880502 202421 2 053", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09319.jpg" },
    { no: 12, nama: "PURNOMO, S.Pd.", kode: "14", nip: "19770218 200903 1 001", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09288.jpg" },
    { no: 13, nama: "HERU SUSANTO, S.Pd.", kode: "52", nip: "19820708 201101 1 002", tugas: "Pembina OSIS", mapel: "Bahasa Inggris", foto: "aset/DSC09291.jpg" },
    { no: 14, nama: "MUKHAMMAD ALI MAHFUD, S.Pd.", kode: "74", nip: "19850204 202521 1 099", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09285.jpg" },
    { no: 15, nama: "EDRI PURWA SELASUSDEGA, S.Pd", kode: "57", nip: "19830819 201504 1 001", tugas: "Pembina OSIS", mapel: "-", foto: "aset/edripurwaselasusdega.jpeg" },
    { no: 16, nama: "ARUM HIDAYANI SUGESTI, S.Ag", kode: "84", nip: "-", tugas: "Pembina OSIS", mapel: "-", foto: "aset/DSC09345.jpg" },
    { no: 17, nama: "SUSILO, M.Pd.", kode: "25", nip: "19810925 200801 1 008", tugas: "Ketua LSP", mapel: "-", foto: "aset/DSC06355.jpg" },
    { no: 18, nama: "FAJAR NURROCHMAN, S.Pd", kode: "77", nip: "19712123 202521 1 077", tugas: "Sekretaris LSP", mapel: "Pendidikan Pancasila", foto: "aset/DSC06357.jpg" },
    { no: 19, nama: "HADI SUYONO, ST", kode: "36", nip: "19811121 200903 1 003", tugas: "Ketua BKK", mapel: "-", foto: "aset/DSC06345.jpg" },
    { no: 20, nama: "DESY PURNAMASARI, ST", kode: "80", nip: "-", tugas: "Staf BKK Bidang Pendaftaran", mapel: "-", foto: "aset/DSC06341.jpg" },
    { no: 21, nama: "ANDRIIAN SETYA CHOLIS, S.Pd., Gr", kode: "63", nip: "19880807 202211 1 014", tugas: "Staf BKK Bidang Penyaluran", mapel: "-", foto: "aset/DSC06377.jpg" },
    { no: 22, nama: "ELVIN BUKIT VILARTA, S.Pd", kode: "59", nip: "19950527 202221 1 005", tugas: "Staf BKK Bidang Wawancara", mapel: "-", foto: "aset/DSC06343.jpg" },
    { no: 23, nama: "VERA KUSUMANINGRUM, S.Kom", kode: "35", nip: "19790607 200903 2 006", tugas: "Staf BKK Bidang Informasi", mapel: "Produktif DKV", foto: "aset/Vera.jpg" },
    { no: 24, nama: "RIZKI PRIHARTININGRUM, S.Pd", kode: "67", nip: "19910925 202321 2 037", tugas: "Staf Administrasi BKK", mapel: "-", foto: "aset/DSC06335.jpg" },
    { no: 25, nama: "ALI HAMZAH, S.Kom", kode: "8", nip: "19740919 200604 1 008", tugas: "Ketua Konsentrasi Keahlian DKV", mapel: "Produktif DKV", foto: "aset/alham.jpg" },
    { no: 26, nama: "ALI BASYAH, ST., M.Pd", kode: "4", nip: "19670922 200501 1 005", tugas: "Wali Kelas XII DKV 3", mapel: "PKK dan Keahlian DKV", foto: "aset/albas.jpg" },
    { no: 27, nama: "DWI ENDANG RETNAWATI, S.Psi", kode: "64", nip: "19800707 202221 2 025", tugas: "Koordinator BP/BK dan UKS", mapel: "BP/BK", foto: "aset/DSC06361.jpg" },
    { no: 28, nama: "ADANG PERMANA, S.Pd", kode: "79", nip: "-", tugas: "Guru Mata Pelajaran", mapel: "Bahasa Daerah", foto: "aset/DSC06418.jpg" },
    { no: 29, nama: "MASRUCHIN RIYADIL JINAN, S.Pd", kode: "10", nip: "19690225 199512 1 004", tugas: "Guru Mata Pelajaran", mapel: "Matematika", foto: "aset/DSC06380.jpg" },
    { no: 30, nama: "SUTRISNO, S.Ag", kode: "73", nip: "19690731 200501 1 002", tugas: "Guru Mata Pelajaran", mapel: "PAI", foto: "aset/DSC09273.jpg" },
    { no: 31, nama: "FATUR ROHMAN, S.I.Kom", kode: "75", nip: "19990314 202521 1 053", tugas: "Staf Humas Publikasi", mapel: "Produktif dan Mapel Pilihan DKV", foto: "aset/DSC06349.jpg" },
    { no: 32, nama: "ERNA PUJI ASTUTI, S.Pd., M.Pd", kode: "13", nip: "19780115 200711 2 013", tugas: "Guru Mata Pelajaran", mapel: "Bahasa Indonesia", foto: "aset/DSC09331.jpg" },
    { no: 33, nama: "VONNY PRIMA ADVIANA, ST", kode: "15", nip: "19810908 200501 2 016", tugas: "Guru Mata Pelajaran", mapel: "Produktif DKV", foto: "aset/DSC06388.jpg" },
    { no: 34, nama: "LUSIANA INDRAWATI, S.Kom", kode: "20", nip: "19830921 200903 2 002", tugas: "Guru Mata Pelajaran", mapel: "Produktif DKV", foto: "aset/DSC06447.jpg" },
    { no: 35, nama: "NUR ANIL CHAKIMI,S.Ds", kode: "85", nip: "199204022022212037", tugas: "Guru Mata Pelajaran", mapel: "Produktif DKV", foto: "aset/DSC06391.jpg" },
    { no: 36, nama: "LAILA RIZCHA FITRIA, S.Pd", kode: "65", nip: "-", tugas: "Guru Mata Pelajaran", mapel: "BP/BK", foto: "aset/DSC06365.jpg" },
    { no: 37, nama: "REDITA PUTRI ERMAWAN, S.Pd.", kode: "86", nip: "-", tugas: "Guru Mata Pelajaran", mapel: "Matematika", foto: "aset/DSC09353-2.jpg" },
    { no: 38, nama: "BAMBANG SUGIANTO, S.Pd", kode: "24", nip: "197101212005011010", tugas: "Guru Mata Pelajaran", mapel: "PJOK", foto: "aset/B1.jpeg" },
    { no: 39, nama: "JUMALI, S.Pd", kode: "54", nip: "196607192007011018", tugas: "Guru Mata Pelajaran", mapel: "PJOK", foto: "aset/JUMALI.jpg" },
    { no: 40, nama: "HAPSARI MUTYA RINI, S.Pd", kode: "81", nip: "-", tugas: "Guru Mata Pelajaran", mapel: "Bahasa Inggris", foto: "aset/hapsari.jpg" },
    { no: 41, nama: "KHUSNUL NUR FADILAH, S.Pd", kode: "83", nip: "-", tugas: "Guru Mata Pelajaran", mapel: "Pendidikan Pancasila", foto: "aset/khusnul.jpg" },
    { no: 42, nama: "NASRULLOH, S.Kom", kode: "66", nip: "198006272023211006", tugas: "Guru Mata Pelajaran", mapel: "Informatika", foto: "aset/Nasrulloh.jpg" },
    { no: 43, nama: "ONI RACHMAWATI, S.Si., Gr", kode: "61", nip: "198510012022212032", tugas: "Guru Mata Pelajaran", mapel: "IPAS", foto: "aset/oni.jpg" },
    { no: 44, nama: "DONI SEPTIHANDA", kode: "-", nip: "-", tugas: "Teknisi Lab", mapel: "-", foto: "aset/Doni.jpg" }
];

const PASSWORD_SISTEM = "dkv3hebat";

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    renderSiswa();
    renderGuru();
    buatJadwalPiket();
    renderWaliMuridTable();
});

// 1. RENDER KARTU SISWA (12 PARAMETERS SYNCED)
function renderSiswa() {
    const container = document.getElementById("container-siswa");
    container.innerHTML = "";

    DATA_SISWA.forEach((siswa) => {
        const roleLabel = siswa.jabatan || "Siswa";
        const extraClass = (roleLabel !== "Siswa") ? "badge-pengurus" : "";

        const namaClean = siswa.nama.replace(/'/g, "\\'");
        const waliClean = siswa.wali.replace(/'/g, "\\'");
        const pklNamaClean = (siswa.pkl_nama || "-").replace(/'/g, "\\'");
        const pklAlamatClean = (siswa.pkl_alamat || "-").replace(/'/g, "\\'");
        
        const igClean = siswa.ig || "-";
        const tiktokClean = siswa.tiktok || "-";
        const linkedinClean = siswa.linkedin || "-";

        const kartu = document.createElement("div");
        kartu.className = "kartu-siswa";

        const clickAction = `bukaModalDetail('${namaClean}', '${siswa.nis}', '${siswa.nisn}', '${siswa.jk === 'L' ? 'Laki-laki' : 'Perempuan'}', '${waliClean}', '${siswa.foto}', '${roleLabel}', '${igClean}', '${pklNamaClean}', '${pklAlamatClean}', '${tiktokClean}', '${linkedinClean}')`;
        kartu.setAttribute("onclick", clickAction);

        kartu.innerHTML = `
            <img src="${siswa.foto}" alt="Foto ${siswa.nama}" class="foto-siswa-kartu" onerror="this.onerror=null; this.src='aset/logo-sekolah.png'">
            <h3 class="nama-siswa-kartu">${siswa.nama}</h3>
            <span class="status-siswa-kartu ${extraClass}">${roleLabel}</span>
            <div class="detail-siswa-kartu">
                <p>NIS: ${siswa.nis}</p>
                <p>Klik untuk Info Detail 🛈</p>
            </div>
        `;
        container.appendChild(kartu);
    });
}

// 2. RENDER DAFTAR GURU
function renderGuru() {
    const container = document.getElementById("container-guru");
    container.innerHTML = "";

    DATA_GURU_MANAJEMEN.forEach((guru) => {
        const kartu = document.createElement("div");
        kartu.className = "kartu-siswa";
        kartu.innerHTML = `
            <img src="${guru.foto}" alt="Foto ${guru.nama}" class="foto-siswa-kartu" onerror="this.onerror=null; this.src='aset/logo-sekolah.png'">
            <h3 class="nama-siswa-kartu" style="font-size: 14px; min-height: 40px; color: #2c3e50; font-weight: 700;">${guru.nama}</h3>
            <span class="status-siswa-kartu" style="background-color: #1e3a8a; color: #ffffff; font-weight: bold; padding: 5px 12px; border-radius: 6px; display: inline-block; margin-bottom: 8px; font-size: 12px;">
                Code : ${guru.kode} 
            </span>
            <div class="detail-siswa-kartu" style="text-align: left; font-size: 11px; padding: 8px 12px; background-color: #f8fafc; border-radius: 6px; margin: 5px 10px; border: 1px solid #e2e8f0;">
                <p style="margin: 3px 0;"><strong>Tugas:</strong> ${guru.tugas}</p>
                <p style="margin: 3px 0;"><strong>Ampuan:</strong> ${guru.mapel}</p>
                <p style="font-size: 10px; color: #94a3b8; margin-top: 6px; padding-top: 6px; border-top: 1px dashed #e2e8f0;">NIP: ${guru.nip}</p>
            </div>
        `;
        container.appendChild(kartu);
    });
}

// 3. JADWAL PIKET HARIAN
function buatJadwalPiket() {
    const container = document.getElementById("container-piket");
    container.innerHTML = "";

    const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
    const JUMLAH_PER_HARI = 7;

    HARI.forEach((hari, index) => {
        const indexMulai = index * JUMLAH_PER_HARI;
        const timPiket = DATA_SISWA.slice(indexMulai, indexMulai + JUMLAH_PER_HARI);

        const cardHari = document.createElement("div");
        cardHari.className = "piket-hari";

        let htmlSiswa = "";
        timPiket.forEach((siswa, idxNo) => {
            htmlSiswa += `<li><span class="piket-no">${idxNo + 1}</span><span>${siswa.nama}</span></li>`;
        });

        cardHari.innerHTML = `
            <div class="hari-header">${hari}</div>
            <ul class="piket-list">${htmlSiswa}</ul>
        `;
        container.appendChild(cardHari);
    });
}

// 4. RENDER TABEL WALI MURID
function renderWaliMuridTable() {
    const tbody = document.getElementById("body-tabel-wali");
    tbody.innerHTML = "";

    DATA_SISWA.forEach((siswa, index) => {
        const row = document.createElement("tr");
        
        let btnSiswaWA = (siswa.wa_siswa && siswa.wa_siswa !== "-") 
            ? `<a href="https://wa.me/${siswa.wa_siswa}" target="_blank" style="color: #25d366; font-weight: bold; text-decoration: none;">💬 WA Siswa</a>`
            : `<span style="color: #94a3b8; font-style: italic; font-size: 11px;">Kosong</span>`;

        let btnWaliWA = (siswa.wa_wali && siswa.wa_wali !== "-") 
            ? `<a href="https://wa.me/${siswa.wa_wali}" target="_blank" style="color: #0284c7; font-weight: bold; text-decoration: none;">💬 WA Wali</a>`
            : `<span style="color: #94a3b8; font-style: italic; font-size: 11px;">Kosong</span>`;

        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${siswa.nama}</strong></td>
            <td align="center">${btnSiswaWA}</td>
            <td>${siswa.wali}</td>
            <td align="center">${btnWaliWA}</td>
        `;
        tbody.appendChild(row);
    });
}

// 5. NAVIGASI TAB MENU UTAMA
function gantiTab(namaTab, event) {
    document.querySelectorAll(".konten-section").forEach(sec => sec.classList.add("sembunyi"));
    
    const targetSection = document.getElementById(`tab-${namaTab}`);
    if (targetSection) {
        targetSection.classList.remove("sembunyi");
    }

    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("aktif"));
    if (event) {
        event.currentTarget.classList.add("aktif");
    }
}

// 6. LOGIN PROTEKSI PASSWORD WALI
function verifikasiPassword() {
    const input = document.getElementById("passwordInput").value;
    const pesanError = document.getElementById("pesan-error");
    const formLogin = document.getElementById("form-login-wali");
    const tabelWali = document.getElementById("tabel-wali-container");

    if (input === PASSWORD_SISTEM) {
        formLogin.classList.add("sembunyi");
        tabelWali.classList.remove("sembunyi");
        pesanError.innerText = "";
    } else {
        pesanError.innerText = "Password salah! Silakan coba lagi.";
    }
}

// 7. PENCARIAN GLOBAL
function fungsiCari() {
    const query = document.getElementById("inputCari").value.toUpperCase();
    
    const kartuSiswa = document.querySelectorAll("#container-siswa .kartu-siswa");
    DATA_SISWA.forEach((siswa, index) => {
        const namaSiswa = siswa.nama.toUpperCase();
        const jabatan = (siswa.jabatan || "").toUpperCase();
        const pklNama = (siswa.pkl_nama || "").toUpperCase();
        
        if (kartuSiswa[index]) {
            if (namaSiswa.indexOf(query) > -1 || jabatan.indexOf(query) > -1 || pklNama.indexOf(query) > -1) {
                kartuSiswa[index].style.display = "";
            } else {
                kartuSiswa[index].style.display = "none";
            }
        }
    });

    const barisTabel = document.querySelectorAll("#body-tabel-wali tr");
    barisTabel.forEach(row => {
        const namaSiswa = row.cells[1].innerText.toUpperCase();
        const namaWali = row.cells[3].innerText.toUpperCase();
        row.style.display = (namaSiswa.indexOf(query) > -1 || namaWali.indexOf(query) > -1) ? "" : "none";
    });
}

// DROPDOWN SYSTEM
function toggleDropdown(event) {
    event.stopPropagation();
    document.getElementById("myDropdown").classList.toggle("tampil-dropdown");
}

function pilihMenuDropdown(namaTab, event) {
    event.preventDefault();
    
    document.querySelectorAll(".konten-section").forEach(sec => sec.classList.add("sembunyi"));
    
    const targetSection = document.getElementById(`tab-${namaTab}`);
    if (targetSection) {
        targetSection.classList.remove("sembunyi");
    }

    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("aktif"));
    const mainDropdownToggle = document.querySelector(".dropdown-toggle");
    if (mainDropdownToggle) {
        mainDropdownToggle.classList.add("aktif");
    }

    tutupSemuaDropdown();
}

function tutupSemuaDropdown() {
    const dropdown = document.getElementById("myDropdown");
    if (dropdown && dropdown.classList.contains("tampil-dropdown")) {
        dropdown.classList.remove("tampil-dropdown");
    }
}

window.addEventListener("click", function(event) {
    if (!event.target.matches('.dropdown-toggle')) {
        tutupSemuaDropdown();
    }
});

// 8. POP-UP MODAL DETAIL (3 SOSMED SINKRON & SELEKTIF)
function bukaModalDetail(nama, nis, nisn, jk, wali, foto, jabatan, ig, pklNama, pklAlamat, tiktok, linkedin) {
    document.getElementById("modalNama").innerText = nama;
    document.getElementById("modalNis").innerText = nis;
    document.getElementById("modalNisn").innerText = nisn;
    document.getElementById("modalJk").innerText = jk;
    document.getElementById("modalWali").innerText = wali;
    
    document.getElementById("modalPklNama").innerText = pklNama || "-";
    document.getElementById("modalPklAlamat").innerText = pklAlamat || "-";
    
    const modalFoto = document.getElementById("modalFoto");
    modalFoto.src = foto;
    modalFoto.onerror = function() { this.onerror = null; this.src = 'aset/logo-sekolah.png'; };

    const badgeRole = document.getElementById("modalRole");
    const roleText = jabatan || "Siswa";
    badgeRole.innerText = roleText;

    if (roleText !== "Siswa") {
        badgeRole.classList.add("badge-pengurus");
    } else {
        badgeRole.classList.remove("badge-pengurus");
    }

    // Tombol Instagram
    const btnIG = document.getElementById("modalIG");
    if (ig && ig !== "-") {
        btnIG.href = ig;
        btnIG.style.display = "inline-flex";
    } else {
        btnIG.style.display = "none";
    }

    // Tombol TikTok
    const btnTikTok = document.getElementById("modalTikTok");
    if (tiktok && tiktok !== "-") {
        btnTikTok.href = tiktok;
        btnTikTok.style.display = "inline-flex";
    } else {
        btnTikTok.style.display = "none";
    }

    // Tombol LinkedIn
    const btnLinkedIn = document.getElementById("modalLinkedIn");
    if (linkedin && linkedin !== "-") {
        btnLinkedIn.href = linkedin;
        btnLinkedIn.style.display = "inline-flex";
    } else {
        btnLinkedIn.style.display = "none";
    }

    document.getElementById("modalDetail").style.display = "flex";
}

function tutupModal() {
    document.getElementById("modalDetail").style.display = "none";
}