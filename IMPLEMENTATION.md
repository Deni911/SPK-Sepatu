# 🚀 Implementasi Authentication & RLS untuk SPK RunChoice

## 📌 Ringkasan Masalah & Solusi

### Masalah yang Dihadapi:

1. **CRUD tidak berfungsi di Vercel** - Hanya notifikasi sukses tapi data tidak benar-benar berubah
   - **Penyebab**: RLS diaktifkan tapi aplikasi tidak mengirim JWT token (belum login)
2. **Data alternatif tidak tampil** - Hanya data kriteria yang visible
   - **Penyebab**: RLS policy tidak memungkinkan SELECT data tanpa authentication
3. **Ingin menambahkan fitur login**
   - **Solusi**: Gunakan Supabase Auth built-in

---

## ✅ Perubahan yang Sudah Dilakukan

### **1. Update `supabaseConfig.js`** ✓

Ditambahkan 5 fungsi auth:

- `loginUser(email, password)` - Login dengan email/password
- `signUpUser(email, password)` - Registrasi user baru
- `logoutUser()` - Logout
- `getCurrentUser()` - Cek user yang sedang login
- `onAuthStateChange(callback)` - Subscribe ke perubahan auth state

### **2. Buat `login.html`** ✓

- File login page dengan UI yang menarik (design sama dengan formlogin.html)
- Support login dan registrasi
- Terintegrasi dengan Supabase Auth
- Auto-redirect ke index.html setelah login berhasil

### **3. Update `script.js`** ✓

Ditambahkan auth logic:

- `checkAuth()` - Cek session saat page load, redirect ke login jika belum auth
- `setupUserHeader()` - Tampilkan logout button dan user email
- `handleLogout()` - Handle logout
- `onAuthStateChange()` - Subscribe ke perubahan session
- Data hanya load setelah user terautentikasi

---

## 🔧 Langkah-Langkah Setup (PENTING!)

### **A. Enable Supabase Auth**

1. Buka https://app.supabase.com → Project Anda
2. Buka menu **Authentication** → **Providers**
3. Pastikan **Email** provider sudah enabled (biasanya sudah default)

### **B. Setup RLS Policies (CRITICAL)**

**BACA FILE: `RLS_POLICIES_SETUP.md` untuk detail lengkap**

Singkatnya:

- Buka **Authentication** → **Policies**
- Untuk setiap table (`kriteria`, `alternatif`, `penilaian`):
  - Buat 4 policy: SELECT, INSERT, UPDATE, DELETE
  - Set untuk role `authenticated`

**JANGAN LUPA**: Tanpa ini, CRUD akan tetap tidak bekerja!

### **C. Deploy di Vercel**

```bash
# Pastikan semua file sudah terupdate:
# ✓ supabaseConfig.js
# ✓ script.js
# ✓ index.html
# ✓ login.html
# ✓ db.js

# Push ke GitHub, Vercel akan auto-deploy
```

### **D. Membuat User Test**

Di Supabase Dashboard:

1. Buka **Authentication** → **Users**
2. Klik **Add User**
3. Email: `test@example.com`
4. Password: `Test12345!`
5. Klik **Create**

Gunakan kredensial ini di login page aplikasi.

---

## 🎯 Testing Checklist

Setelah semua setup, test dengan:

- [ ] Buka aplikasi di localhost atau Vercel
- [ ] Diarahkan ke login page? ✓
- [ ] Bisa register akun baru? ✓
- [ ] Bisa login dengan akun test? ✓
- [ ] Diarahkan ke index.html setelah login? ✓
- [ ] Logout button visible di header? ✓
- [ ] Email user tampil di header? ✓
- [ ] Bisa tambah kriteria? ✓
- [ ] Data kriteria muncul di Supabase? ✓
- [ ] Bisa edit kriteria? ✓
- [ ] Bisa hapus kriteria? ✓
- [ ] Bisa lihat data alternatif? ✓ (PENTING: sebelumnya tidak muncul)
- [ ] Bisa tambah alternatif? ✓
- [ ] Bisa edit alternatif? ✓
- [ ] Bisa hapus alternatif? ✓
- [ ] Logout berfungsi? ✓

---

## 📂 File Structure

```
spk-fix/
├── index.html              (Main app - sekarang protected)
├── login.html              (Login page - BARU)
├── script.js               (Updated - auth check added)
├── db.js                   (Unchanged)
├── supabaseConfig.js       (Updated - auth functions added)
├── style.css               (Unchanged)
├── formlogin.html          (Bisa dihapus jika sudah tidak digunakan)
├── RLS_POLICIES_SETUP.md   (Dokumentasi RLS - BARU)
└── IMPLEMENTATION.md       (File ini)
```

---

## 🔐 Keamanan

### ✅ Secure Implementation:

- User data terenkripsi di Supabase
- JWT token otomatis di-generate saat login
- RLS policies memastikan data hanya accessible oleh user yang authorized
- Password tidak disimpan di client side

### ⚠️ Best Practices:

- Jangan share SUPABASE_URL dan SUPABASE_ANON_KEY yang sensitive
- Anon key untuk public access, tidak perlu disembunyikan
- RLS policies HARUS enabled di production

---

## 🆘 FAQ & Troubleshooting

### Q: Mengapa data masih tidak muncul setelah setup?

**A**: Kemungkinan RLS policy belum dibuat dengan benar. Cek:

1.  Tabel sudah enable RLS? (lihat di SQL Editor → Policies)
2.  Policy untuk SELECT sudah ada untuk `authenticated` role?
3.  Sudah refresh browser dan login ulang?

### Q: Bagaimana cara test RLS di localhost?

**A**: Sama seperti production:

1.  Login di login.html
2.  Browser akan menyimpan session
3.  Index.html akan load data dengan JWT token
4.  RLS policies akan apply

### Q: Apakah perlu ganti ANON_KEY?

**A**: Tidak perlu. Anon key untuk public access sudah cukup aman dengan RLS.

### Q: Data alternatif masih tidak muncul?

**A**: 100% karena:

1.  RLS policy di tabel `alternatif` belum dibuat
2.  Atau policy tidak include `authenticated` role
3.  Solusi: Buat SELECT policy untuk `alternatif` dengan role `authenticated`

---

## 📚 Resources

- Supabase Docs: https://supabase.com/docs
- Supabase Auth: https://supabase.com/docs/guides/auth
- RLS Policies: https://supabase.com/docs/guides/auth/row-level-security

---

## ⏭️ Next Steps

1. ✅ Implement perubahan di atas
2. ✅ Setup RLS policies di Supabase
3. ✅ Test di localhost
4. ✅ Deploy ke Vercel
5. ✅ Test di production Vercel
6. ✅ Buat beberapa user test
7. ✅ Monitor dan ensure semua CRUD bekerja

---

**Setelah setup selesai, SPK RunChoice Anda akan:**

- ✅ Aman (authentication required)
- ✅ Fully functional (CRUD works)
- ✅ Production-ready (Vercel deployable)

**Good luck! 🚀**
