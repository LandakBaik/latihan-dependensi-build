# Latihan Dependensi & Build

## Prasyarat
- Node.js 20.x (gunakan `nvm use` jika ada)
- Docker (opsional, untuk latihan container)

## Setup
```bash
npm install # pertama kali, untuk membuat lockfile
```

## Menjalankan
```bash
npm start
```
Buka http://localhost:3000

## Latihan yang Bisa Dilakukan
1. **Lockfile**: Perhatikan `package-lock.json` terbentuk. Commit file ini.
2. **Reproducible install**: Hapus `node_modules`, lalu jalankan `npm ci`. Bandingkan hasilnya.
3. **Audit keamanan**: Jalankan `npm audit` dan perbaiki jika ada temuan.
4. **Build Docker**: `docker build -t latihan-app:1.0.0 .` lalu `docker run -p 3000:3000 latihan-app:1.0.0`
5. **Pin versi**: Coba ubah `express` menjadi `^4.18.2` di `package.json`, jalankan `npm install`, lalu kembalikan ke versi exact dan `npm ci`.
