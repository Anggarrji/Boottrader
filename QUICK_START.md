# 🚀 Quick Start Guide

## Pilihan 1: Langsung Pakai (Tanpa Install)

### Buka file HTML langsung:

```bash
# Di folder project, jalankan salah satu:

# Dengan Python 3
python3 -m http.server 8080

# Atau dengan Python 2
python -m SimpleHTTPServer 8080

# Atau dengan Node.js
npx http-server -p 8080

# Atau dengan PHP
php -S localhost:8080
```

Lalu buka browser: `http://localhost:8080/location-tracker.html`

## Pilihan 2: Full Application dengan Server API

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Jalankan Server
```bash
npm start
```

### Step 3: Buka Browser
```
http://localhost:3000/tracker-app.html
```

## 📱 Cara Menggunakan

### A. Membuat Tracking Link

1. Buka aplikasi di browser
2. Klik tombol **"🎬 Mulai Pelacakan"**
3. Izinkan akses **Kamera** dan **Lokasi** saat diminta
4. Tunggu hingga lokasi terdeteksi
5. Link tracking otomatis dibuat
6. **Salin link** atau **scan QR code** untuk dibagikan

### B. Melihat Tracking Orang Lain

1. Terima link tracking dari teman/keluarga
2. Buka link di browser
3. Atau masukkan **ID tracking** secara manual
4. Klik **"🔍 Lihat"**
5. Lokasi akan ditampilkan di peta

## 💡 Tips

### ✅ DO:
- Gunakan di **HTTPS** untuk production (requirement browser)
- Izinkan akses lokasi dan kamera
- Share link hanya ke orang yang dipercaya
- Gunakan WiFi untuk akurasi lebih baik

### ❌ DON'T:
- Jangan share link ke publik (tidak ada autentikasi)
- Jangan gunakan untuk data sensitif tanpa proper security
- Jangan lupa stop tracking saat selesai

## 🔧 Troubleshooting

### Kamera tidak muncul?
- Pastikan browser punya permission akses kamera
- Coba refresh halaman dan izinkan kembali
- Gunakan HTTPS (camera require secure context)

### Lokasi tidak akurat?
- Aktifkan GPS di device
- Gunakan WiFi untuk triangulation lebih baik
- Tunggu beberapa saat untuk GPS lock
- Pastikan tidak di dalam ruangan tertutup

### Link tidak bisa dibuka?
- Pastikan server masih running
- Check apakah ID tracking benar
- Coba refresh browser

### Error CORS?
- Pastikan server.js sudah enable CORS
- Atau gunakan Chrome dengan flag `--disable-web-security` (development only)

## 🌐 Deploy ke Internet

### Vercel (Recommended):
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Heroku:
```bash
# Login
heroku login

# Create app
heroku create nama-app-anda

# Deploy
git push heroku main
```

### Netlify:
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy
```

## 📞 Support

Jika ada masalah, check:
1. Browser console (F12) untuk error messages
2. Server logs jika pakai server API
3. README.md untuk dokumentasi lengkap

## 🎯 Next Steps

Setelah berhasil running:
1. ✅ Coba buat tracking link
2. ✅ Test share ke device lain
3. ✅ Explore export data feature
4. ✅ Customize sesuai kebutuhan
5. ✅ Deploy ke production jika perlu

---

Happy Tracking! 🎉
