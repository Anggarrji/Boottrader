# 📍 Web Pelacakan Lokasi Melalui Link Video

Sistem pelacakan lokasi real-time yang canggih dengan integrasi video streaming. Aplikasi ini memungkinkan pengguna untuk berbagi lokasi mereka secara real-time melalui link yang dapat diakses oleh orang lain.

## ✨ Fitur Utama

- 🎥 **Integrasi Video Stream** - Akses kamera untuk video preview saat tracking
- 📍 **Pelacakan Lokasi Real-time** - Update lokasi secara otomatis menggunakan GPS
- 🔗 **Link Sharing** - Generate link unik untuk berbagi tracking
- 📱 **QR Code** - Generate QR code untuk akses mudah dari mobile
- 🗺️ **Peta Interaktif** - Visualisasi lokasi menggunakan Leaflet Maps
- 📊 **Riwayat Lokasi** - Simpan dan tampilkan history pergerakan
- 📥 **Export Data** - Download data tracking dalam format JSON
- 🎯 **Akurasi Tinggi** - High accuracy GPS tracking
- ♻️ **Auto Refresh** - Update otomatis setiap 5 detik untuk viewer
- 📈 **Statistik Real-time** - Monitor sesi aktif dan update

## 🚀 Cara Menggunakan

### Opsi 1: Standalone HTML (Tanpa Server)

Buka file `location-tracker.html` langsung di browser:

```bash
# Dengan Python
python -m http.server 8000

# Atau dengan Node.js
npx http-server -p 8000

# Akses di browser
http://localhost:8000/location-tracker.html
```

### Opsi 2: Full Stack Application (Dengan Server API)

1. **Install Dependencies**

```bash
npm install
```

2. **Jalankan Server**

```bash
npm start
```

3. **Akses Aplikasi**

```
http://localhost:3000
```

Server akan menyediakan:
- Frontend di root path `/`
- API endpoints di `/api/*`
- Auto cleanup untuk sesi lama

## 📖 Panduan Penggunaan

### Untuk Pembuat Tracking:

1. **Buka aplikasi** di browser Anda
2. **Klik "Mulai Pelacakan"** - Izinkan akses kamera dan lokasi
3. **Generate Link** - Klik tombol "Generate Link" setelah lokasi terdeteksi
4. **Bagikan Link/QR Code** - Salin link atau scan QR code untuk berbagi

### Untuk Viewer:

1. **Terima link** dari pembuat tracking
2. **Buka link** di browser atau masukkan ID tracking
3. **Lihat lokasi real-time** - Peta dan data lokasi akan ditampilkan
4. **Auto-refresh** - Data akan update otomatis setiap 5 detik

## 🔧 Struktur File

```
.
├── location-tracker.html    # Standalone version (client-side only)
├── tracker-app.html         # Full version with API integration
├── server.js                # Node.js Express server
├── package.json             # NPM dependencies
└── README.md               # Dokumentasi
```

## 🌐 API Endpoints

### POST `/api/tracking/create`
Membuat sesi tracking baru
- Response: `{ sessionId, trackingUrl }`

### POST `/api/tracking/:sessionId/location`
Update lokasi untuk sesi tertentu
- Body: `{ latitude, longitude, accuracy, timestamp }`

### GET `/api/tracking/:sessionId`
Mendapatkan data tracking
- Response: `{ session, history }`

### POST `/api/tracking/:sessionId/stop`
Menghentikan sesi tracking

### GET `/api/tracking/all`
List semua sesi (untuk monitoring)

### GET `/api/health`
Health check endpoint

## 🔒 Keamanan & Privacy

- ⚠️ **Aplikasi ini untuk demo/development** - Jangan gunakan untuk data sensitif tanpa proper security
- 🔐 Data disimpan di memori (hilang saat server restart)
- 🚫 Tidak ada autentikasi - siapapun dengan link dapat melihat lokasi
- 💾 Untuk production, implementasikan:
  - Database persistent (MongoDB, PostgreSQL, dll)
  - Authentication & Authorization
  - HTTPS/SSL
  - Rate limiting
  - Data encryption

## 🛠️ Teknologi yang Digunakan

### Frontend:
- HTML5 Geolocation API
- WebRTC getUserMedia (untuk video)
- Leaflet.js (peta interaktif)
- QRCode.js (generate QR code)
- Vanilla JavaScript (no framework)

### Backend:
- Node.js
- Express.js
- CORS
- UUID

## 📱 Browser Support

- ✅ Chrome/Edge (Desktop & Mobile)
- ✅ Firefox (Desktop & Mobile)
- ✅ Safari (Desktop & Mobile)
- ⚠️ Requires HTTPS for production (Geolocation API requirement)

## 🎨 Customization

### Mengubah Interval Update:
```javascript
// Di tracker-app.html, cari baris:
updateInterval = setInterval(() => refreshTracking(), 5000);
// Ubah 5000 (ms) sesuai kebutuhan
```

### Mengubah Map Provider:
```javascript
// Ganti dengan provider lain (Mapbox, Google Maps, dll)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
```

### Limit History:
```javascript
// Di server.js, cari:
if (history.length > 100) {
// Ubah 100 sesuai kebutuhan
```

## 🚧 Development

```bash
# Install dependencies
npm install

# Run in development mode with auto-reload
npm run dev

# Run in production mode
npm start
```

## 📝 TODO / Improvements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Private tracking mode
- [ ] Multiple device tracking
- [ ] Geofencing alerts
- [ ] Speed & altitude tracking
- [ ] Distance calculator
- [ ] Share via WhatsApp/Telegram
- [ ] Mobile app (React Native/Flutter)
- [ ] Offline support (PWA)

## ⚠️ Disclaimer

Aplikasi ini dibuat untuk tujuan edukasi dan demo. Penggunaan untuk tracking tanpa izin adalah ilegal. Pastikan Anda memiliki consent dari pihak yang dilacak.

## 📄 License

MIT License - Bebas digunakan untuk personal dan komersial

## 🤝 Kontribusi

Pull requests welcome! Untuk perubahan besar, buka issue terlebih dahulu.

---

Dibuat dengan ❤️ untuk kebutuhan pelacakan lokasi real-time