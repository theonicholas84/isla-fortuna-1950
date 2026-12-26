# ISLA FORTUNA: 1950 — v0.1
City builder sandbox Three.js. Model prosedural, tanpa aset eksternal. 

## Mulai dari nol
1. Instal Node.js 22 LTS dan Git dari situs resmi. Ekstrak ZIP.
2. Buka folder proyek di VS Code, buka Terminal, jalankan `npm install`.
3. Jalankan `npm run dev`, buka alamat localhost yang dicetak terminal.
4. `npm test` menjalankan tes logika; `npm run build` membuat dist; `npm run preview` melihat build.

## GitHub dan Vercel
Buat repository kosong di GitHub. Di terminal folder proyek:
```sh
git init
git add .
git commit -m "Isla Fortuna v0.1"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```
Masuk Vercel dengan GitHub, Add New Project, pilih repo, framework Vite, build `npm run build`, output `dist`, klik Deploy. Tidak perlu environment variable. Jangan buka index.html langsung karena memakai modul npm.

## Bermain
Pilih kartu bangunan, klik petak tanah; warna merah menandai lokasi tidak sah. R atau Putar untuk rotasi, Escape/Batal untuk keluar. Klik bangunan untuk informasi dan bongkar. Drag kanan untuk orbit, tengah untuk pan, scroll untuk zoom; sentuh satu jari untuk orbit dan dua jari untuk zoom/pan. Pelabuhan wajib di tepi pantai. Rumah menampung warga, perkebunan menghasilkan stok, gudang meningkatkan kapasitas, pasar dan pelabuhan menghasilkan kas. Pekerjaan dialokasikan menurut urutan pembangunan. Jalan masih visual. Warga bergerak secara ilustratif, belum menggunakan pathfinding. Simpan/muat menggunakan localStorage per browser dan origin. Tidak ada server atau multiplayer.

## Roadmap
- 0.2: ekonomi produksi, upah, kebutuhan warga, anggaran, rantai pasok dan konstruksi bertahap.
- 0.3: perdagangan, harga pasar, kapal, kendaraan, jaringan jalan dan pathfinding.
- 0.4: politik, faksi, pemilu, kebijakan, diplomasi dan hubungan internasional.
- 0.5: pariwisata, hotel, atraksi, bandara dan dampak lingkungan.

## Verifikasi manual
Uji orbit/pan/zoom, preview valid dan merah, rotasi gudang, tumpang tindih, biaya, pelabuhan tepi pantai, pembongkaran, pause, percepatan, simpan lalu reload dan muat. Tes otomatis hanya logika, bukan rendering browser. 

## v0.2 El Presidente
Mulai dengan istana permanen, kas $20.000 dan 12 warga. 27 jenis bangunan yang dapat dibangun dalam tujuh kategori, plus istana. Industri mengolah bahan baku; layanan menambah indikator kapasitas. Hotel melayani warga lokal, belum ada turis. Save v0.1 tidak kompatibel; slot v0.2 terpisah. Update GitHub dengan mengganti seluruh isi proyek, Vercel akan membangun ulang. Pengujian Node tersedia melalui npm test; rendering browser belum diuji.
