# 📋 Setup RLS Policies untuk Supabase

Dokumen ini menjelaskan bagaimana setup RLS (Row Level Security) policies di Supabase agar CRUD berfungsi dengan baik setelah login.

## 🔧 Langkah-Langkah Setup

### 1. **Buka Supabase Dashboard**

- Login ke https://app.supabase.com
- Pilih project Anda: `spk-fix`

### 2. **Setup RLS untuk Tabel `kriteria`**

Buka menu **Authentication** → **Policies** → Pilih tabel `kriteria`

**Policy 1: Baca data untuk authenticated users**

- Name: `Allow authenticated to read kriteria`
- Command: `SELECT`
- Untuk: `authenticated` role
- With check: `true` (atau kosongkan jika tidak ada kondisi)
- Clause: Kosongkan (atau gunakan default)

**Policy 2: Tambah data untuk authenticated users**

- Name: `Allow authenticated to insert kriteria`
- Command: `INSERT`
- Untuk: `authenticated` role
- With check: `true`

**Policy 3: Edit data untuk authenticated users**

- Name: `Allow authenticated to update kriteria`
- Command: `UPDATE`
- Untuk: `authenticated` role
- Using: `true` (untuk melihat row yang bisa di-update)
- With check: `true`

**Policy 4: Hapus data untuk authenticated users**

- Name: `Allow authenticated to delete kriteria`
- Command: `DELETE`
- Untuk: `authenticated` role
- Using: `true`

### 3. **Setup RLS untuk Tabel `alternatif`**

Buka menu **Authentication** → **Policies** → Pilih tabel `alternatif`

**Policy 1: Baca data untuk authenticated users**

- Name: `Allow authenticated to read alternatif`
- Command: `SELECT`
- Untuk: `authenticated` role
- With check: `true`

**Policy 2: Tambah data untuk authenticated users**

- Name: `Allow authenticated to insert alternatif`
- Command: `INSERT`
- Untuk: `authenticated` role
- With check: `true`

**Policy 3: Edit data untuk authenticated users**

- Name: `Allow authenticated to update alternatif`
- Command: `UPDATE`
- Untuk: `authenticated` role
- Using: `true`
- With check: `true`

**Policy 4: Hapus data untuk authenticated users**

- Name: `Allow authenticated to delete alternatif`
- Command: `DELETE`
- Untuk: `authenticated` role
- Using: `true`

### 4. **Setup RLS untuk Tabel `penilaian` (jika ada)**

Terapkan policy yang sama seperti di atas untuk tabel `penilaian`.

## 🔐 Catatan Penting

### Mengapa RLS Penting?

✅ **Keamanan**: Data hanya bisa diakses oleh user yang sudah login
✅ **Privacy**: Mencegah akses data dari client side jika belum authenticated
✅ **Best Practice**: Standar industri untuk aplikasi dengan database publik

### Perbedaan Local vs Vercel

- **Local (Localhost)**: Browser tidak mengirim JWT token dengan benar → mungkin terlihat bekerja tanpa RLS
- **Vercel**: Environment yang strict, RLS harus properly configured

### Jika Ingin Testing Tanpa RLS (NOT RECOMMENDED)

⚠️ **Jangan lakukan ini untuk production!**

Jika ingin testing, disable RLS sementara:

1. Buka table di Supabase
2. Klik "Edit" → "Disable RLS"
3. Pilih **Disable** (warning akan muncul)

Tapi setelah testing, **HARUS di-enable kembali** dengan policy yang sesuai!

## ✨ Membuat User Test

Untuk testing, buat user di Supabase:

1. Buka **Authentication** → **Users**
2. Klik **Add User** → **Create New User**
3. Email: `test@example.com`
4. Password: `TestPassword123!` (minimal 6 karakter, sebaiknya lebih kuat)
5. Klik **Create**

Gunakan kredensial ini di login page aplikasi Anda.

## 🚀 Verifikasi Setelah Setup

1. Buka aplikasi di Vercel
2. Login dengan user yang sudah dibuat
3. Coba:
   - ✅ Tambah kriteria
   - ✅ Edit kriteria
   - ✅ Hapus kriteria
   - ✅ Lihat data kriteria di Supabase Dashboard
   - ✅ Tambah alternatif
   - ✅ Edit alternatif
   - ✅ Hapus alternatif
   - ✅ Lihat data alternatif di Supabase Dashboard

Jika semua berhasil ✅ maka setup RLS sudah benar!

## 📞 Troubleshooting

### Error: "Unauthorized" atau data tidak tampil

**Solusi**: Pastikan RLS policy untuk SELECT sudah dibuat dan enabled

### Error: "Permission denied" saat INSERT/UPDATE/DELETE

**Solusi**: Pastikan policy untuk INSERT/UPDATE/DELETE sudah dibuat dengan role `authenticated`

### Masih tidak berfungsi setelah setup policy?

1. Refresh browser (Ctrl+F5)
2. Clear cache browser (Ctrl+Shift+Delete)
3. Logout dan login ulang
4. Cek browser console untuk error messages (F12)

---

**Setelah semua setup selesai, aplikasi Anda akan aman dan fully functional di Vercel! 🎉**
