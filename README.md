# MT5 Trading Bot - Automated Trading System

Aplikasi web bot trading otomatis yang dapat terhubung ke MetaTrader 5 (MT5) dengan fitur lengkap untuk trading otomatis 24 jam.

## Fitur Utama

### 1. Koneksi MT5
- Login dengan server, username, dan password MT5
- Koneksi real-time ke akun trading
- Monitoring status koneksi

### 2. Bot Trading Otomatis
- Trading otomatis 24 jam
- Multiple strategi trading (Scalping, Day Trading, Swing, Trend Following)
- Pengaturan risk management
- Batas maksimal trade harian
- Statistik trading real-time

### 3. Manual Trading
- Buka posisi manual
- Tutup posisi
- Set Stop Loss dan Take Profit
- Multiple pairs (EURUSD, GBPUSD, USDJPY, AUDUSD, XAUUSD)

### 4. Monitoring
- Dashboard real-time
- Informasi akun (Balance, Equity, Margin, Profit/Loss)
- Daftar posisi terbuka
- Harga market live
- System logs

### 5. Logging System
- Log semua aktivitas trading
- Log error dan warning
- History lengkap transaksi

## Instalasi

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Akun MT5 (demo atau live)

### Langkah Instalasi

1. Install dependencies:
```bash
npm install
```

2. Setup environment variables:
```bash
cp .env.example .env
```

3. Edit file `.env` dengan konfigurasi Anda (opsional):
```
PORT=5000
NODE_ENV=development
```

## Menjalankan Aplikasi

### Development Mode

1. Jalankan backend server:
```bash
npm start
```

2. Di terminal terpisah, jalankan frontend:
```bash
npm run dev-frontend
```

3. Buka browser di `http://localhost:3000`

### Production Build

1. Build frontend:
```bash
npm run build
```

2. Jalankan server:
```bash
npm start
```

3. Akses aplikasi di `http://localhost:5000`

## Cara Menggunakan

### 1. Login ke MT5
- Masukkan MT5 Server (contoh: MetaQuotes-Demo)
- Masukkan Login (nomor akun MT5)
- Masukkan Password
- Klik "Connect to MT5"

### 2. Menggunakan Bot Otomatis
- Pilih tab "Bot Control"
- Pilih strategi trading
- Set risk per trade (%)
- Set maksimal trade per hari
- Klik "Start Bot"
- Bot akan mulai trading otomatis

### 3. Manual Trading
- Pilih tab "Manual Trade"
- Pilih symbol (pair)
- Pilih type (BUY/SELL)
- Set volume (lots)
- Set Stop Loss dan Take Profit (opsional)
- Klik "Place Trade"

### 4. Monitor Posisi
- Tab "Positions" menampilkan semua posisi terbuka
- Klik "Close" untuk menutup posisi
- Profit/Loss ditampilkan real-time

### 5. Lihat Logs
- Tab "Logs" menampilkan semua aktivitas sistem
- Log otomatis refresh setiap 5 detik
- Klik "Refresh" untuk update manual

## Struktur Project

```
mt5-trading-bot/
├── src/
│   ├── backend/
│   │   ├── server.js          # Express server & API endpoints
│   │   ├── mt5Connection.js   # MT5 connection handler
│   │   ├── tradingBot.js      # Bot trading logic
│   │   └── logger.js          # Winston logging system
│   └── frontend/
│       ├── components/        # React components
│       ├── styles/           # CSS styles
│       ├── utils/            # Utility functions
│       ├── App.jsx           # Main app component
│       └── main.jsx          # Entry point
├── logs/                     # Log files
├── package.json
└── vite.config.js
```

## API Endpoints

- `POST /api/connect` - Connect to MT5
- `POST /api/disconnect` - Disconnect from MT5
- `GET /api/status` - Get connection and bot status
- `GET /api/account` - Get account information
- `GET /api/positions` - Get open positions
- `GET /api/symbols` - Get market symbols and prices
- `POST /api/bot/start` - Start trading bot
- `POST /api/bot/stop` - Stop trading bot
- `GET /api/bot/status` - Get bot status
- `POST /api/trade` - Place manual trade
- `POST /api/trade/close` - Close position
- `GET /api/logs` - Get system logs

## WebSocket

Real-time updates melalui WebSocket:
- Account updates setiap 2 detik
- Bot status changes
- Trade notifications
- Connection status

## Keamanan

- Password tidak disimpan di client
- Koneksi WebSocket untuk real-time updates
- Logging semua aktivitas
- Error handling lengkap

## Troubleshooting

### Bot tidak jalan
- Pastikan sudah connect ke MT5
- Check logs untuk error messages
- Pastikan konfigurasi bot sudah benar

### Koneksi gagal
- Periksa server name, login, dan password
- Pastikan MT5 server dapat diakses
- Check network connection

### Trade gagal
- Pastikan balance cukup
- Check margin requirements
- Verify symbol tersedia

## Support

Untuk bantuan lebih lanjut, check system logs di tab "Logs" atau file log di folder `logs/`.

## License

MIT License
