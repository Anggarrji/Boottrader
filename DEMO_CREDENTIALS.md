# Demo Credentials untuk Testing

## Cara Mendapatkan Akun Demo MT5

### Opsi 1: MetaQuotes Demo
1. Download MetaTrader 5
2. Buka aplikasi MT5
3. File → Open an Account
4. Pilih "MetaQuotes-Demo"
5. Isi form registrasi demo
6. Catat: Server, Login, Password

### Opsi 2: Broker Demo (Recommended)

**ICMarkets Demo:**
- Website: https://www.icmarkets.com
- Buat akun demo MT5
- Server: `ICMarkets-Demo`

**XM Demo:**
- Website: https://www.xm.com
- Buat akun demo MT5
- Server: `XMGlobal-MT5`

**Exness Demo:**
- Website: https://www.exness.com
- Buat akun demo MT5
- Server: `Exness-MT5`

## Format Login

Setelah mendapat akun demo, gunakan format ini di aplikasi:

```
Server: [Nama Server dari Broker]
Login: [Nomor Akun, biasanya 8-10 digit]
Password: [Password yang Anda buat/terima]
```

## Contoh (Ilustrasi):

```
Server: MetaQuotes-Demo
Login: 12345678
Password: YourPassword123
```

## Testing Aplikasi

Untuk testing aplikasi tanpa koneksi MT5 real:
1. Masukkan server, login, dan password apa saja
2. Aplikasi akan simulasi koneksi
3. Anda bisa test semua fitur dengan data demo

**Note:** Aplikasi ini menggunakan simulasi untuk demo. Untuk koneksi MT5 real, perlu integrasi dengan MT5 API yang sebenarnya.

## Keamanan

⚠️ **PENTING:**
- Jangan share credentials MT5 Anda
- Gunakan akun demo untuk testing
- Jangan commit file .env ke git
- Password tidak disimpan di browser

## Next Steps

Setelah punya akun demo:
1. Login ke aplikasi
2. Test bot dengan risk rendah
3. Monitor hasilnya di tab Logs
4. Adjust strategi sesuai kebutuhan
5. Jika puas, baru gunakan akun live

## Support

Jika kesulitan mendapat akun demo, bisa:
1. Hubungi customer service broker
2. Cari tutorial di YouTube
3. Baca dokumentasi broker
