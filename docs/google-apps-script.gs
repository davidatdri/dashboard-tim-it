/**
 * Google Apps Script — Web App untuk menerima sinkronisasi data dari
 * Dashboard Task Management Tim IT (tombol "Kirim ke Google Sheet").
 *
 * CARA PASANG:
 * 1. Buka spreadsheet tujuan: https://docs.google.com/spreadsheets/d/1GR3Tl3le8ebQ9jMZCe_0jlmzen8ZoOwwUHX44uy-Y6c/edit
 * 2. Menu Extensions > Apps Script.
 * 3. Hapus kode default, tempel seluruh isi file ini.
 * 4. Pastikan SPREADSHEET_ID di bawah sudah sesuai (sudah diisi default).
 * 5. Klik Deploy > New deployment > pilih tipe "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone (atau "Anyone with Google account" jika ingin dibatasi,
 *      tapi browser perlu login Google saat itu juga)
 * 6. Salin URL Web App yang diberikan (diakhiri /exec).
 * 7. Set URL tsb sebagai environment variable VITE_GOOGLE_SHEET_WEBAPP_URL
 *    di tempat dashboard di-deploy (Vercel/Netlify/dll), lalu redeploy dashboard.
 *
 * PERILAKU:
 * - Setiap kali tombol "Kirim ke Google Sheet" ditekan, script ini akan:
 *   a. Mencari/membuat tab sheet sesuai nama periode (mis. "Des 2026").
 *   b. Mencari kolom-kolom tanggal yang cocok dengan header periode aktif
 *      (format "D/M/YY", mis. "1/12/26"). Jika sheet baru, header & kolom
 *      tanggal dibuat dari nol. Jika sheet sudah ada (mis. sudah berisi
 *      kolom bulan-bulan lain), HANYA kolom tanggal milik periode aktif
 *      yang ditambahkan/ditimpa — kolom bulan lain tidak disentuh.
 *   c. Mencari baris blok 5-slot milik tiap anggota (baris "Slot 1" dengan
 *      nama yang cocok di kolom B). Jika anggota belum ada barisnya,
 *      satu blok baru (5 baris) ditambahkan di bawah.
 *   d. Menulis ulang isi sel hanya pada kolom tanggal periode aktif untuk
 *      baris-baris anggota tsb (termasuk mengosongkan sel yang kosong di
 *      dashboard, supaya perubahan/penghapusan jadwal ikut tersinkron).
 */

var SPREADSHEET_ID = '1GR3Tl3le8ebQ9jMZCe_0jlmzen8ZoOwwUHX44uy-Y6c';

var COL_NO = 1; // kolom A
var COL_NAMA = 2; // kolom B
var COL_SLOT = 3; // kolom C
var FIRST_DAY_COL = 4; // kolom D = hari pertama periode
var TITLE_ROW = 1;
var HEADER_ROW = 2;
var FIRST_DATA_ROW = 3;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var payload = JSON.parse(e.postData.contents);
    var result = syncPeriodToSheet(payload);
    return jsonResponse({ ok: true, result: result });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function normalizeSheetName(name) {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function findSheetByLooseName(ss, name) {
  var target = normalizeSheetName(name);
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (normalizeSheetName(sheets[i].getName()) === target) {
      return sheets[i];
    }
  }
  return null;
}

// Fungsi bantu untuk debugging manual dari editor Apps Script: jalankan ini
// (pilih fungsi "listSheetNames" lalu klik Run) untuk melihat daftar nama tab
// persis apa adanya di Log (View > Logs / Executions), termasuk kalau ada
// spasi tak kasat mata di awal/akhir nama.
function listSheetNames() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  ss.getSheets().forEach(function (sh) {
    Logger.log('[' + sh.getName() + ']');
  });
}

