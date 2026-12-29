/* TamanIlmu — Kisah nabi dan sahabat.
   Data: data/kisah-*.json (satu file = satu tokoh, dibagi per bab). Dimuat sebelum app.js,
   jadi variabel app.js (store, ic, esc, openSheet, ...) hanya dipakai saat fungsi dipanggil. */
const KS={tab:"nabi",id:null};
const ksStore=()=>store.get("ti2_kisah",{});
const ksFind=id=>(window.KISAH||[]).find(t=>t.id===id);
const ksRead=id=>(ksStore()[id]||{r:[]}).r;
const ksSee=(id,n)=>{const d=ksStore(),e=d[id]||{r:[]};if(!e.r.includes(n))e.r.push(n);d[id]=e;d.last=id;store.set("ti2_kisah",d)};
const ksShort=t=>t.nama.replace(/\s+('alaihis|radhiyallahu).*$/,"");
const ksNext=t=>{const r=ksRead(t.id),i=t.bab.findIndex((_,j)=>!r.includes(j+1));return i<0?1:i+1};

function ksCard(t){
  const r=ksRead(t.id).length,n=t.bab.length,pc=Math.round(r/n*100);
  return `<button class="kcard" onclick="ksOpen('${t.id}')"><div class="kh"><h4>${esc(t.nama)}</h4><span class="badge">${n} bab</span></div><p>${esc(t.ringkas)}</p><div class="kprog"><i style="width:${pc}%"></i></div><small>${r?r+" dari "+n+" bab dibaca":"Belum dibaca"}</small></button>`;
}
function pageKisah(){
  const t=ksFind(KS.id);
  if(t){
    const r=ksRead(t.id),n=t.bab.length;
    return `<button class="btn ghost sm kback" onclick="ksBack()">${ic("left")} Semua kisah</button>
    <div class="ptitle"><div><h2>${esc(t.nama)}</h2><p>${esc(t.ringkas)}</p></div></div>
    <div class="kprog big"><i style="width:${Math.round(r.length/n*100)}%"></i></div><p class="muted ksm">${r.length} dari ${n} bab dibaca</p>
    <div class="blist">${t.bab.map((b,j)=>`<button class="brow${r.includes(j+1)?" done":""}" onclick="openBab('${t.id}',${j+1})"><span class="bn">${r.includes(j+1)?ic("check"):j+1}</span><span class="bt"><b>${esc(b.t)}</b><small>${esc(b.ayat)}</small></span>${ic("right")}</button>`).join("")}</div>
    <div class="src ksrc">Sumber: ${esc(t.sumber||"")}</div>`;
  }
  const L=window.KISAH||[],cur=L.filter(x=>x.tipe===KS.tab);
  return ptitle("Kisah","Nabi dan sahabat, diceritakan bab demi bab.")+tabsHtml([["nabi","Para Nabi"],["sahabat","Sahabat"]],KS.tab,"setKsTab")+
    `<div class="list ksl">${cur.length?cur.map(ksCard).join(""):empty("Belum ada kisah di bagian ini.")}</div>`;
}
function setKsTab(k){KS.tab=k;KS.id=null;renderPage("kisah")}
function ksOpen(id){KS.id=id;renderPage("kisah");window.scrollTo({top:0})}
function ksBack(){KS.id=null;renderPage("kisah");window.scrollTo({top:0})}
/* dipanggil saat sheet ditutup: perbarui progres tanpa melompat */
function ksRefresh(){if(V.page==="kisah"){const y=scrollY;renderPage("kisah");window.scrollTo({top:y})}}

function openBab(id,n){
  const t=ksFind(id);if(!t||!t.bab[n-1])return;
  const b=t.bab[n-1],tot=t.bab.length;KS.id=id;KS.tab=t.tipe;ksSee(id,n);
  const link=location.origin+location.pathname+"#kisah-"+id+"-"+n;
  const teks=t.nama+" · bab "+n+": "+b.t+"\n\n"+b.p.join("\n\n")+"\n\n\""+b.q+"\"\n\nBaca selengkapnya: "+link+foot;
  window.KSTEXT=teks;
  openSheet(`<div class="top"><span class="badge">${esc(ksShort(t))} · bab ${n} dari ${tot}</span>${closeBtn}</div><h2>${esc(b.t)}</h2>
  <div class="ayatref">${esc(b.ayat)}</div>
  ${b.p.map((x,j)=>`<p${j?"":' class="lead"'}>${esc(x)}</p>`).join("")}
  <div class="intisari">${esc(b.q)}</div>
  <div class="amalan">${ic("check")}<div><small>Amalan hari ini</small>${esc(b.a)}</div></div>
  ${typeof kuisBtnK==="function"?kuisBtnK("kisah-"+id+"-"+n,()=>openBab(id,n)):""}
  <div class="actions"><button class="act" onclick="copyText(KSTEXT)" aria-label="Salin">${ic("copy")}<span>Salin</span></button><a class="act" href="${wa(teks)}" target="_blank" rel="noopener" aria-label="Bagikan ke WhatsApp">${ic("share")}<span>Bagikan</span></a></div>
  <div class="nav">${n>1?`<button class="btn ghost sm" onclick="openBab('${id}',${n-1})">${ic("left")} Sebelumnya</button>`:"<span></span>"}${n<tot?`<button class="btn ghost sm" onclick="openBab('${id}',${n+1})">Berikutnya ${ic("right")}</button>`:`<button class="btn sm" onclick="closeSheet()">Selesai</button>`}</div>`);
  try{history.replaceState(null,"",location.pathname+location.search+"#kisah-"+id+"-"+n)}catch(e){}
}

/* kartu "Lanjut kisah" di beranda */
function ksHome(){
  const id=ksStore().last,t=id&&ksFind(id);if(!t)return"";
  const r=ksRead(id).length,n=t.bab.length,nx=ksNext(t);
  return `<button class="resume" onclick="openBab('${id}',${nx})"><span class="ico">${ic("scroll")}</span><span class="rt"><small>${r>=n?"Baca ulang kisah":"Lanjut kisah"} · ${r} dari ${n} bab</small><b>${esc(ksShort(t))}, bab ${nx}</b></span>${ic("right")}</button>`;
}
