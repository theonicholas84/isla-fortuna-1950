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

## v0.3 Roads & Progress
Jalan tanah tersedia sejak awal; jalan aspal terbuka melalui Teknik Sipil. Tempatkan petak jalan berdampingan untuk sambungan otomatis (termasuk campuran tanah/aspal). Aspal dapat mengganti jalan tanah dengan biaya penuh. Jalan belum memengaruhi kecepatan warga atau logistik. Klik Teknologi untuk membuka pohon riset layar penuh; pilih teknologi yang tersedia, tunggu hari simulasi berlalu. Riset tetap berjalan saat panel terbuka jika waktu tidak dijeda. Mengganti riset menghapus progres sebelumnya. Save v0.3 terpisah dari v0.2. Jalankan npm test untuk tes logika; rendering browser perlu diuji manual.

## v0.4 Living Republic
Mulai dalam kondisi pause. Bangun rumah dan kebun kelapa/jagung, kemudian tekan play. Teliti Perdagangan Maritim untuk pelabuhan. Panel Ekonomi menampilkan harga, supply/demand, stok, ekspor/impor, upah dan anggaran harian. Pajak dan tarif dapat diatur. Model ekonomi agregat: laba dan upah adalah estimasi, bukan rekening perusahaan/rumah tangga individual. Kendaraan mengikuti rute jalan terhubung, aspal lebih cepat; kendaraan belum membawa barang sungguhan. Di HP ketuk lokasi lalu tombol Bangun untuk konfirmasi; satu jari rotasi, dua jari pan/zoom. Panel Info dan katalog dapat dilipat. Save v4 terpisah dari v3. Pengujian: npm test. Rendering dan deployment belum diuji langsung.

## v0.5 Society & State
Menu samping: Masyarakat, Anggaran, Bangunan, Negara. Indeks kehidupan berbobot pangan, hunian, pekerjaan, kesehatan, pendidikan; migrasi membutuhkan indeks minimal 45. Riwayat saldo 30 hari. Save v0.4 tetap kompatibel. Politik masih informasi, bukan simulasi. UI responsif; uji browser nyata masih diperlukan.

## v0.6 Island Expansion
18 new buildings, 5 new research nodes, canned food, expanded public services and storage, animated fountains, lighthouse and factory smoke. Existing v0.4/v0.5 saves migrate the canned-food field automatically. Resort is domestic accommodation; international tourism is not simulated. Visual effects are capped at 180 moving meshes. Browser rendering has not been verified.

## v0.7 Urban Life
HUD ringkas; katalog dan inspector tertutup saat awal. Escape menutup panel. Dealer Mobil ($1600) terbuka melalui Perdagangan Maritim, memerlukan dua pekerja dan jalan terhubung untuk penjualan. Kepemilikan mobil tumbuh harian berdasarkan upah setelah pajak dan kecukupan pangan; maksimal 12 mobil divisualisasikan. Tidak ada stok kendaraan impor atau rekening individu. Save lama tetap didukung. Pengujian browser belum dilakukan.

## v0.8 Viva El Presidente
Menu Negara: dukungan rakyat, tiga dekret, event setiap 20 hari, Radio Nasional, Percetakan Koran dan Monumen. Tombol mata menyembunyikan HUD; tekan lagi untuk kembali. Save lama tetap kompatibel. Dekret memberi bonus dukungan sementara, bukan simulasi distribusi pangan. Belum diuji visual di browser.

## v0.9 Living Island
Grafis: Low mematikan bayangan dan buih pantai; Medium/High menaikkan resolusi. Siklus siang/malam dapat dimatikan. Kapal dekoratif muncul setelah pelabuhan dibangun; tidak mengangkut stok secara fisik. Lampu aspal berubah warna saat malam. Animasi mengikuti waktu simulasi. Konstruksi bertahap dan pathfinding pejalan kaki belum diterapkan.
