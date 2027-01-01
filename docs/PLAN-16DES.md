# Rencana 16 Des 2026 20:00 WIB — aktivasi API IRIS 5

1. Buka client.sign-speak.com, aktivasi pakai email sandixhunter@gmail.com, accept API terms.
2. Ambil API key → simpan `~/workspace/hackathons/iris5-sign-speak/.env` mode 600 (SIGNSPEAK_API_KEY=...). Jangan tampilkan di chat/log.
3. Tes hemat kuota (100 menit): 1 klip sample resmi Sign-Speak → POST /recognize-sign model iris.5.glance, catat latensi + bentuk respons persis, sesuaikan parser di public/index.html bila perlu.
4. Jalankan server/proxy.mjs dengan env, tes end-to-end lokal (mock → live).
5. Deploy: public/ ke GitHub Pages (repo sandi215/signpost), proxy ke host gratis; set window.SIGNPOST_PROXY; smoke-test URL live.
6. Sample mode juri: tombol klip contoh agar juri tanpa ASL bisa coba.
7. Demo video ≤3 mnt (Inggris, subtitle), YouTube unlisted.
8. Submit form sign-speak.com/hackathon target 29 Des: pitch, deskripsi, bagian baru = semua baru, link demo, video, integrasi API, repo publik sebagai verifikasi.
9. Awal Jan: pantau Gmail — affidavit pemenang wajib balik 1 hari kerja (±5 Jan).
