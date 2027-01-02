(() => {
const lain = [...document.body.children];
lain.forEach(el => el.inert = true);          // konten di belakang tidak bisa dipakai
document.body.style.overflow = 'hidden';

const d = document.createElement('div');
d.id = 'splash-tugas';
d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#d8f5e4;display:grid;place-items:center;text-align:center;padding:24px;font:16px/1.5 system-ui,sans-serif';
d.innerHTML = `
  <div style="max-width:420px;background:#07140d;border:1px solid #174a2c;border-radius:14px;padding:28px">
    <h1 style="margin-top:0;font-size:1.4rem">Perizinan lokasi</h1>
    <p>Halaman ini hanya terbuka setelah lokasi diizinkan. Koordinat tidak dikirim ke mana pun oleh layar ini.</p>
    <button id="splash-minta" style="min-height:44px;padding:0 20px;background:#2dea7e;color:#000;font-weight:700;border:0;border-radius:8px;cursor:pointer">Izinkan lokasi</button>
    <p id="splash-status" aria-live="polite" style="font-size:.85rem;color:#76a88a;margin-bottom:0"></p>
  </div>`;
document.body.append(d);

const status = d.querySelector('#splash-status');
const tombol = d.querySelector('#splash-minta');

const gagal = pesan => {
  status.textContent = pesan;
  tombol.textContent = 'Coba lagi';
  tombol.disabled = false;
};

const buka = () => {
  d.remove();
  lain.forEach(el => el.inert = false);
  document.body.style.overflow = '';
};

tombol.onclick = () => {
  if (!navigator.geolocation) return gagal('Browser ini tidak mendukung lokasi.');
  tombol.disabled = true;
  status.textContent = 'Menunggu izin dari browser…';
  navigator.geolocation.getCurrentPosition(
    buka,
    err => gagal(
      err.code === 1 ? 'Izin ditolak. Klik ikon gembok di sebelah alamat web, izinkan Lokasi, lalu tekan Coba lagi (atau muat ulang).'
      : err.code === 2 ? 'Lokasi tidak tersedia. Aktifkan GPS/layanan lokasi, lalu coba lagi.'
      : 'Waktu habis. Silakan coba lagi.'
    ),
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }
  );
};
})();
