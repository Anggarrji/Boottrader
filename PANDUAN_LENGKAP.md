# Panduan Lengkap - MT5 Trading Bot

## 🎯 Tentang Aplikasi

Aplikasi web bot trading otomatis yang dapat terhubung ke MetaTrader 5 (MT5) dengan fitur:
- ✅ Login dengan Server, Login, dan Password MT5
- ✅ Bot trading otomatis 24 jam non-stop
- ✅ Multiple strategi trading
- ✅ Manual trading
- ✅ Real-time monitoring
- ✅ System logging lengkap
- ✅ Dashboard modern dan responsive

## 📋 Persyaratan Sistem

- Node.js 18 atau lebih baru
- Browser modern (Chrome, Firefox, Edge, Safari)
- Akun MT5 (demo atau live)
- Koneksi internet stabil

## 🚀 Instalasi & Menjalankan

### Langkah 1: Install Dependencies
```bash
npm install
```

### Langkah 2: Jalankan Server
```bash
npm start
```
atau
```bash
./start.sh
```

### Langkah 3: Akses Aplikasi
Buka browser dan akses: **http://localhost:5000**

## 📱 Panduan Penggunaan

### 1. Halaman Login

Saat pertama kali membuka aplikasi, Anda akan melihat halaman login dengan 3 field:

**Field yang harus diisi:**
- **MT5 Server**: Nama server broker MT5 Anda
  - Contoh: `MetaQuotes-Demo`
  - Contoh: `ICMarkets-Demo`
  - Contoh: `XMGlobal-MT5`
  
- **Login**: Nomor akun MT5 Anda
  - Contoh: `12345678`
  
- **Password**: Password akun MT5 Anda

Setelah mengisi semua field, klik tombol **"Connect to MT5"**

### 2. Dashboard Utama

Setelah berhasil login, Anda akan masuk ke dashboard dengan menu di sidebar kiri:

#### Menu Sidebar:
- 📊 **Overview** - Ringkasan akun dan market
- 🤖 **Bot Control** - Kontrol bot otomatis
- 📈 **Manual Trade** - Trading manual
- 💼 **Positions** - Posisi terbuka
- 📝 **Logs** - System logs

#### Header (Atas):
Menampilkan informasi real-time:
- Balance (Saldo)
- Equity (Ekuitas)
- Profit/Loss (Untung/Rugi)
- Tombol Disconnect

### 3. Tab Overview

Menampilkan 3 panel utama:

**Panel 1: Account Information**
- Balance: Saldo akun
- Equity: Nilai ekuitas
- Margin: Margin terpakai
- Free Margin: Margin bebas
- Leverage: Leverage akun
- Profit/Loss: Total profit/loss

**Panel 2: Market Prices**
- Menampilkan harga real-time untuk:
  - EURUSD
  - GBPUSD
  - USDJPY
  - AUDUSD
  - XAUUSD (Gold)
- Menampilkan Bid, Ask, dan Spread

**Panel 3: Open Positions**
- Daftar semua posisi terbuka
- Informasi: Ticket, Symbol, Type, Volume, Open Price, S/L, T/P, Profit
- Tombol Close untuk menutup posisi

### 4. Tab Bot Control

**Status Bot:**
- Indikator hijau berkedip = Bot sedang jalan
- Indikator abu-abu = Bot berhenti

**Konfigurasi Bot:**

1. **Trading Strategy** (Strategi Trading)
   - Scalping: Trading cepat, profit kecil tapi sering
   - Day Trading: Trading dalam hari yang sama
   - Swing Trading: Trading beberapa hari
   - Trend Following: Ikuti trend pasar

2. **Risk per Trade (%)** (Risk per Transaksi)
   - Default: 1%
   - Range: 0.1% - 5%
   - Menentukan berapa persen dari balance untuk setiap trade

3. **Max Daily Trades** (Maksimal Trade per Hari)
   - Default: 10
   - Range: 1 - 100
   - Membatasi jumlah trade per hari

**Statistik Bot (saat jalan):**
- Strategy: Strategi yang digunakan
- Trades Today: Jumlah trade hari ini
- Total Trades: Total semua trade
- Win Rate: Persentase kemenangan
- Total Profit: Total profit/loss

**Tombol:**
- **Start Bot**: Mulai bot otomatis
- **Stop Bot**: Hentikan bot

### 5. Tab Manual Trade

Untuk trading manual:

1. **Symbol**: Pilih pair yang ingin di-trade
   - EURUSD, GBPUSD, USDJPY, AUDUSD, XAUUSD

2. **Type**: Pilih BUY atau SELL
   - BUY: Beli (prediksi harga naik)
   - SELL: Jual (prediksi harga turun)

3. **Volume**: Ukuran lot
   - Minimum: 0.01
   - Default: 0.01
   - Semakin besar volume, semakin besar profit/loss

4. **Stop Loss** (Opsional)
   - Harga untuk auto-close jika loss
   - Contoh: 1.1200

5. **Take Profit** (Opsional)
   - Harga untuk auto-close jika profit
   - Contoh: 1.1300

