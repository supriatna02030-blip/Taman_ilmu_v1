/* TamanIlmu — kuis ringan untuk tiap kajian.
   Data soal ada di data/kuis*.json (dikelompokkan berdasarkan judul kajian oleh loader.js).
   Dimuat sebelum app.js. Urutan pilihan jawaban diacak setiap kali. */
const KQ={key:"",qs:[],n:0,sc:0,opts:[],ans:false},KBACK={};
const kuisDone=()=>store.get("ti2_kuis",{});
function kuisFor(i){const k=KAJIAN[i];return(k&&window.KUISMAP&&window.KUISMAP[k.title])||[]}

/* kotak "Uji pemahaman": key = judul kajian atau kunci kisah (kisah-yusuf-3) */
function kuisBox(key){
  const qs=(window.KUISMAP&&window.KUISMAP[key])||[];if(!qs.length)return"";
  const r=kuisDone()[key];
  return `<div class="kuisbar"><div><b>Uji pemahaman</b><small>${qs.length} soal${r!=null?" · hasil terakhir "+r+"/"+qs.length:""}</small></div><button class="btn sm" onclick="kuisRun(${esc(JSON.stringify(key))})">${r!=null?"Ulangi":"Mulai"}</button></div>`;
}
function kuisBtn(i){const t=KAJIAN[i].title;KBACK[t]=()=>openKajian(i);return kuisBox(t)}
function kuisBtnK(key,back){KBACK[key]=back;return kuisBox(key)}
function kuisRun(key){KQ.key=key;KQ.qs=(window.KUISMAP&&window.KUISMAP[key])||[];KQ.n=0;KQ.sc=0;if(KQ.qs.length)kuisShow()}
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
  const d=kuisDone();d[KQ.key]=KQ.sc;store.set("ti2_kuis",d);
  const all=KQ.sc===KQ.qs.length;
  openSheet(`<div class="top"><span class="badge">Hasil kuis</span>${closeBtn}</div>
  <div class="qscore"><b>${KQ.sc}/${KQ.qs.length}</b><p>${all?"Masyaallah, semuanya benar. Semoga ilmunya menjadi amal.":"Baca lagi materinya dengan tenang, lalu coba ulangi."}</p></div>
  <div class="gmact"><button class="btn" onclick="kuisRun(${esc(JSON.stringify(KQ.key))})">Ulangi</button><button class="btn ghost" onclick="KBACK[KQ.key]&&KBACK[KQ.key]()">Kembali membaca</button></div>`);
}
