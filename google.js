(() => {
// Ganti dengan URL Web App Apps Script Anda (berakhiran /exec)
const API = 'TEMPEL_URL_EXEC_DI_SINI';

// ===== Saham dan profil dari Google Finance =====
// Widget TradingView untuk dua bagian ini dimatikan
const widgetLama = widget;
widget = (id, ...a) => { if(id !== 'daftar-saham' && id !== 'profil') widgetLama(id, ...a); };

const aman = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const angka = v => typeof v === 'number' ? v.toLocaleString('id-ID',{maximumFractionDigits:2}) : '–';
const ringkas = v => typeof v === 'number' ? v.toLocaleString('id-ID',{notation:'compact',maximumFractionDigits:2}) : '–';
const BURSA = {TSE:'TYO',TSX:'TSE',SSE:'SHA',SZSE:'SHE',HKEX:'HKG',BSE:'BOM',TWSE:'TPE',LSE:'LON',XETR:'ETR'};
const kodeGoogle = v => { const [b,s] = v.split(':'); return (BURSA[b] || b) + ':' + s; };
const tautan = kode => { const [b,s] = kode.split(':'); return `https://www.google.com/finance/quote/${encodeURIComponent(s)}:${encodeURIComponent(b)}`; };

let data = [], pesan = 'Mengambil data…';
const pilih = $('pasar-saham'), daftar = $('daftar-saham');

function tampilDaftar(){
  const b = data.filter(r => r[0] === pilih.value);
  daftar.innerHTML = !b.length ? `<p class="muted">${pesan}</p>` :
    `<div class="tabel" style="white-space:nowrap"><table><thead><tr><th>Saham</th><th>Harga</th><th>Ubah %</th><th>Kapitalisasi</th><th>PER</th></tr></thead><tbody>${b.map(r =>
      `<tr><td><a target="_blank" rel="noopener" href="${tautan(r[1])}">${aman(r[1])}</a></td><td>${angka(r[3])}</td><td>${angka(r[4])}</td><td>${ringkas(r[5])}</td><td>${angka(r[6])}</td></tr>`).join('')}</tbody></table></div>
    <p class="muted">Sumber: Google Finance. Bisa tertunda, dalam mata uang bursa masing-masing.</p>`;
}
function tampilProfil(){
  const kode = kodeGoogle($('s-mikro').value);
  const r = data.find(x => x[1] === kode);
  $('profil').innerHTML = (r ? `<div class="tabel"><table><tbody>${[['Nama',aman(r[2])],['Harga',angka(r[3])],['Kapitalisasi',ringkas(r[5])],['PER',angka(r[6])],['EPS',angka(r[7])],['Volume',ringkas(r[8])]]
    .map(([j,v]) => `<tr><td>${j}</td><td>${v}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">${aman(kode)} belum ada di daftar.</p>`)
    + `<p class="muted"><a target="_blank" rel="noopener" href="${tautan(kode)}">Buka profil ${aman(kode)} di Google Finance</a></p>`;
}
async function muatSaham(){
  try{
    data = await getJson(API);
    pesan = 'Belum ada saham untuk pasar ini.';
    const lama = pilih.value;
    pilih.innerHTML = '';
    [...new Set(data.map(r => r[0]))].forEach(p => pilih.add(new Option(p,p)));
    if([...pilih.options].some(o => o.value === lama)) pilih.value = lama;
  }catch(e){ pesan = 'Data Google gagal diambil.'; }
  tampilDaftar(); tampilProfil();
}
pilih.onchange = tampilDaftar;
// Profil ikut berganti saat saham dipilih
$('s-mikro').addEventListener('change', tampilProfil);
$('tampil').addEventListener('click', () => tampilProfil());
['kode','emiten'].forEach(id => $(id).addEventListener('keydown', e => { if(e.key === 'Enter') tampilProfil(); }));
const mikroLama = MUAT.mikro;
MUAT.mikro = () => { mikroLama(); muatSaham(); };

// ===== Buku tamu pengunjung =====
let sudah = false;
try{ sudah = !!localStorage.getItem('tamu'); }catch(e){}
if(!sudah && API.startsWith('https')){
  const d = document.createElement('dialog');
  d.style.cssText = 'background:#07140d;color:#d8f5e4;border:1px solid #174a2c;border-radius:14px;width:min(340px,92vw);text-align:center';
  d.innerHTML = `<h2>Halo! Siapa yang mampir?</h2>
    <p class="muted">Tanggal dan waktu kunjungan Anda dicatat oleh pemilik web. Nama akun Instagram boleh dikosongkan.</p>
    <input placeholder="Nama akun Instagram" aria-label="Nama akun Instagram" maxlength="31" autocapitalize="off">
    <button style="width:100%;margin-top:8px">Masuk</button>`;
  document.body.append(d);
  d.querySelector('button').onclick = () => {
    fetch(API, {method:'POST', mode:'no-cors', body:d.querySelector('input').value}).catch(() => {});
    try{ localStorage.setItem('tamu','1'); }catch(e){}
    d.close();
  };
  d.showModal();
}

buka();
})();
