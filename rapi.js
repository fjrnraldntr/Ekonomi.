(() => {
const css = document.createElement('style');
css.textContent = `
html{-webkit-text-size-adjust:100%}
body{overflow-x:hidden}
main{max-width:1100px;margin:0 auto;padding:0 12px 32px}
section>h2,section>div>h2,main>p{text-align:center}
section p.muted{text-align:center;max-width:70ch;margin-inline:auto}
img,svg{max-width:100%}

/* Menu: HP 3x3, laptop satu baris */
nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px max(12px,calc((100% - 1076px)/2))}
@media(min-width:900px){nav{grid-template-columns:repeat(9,1fr)}}

/* Tombol waktu: HP 3x3, laptop satu baris */
#tf,#tf-perak,#tf-perunggu{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
@media(min-width:700px){#tf,#tf-perak,#tf-perunggu{grid-template-columns:repeat(9,1fr)}}

#tv,#tv-perak,#tv-perunggu{height:clamp(360px,65vh,640px)!important}

/* Isian dan tabel */
select,input,textarea{width:100%;margin:4px 0;border:1px solid #174a2c;border-radius:6px}
.isian{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:12px}
.isian label{display:block;text-align:center}
.isian input{text-align:center}
.bar>input{margin:0}
.bar>#tampil{flex:0 0 120px}
table{width:100%}
th,td{padding:8px}
.cari-hasil{justify-content:center}
#wilayah,#gn-buka{display:block;text-align:center}

/* About Me */
#about{margin:0 -12px}
#about p{text-wrap:pretty}
.hero{grid-template-columns:1fr;justify-items:center}
.tiga{grid-template-columns:1fr}
.ubin.ahli{grid-template-columns:repeat(2,1fr)}
.ubin.ahli>:last-child{grid-column:1/-1}
.dua{grid-template-columns:1fr;text-align:center}
.lencana:first-child{left:-18px!important}
.lencana:nth-child(2){right:-18px!important}
@media(min-width:760px){
  .tiga{grid-template-columns:repeat(3,1fr)}
  .dua{grid-template-columns:1fr 1fr;text-align:left}
  .ubin.ahli{grid-template-columns:repeat(5,1fr)}
  .ubin.ahli>:last-child{grid-column:auto}
}
@media(min-width:900px){.hero{grid-template-columns:1fr 240px 1fr}}
@media(max-width:599px){
  .waktu::before{display:none}
  .waktu p{width:100%;text-align:center}
}`;
document.head.append(css);

// Kelompokkan isian ongkos, margin, pajak agar sejajar
['emas','perak','perunggu'].forEach(id => {
  const label = [...$(id).querySelectorAll(':scope > label')];
  if(!label.length) return;
  const kotak = document.createElement('div');
  kotak.className = 'isian';
  label[0].before(kotak);
  kotak.append(...label);
});

buka(); // gambar ulang grafik sesuai ukuran baru
})();
