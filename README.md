# Diary App – Praktikum 09 (CRUD Dasar)

Aplikasi buku harian (diary) berbasis mobile dengan fitur CRUD yang terhubung ke REST API dan database MySQL.

## Identitas

| | |
|---|---|
| **Nama** | Diana Anis Fardah |
| **NIM** | 2430511046 |
| **Kelas** | 5C |
| **Mata Kuliah** | Mobile Multi Platform |
| **Program Studi** | Teknik Informatika |
| **Universitas** | Universitas Muhammadiyah Sukabumi |

## Fitur

- **Read** – menampilkan daftar diary dan detail diary
- **Create** – menambah diary baru (judul, isi, mood)
- **Update** – mengubah diary
- **Delete** – menghapus diary (dengan konfirmasi)
- **Favorit** – menandai diary favorit dan melihatnya di tab Favorit

## Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React Native, Expo, Expo Router |
| State | Redux Toolkit, React-Redux |
| Komunikasi data | Fetch API, `createAsyncThunk` |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Pengujian API | Postman |

## Struktur Folder

```
mobile-programming/
├── backend/            # REST API (Express.js + MySQL)
│   ├── src/server.js
│   ├── schema.sql
│   ├── package.json
│   └── .env.example
└── diary-app9/         # Aplikasi React Native (Expo)
    ├── app/            # Halaman (Home, Favorit, Tambah, Detail, Edit)
    ├── src/            # api.ts, diarySlice.ts, store.ts, hooks.ts, dll
    └── .env.example
```

## Cara Menjalankan

### 1. Prasyarat
- Node.js dan npm
- MySQL Server (misalnya lewat XAMPP) dan phpMyAdmin
- Postman (untuk menguji API)

### 2. Siapkan database
1. Nyalakan MySQL.
2. Buka phpMyAdmin, tab **SQL**.
3. Jalankan seluruh isi `backend/schema.sql`.

### 3. Jalankan backend
```bash
cd backend
npm install
```
Salin `.env.example` menjadi `.env`, lalu sesuaikan `DB_USER` dan `DB_PASSWORD` dengan MySQL kamu.
```bash
npm run dev
```
Backend berjalan di `http://localhost:3000`. Cek di browser: `http://localhost:3000/api/diaries`.

### 4. Jalankan aplikasi mobile
Buka terminal baru:
```bash
cd diary-app9
npm install
```
Salin `.env.example` menjadi `.env`. Untuk web, isinya:
```
EXPO_PUBLIC_API_URL=http://localhost:3000
```
Untuk HP dengan Expo Go, ganti `localhost` dengan IPv4 laptop (cek dengan `ipconfig`) dan pastikan satu jaringan Wi-Fi.
```bash
npx expo start -c
```
Tekan **w** untuk membuka versi web.

> Jika tampilan web kosong atau tanpa gaya, pastikan pada `app.json` bagian `web` memakai `"output": "single"`.

## Endpoint API

| Method | URL | Fungsi |
|---|---|---|
| GET | `/api/diaries` | Ambil semua diary |
| GET | `/api/diaries/:id` | Ambil satu diary |
| POST | `/api/diaries` | Tambah diary |
| PUT | `/api/diaries/:id` | Ubah diary |
| PATCH | `/api/diaries/:id/favorite` | Balik status favorit |
| DELETE | `/api/diaries/:id` | Hapus diary |

## Alur Data

```
Screen -> dispatch -> createAsyncThunk -> api.ts (fetch) -> Express -> MySQL
                                                                     |
Tampilan diperbarui <- Redux Store <- JSON response <----------------+
```
