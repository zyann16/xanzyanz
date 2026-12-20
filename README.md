# AM PREM
1. Supabase: buat project, jalankan `supabase-sql.sql` di SQL Editor, isi URL + anon key di `supabase-config.js`.
2. Masuk ke website, lalu di SQL Editor jalankan: `update users set role='DEV' where username='USERNAMEMU';`
3. Taruh `banner.mp4` di folder `banner/`. Lagu: taruh .mp3 di `music/` dan isi `music/playlist.json`:
   `[{"title":"Judul","file":"music/lagu.mp3"}]`
4. GitHub: upload semua file. Vercel: Import repo, tambah Environment Variable `KYZZ_KEY` (bila API butuh key), Deploy.