function syncPeriodToSheet(payload) {
  if (!payload || !payload.sheetName || !Array.isArray(payload.dayHeaders) || !Array.isArray(payload.rows)) {
    throw new Error('Payload tidak lengkap (sheetName/dayHeaders/rows wajib ada).');
  }

  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  // Pencarian tab TIDAK persis string-equal: diabaikan beda huruf besar/kecil dan
  // spasi berlebih, supaya "Des 2026", "des  2026", " Des 2026 " dianggap sama —
  // ini mencegah script membuat tab baru hanya karena selisih spasi/kapital kecil.
  var sheet = findSheetByLooseName(ss, payload.sheetName);
  var isNewSheet = false;

  if (!sheet) {
    sheet = ss.insertSheet(payload.sheetName);
    isNewSheet = true;
    sheet.getRange(TITLE_ROW, COL_NAMA).setValue(
      'Task Management Tim IT - ' + (payload.periodLabel || payload.sheetName)
    );
    var newHeader = ['No', 'Anggota Tim', 'Slot'].concat(payload.dayHeaders);
    sheet.getRange(HEADER_ROW, 1, 1, newHeader.length).setValues([newHeader]);
  }

  // --- Cari/validasi kolom untuk tiap dayHeader, tambahkan kolom baru di akhir
  // header jika belum ada (tanpa menyentuh kolom tanggal periode lain). ---
  var lastCol = Math.max(sheet.getLastColumn(), FIRST_DAY_COL - 1);
  var headerRowValues = lastCol > 0 ? sheet.getRange(HEADER_ROW, 1, 1, lastCol).getValues()[0] : [];

  var headerTextToCol = {};
  headerRowValues.forEach(function (val, idx) {
    var text = String(val || '').trim();
    if (text) headerTextToCol[text] = idx + 1; // 1-indexed column
  });

  var dayColIndices = [];
  var newHeadersToAppend = [];
  payload.dayHeaders.forEach(function (h) {
    if (headerTextToCol[h]) {
      dayColIndices.push(headerTextToCol[h]);
    } else {
      dayColIndices.push(null); // isi nanti setelah kolom baru ditambahkan
      newHeadersToAppend.push(h);
    }
  });

  if (newHeadersToAppend.length > 0) {
    var appendStartCol = lastCol + 1;
    sheet
      .getRange(HEADER_ROW, appendStartCol, 1, newHeadersToAppend.length)
      .setValues([newHeadersToAppend]);
    var cursor = appendStartCol;
    for (var i = 0; i < dayColIndices.length; i++) {
      if (dayColIndices[i] === null) {
        dayColIndices[i] = cursor;
        cursor++;
      }
    }
    lastCol = cursor - 1;
  }

  // --- Cari baris "Slot 1" tiap anggota, atau buat blok 5 baris baru di bawah. ---
  var lastRow = Math.max(sheet.getLastRow(), FIRST_DATA_ROW - 1);
  var existingBlock = {}; // nama (lowercase, trim) -> baris awal blok (Slot 1)

  if (lastRow >= FIRST_DATA_ROW) {
    var namaCol = sheet.getRange(FIRST_DATA_ROW, COL_NAMA, lastRow - FIRST_DATA_ROW + 1, 1).getValues();
    var slotCol = sheet.getRange(FIRST_DATA_ROW, COL_SLOT, lastRow - FIRST_DATA_ROW + 1, 1).getValues();
    for (var r = 0; r < namaCol.length; r++) {
      var namaVal = String(namaCol[r][0] || '').trim();
      var slotVal = String(slotCol[r][0] || '').trim();
      // Sebagian baris lama menulis label slot sebagai "Slot 1" dan sebagian lain
      // hanya "1" (tanpa prefix) — keduanya harus dikenali sebagai baris Slot 1
      // milik anggota tsb, supaya tidak dianggap anggota baru dan menambah baris.
      if (namaVal && /^(slot\s*)?1$/i.test(slotVal)) {
        existingBlock[namaVal.toLowerCase()] = FIRST_DATA_ROW + r;
      }
    }
  }

  var memberBlocks = []; // { nama, no, startRow: baris Slot 1 }
  var seen = {};
  payload.rows.forEach(function (row) {
    var nama = String(row.nama || '').trim();
    if (!nama) return; // baris Slot 2-5 tidak membawa nama, dilewati di sini
    if (seen[nama.toLowerCase()]) return;
    seen[nama.toLowerCase()] = true;

    var startRow = existingBlock[nama.toLowerCase()];
    if (!startRow) {
      lastRow = Math.max(lastRow, FIRST_DATA_ROW - 1) + 1;
      startRow = lastRow;
      lastRow += 4; // blok 5 baris (slot 1-5)
      sheet.getRange(startRow, COL_NO).setValue(row.no || '');
      sheet.getRange(startRow, COL_NAMA).setValue(nama);
      for (var s = 1; s <= 5; s++) {
        sheet.getRange(startRow + (s - 1), COL_SLOT).setValue('Slot ' + s);
      }
    }
    memberBlocks.push({ nama: nama, startRow: startRow });
  });

  // --- Tulis nilai per baris, hanya pada kolom-kolom dayColIndices. ---
  var isContiguous =
    dayColIndices.length > 0 &&
    dayColIndices.every(function (c, idx) {
      return idx === 0 || c === dayColIndices[idx - 1] + 1;
    });

  var memberStartRowByName = {};
  memberBlocks.forEach(function (b) {
    memberStartRowByName[b.nama.toLowerCase()] = b.startRow;
  });

  var currentMemberName = null;
  var slotOffset = 0;
  payload.rows.forEach(function (row) {
    var nama = String(row.nama || '').trim();
    if (nama) {
      currentMemberName = nama;
      slotOffset = 0;
    } else {
      slotOffset++;
    }
    if (!currentMemberName) return;
    var startRow = memberStartRowByName[currentMemberName.toLowerCase()];
    if (!startRow) return;
    var targetRow = startRow + slotOffset;
    var values = row.values || [];

    if (isContiguous) {
      sheet.getRange(targetRow, dayColIndices[0], 1, values.length).setValues([values]);
    } else {
      for (var i = 0; i < values.length; i++) {
        sheet.getRange(targetRow, dayColIndices[i]).setValue(values[i]);
      }
    }
  });

  return {
    sheetName: sheet.getName(),
    isNewSheet: isNewSheet,
    membersWritten: memberBlocks.length,
    columnsWritten: dayColIndices.length
  };
}
