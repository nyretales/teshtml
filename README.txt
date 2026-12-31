VEQTO - VEKTOR & DTF STUDIO (SIAP UPLOAD, PWA)

Isi zip:
- index.html            : aplikasinya
- manifest.json         : konfigurasi PWA
- sw.js                 : service worker (offline & instalasi)
- icon-192.png, icon-512.png, icon-maskable-512.png : ikon aplikasi
- README.txt            : panduan ini

Cara upload:
1. Vercel: upload SEMUA file ke root project, deploy ulang.
2. GitHub Pages: upload semua file ke root repo, Settings > Pages > Deploy from a branch (main / root).
3. Hosting cPanel: upload semua file ke public_html.

Penting: manifest.json, sw.js, dan ikon harus ikut terupload agar bisa diinstal sebagai aplikasi di hape (Chrome > menu titik tiga > Instal aplikasi).

Resolusi:
- Upload gambar sisi terpanjang sampai 12000px.
- Mode Vektor: resolusi proses 2000/3000/4000px; hasil SVG tidak terbatas piksel.
- Unduh PNG/JPG dari vektor sampai 8000px (8K).
- Mode DTF: output Original/2K/4K/5K/8K mengikuti lebar cetak cm x DPI.
- Di atas 36MP proses berat di hape, ada peringatan tapi tetap bisa jalan.

Catatan:
- Butuh internet saat pertama dibuka: font dan mesin VTracer diunduh dari CDN lalu disimpan untuk offline.
- Indikator titik kanan atas: hijau cerah = VTracer aktif, abu-abu = mesin lokal cadangan.
- Upload gambar sekali, pilih tujuan: Siap Cetak DTF, Jadi Vektor, atau Vektor lalu DTF.
