// Tempel di Google Sheets: Ekstensi > Apps Script. Jalankan siapkan() satu kali.
function siapkan() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone('Asia/Jakarta');

  const k = ss.getSheetByName('Kunjungan') || ss.insertSheet('Kunjungan');
  if (k.getLastRow() === 0) k.appendRow(['Tanggal', 'Waktu (WIB)', 'Sumber', 'Perangkat', 'Model HP', 'Perkiraan lokasi', 'Peta']);

  if (ss.getSheetByName('Saham')) return; // jangan timpa daftar Anda
  const s = ss.insertSheet('Saham');
  s.appendRow(['Pasar', 'Kode', 'Nama', 'Harga', 'Ubah %', 'Kapitalisasi', 'PER', 'EPS', 'Volume']);
  const daftar = {
    'Indonesia': 'IDX:BBCA IDX:BBRI IDX:BMRI IDX:TLKM IDX:ASII IDX:UNVR',
    'Amerika Serikat': 'NASDAQ:AAPL NASDAQ:MSFT NASDAQ:NVDA NYSE:JPM NYSE:BABA',
    'Jepang': 'TYO:7203 TYO:6758'
  };
  const atribut = ['name', 'price', 'changepct', 'marketcap', 'pe', 'eps', 'volume'];
  Object.keys(daftar).forEach(pasar => daftar[pasar].split(' ').forEach(kode => {
    s.appendRow([pasar, kode]);
    const r = s.getLastRow();
    s.getRange(r, 3, 1, atribut.length).setFormulas([atribut.map(a =>
      `=IFERROR(GOOGLEFINANCE($B${r},"${a}"),"")`)]);
  }));
}

// Web membaca data saham (hanya tab Saham, tab Kunjungan tidak pernah dikirim)
function doGet() {
  const d = SpreadsheetApp.getActive().getSheetByName('Saham').getDataRange().getValues().slice(1);
  return ContentService.createTextOutput(JSON.stringify(d))
    .setMimeType(ContentService.MimeType.JSON);
}

// Dipanggil otomatis setiap ada kunjungan
function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (x) {}
  const t = new Date();
  SpreadsheetApp.getActive().getSheetByName('Kunjungan').appendRow([
    Utilities.formatDate(t, 'Asia/Jakarta', 'dd/MM/yyyy'),
    Utilities.formatDate(t, 'Asia/Jakarta', 'HH:mm:ss'),
    d.sumber === 'Instagram' ? 'Instagram' : 'Lainnya',
    d.alat === 'HP/Tablet' ? 'HP/Tablet' : 'Komputer',
    String(d.model || '').replace(/[^A-Za-z0-9 ,_-]/g, '').replace(/^[-,]+/, '').slice(0, 40) || 'tidak diketahui',
    String(d.lokasi || '').replace(/[=+@<>]/g, '').replace(/^-+/, '').slice(0, 80) || 'tidak diketahui',
    /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(d.koordinat) ? 'https://www.google.com/maps?q=' + d.koordinat : ''
  ]);
  return ContentService.createTextOutput('ok');
}
