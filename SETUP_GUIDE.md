# Setup Guide - MT5 Trading Bot

## ✅ Status: APLIKASI SUDAH SIAP DIGUNAKAN!

Server sudah running di: **http://localhost:5000**

## 🎯 Langkah-Langkah Penggunaan

### 1. Akses Aplikasi
Buka browser dan kunjungi:
```
http://localhost:5000
```

### 2. Login ke MT5
Anda akan melihat halaman login dengan 3 field:

**Untuk Testing (Tanpa MT5 Real):**
```
Server: MetaQuotes-Demo
Login: 12345678
Password: test123
```
*Aplikasi akan simulasi koneksi untuk testing*

**Untuk MT5 Real:**
```
Server: [Server broker Anda]
Login: [Nomor akun MT5]
Password: [Password MT5]
```

### 3. Setelah Login

Anda akan masuk ke dashboard dengan menu:

#### 📊 Overview
- Lihat informasi akun (Balance, Equity, Margin, Profit)
- Monitor harga market real-time
- Lihat posisi terbuka

#### 🤖 Bot Control
- **Untuk Mulai Bot Otomatis:**
  1. Pilih strategi (Scalping recommended untuk pemula)
  2. Set risk per trade (1% = aman)
  3. Set max daily trades (10 = aman)
  4. Klik **"Start Bot"**
  5. Bot akan mulai trading otomatis!

- **Status Bot:**
  - Dot hijau berkedip = Bot jalan
  - Statistik trading ditampilkan real-time

#### 📈 Manual Trade
- **Untuk Trading Manual:**
  1. Pilih symbol (contoh: EURUSD)
  2. Pilih BUY atau SELL
  3. Set volume (0.01 untuk test)
  4. (Optional) Set Stop Loss & Take Profit
  5. Klik **"Place Trade"**

#### 💼 Positions
- Lihat semua posisi terbuka
- Klik "Close" untuk tutup posisi
- Monitor profit/loss real-time

#### 📝 Logs
- Lihat semua aktivitas sistem
- Monitor error dan warning
- History lengkap

## 🎮 Demo Mode

Aplikasi ini berjalan dalam **demo mode** untuk testing:
- Simulasi koneksi MT5
- Data demo untuk testing
- Semua fitur bisa dicoba
- Tidak perlu MT5 real

## 🔧 Konfigurasi

### Mengubah Port
Edit file `.env`:
```bash
PORT=8080
```

Restart server:
```bash
npm start
```

### Menambah Symbol
Edit `src/backend/mt5Connection.js`, method `getSymbols()`

### Custom Strategi
Edit `src/backend/tradingBot.js`, method `analyzeMarket()`

## 📱 Akses dari Device Lain

Jika ingin akses dari HP/tablet di network yang sama:

1. Cari IP address server:
```bash
hostname -I
```

2. Akses dari device lain:
```
http://[IP_ADDRESS]:5000
```

Contoh: `http://192.168.1.100:5000`

## 🚀 Commands Penting

### Start Server
```bash
npm start
```
atau
```bash
./start.sh
```

### Stop Server
```bash
# Tekan Ctrl+C di terminal
```

### Restart Server
```bash
# Stop dulu (Ctrl+C)
# Lalu start lagi
npm start
```

### Build Frontend (jika ada perubahan)
```bash
npm run build
```

### Development Mode (untuk development)
```bash
# Terminal 1: Backend
npm start

# Terminal 2: Frontend dengan hot reload
npm run dev-frontend
```

## 📊 Monitoring

### Check Logs
```bash
# Lihat semua log
cat logs/combined.log

# Lihat error only
cat logs/error.log

# Monitor real-time
tail -f logs/combined.log
```

### Check Server Status
```bash
# Test API
curl http://localhost:5000/api/status

# Check process
ps aux | grep node
```

## 🎯 Rekomendasi Penggunaan

### Untuk Pemula:
1. ✅ Gunakan demo mode dulu
2. ✅ Test semua fitur
3. ✅ Pahami cara kerja bot
4. ✅ Monitor logs
5. ✅ Baru gunakan MT5 real

### Setting Aman:
- **Risk per trade**: 0.5% - 1%
- **Max daily trades**: 5 - 10
- **Strategy**: Scalping atau Day Trading
- **Volume**: 0.01 - 0.1 lots

### Setting Agresif:
- **Risk per trade**: 2% - 3%
- **Max daily trades**: 20 - 50
- **Strategy**: Trend Following
- **Volume**: 0.5 - 1.0 lots

## 🎊 Fitur Unggulan

### 1. Stabilitas
- ✅ Error handling lengkap
- ✅ Auto-reconnect
- ✅ Graceful shutdown
- ✅ Recovery mechanism

### 2. Performa
- ✅ Fast response time
- ✅ Efficient updates
- ✅ Low memory usage
- ✅ Scalable architecture

### 3. Keamanan
- ✅ Secure connection
- ✅ Input validation
- ✅ Error sanitization
- ✅ Logging semua aktivitas

### 4. User Experience
- ✅ Intuitive interface
- ✅ Clear feedback
- ✅ Smooth animations
- ✅ Professional design

## 📞 Troubleshooting

### Port sudah digunakan?
```bash
# Check port 5000
lsof -i :5000

# Atau gunakan port lain
PORT=8080 npm start
```

### Dependencies error?
```bash
# Reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build error?
```bash
# Clear cache dan rebuild
rm -rf dist
npm run build
```

## 🎉 Selamat!

Aplikasi MT5 Trading Bot Anda sudah siap digunakan!

**Next Steps:**
1. Akses http://localhost:5000
2. Login dengan credentials
3. Test bot di demo mode
4. Monitor hasilnya
5. Sesuaikan strategi

**Happy Trading! 🚀📈💰**
