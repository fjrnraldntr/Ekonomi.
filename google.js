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

// ===== Catat kunjungan otomatis, sekali per sesi browser =====
let sudah = false;
try{ sudah = !!sessionStorage.getItem('kunjung'); }catch(e){}
if(!sudah && API.startsWith('https')){(async () => {
  const ua = navigator.userAgent;
  let model = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : '';
  const ig = ua.match(/Instagram [^(]*Android \(([^)]*)\)/), ip = ua.match(/(iPhone|iPad)\d+,\d+/);
  if(ig) model = ig[1].split(';').slice(3,5).join('').trim();
  else if(ip) model = ip[0];
  else try{ model = (await navigator.userAgentData.getHighEntropyValues(['model'])).model || model; }catch(e){}
  let lokasi = '', koordinat = '';
  try{ const g = await getJson('https://get.geojs.io/v1/ip/geo.json'); lokasi = [g.city, g.region, g.country].filter(Boolean).join(', '); if(g.latitude && g.longitude) koordinat = g.latitude + ',' + g.longitude; }catch(e){}
  const isi = JSON.stringify({koordinat, lokasi, model, sumber: /Instagram/i.test(ua) ? 'Instagram' : 'Lainnya', alat: /Android|iPhone|iPad/i.test(ua) ? 'HP/Tablet' : 'Komputer'});
  fetch(API, {method:'POST', mode:'no-cors', body:isi})
    .then(() => { try{ sessionStorage.setItem('kunjung','1'); }catch(e){} }).catch(() => {});
})();}
const info = document.createElement('p');
info.className = 'muted';
info.textContent = 'Web ini mencatat tanggal, waktu, jenis perangkat, model HP, dan perkiraan kota (dari alamat IP, lewat geojs.io) setiap kunjungan.';
document.querySelector('main').append(info);

// ===== Tombol bagikan lokasi (hanya jika pengunjung menekan dan mengizinkan) =====
if(API.startsWith('https') && navigator.geolocation){
  const k = document.createElement('div');
  k.style.textAlign = 'center';
  k.innerHTML = `<p class="muted">Opsional: bagikan lokasi GPS Anda kepada pemilik web. Lokasi, waktu, dan jenis perangkat akan disimpan di spreadsheet miliknya.</p><button style="padding:0 18px">Bagikan lokasi saya</button><p class="muted" aria-live="polite"></p>`;
  document.querySelector('main').append(k);
  const tombol = k.querySelector('button'), status = k.lastElementChild;
  tombol.onclick = () => {
    tombol.disabled = true; status.textContent = 'Mencari lokasi…';
    let terbaik = null, sisa = 8, id;
    const selesai = async () => {
      navigator.geolocation.clearWatch(id);
      if(!terbaik){ status.textContent = 'Lokasi tidak didapat. Coba di tempat terbuka.'; tombol.disabled = false; return; }
      const ua = navigator.userAgent, c = terbaik;
      try{
        await fetch(API, {method:'POST', mode:'no-cors', body:JSON.stringify({
          sumber: /Instagram/i.test(ua) ? 'Instagram' : 'Lainnya',
          alat: /Android|iPhone|iPad/i.test(ua) ? 'HP/Tablet' : 'Komputer',
          lokasi: 'GPS, akurasi sekitar ' + Math.round(c.accuracy) + ' m',
          koordinat: c.latitude.toFixed(6) + ',' + c.longitude.toFixed(6)
        })});
        status.textContent = c.accuracy > 100
          ? 'Terkirim, tapi akurasi masih kasar (sekitar ' + Math.round(c.accuracy) + ' m). Coba lagi di tempat terbuka untuk hasil lebih presisi.'
          : 'Lokasi terkirim (akurasi sekitar ' + Math.round(c.accuracy) + ' m). Terima kasih.';
      }catch(e){ status.textContent = 'Gagal mengirim. Coba lagi.'; }
      tombol.disabled = false;
    };
    id = navigator.geolocation.watchPosition(({coords:c}) => {
      if(!terbaik || c.accuracy < terbaik.accuracy) terbaik = c;
      if(--sisa <= 0 || c.accuracy <= 20) selesai();
    }, () => { status.textContent = 'Lokasi tidak dibagikan.'; tombol.disabled = false; navigator.geolocation.clearWatch(id); },
    {enableHighAccuracy:true, timeout:20000, maximumAge:0});
    setTimeout(() => { if(sisa > 0) selesai(); }, 12000);
  };
}

buka();
})();