Klik **"Place Trade"** untuk eksekusi

### 6. Tab Positions

Menampilkan tabel semua posisi terbuka dengan informasi:
- Ticket number
- Symbol (pair)
- Type (BUY/SELL)
- Volume (lots)
- Open Price (harga pembukaan)
- Stop Loss
- Take Profit
- Profit/Loss saat ini
- Tombol Close

**Cara menutup posisi:**
Klik tombol **"Close"** di baris posisi yang ingin ditutup

### 7. Tab Logs

Menampilkan semua aktivitas sistem:
- Koneksi MT5
- Trade yang dibuka/ditutup
- Bot start/stop
- Error dan warning
- Timestamp setiap aktivitas

**Warna log:**
- 🔴 Merah: Error
- 🟡 Kuning: Warning
- 🔵 Biru: Info

Klik **"Refresh"** untuk update manual

## 🔧 Konfigurasi Lanjutan

### Mengubah Port Server
Edit file `.env`:
```
PORT=8080
```

### Mengubah Strategi Bot
Edit file `src/backend/tradingBot.js` untuk custom logic

### Menambah Symbol
Edit file `src/backend/mt5Connection.js` di method `getSymbols()`

## 📊 Cara Kerja Bot

1. **Bot Connect ke MT5**: Menggunakan credentials yang Anda masukkan
2. **Analisa Market**: Bot menganalisa market setiap 10 detik
3. **Generate Signal**: Bot menghasilkan signal BUY/SELL
4. **Execute Trade**: Jika signal valid, bot eksekusi trade
5. **Manage Position**: Bot monitor dan close posisi otomatis
6. **Risk Management**: Bot patuhi risk limit yang di-set

## 🛡️ Keamanan

- Password tidak disimpan di browser
- Semua aktivitas di-log
- Error handling lengkap
- WebSocket untuk real-time updates
- Disconnect otomatis jika ada masalah

## 💡 Tips Penggunaan

### Untuk Pemula:
1. Gunakan akun demo dulu
2. Set risk per trade rendah (0.5% - 1%)
3. Batasi max daily trades (5-10)
4. Monitor logs secara berkala
5. Mulai dengan strategi Scalping

### Untuk Advanced:
1. Customize strategi di `tradingBot.js`
2. Tambah indicator sendiri
3. Integrasi dengan API external
4. Setup multiple bot dengan config berbeda
5. Implement machine learning untuk signal

## 🔍 Monitoring & Analisa

### Real-time Monitoring:
- Dashboard update setiap 2 detik
- WebSocket untuk instant updates
- Posisi dan profit live

### Log Files:
Semua log tersimpan di folder `logs/`:
- `combined.log`: Semua log
- `error.log`: Hanya error
- `trades.log`: Log trading

### View Logs:
```bash
# Lihat semua log
cat logs/combined.log

# Lihat log error
cat logs/error.log

# Monitor log real-time
tail -f logs/combined.log
```

## ⚠️ Peringatan

1. **Trading memiliki risiko**: Jangan gunakan uang yang tidak siap hilang
2. **Test di demo dulu**: Selalu test strategi di akun demo
3. **Monitor terus**: Jangan tinggalkan bot tanpa monitoring
4. **Set stop loss**: Selalu gunakan stop loss untuk limit risk
5. **Backup data**: Backup logs dan konfigurasi secara berkala

## 🆘 Troubleshooting

### Bot tidak trading?
- ✅ Check koneksi MT5 (status badge harus "Connected")
- ✅ Check bot status (harus "Running")
- ✅ Check balance cukup untuk trade
- ✅ Check logs untuk error message
- ✅ Pastikan belum mencapai max daily trades

### Koneksi terputus?
- ✅ Check internet connection
- ✅ Check server MT5 masih online
- ✅ Check credentials masih valid
- ✅ Restart aplikasi

### Trade gagal?
- ✅ Check margin cukup
- ✅ Check symbol tersedia
- ✅ Check volume valid (min 0.01)
- ✅ Check market sedang buka

### Performance lambat?
- ✅ Tutup posisi yang tidak perlu
- ✅ Kurangi max daily trades
- ✅ Clear logs lama
- ✅ Restart aplikasi

## 📞 Support

Jika ada masalah:
1. Check file `logs/error.log`
2. Check tab "Logs" di aplikasi
3. Restart aplikasi
4. Check dokumentasi di README.md

## 🎓 Belajar Lebih Lanjut

### File Penting:
- `src/backend/server.js` - API endpoints
- `src/backend/mt5Connection.js` - MT5 connection logic
- `src/backend/tradingBot.js` - Bot trading logic
- `src/frontend/App.jsx` - Main React app
- `src/frontend/components/` - UI components

### Customize Bot:
Edit `src/backend/tradingBot.js`:
- Method `analyzeMarket()` - Logic analisa market
- Method `executeTrade()` - Logic eksekusi trade
- Method `manageOpenPositions()` - Logic manage posisi

## 🎉 Selamat Trading!

Bot Anda sudah siap digunakan. Mulai dengan akun demo, test strategi, dan monitor hasilnya. Good luck! 🚀
