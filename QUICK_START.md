# Quick Start Guide - MT5 Trading Bot

## Cara Cepat Memulai

### 1. Install Dependencies (Sudah Selesai ✓)
```bash
npm install
```

### 2. Jalankan Aplikasi

**Opsi A: Menggunakan script (Recommended)**
```bash
./start.sh
```

**Opsi B: Manual**
```bash
npm start
```

### 3. Akses Aplikasi
Buka browser dan akses: **http://localhost:5000**

### 4. Login ke MT5
Di halaman login, masukkan:
- **Server**: Nama server MT5 Anda (contoh: MetaQuotes-Demo)
- **Login**: Nomor akun MT5 Anda
- **Password**: Password MT5 Anda

Klik **"Connect to MT5"**

### 5. Gunakan Bot

#### Bot Otomatis:
1. Klik menu **"Bot Control"**
2. Pilih strategi trading
3. Set risk per trade (default: 1%)
4. Set max trades per hari (default: 10)
5. Klik **"Start Bot"**
6. Bot akan trading otomatis!

#### Manual Trading:
1. Klik menu **"Manual Trade"**
2. Pilih symbol (EURUSD, GBPUSD, dll)
3. Pilih BUY atau SELL
4. Set volume (lots)
5. Set Stop Loss & Take Profit (opsional)
6. Klik **"Place Trade"**

### 6. Monitor Trading
- **Overview**: Lihat ringkasan akun dan market
- **Positions**: Monitor posisi terbuka
- **Logs**: Lihat semua aktivitas sistem

## Fitur Lengkap

✅ Koneksi ke MT5 dengan login/server/password
✅ Bot trading otomatis 24 jam
✅ Multiple strategi trading
✅ Manual trading
✅ Real-time monitoring
✅ System logging lengkap
✅ Risk management
✅ Stop Loss & Take Profit
✅ Dashboard modern dan responsive

## Port yang Digunakan
- **Backend API**: Port 5000
- **WebSocket**: Port 5000

## Troubleshooting

**Server tidak jalan?**
```bash
# Check apakah port 5000 sudah digunakan
lsof -i :5000

# Atau gunakan port lain
PORT=8080 npm start
```

**Tidak bisa connect ke MT5?**
- Pastikan server name benar
- Pastikan login dan password benar
- Check koneksi internet

**Bot tidak trading?**
- Pastikan sudah connect ke MT5
- Check logs untuk error
- Pastikan balance cukup

## Support
Lihat file README.md untuk dokumentasi lengkap.
