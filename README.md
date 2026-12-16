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

## CI/CD
Pipeline GitHub Actions (`.github/workflows/ci.yml`) menjalankan:
1. **build** — lint, test, build
2. **security-audit** — `npm audit --audit-level=high`
3. **docker-build** — build image container multi-stage
4. **reproducible-check** — verifikasi `npm ci` menghasilkan output identik

### Latihan CI
- Push ke branch `main` -> lihat pipeline berjalan
- Sengaja rusak `index.js` -> lihat pipeline gagal (fail fast)
- Tambah dependensi rentan -> lihat `security-audit` gagal
