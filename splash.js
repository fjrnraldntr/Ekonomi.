(() => {
const d = document.createElement('div');
d.id = 'splash-tugas';
d.style.cssText = 'position:fixed;inset:0;z-index:999;background:#000;color:#d8f5e4;display:grid;place-items:center;text-align:center;padding:24px;font:16px/1.5 system-ui,sans-serif';
d.innerHTML = `
  <div style="max-width:420px;background:#07140d;border:1px solid #174a2c;border-radius:14px;padding:28px">
    <h1 style="margin-top:0;font-size:1.4rem">Perizinan lokasi</h1>
    <p>Web ini membutuhkan lokasi untuk memberikan akses ke data perekonomian global. Tekan tombol untuk mengizinkan.</p>
    <button id="splash-minta" style="min-height:44px;padding:0 20px;background:#2dea7e;color:#000;font-weight:700;border:0;border-radius:8px;cursor:pointer;margin-right:8px">Izinkan lokasi</button>
    <p id="splash-status" aria-live="polite" style="font-size:.85rem;color:#76a88a;margin-bottom:0"></p>
  </div>`;
document.body.append(d);

const status = d.querySelector('#splash-status');
const tutup = () => d.remove();

d.querySelector('#splash-lewat').onclick = tutup;
d.querySelector('#splash-minta').onclick = () => {
  if (!navigator.geolocation) { status.textContent = 'Geolocation tidak didukung.'; return; }
  status.textContent = 'Menunggu izin dari browser…';
  navigator.geolocation.getCurrentPosition(
    pos => {
      status.textContent = `Lokasi diterima: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}.`;
      setTimeout(tutup, 1200);
    },
    err => { status.textContent = 'Lokasi ditolak/gagal: ' + err.message + '. Anda tetap bisa melanjutkan.'; },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );
};
})();