(() => {
const css = document.createElement('style');
css.textContent = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap');
#about{font-family:'Bricolage Grotesque',system-ui,sans-serif;margin:0 -10px;padding:10px 14px;background:#000;color:#b9dcc8;overflow:clip}
#about h2,#about h3,#about b{color:#fff;line-height:1.1}
#about h2{font-size:clamp(1.8rem,6vw,2.8rem);margin:64px 0 14px}
.ab{max-width:980px;margin:auto}
.hero{display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));align-items:center;text-align:center;padding:36px 18px;border-radius:26px;background:linear-gradient(135deg,#0d4a2a,#021208 75%)}
.hero h2{margin:0 0 12px!important}
.nama{font-size:clamp(3.5rem,12vw,6rem);font-weight:800;color:#fff;text-shadow:0 8px 24px #000}
.hp{position:relative;justify-self:center;width:220px;padding:26px 14px;border:6px solid #111;border-radius:36px;background:#03100a;box-shadow:0 24px 60px #000c}
.cincin{width:104px;height:104px;margin:0 auto 16px;border-radius:50%;border:8px solid #174a2c;border-top-color:#2dea7e;border-right-color:#2dea7e;display:grid;place-content:center}
.cincin b{font-size:2rem}
.baris,.kotak{background:#07140d;border:1px solid #174a2c;border-radius:14px;padding:12px}
.hp .baris{margin-top:8px;text-align:left}
.tbl{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:20px 0}
.tbl a{padding:12px 22px;border-radius:12px;background:#fff;color:#000;text-decoration:none;font-weight:800}
.tbl a+a{background:#07140d;color:#fff;border:1px solid #174a2c}
.jalan{white-space:nowrap;font-size:2.2rem;font-weight:800;color:#fff}
.jalan div{display:inline-block;animation:geser 22s linear infinite}
.jalan.garis{color:transparent;-webkit-text-stroke:1px #2dea7e}
.jalan.garis div{animation-direction:reverse}
@keyframes geser{to{transform:translateX(-50%)}}
.dua,.tiga{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.dua{align-items:center;gap:36px}
.foto{position:relative;max-width:300px;width:82%;margin:30px auto}
.foto img{width:100%;display:block;border-radius:18px}
.foto img+img{position:absolute;width:38%;aspect-ratio:3/4;object-fit:cover;object-position:50% 30%;right:-8%;bottom:-24px;border:4px solid #000}
.data{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.data .baris b{display:block}
.log{font-family:ui-monospace,monospace;font-size:.82rem;white-space:pre-wrap}
.ubin{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));text-align:center}
.kotak b{display:block;margin-bottom:6px;font-size:1.1rem}
.angka{font-size:2.4rem;color:#2dea7e;font-weight:800}
.waktu{border-left:2px solid #2dea7e;padding-left:18px}
.waktu p{margin:0 0 18px}
@media(prefers-reduced-motion:reduce){.jalan div{animation:none}}
.lencana{position:absolute;padding:8px 12px;border-radius:12px;background:#10251acc;border:1px solid #2dea7e55;color:#fff;font-size:.75rem;animation:apung 4s ease-in-out infinite alternate}
@keyframes apung{to{translate:0 -10px}}
.geser{display:flex;justify-content:center;align-items:center;height:240px;margin:20px 0}
.geser div{width:52%;max-width:340px;height:180px;flex:none;margin:0 -6%;border-radius:14px;padding:16px;display:flex;align-items:end;font-weight:800;font-size:1.2rem;color:#fff;background:linear-gradient(135deg,#0d4a2a,#03100a);border:1px solid #174a2c;transform:rotate(-8deg) scale(.85);opacity:.6;cursor:pointer;transition:.4s}
.geser div+div+div{transform:rotate(8deg) scale(.85)}
.geser div.pilih{transform:none;opacity:1;z-index:1;box-shadow:0 20px 50px #000}
.waktu{display:grid;gap:18px;position:relative;padding:0!important;border:0!important}
.waktu::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:2px;background:#174a2c}
.waktu p{width:46%;margin:0!important;background:#07140d;border:1px solid #174a2c;border-radius:14px;padding:12px}
.waktu p:nth-child(even){justify-self:end}
details.kotak{margin-bottom:8px}
summary{cursor:pointer;color:#fff;min-height:32px}
.dok{position:sticky;bottom:10px;z-index:6;display:flex;justify-content:center;gap:6px;margin:30px auto 0;width:max-content;padding:6px;border-radius:14px;background:#07140dee;border:1px solid #174a2c}
.dok button{width:42px;padding:0}
@media(prefers-reduced-motion:reduce){.lencana{animation:none}.geser div{transition:none}}
.ahli i{display:block;font:800 2rem/1.4 system-ui;font-style:normal;color:#2dea7e;animation:apung 2.5s ease-in-out infinite alternate;animation-delay:calc(var(--n)*-.5s)}
.ahli .kotak{position:relative;overflow:hidden}
.ahli .kotak::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#2dea7e33,transparent 65%);translate:-100% 0;animation:kilau 3s infinite;animation-delay:calc(var(--n)*.3s)}
@keyframes kilau{60%,100%{translate:100% 0}}
.cara{display:grid;gap:10px}
.muncul{opacity:0;transform:translateY(30px) scale(.9);transition:.6s cubic-bezier(.2,1.4,.4,1);transition-delay:calc(var(--n)*.12s)}
.cara .muncul{transform:translateX(-60px);border-left:4px solid #2dea7e}
.cara .muncul:nth-child(even){transform:translateX(60px)}
#about .muncul.ada{opacity:1;transform:none}
.tirai{position:fixed;inset:0;z-index:20;background:#000;display:grid;place-items:center;text-align:center;padding:24px}
.tirai h2{margin:0!important}
.tirai i{position:absolute;inset:0;background:linear-gradient(135deg,#0d4a2a,#021208 75%);transform:translateY(110%)}
@media(prefers-reduced-motion:reduce){.ahli i,.ahli .kotak::after{animation:none}.muncul{transition:none}}
.cari-hasil{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.cari-hasil button{padding:0 14px}`;
document.head.append(css);

const kotak = a => a.map(([j,t]) => `<div class="kotak"><b>${j}</b>${t}</div>`).join('');
const jalan = (t,c='') => `<div class="jalan ${c}" aria-hidden="true"><div>${(t+' &nbsp; ').repeat(2)}</div><div>${(t+' &nbsp; ').repeat(2)}</div></div>`;
$('about').innerHTML = `<div class="ab">
<div class="hero" id="ab-atas">
<div><h2>Economics, one story at a time.</h2><p>A first-semester Economics Education student who reads <b>markets</b>, edits <b>video</b> and writes <b>code</b>, turning complicated things into something you can see.</p></div>
<div class="hp"><span class="lencana" style="top:-14px;left:-34px">Economics, semester 1</span><span class="lencana" style="bottom:36px;right:-34px">Exploring code</span><div class="cincin"><b>1</b><small>semester</small></div><div class="baris"><b>Markets</b><br><small>Reading the story in a chart</small></div><div class="baris"><b>Video</b><br><small>Cutting with rhythm</small></div><div class="baris"><b>Code</b><br><small>Building, bug by bug</small></div></div>
<div class="nama">FAJAR</div></div>
<div class="tbl"><a data-ke="ab-saya">About me</a><a data-ke="ab-skill">My skills</a></div>
${jalan('Economics · Coding · Video Editing · Graphic Design')}
${jalan('Analyst · Leadership · Management · Adaptability','garis')}
<div class="dua" id="ab-saya">
<div class="foto"><img src="fajar.png" alt="Fajar Nur Aldiantoro in a batik shirt"><img src="fajar.png" alt=""></div>
<div><h2>Curious by nature, patient by practice.</h2>
<p>Markets taught me to think before I act. Editing taught me that what you leave out matters. Code is teaching me that every error is just a puzzle waiting.</p>
<p>My goal is simple: keep learning, layer by layer, and make economics feel clear and worth exploring.</p>
<div class="data">${[['Name','Fajar Nur Aldiantoro'],['Study','Economics Education'],['Campus','UNIROW Tuban'],['Based in','Tuban, East Java']].map(([a,b]) => `<div class="baris"><small>${a}</small><b>${b}</b></div>`).join('')}</div></div></div>
<h2 id="ab-skill">Progress, not perfection.</h2>
<div class="tiga">
<div class="kotak"><b>Learning log</b><div class="log">✓ 2023  trading and investing
✓ 2024  video editing class
✓ 2025  first steps in IT
✓ 2026  Economics Education
&gt; next  keep building_</div></div>
<div class="kotak"><span class="angka">5</span><b>Hard skills</b>Tools I create with.</div>
<div class="kotak"><span class="angka">5</span><b>Soft skills</b>Habits I work by.</div></div>
<h2>Skills</h2>
<div class="ubin ahli">${[['W','Microsoft Word'],['X','Microsoft Excel'],['▶','Video editing'],['✦','Graphic design'],['‹/›','Basic coding']].map(([i,t],n) => `<div class="kotak muncul" style="--n:${n}"><i>${i}</i>${t}</div>`).join('')}</div>
<h2>How I work</h2>
<div class="cara">${[['Leadership','I show up first and help others improve.'],['Management','I plan the steps before I start.'],['Analysis','I study the details closely, then explain them simply.'],['Adaptability','New tools and new places are chances to learn.'],['Discipline and responsibility','I finish what I take on.']].map(([j,t],n) => `<div class="kotak muncul" style="--n:${n}"><b>${j}</b>${t}</div>`).join('')}</div>
<h2>What I’m exploring</h2>
<div class="tiga">${kotak([['Economics and markets','Why prices move, and what fear and hope have to do with it.'],['Visual storytelling','Video and design that make busy information feel calm.'],['Building for the web','Small tools I wish I had, starting with this site.']])}</div>
<h2>Things I’m building</h2>
<p>I’m early in the journey, so the list is short on purpose. Tap a card.</p>
<div class="geser">${['Metal prices','Ekonomi website','Crypto search'].map((t,i) => `<div tabindex="0" role="button" class="${i===1?'pilih':''}">${t}</div>`).join('')}</div>
<p id="ab-ket" aria-live="polite" style="text-align:center">A dashboard for markets, the world economy and news, in one place.</p>
<h2 id="ab-jalur">My learning path</h2>
<div class="waktu">${[['UNIROW Tuban','2026 – present'],['MAN 1 Tuban','2023 – 2026'],['SMPN 2 Palang','2020 – 2023'],['MI Ibrahim Assamarqandi','2014 – 2020']].map(([a,b]) => `<p><b>${a}</b><br>${b}</p>`).join('')}<p><b>Badminton club</b><br>Captain and coach, where I learned that leading means showing up first.</p></div>
<h2 id="ab-tanya">Frequently asked questions</h2>
${[['What are you learning right now?','Economics Education at UNIROW Tuban, with coding and design on the side.'],['What can you create?','Edited videos, graphic designs, Word and Excel documents and basic web pages.'],['Why economics and code together?','Because good tools make economic ideas easier to see.']].map(([q,a]) => `<details class="kotak"><summary>${q}</summary><p>${a}</p></details>`).join('')}
<h2>Let’s build something meaningful.</h2>
<p>I’m still at the beginning, and that’s the exciting part.</p>
<p><small>© 2026 Fajar Nur Aldiantoro. Nothing on this site is financial advice.</small></p>
<div class="dok">${[['ab-atas','⌂','Top'],['ab-saya','☺','About'],['ab-skill','‹›','Skills'],['ab-jalur','◎','Path'],['ab-tanya','?','Questions']].map(([id,ikon,l]) => `<button data-ke="${id}" aria-label="${l}">${ikon}</button>`).join('')}</div></div>`;
const ket = ['Live gold and silver charts with price estimates in Rupiah.','A dashboard for markets, the world economy and news, in one place.','Type a coin name and see its price and chart.'];
$('about').querySelectorAll('.geser div').forEach((d,i,semua) => d.onclick = d.onkeydown = () => { semua.forEach(x => x.classList.toggle('pilih', x === d)); $('ab-ket').textContent = ket[i]; });
$('about').querySelectorAll('[data-ke]').forEach(a => { if(a.tagName === 'A') a.href = '#about'; a.onclick = e => { e.preventDefault(); $(a.dataset.ke).scrollIntoView({behavior:'smooth'}); }; });

// Animasi muncul saat digulir
const lihat = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('ada', e.isIntersecting)), {threshold:.2});
$('about').querySelectorAll('.muncul').forEach(e => lihat.observe(e));

// Animasi pembuka: sambutan, panel naik, lalu HP dan teks masuk
MUAT.about = () => {
  if(matchMedia('(prefers-reduced-motion:reduce)').matches || $('about').querySelector('.tirai')) return;
  const t = document.createElement('div');
  t.className = 'tirai';
  t.innerHTML = '<div><h2>Welcome to the portfolio of<br>Fajar Nur Aldiantoro.</h2><p>Economics, video and code. Tap to skip.</p></div><i></i>';
  $('about').append(t);
  const gerak = (el, dari, ke, delay, duration = 800) => el.animate([dari, ke], {delay, duration, easing:'cubic-bezier(.2,.8,.2,1)', fill:'both'});
  const q = s => $('about').querySelector(s);
  gerak(t.firstChild, {opacity:0, transform:'translateY(24px)'}, {opacity:1, transform:'none'}, 0);
  const a = [
    t.firstChild.animate([{filter:'blur(0)', opacity:1}, {filter:'blur(14px)', opacity:0}], {delay:1700, duration:600, fill:'forwards'}),
    gerak(t.lastChild, {transform:'translateY(110%) scale(.8)', borderRadius:'40px'}, {transform:'none', borderRadius:'0'}, 1800, 1100),
    gerak(t, {opacity:1}, {opacity:0}, 2900, 500),
    gerak(q('.hp'), {transform:'translateY(300px) rotate(8deg)', opacity:0}, {transform:'none', opacity:1}, 3000, 1100),
    gerak(q('.hero > div'), {transform:'translateX(-60px)', opacity:0}, {transform:'none', opacity:1}, 3600),
    gerak(q('.nama'), {transform:'translateX(60px)', opacity:0}, {transform:'none', opacity:1}, 3600),
    gerak(q('.cincin'), {transform:'rotate(-360deg)'}, {transform:'none'}, 3300, 1400)
  ];
  a[2].onfinish = () => t.remove();
  t.onclick = () => { a.forEach(x => x.finish()); t.remove(); };
};

// Mikro: tahun terakhir yang tersedia (tanpa batas tahun 2000) dan cadangan untuk kredit
const WB = id => getJson(`https://api.worldbank.org/v2/country/all/indicator/${id}?format=json&mrnev=1&per_page=400`)
  .then(d => Object.fromEntries(d[1].map(x => [x.country.id, x])));
const cache = {};
satu = id => cache[id] ||= (async () => {
  const utama = await WB(id);
  if(id !== 'FS.AST.PRVT.GD.ZS') return utama;
  return {...await WB('FD.AST.PRVT.GD.ZS').catch(() => ({})), ...utama};
})().catch(() => { delete cache[id]; return null; });
BENUA.Asia += ' HK MO';
BENUA['Amerika Utara'] += ' PR';
['benua','benua-mikro'].forEach(id => [...$(id).options].forEach(o => { if(BENUA[o.value]) o.text = `${o.value} (${BENUA[o.value].split(' ').length} negara)`; }));

// Kripto: satu kotak pencarian di atas
const k = document.createElement('div');
k.innerHTML = `<h2>Cari koin</h2><input type="search" placeholder="Ketik nama atau kode, contoh: bitcoin atau SOL" aria-label="Cari koin"><div class="cari-hasil"></div><p aria-live="polite"></p>`;
$('kripto').prepend(k);
const inp = k.querySelector('input'), hasil = k.querySelector('.cari-hasil'), info = k.querySelector('p');
const aman = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
let tunda, pilihan = [];
const tombol = a => { pilihan = a; hasil.innerHTML = a.map((c,i) => `<button data-i="${i}">${aman(c.symbol)} · ${aman(c.name)}</button>`).join(''); };
const awal = [['bitcoin','BTC','Bitcoin'],['ethereum','ETH','Ethereum'],['solana','SOL','Solana'],['binancecoin','BNB','BNB'],['ripple','XRP','XRP'],['dogecoin','DOGE','Dogecoin']].map(([id,symbol,name]) => ({id,symbol,name}));
tombol(awal);
inp.oninput = () => {
  clearTimeout(tunda);
  const q = inp.value.trim();
  if(!q){ info.textContent = ''; return tombol(awal); }
  tunda = setTimeout(async () => {
    try{
      const d = await getJson('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(q));
      if(q !== inp.value.trim()) return;
      tombol(d.coins.slice(0,8));
      info.textContent = d.coins.length ? '' : 'Koin tidak ditemukan. Coba kode atau nama lain.';
    }catch(e){ info.textContent = 'Pencarian gagal. Tunggu 1 menit lalu ketik lagi.'; }
  }, 500);
};
hasil.onclick = async e => {
  const c = pilihan[e.target.dataset.i]; if(!c) return;
  widget('g-kripto','advanced-chart',{height:420,symbol:'CRYPTO:' + c.symbol.toUpperCase() + 'USD',interval:'D',theme:'dark',timezone:'Asia/Jakarta'});
  info.textContent = 'Mengambil harga…';
  try{
    const p = (await getJson(`https://api.coingecko.com/api/v3/simple/price?ids=${c.id}&vs_currencies=idr,usd&include_24hr_change=true`))[c.id];
    info.textContent = `${c.name}: Rp ${p.idr.toLocaleString('id-ID',{maximumSignificantDigits:10})} ($${p.usd.toLocaleString('id-ID',{maximumSignificantDigits:8})}), 24 jam ${f(p.usd_24h_change || 0)}%. Grafik ada di bawah.`;
  }catch(err){ info.textContent = 'Harga gagal diambil. Coba lagi sebentar.'; }
};
// Daftar resmi lama dilipat agar tidak mengganggu
const ta = $('kripto').querySelector('textarea');
if(ta){ const d = document.createElement('details'); d.innerHTML = '<summary>Daftar koin resmi (opsional)</summary>'; ta.before(d); d.append(ta); }

buka();
})();
