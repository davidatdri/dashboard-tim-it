# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Sinkronisasi ke Google Sheet

Tombol **"Kirim ke Google Sheet"** (hanya tampil untuk role Admin) mengirim data jadwal
periode yang sedang dibuka ke sebuah tab di Google Sheet, dalam format yang sama
dengan Export CSV (No, Anggota Tim, Slot, lalu kolom per tanggal).

Langkah setup (sekali saja):

1. Buka spreadsheet tujuan, lalu **Extensions > Apps Script**.
2. Tempel isi file [`docs/google-apps-script.gs`](./docs/google-apps-script.gs) ke editor
   (sudah menunjuk ke spreadsheet contoh; ganti `SPREADSHEET_ID` jika memakai sheet lain).
3. **Deploy > New deployment > Web app**, Execute as "Me", Who has access "Anyone".
4. Salin URL deployment (berakhiran `/exec`).
5. Salin `.env.example` menjadi `.env` (lokal) atau atur environment variable yang sama
   di platform hosting (Vercel/Netlify/dll):
   ```
   VITE_GOOGLE_SHEET_WEBAPP_URL=<URL Web App dari langkah 4>
   ```
6. Build ulang / redeploy dashboard. Tombol akan aktif otomatis saat env ini terisi.

Script hanya menambah/menimpa kolom tanggal milik bulan yang sedang aktif di dashboard —
kolom bulan lain yang sudah ada di tab tersebut tidak akan terhapus atau berubah.
