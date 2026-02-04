
# Panduan Implementasi PPSB Digital

Aplikasi ini menampilkan data dari Google Sheets secara real-time. Ikuti langkah di bawah ini untuk menghubungkan data Anda.

## 1. Persiapan Google Sheets
Pastikan Sheet Anda memiliki nama-nama tab (sheet name) yang sesuai:
- `Struktur Panitia`
- `Jadwal Jaga`
- `Ketua`
- `Sekretaris`
- `Bendahara`
- `Konsumsi`
- `Informasi`
- `Sarpras`
- `PJ Emiss`

*Pastikan baris pertama pada setiap sheet adalah judul kolom.*

## 2. Cara Mengaktifkan Akses Data
Agar website bisa membaca data, Anda harus mempublikasikannya:
1. Di Google Sheets, buka menu **File** > **Share** > **Publish to web**.
2. Pilih tab **Entire Document** dan pilih format **Comma-separated values (.csv)**.
3. Klik tombol **Publish**.
4. Salin **Sheet ID** dari URL browser Anda.
   Contoh URL: `https://docs.google.com/spreadsheets/d/1-XF8_r9V_2pE-0W5B4qGf-q9l6M7_W_p6m5BqGfW4/edit`
   Maka ID-nya adalah: `1-XF8_r9V_2pE-0W5B4qGf-q9l6M7_W_p6m5BqGfW4`

## 3. Cara Update Data ke Website
Setelah dipublikasikan, Anda **tidak perlu mengupdate kode website lagi**. 
Setiap kali Anda mengedit isi di Google Sheets, website akan otomatis menampilkan data terbaru saat halaman direfresh (Google biasanya butuh waktu 1-5 menit untuk memperbarui file publiknya).

## 4. Cara Deploy (Online-kan Website)

### Opsi A: GitHub Pages (Gratis)
1. Upload semua file ini ke repository baru di GitHub.
2. Buka **Settings** > **Pages**.
3. Pilih source **main** branch dan folder **root**.
4. Website Anda akan online di `username.github.io/repo-name`.

### Opsi B: Netlify (Sangat Mudah)
1. Login ke Netlify.
2. Drag & Drop folder berisi file-file ini ke area upload Netlify.
3. Tunggu 10 detik, website Anda langsung online.

## 5. Keamanan
Metode "Publish to Web" bersifat publik. Jangan masukkan data sensitif (seperti password atau nomor rekening pribadi) di Google Sheets jika Anda tidak ingin data tersebut bisa diakses oleh orang yang mengetahui URL CSV-nya.
