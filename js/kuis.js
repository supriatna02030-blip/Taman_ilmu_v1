/* TamanIlmu — kuis ringan untuk tiap kajian.
   Data soal ada di data/kuis*.json (dikelompokkan berdasarkan judul kajian oleh loader.js).
   Dimuat sebelum app.js. Urutan pilihan jawaban diacak setiap kali. */
const KQ={i:0,qs:[],n:0,sc:0,opts:[],ans:false};
const kuisDone=()=>store.get("ti2_kuis",{});
function kuisFor(i){const k=KAJIAN[i];return(k&&window.KUISMAP&&window.KUISMAP[k.title])||[]}

/* kotak "Uji pemahaman" di bagian bawah kajian */
function kuisBtn(i){
  const qs=kuisFor(i);if(!qs.length)return"";
  const r=kuisDone()[KAJIAN[i].title];
  return `<div class="kuisbar"><div><b>Uji pemahaman</b><small>${qs.length} soal${r!=null?" · hasil terakhir "+r+"/"+qs.length:""}</small></div><button class="btn sm" onclick="kuisStart(${i})">${r!=null?"Ulangi":"Mulai"}</button></div>`;
}
function kuisStart(i){KQ.i=i;KQ.qs=kuisFor(i);KQ.n=0;KQ.sc=0;kuisShow()}
function kuisShuffle(q){
  const o=q.o.map((t,j)=>({t,c:j===q.a}));
  for(let j=o.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[o[j],o[r]]=[o[r],o[j]]}
  return o;
}
function kuisShow(){
  const q=KQ.qs[KQ.n];KQ.opts=kuisShuffle(q);KQ.ans=false;
  openSheet(`<div class="top"><span class="badge">Kuis · soal ${KQ.n+1} dari ${KQ.qs.length}</span>${closeBtn}</div>
  <h2 class="qh">${esc(q.q)}</h2>
  <div class="qopts">${KQ.opts.map((o,j)=>`<button class="qo" onclick="kuisPick(${j})">${esc(o.t)}</button>`).join("")}</div>
  <div id="qfb"></div>`);
}
function kuisPick(j){
  if(KQ.ans)return;KQ.ans=true;
  const q=KQ.qs[KQ.n],bs=document.querySelectorAll("#panel .qo"),ok=KQ.opts[j].c;
  if(ok)KQ.sc++;
  bs.forEach((b,x)=>{b.disabled=true;if(KQ.opts[x].c)b.classList.add("ok");else if(x===j)b.classList.add("bad")});
  const last=KQ.n>=KQ.qs.length-1;
  $("qfb").innerHTML=`<p class="qe"><b>${ok?"Benar.":"Belum tepat."}</b> ${esc(q.e||"")}</p><button class="btn" onclick="kuisNext()">${last?"Lihat hasil":"Lanjut"}</button>`;
}
function kuisNext(){
  KQ.n++;if(KQ.n<KQ.qs.length){kuisShow();return}
  const d=kuisDone(),t=KAJIAN[KQ.i].title;d[t]=KQ.sc;store.set("ti2_kuis",d);
  const all=KQ.sc===KQ.qs.length;
  openSheet(`<div class="top"><span class="badge">Hasil kuis</span>${closeBtn}</div>
  <div class="qscore"><b>${KQ.sc}/${KQ.qs.length}</b><p>${all?"Masyaallah, semuanya benar. Semoga ilmunya menjadi amal.":"Baca lagi kajiannya dengan tenang, lalu coba ulangi."}</p></div>
  <div class="gmact"><button class="btn" onclick="kuisStart(${KQ.i})">Ulangi</button><button class="btn ghost" onclick="openKajian(${KQ.i})">Kembali ke kajian</button></div>`);
}
