/* TamanIlmu — logika aplikasi. Data dimuat oleh js/loader.js dari folder data/. */
/* ===== CORE ===== */
const $=id=>document.getElementById(id);
const IC={
  scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2z"/><path d="M6 4a2 2 0 0 0-2 2v2h2"/><path d="M10 9h6M10 13h6"/>',
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',
doa:'<path d="M12 21V9M12 9c0-3-2-5-6-5 0 4 2 6 6 5zM12 12c0-3 2-5 6-5 0 4-2 6-6 5z"/>',
beads:'<circle cx="12" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="18" cy="16" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="6" cy="16" r="2"/><circle cx="6" cy="9" r="2"/>',
star:'<path d="M12 2l2.4 4.6 5.1-1.1-1.1 5.1L23 12l-4.6 2.4 1.1 5.1-5.1-1.1L12 22l-2.4-4.6-5.1 1.1 1.1-5.1L1 12l4.6-2.4-1.1-5.1 5.1 1.1z"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
gear:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.3M8.2 13.2l7.6 4.3"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
heart:'<path d="M12 21c-4-3-8-6-8-10a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 11c0 4-4 7-8 10z"/>',
right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
close:'<path d="M6 6l12 12M18 6L6 18"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const dkey=d=>{d=d||new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const dayIdx=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const norm=s=>String(s).toLowerCase();
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

let S={favs:store.get("ti2_favs",null),theme:store.get("ti2_theme","system"),ar:store.get("ti2_ar","m"),latin:store.get("ti2_latin",true),
  hafal:store.get("ti2_hafal",[]),read:store.get("ti2_read",[]),streak:store.get("ti2_streak",{last:"",n:0}),dz:store.get("ti2_dz",{d:"",c:{}}),txt:store.get("ti2_txt","m"),last:store.get("ti2_last",null)};
if(S.favs===null){ /* pindahkan data versi sebelumnya */
  const old=store.get("tamanIlmuFavorites",[]);
  S.favs=(Array.isArray(old)?old:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<15).map(i=>"k:"+i);
  if(store.get("tamanIlmuDark",false)===true&&S.theme==="system")S.theme="dark";
  store.set("ti2_favs",S.favs);store.set("ti2_theme",S.theme);
}
const V={page:"home",kCat:"Semua",kQ:"",dCat:"Semua",dQ:"",dzTab:"Pagi",aQ:"",aF:0,mTab:"renungan",mTag:"Semua",sTab:"k",gQ:"",off:0};
S.tema=store.get("ti2_tema","Semua");
const HOST_THEME=document.documentElement.getAttribute("data-theme");

/* ===== THEME & SETTINGS ===== */
const AR={s:"1.5rem",m:"1.9rem",l:"2.4rem",x:"3rem"};
const isDark=()=>S.theme==="dark"||S.theme==="malam"||(S.theme==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);
function applyTheme(){
  const r=document.documentElement;
  if(S.theme!=="system")r.setAttribute("data-theme",S.theme);
  else if(HOST_THEME)r.setAttribute("data-theme",HOST_THEME);else r.removeAttribute("data-theme");
  $("btnTheme").innerHTML=ic(isDark()?"sun":"moon");
}
function applyAr(){document.documentElement.style.setProperty("--ar-size",AR[S.ar]||AR.m)}
const TXT={s:.92,m:1,l:1.15,x:1.3};
function applyTxt(){document.documentElement.style.setProperty("--txt",TXT[S.txt]||1)}
function setTxt(v){S.txt=v;store.set("ti2_txt",v);applyTxt();renderPage("setelan")}
function toggleTheme(){S.theme=isDark()?"light":"dark";store.set("ti2_theme",S.theme);applyTheme();if(V.page==="setelan")renderPage("setelan")}
function setTheme(v){S.theme=v;store.set("ti2_theme",v);applyTheme();renderPage("setelan")}
function setAr(v){S.ar=v;store.set("ti2_ar",v);applyAr();renderPage("setelan")}
function toggleLatin(){S.latin=!S.latin;store.set("ti2_latin",S.latin);renderPage("setelan")}
function twoStep(btn,fn){
  if(btn.dataset.armed){fn();return}
  const o=btn.textContent;btn.dataset.armed="1";btn.textContent="Ketuk lagi untuk konfirmasi";
  setTimeout(()=>{if(btn.isConnected&&btn.dataset.armed){delete btn.dataset.armed;btn.textContent=o}},3000);
}
function resetDz(){S.dz={d:dkey(),c:{}};store.set("ti2_dz",S.dz);toast("Hitungan dzikir hari ini direset");renderPage("setelan")}
function clearFavs(){S.favs=[];store.set("ti2_favs",S.favs);toast("Semua simpanan dihapus");renderPage("setelan")}
function resetHafal(){S.hafal=[];store.set("ti2_hafal",S.hafal);toast("Progres hafalan direset");renderPage("setelan")}

/* ===== UTIL ===== */
let toastT;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2000)}
function copyText(t){
  const ok=()=>toast("Teks disalin");
  const fb=()=>{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand("copy")}catch(e){}a.remove();r?ok():toast("Tidak bisa menyalin, salin manual")};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
}
const wa=t=>"https://wa.me/?text="+encodeURIComponent(t);
const foot="\n\n— TamanIlmu, Kajian 5 Menit Setiap Hari";
const T={
  k:i=>{const a=KAJIAN[i];return a.title+"\n\n"+a.p.join("\n\n")+"\n\n\""+a.q+"\""+foot},
  d:i=>{const d=DOA[i];return d.title+"\n\n"+d.ar+"\n"+d.lat+"\n\""+d.arti+"\"\n("+d.src+")"+foot},
  a:i=>{const a=ASMA[i];return a.n+". "+a.ar+" ("+a.lat+")\n"+a.arti+foot},
  m:i=>"\""+MOTIVASI[i].q+"\""+foot,
  r:i=>{const r=RENUNGAN[i];return r.t+"\n\n"+r.ar+"\n\""+r.arti+"\" ("+r.ref+")"+foot},
  z:i=>{const d=DZIKIR[i];return d.title+"\n\n"+d.ar+(d.lat?"\n"+d.lat:"")+"\n"+d.arti+foot}
};
/* tautan langsung ke satu konten, ditambahkan otomatis ke teks salin dan bagikan */
const KN={k:"kajian",d:"doa",a:"asma",m:"motivasi",r:"renungan",z:"dzikir"};
const linkOf=(k,i)=>location.origin+location.pathname+"#"+KN[k]+"-"+i;
Object.keys(T).forEach(k=>{const f=T[k];T[k]=i=>f(i)+"\n"+linkOf(k,i)});
function cp(k,i){copyText(T[k](i))}
const isFav=k=>S.favs.includes(k);
function favBtn(k){return `<button class="act${isFav(k)?" on":""}" data-fav="${k}" aria-pressed="${isFav(k)}" onclick="toggleFav('${k}')">${ic("bookmark")}<span>${isFav(k)?"Tersimpan":"Simpan"}</span></button>`}
function cpBtn(k,i){return `<button class="act" onclick="cp('${k}',${i})" aria-label="Salin">${ic("copy")}<span>Salin</span></button>`}
function shBtn(k,i){return `<a class="act" href="${wa(T[k](i))}" target="_blank" rel="noopener" aria-label="Bagikan ke WhatsApp">${ic("share")}<span>Bagikan</span></a>`+(typeof imgBtn==="function"?imgBtn(k,i):"")}
function refreshFav(){document.querySelectorAll("[data-fav]").forEach(b=>{const on=isFav(b.dataset.fav);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.querySelector("span").textContent=on?"Tersimpan":"Simpan"})}
function toggleFav(k){
  const h=isFav(k);S.favs=h?S.favs.filter(x=>x!==k):[...S.favs,k];store.set("ti2_favs",S.favs);
  toast(h?"Dihapus dari simpanan":"Disimpan");refreshFav();if(V.page==="simpan")renderPage("simpan");
}
const ptitle=(t,s)=>`<div class="ptitle"><div><h2>${t}</h2><p>${s}</p></div></div>`;
const searchBox=(id,ph,val,fn)=>`<label class="search">${ic("search")}<input id="${id}" type="search" placeholder="${ph}" value="${esc(val)}" oninput="${fn}(this.value)" autocomplete="off"></label>`;
const chipsHtml=(arr,cur,fn)=>arr.map((c,i)=>`<button class="chip" aria-pressed="${c===cur}" onclick="${fn}(${i})">${c}</button>`).join("");
const tabsHtml=(arr,cur,fn)=>`<div class="tabs" role="tablist">${arr.map(([k,l])=>`<button role="tab" aria-selected="${k===cur}" onclick="${fn}('${k}')">${l}</button>`).join("")}</div>`;
const empty=m=>`<div class="empty">${m}</div>`;

/* ===== STREAK ===== */
function markRead(i){
  if(!S.read.includes(i)){S.read.push(i);store.set("ti2_read",S.read)}
  const t=dkey(),y=dkey(new Date(Date.now()-864e5));
  if(S.streak.last!==t){S.streak={last:t,n:S.streak.last===y?S.streak.n+1:1};store.set("ti2_streak",S.streak)}
}
const streakNow=()=>{const t=dkey(),y=dkey(new Date(Date.now()-864e5));return(S.streak.last===t||S.streak.last===y)?S.streak.n:0};

/* ===== SHEET ===== */
function openSheet(h){
  $("panel").innerHTML=h;$("sheet").hidden=false;document.body.style.overflow="hidden";$("panel").scrollTop=0;refreshFav();
  $("panel").setAttribute("tabindex","-1");$("panel").focus({preventScroll:true});
}
function setHash(k,i){try{history.replaceState(null,"",location.pathname+location.search+"#"+KN[k]+"-"+i)}catch(e){}}
function closeSheet(){const was=!$("sheet").hidden;$("sheet").hidden=true;if(was&&typeof ksRefresh==="function")ksRefresh();document.body.style.overflow="";if(was&&location.hash){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}}
const closeBtn=`<button class="ibtn" data-close onclick="closeSheet()" aria-label="Tutup">${ic("close")}</button>`;
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closeSheet()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});

/* ===== ROUTER ===== */
const DOCK=[["home","home","Beranda"],["kajian","book","Kajian"],["doa","doa","Doa"],["dzikir","beads","Dzikir"],["asma","star","Asma"]];
function go(p){
  closeSheet();V.page=p;
  document.querySelectorAll(".page").forEach(e=>e.hidden=e.id!=="p-"+p);
  document.querySelectorAll("#dock button").forEach(b=>b.setAttribute("aria-current",b.dataset.p===p?"page":"false"));
  renderPage(p);window.scrollTo({top:0});
}
function renderPage(p){const f=PAGES[p];if(f)$("p-"+p).innerHTML=f()}

/* ===== BERANDA ===== */
function hijri(){
  try{const M=["Muharram","Safar","Rabiulawal","Rabiulakhir","Jumadilawal","Jumadilakhir","Rajab","Syaban","Ramadan","Syawal","Zulkaidah","Zulhijah"];
    const p={};new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(new Date()).forEach(x=>{p[x.type]=x.value});
    const y=parseInt(p.year,10),mo=parseInt(p.month,10),d=parseInt(p.day,10);
    if(!(y>1300&&y<1700)||!(mo>=1&&mo<=12)||!d)return"";return d+" "+M[mo-1]+" "+y+" H"}catch(e){return""}
}
/* kajian hari ini: berganti tiap hari, bisa dibatasi ke satu tema */
function temaList(){const c={};KAJIAN.forEach(k=>c[k.cat]=(c[k.cat]||0)+1);return Object.keys(c).filter(k=>c[k]>=3).sort((a,b)=>c[b]-c[a]).slice(0,10)}
function kajianHariIni(){
  const all=KAJIAN.map((_,i)=>i),ids=S.tema==="Semua"?all:all.filter(i=>KAJIAN[i].cat===S.tema),L=ids.length?ids:all;
  return L[(dayIdx()+V.off)%L.length];
}
function setTema(j){S.tema=j<0?"Semua":V.tl[j];V.off=0;store.set("ti2_tema",S.tema);renderPage("home")}
function pageHome(){
  const h=new Date().getHours(),g=h<4?"Selamat malam":h<11?"Selamat pagi":h<15?"Selamat siang":h<18?"Selamat sore":"Selamat malam";
  const di=dayIdx(),ki=kajianHariIni(),ai=di%ASMA.length,doi=di%DOA.length,mi=di%MOTIVASI.length,ri=di%RENUNGAN.length;
  const k=KAJIAN[ki],a=ASMA[ai],d=DOA[doi],m=MOTIVASI[mi],r=RENUNGAN[ri];
  const date=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),hj=hijri();
  const tiles=[["kajian","book","Kajian",KAJIAN.length+" tema singkat"],["kisah","scroll","Kisah","Nabi dan sahabat"],["doa","doa","Doa Harian",DOA.length+" doa lengkap"],["dzikir","beads","Dzikir","Pagi, petang, setelah salat"],["asma","star","Asmaul Husna","99 nama Allah"],["motivasi","flame","Motivasi","Renungan dan penyemangat"],["ibadah","clock","Ibadah","Jadwal salat, kiblat, tasbih"],["simpan","bookmark","Tersimpan",S.favs.length+" item"]];
  const lk=S.last!=null&&KAJIAN[S.last]?KAJIAN[S.last]:null;
  const resume=lk?`<button class="resume" onclick="openKajian(${S.last})"><span class="ico">${ic("book")}</span><span class="rt"><small>Lanjut baca</small><b>${lk.title}</b></span>${ic("right")}</button>`:"";
  return `<div class="hero">
    <div class="hdate"><span>${date}</span>${hj?`<span class="hj">${hj}</span>`:""}</div>
    <p class="hello">${g}</p>
    <h1>Luangkan 5 menit untuk mendekat kepada Allah.</h1>
    <p class="sub">Belajar sedikit setiap hari. Semoga ilmu yang sederhana menjadi jalan menuju perubahan yang besar.</p>
    <div class="today"><small>Kajian hari ini${S.tema!=="Semua"?" · tema "+S.tema:""}</small><b>${k.title}</b></div>
    <div class="hbtns"><button class="btn light" onclick="openKajian(${ki})">${ic("book")} Baca kajian</button><button class="btn hghost" onclick="V.off++;renderPage('home')">Kajian lain</button></div>
    <div class="hchips" aria-label="Pilih tema kajian"><button aria-pressed="${S.tema==="Semua"}" onclick="setTema(-1)">Semua</button>${(V.tl=temaList()).map((t,j)=>`<button aria-pressed="${S.tema===t}" onclick="setTema(${j})">${t}</button>`).join("")}</div>
    <div class="ayah"><div class="ar" lang="ar">${r.ar}</div><small>${r.arti} (${r.ref})</small></div>
  </div>
  <div class="stats">
    <div class="stat"><b>${streakNow()}</b><span>Hari beruntun membaca</span></div>
    <div class="stat"><b>${S.read.length}</b><span>Kajian sudah dibaca</span></div>
    <div class="stat"><b>${S.hafal.length}<small style="font-size:.8rem;color:var(--muted)">/99</small></b><span>Asmaul Husna dihafal</span></div>
  </div>
  ${typeof ibHome==="function"?ibHome():""}
  ${typeof ksHome==="function"?ksHome():""}
  ${resume}
  <div><div class="sec-head"><h3>Jelajahi</h3></div><div class="tiles">${tiles.map(t=>`<button class="tile" onclick="go('${t[0]}')"><span class="ico">${ic(t[1])}</span><b>${t[2]}</b><span>${t[3]}</span></button>`).join("")}</div></div>
  <div><div class="sec-head"><h3>Hari ini</h3></div><div class="daily">
    <div class="card"><span class="badge">${k.cat}</span><h4>${k.title}</h4><p class="d">${k.p[0].slice(0,120).trim()}…</p><div class="row"><span class="muted">${k.min} menit baca</span><button class="btn sm" onclick="openKajian(${ki})">Baca ${ic("right")}</button></div></div>
    <button class="card asma-hero" onclick="openAsma(${ai})" style="cursor:pointer"><span class="badge gold">Asmaul Husna hari ini</span><div class="ar" lang="ar">${a.ar}</div><b>${a.lat}</b><p class="d">${a.arti}</p></button>
    <div class="card"><span class="badge">Doa · ${d.cat}</span><h4>${d.title}</h4><div class="item"><div class="arabic" lang="ar" style="font-size:1.55rem;margin:6px 0">${d.ar}</div></div><p class="d">${d.arti}</p><div class="actions">${favBtn("d:"+doi)}${cpBtn("d",doi)}</div></div>
  </div></div>
  <div class="quote-strip"><span class="badge gold">Penyemangat</span><q style="margin-top:10px">${m.q}</q><div class="actions" style="padding-top:12px">${favBtn("m:"+mi)}${cpBtn("m",mi)}${shBtn("m",mi)}</div></div>`;
}

/* ===== KAJIAN ===== */
const KCATS=["Semua",...new Set(KAJIAN.map(a=>a.cat))];
function kCard(i){const a=KAJIAN[i];return `<article class="card item"><div><span class="badge">${a.cat}</span></div><h4>${a.title}</h4><p class="d">${a.p[0].slice(0,118).trim()}…</p><div class="row"><span class="muted">${a.min} menit baca</span><div class="actions" style="padding:0">${favBtn("k:"+i)}<button class="btn sm" onclick="openKajian(${i})">Baca</button></div></div></article>`}
function kList(){
  const q=norm(V.kQ),rows=KAJIAN.map((a,i)=>i).filter(i=>{const a=KAJIAN[i];return(V.kCat==="Semua"||a.cat===V.kCat)&&(!q||norm(a.title+" "+a.cat+" "+a.p.join(" ")).includes(q))});
  return rows.length?rows.map(kCard).join(""):empty("Belum ada kajian yang cocok. Coba kata kunci lain.");
}
function pageKajian(){
  return ptitle("Kajian",KAJIAN.length+" kajian singkat, masing-masing sekitar 2 sampai 3 menit.")+searchBox("kQ","Cari judul, tema, atau isi kajian",V.kQ,"setKQ")+`<div class="chips" id="kChips">${chipsHtml(KCATS,V.kCat,"setKCat")}</div><div class="list" id="kList">${kList()}</div>`;
}
function setKQ(v){V.kQ=v;$("kList").innerHTML=kList();refreshFav()}
function setKCat(i){V.kCat=KCATS[i];$("kChips").innerHTML=chipsHtml(KCATS,V.kCat,"setKCat");$("kList").innerHTML=kList();refreshFav()}
function openKajian(i){
  const a=KAJIAN[i],n=KAJIAN.length,pv=(i+n-1)%n,nx=(i+1)%n;markRead(i);S.last=i;store.set("ti2_last",i);
  openSheet(`<div class="top"><span class="badge">${a.cat} · ${a.min} menit</span>${closeBtn}</div><h2>${a.title}</h2>
  ${a.p.map((x,j)=>`<p${j?"":' class="lead"'}>${x}</p>`).join("")}
  <div class="intisari">${a.q}</div>
  <div class="amalan">${ic("check")}<div><small>Amalan hari ini</small>${a.a}</div></div>
  <div class="src">Rujukan: ${a.ref}</div>
  ${typeof kuisBtn==="function"?kuisBtn(i):""}
  <div class="actions">${favBtn("k:"+i)}${cpBtn("k",i)}${shBtn("k",i)}</div>
  <div class="nav"><button class="btn ghost sm" onclick="openKajian(${pv})">${ic("left")} Sebelumnya</button><button class="btn ghost sm" onclick="openKajian(${nx})">Berikutnya ${ic("right")}</button></div>`);
  setHash("k",i);
}

/* ===== DOA ===== */
const DCATS=["Semua",...new Set(DOA.map(d=>d.cat))];
function dCard(i){const d=DOA[i];return `<article class="card item"><div><span class="badge">${d.cat}</span></div><h4>${d.title}</h4><div class="arabic" lang="ar">${d.ar}</div>${S.latin?`<div class="latin">${d.lat}</div>`:""}<div class="arti">${d.arti}</div><div class="src">${d.src}</div><div class="actions">${favBtn("d:"+i)}${cpBtn("d",i)}${shBtn("d",i)}</div></article>`}
function dList(){
  const q=norm(V.dQ),rows=DOA.map((d,i)=>i).filter(i=>{const d=DOA[i];return(V.dCat==="Semua"||d.cat===V.dCat)&&(!q||norm(d.title+" "+d.arti+" "+d.lat+" "+d.cat).includes(q))});
  return rows.length?rows.map(dCard).join(""):empty("Doa tidak ditemukan. Coba kata kunci lain.");
}
function pageDoa(){return ptitle("Doa Harian",DOA.length+" doa dengan teks Arab, latin dan terjemahan.")+searchBox("dQ","Cari doa, misalnya makan, tidur, orang tua",V.dQ,"setDQ")+`<div class="chips" id="dChips">${chipsHtml(DCATS,V.dCat,"setDCat")}</div><div class="list" id="dList">${dList()}</div>`}
function setDQ(v){V.dQ=v;$("dList").innerHTML=dList();refreshFav()}
function setDCat(i){V.dCat=DCATS[i];$("dChips").innerHTML=chipsHtml(DCATS,V.dCat,"setDCat");$("dList").innerHTML=dList();refreshFav()}

/* ===== DZIKIR ===== */
const DGROUPS=[["Pagi","Pagi"],["Petang","Petang"],["Setelah Salat","Setelah Salat"],["Umum","Umum"]];
function dzC(){const t=dkey();if(S.dz.d!==t){S.dz={d:t,c:{}};store.set("ti2_dz",S.dz)}return S.dz.c}
function dzCard(i){
  const d=DZIKIR[i],c=dzC()[i]||0,long=d.ar.length>110;
  return `<article class="card item dz"><div><span class="badge">${d.grp}</span></div><h4>${d.title}</h4>
  <div class="arabic" lang="ar"${long?' style="font-size:1.5rem;line-height:2.2"':""}>${d.ar}</div>${d.lat&&S.latin?`<div class="latin">${d.lat}</div>`:""}<div class="arti">${d.arti}</div>
  <div class="count"><button class="tap" id="tap${i}" onclick="tapDz(${i})" aria-label="Hitung ${d.title}"><span class="bar" id="bar${i}"></span><span>Ketuk untuk menghitung</span><b id="cnt${i}"></b></button><button class="act" onclick="resetOne(${i})" aria-label="Ulangi hitungan">Ulang</button></div>
  <div class="actions" style="padding-top:10px">${cpBtn("z",i)}${shBtn("z",i)}</div></article>`;
}
function updTap(i){
  const d=DZIKIR[i],c=dzC()[i]||0,b=$("tap"+i);if(!b)return;
  $("cnt"+i).textContent=c+" / "+d.target;$("bar"+i).style.width=Math.min(100,c/d.target*100)+"%";b.classList.toggle("done",c>=d.target);
}
function updDzSum(){
  const ids=DZIKIR.map((d,i)=>i).filter(i=>DZIKIR[i].grp===V.dzTab),done=ids.filter(i=>(dzC()[i]||0)>=DZIKIR[i].target).length;
  const e=$("dzSum");if(e)e.textContent=done+" dari "+ids.length+" selesai hari ini";
}
function tapDz(i){
  const c=dzC(),d=DZIKIR[i];c[i]=(c[i]||0)+1;store.set("ti2_dz",S.dz);updTap(i);updDzSum();
  if(c[i]===d.target){toast("Target tercapai, masyaAllah");if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}
  else if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
}
function resetOne(i){dzC()[i]=0;store.set("ti2_dz",S.dz);updTap(i);updDzSum()}
function dzList(){return DZIKIR.map((d,i)=>i).filter(i=>DZIKIR[i].grp===V.dzTab).map(dzCard).join("")}
function pageDzikir(){
  const hint={"Pagi":"Dibaca setelah Subuh hingga matahari naik.","Petang":"Dibaca setelah Asar hingga Magrib.","Setelah Salat":"Dibaca setelah salat fardu.","Umum":"Kapan saja, dengan hitungan target."}[V.dzTab];
  return `<div class="ptitle"><div><h2>Dzikir</h2><p>${hint} Hitungan direset otomatis setiap hari.</p></div><span class="muted" id="dzSum"></span></div>`+tabsHtml(DGROUPS,V.dzTab,"setDz")+`<div class="list" id="dzList">${dzList()}</div>`;
}
function setDz(k){V.dzTab=k;renderPage("dzikir");initDz()}
function initDz(){DZIKIR.forEach((d,i)=>{if(d.grp===V.dzTab)updTap(i)});updDzSum()}

/* ===== ASMAUL HUSNA ===== */
const AFILT=["Semua","Sudah hafal","Belum hafal"];
function aGrid(){
  const q=norm(V.aQ),rows=ASMA.filter(a=>{const h=S.hafal.includes(a.n);return(V.aF===0||(V.aF===1&&h)||(V.aF===2&&!h))&&(!q||norm(a.lat+" "+a.arti).includes(q)||String(a.n)===q)});
  return rows.length?rows.map(a=>`<button class="acell${S.hafal.includes(a.n)?" hafal":""}" onclick="openAsma(${a.n-1})"><span class="no">${a.n}</span><div class="ar" lang="ar">${a.ar}</div><b>${a.lat}</b><span>${a.arti}</span></button>`).join(""):empty("Nama tidak ditemukan.");
}
function aProg(){const n=S.hafal.length;return `<div class="row" style="margin:0 0 8px;display:flex;justify-content:space-between"><b>${n} dari 99 dihafal</b><span class="muted">${Math.round(n/99*100)}%</span></div><div class="progress"><i style="width:${n/99*100}%"></i></div>`}
function pageAsma(){
  return ptitle("Asmaul Husna","99 nama Allah yang indah. Ketuk nama untuk melihat artinya dan menandai hafalan.")+
  `<div class="card" style="text-align:center"><div class="arabic" lang="ar" style="text-align:center;margin:0">وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا</div><div class="arti">Hanya milik Allah asmaul husna, maka bermohonlah kepada-Nya dengan menyebut asmaul husna itu. (QS. Al-A'raf: 180)</div></div>
  <div class="card" id="aProg">${aProg()}</div>`+
  searchBox("aQ","Cari nama, arti, atau nomor",V.aQ,"setAQ")+`<div class="chips" id="aChips">${chipsHtml(AFILT,AFILT[V.aF],"setAF")}</div><div class="agrid" id="aGrid">${aGrid()}</div>`;
}
function setAQ(v){V.aQ=v;$("aGrid").innerHTML=aGrid()}
function setAF(i){V.aF=i;$("aChips").innerHTML=chipsHtml(AFILT,AFILT[i],"setAF");$("aGrid").innerHTML=aGrid()}
function openAsma(i){
  const a=ASMA[i],n=ASMA.length,pv=(i+n-1)%n,nx=(i+1)%n,h=S.hafal.includes(a.n);
  openSheet(`<div class="top"><span class="badge gold">Nama ke-${a.n} dari 99</span>${closeBtn}</div>
  <div class="big" lang="ar">${a.ar}</div><h2 style="text-align:center;margin:0">${a.lat}</h2><p style="text-align:center;margin-top:6px">${a.arti}</p>
  <div style="display:flex;justify-content:center;margin:14px 0"><button class="btn${h?"":" ghost"}" id="hafBtn" onclick="toggleHafal(${i})">${ic("check")} <span id="hafTxt">${h?"Sudah dihafal":"Tandai sudah hafal"}</span></button></div>
  <div class="actions" style="justify-content:center">${favBtn("a:"+i)}${cpBtn("a",i)}${shBtn("a",i)}</div>
  <div class="nav"><button class="btn ghost sm" onclick="openAsma(${pv})">${ic("left")} ${ASMA[pv].lat}</button><button class="btn ghost sm" onclick="openAsma(${nx})">${ASMA[nx].lat} ${ic("right")}</button></div>`);
  setHash("a",i);
}
function toggleHafal(i){
  const n=ASMA[i].n,h=S.hafal.includes(n);S.hafal=h?S.hafal.filter(x=>x!==n):[...S.hafal,n];store.set("ti2_hafal",S.hafal);
  const b=$("hafBtn");if(b){b.classList.toggle("ghost",h);$("hafTxt").textContent=h?"Tandai sudah hafal":"Sudah dihafal"}
  if(!h&&S.hafal.length===99)toast("MasyaAllah, 99 nama sudah dihafal");else toast(h?"Tanda hafal dihapus":"Ditandai hafal");
  if($("aGrid")){$("aGrid").innerHTML=aGrid();$("aProg").innerHTML=aProg()}
}

/* ===== MOTIVASI & RENUNGAN ===== */
const MTAGS=["Semua",...new Set(MOTIVASI.map(m=>m.tag))];
const rCard=i=>{const r=RENUNGAN[i];return `<article class="card item"><span class="badge gold" style="align-self:flex-start">Renungan</span><h4>${r.t}</h4><p class="d">${r.body}</p><div class="intisari" style="margin:14px 0 0"><div class="arabic" lang="ar" style="font-size:1.6rem;margin:0 0 6px">${r.ar}</div><div style="font-family:var(--f-body);font-size:.82rem">${r.arti}</div><div class="src">${r.ref}</div></div><div class="actions">${favBtn("r:"+i)}${cpBtn("r",i)}${shBtn("r",i)}</div></article>`};
const mCard=i=>{const m=MOTIVASI[i];return `<article class="mcard item"><div><span class="badge">${m.tag}</span></div><q>${m.q}</q><div class="actions" style="padding-top:0">${favBtn("m:"+i)}${cpBtn("m",i)}${shBtn("m",i)}</div></article>`};
function mBody(){
  if(V.mTab==="renungan")return `<div class="list">${RENUNGAN.map((r,i)=>rCard(i)).join("")}</div>`;
  const rows=MOTIVASI.map((m,i)=>i).filter(i=>V.mTag==="Semua"||MOTIVASI[i].tag===V.mTag);
  return `<div class="chips">${chipsHtml(MTAGS,V.mTag,"setMTag")}</div><div class="list">${rows.map(mCard).join("")}</div>`;
}
function pageMotivasi(){return ptitle("Motivasi","Renungan dari Al-Qur'an dan kata penyemangat untuk hari yang berat.")+tabsHtml([["renungan","Renungan"],["kata","Kata Motivasi"]],V.mTab,"setMTab")+`<div id="mBody" style="display:flex;flex-direction:column;gap:14px">${mBody()}</div>`}
function setMTab(k){V.mTab=k;renderPage("motivasi")}
function setMTag(i){V.mTag=MTAGS[i];$("mBody").innerHTML=mBody();refreshFav()}

/* ===== LEMBAR BACA UNTUK DOA, DZIKIR, RENUNGAN, PENYEMANGAT ===== */
const sheetBox=(badge,title,body,k,i,extra)=>{openSheet(`<div class="top"><span class="badge">${badge}</span>${closeBtn}</div>${title?`<h2>${title}</h2>`:""}${body}${extra||""}<div class="actions">${k==="z"?"":favBtn(k+":"+i)}${cpBtn(k,i)}${shBtn(k,i)}</div>`);setHash(k,i)};
function openDoa(i){const d=DOA[i];
  sheetBox(d.cat,d.title,`<div class="item"><div class="arabic" lang="ar">${d.ar}</div>${S.latin?`<div class="latin">${d.lat}</div>`:""}<div class="arti">${d.arti}</div></div><div class="src">${d.src}</div>`,"d",i)}
function openDzikir(i){const d=DZIKIR[i];
  sheetBox(d.grp,d.title,`<div class="item"><div class="arabic" lang="ar">${d.ar}</div>${d.lat&&S.latin?`<div class="latin">${d.lat}</div>`:""}<div class="arti">${d.arti}</div></div><p class="muted">Target: ${d.target}</p>`,"z",i,`<div style="margin:6px 0 4px"><button class="btn sm" onclick="V.dzTab='${d.grp}';go('dzikir')">${ic("beads")} Buka penghitung</button></div>`)}
function openRenungan(i){const r=RENUNGAN[i];
  sheetBox("Renungan",r.t,`<p class="lead">${r.body}</p><div class="intisari"><div class="arabic" lang="ar">${r.ar}</div>${r.arti}</div><div class="src">${r.ref}</div>`,"r",i)}
function openMotivasi(i){const m=MOTIVASI[i];
  sheetBox(m.tag,"",`<div class="intisari" style="margin-top:6px">${m.q}</div>`,"m",i)}

/* ===== TAUTAN LANGSUNG (#kajian-5, #doa-12, ...) ===== */
const OPEN={kajian:openKajian,doa:openDoa,dzikir:openDzikir,asma:openAsma,renungan:openRenungan,motivasi:openMotivasi};
const LIST={kajian:()=>KAJIAN,doa:()=>DOA,dzikir:()=>DZIKIR,asma:()=>ASMA,renungan:()=>RENUNGAN,motivasi:()=>MOTIVASI};
function openFromHash(){
  const ks=/^#kisah-([a-z0-9]+)-(\d+)$/.exec(location.hash);
  if(ks&&typeof openBab==="function"){openBab(ks[1],+ks[2]);return}
  const m=/^#(kajian|doa|dzikir|asma|renungan|motivasi)-(\d+)$/.exec(location.hash);
  if(!m){if(location.hash==="")closeSheet();return}
  const i=+m[2];if(i<LIST[m[1]]().length)OPEN[m[1]](i);
}

/* ===== PENCARIAN DI SEMUA MENU ===== */
const nz=s=>String(s==null?"":s).toLowerCase().replace(/['\u2019\u2018`]/g,"");
const GROUPS=[
  ["k","Kajian",()=>KAJIAN.map(a=>[nz(a.title+" "+a.cat+" "+a.p.join(" ")+" "+a.q),a.title,a.cat]),"openKajian",6,"kQ","kajian"],
  ["d","Doa",()=>DOA.map(d=>[nz(d.title+" "+d.cat+" "+d.lat+" "+d.arti),d.title,d.cat]),"openDoa",6,"dQ","doa"],
  ["z","Dzikir",()=>DZIKIR.map(d=>[nz(d.title+" "+d.grp+" "+d.lat+" "+d.arti),d.title,d.grp]),"openDzikir",20,"",""],
  ["a","Asmaul Husna",()=>ASMA.map(a=>[nz(a.n+" "+a.lat+" "+a.arti),a.n+". "+a.lat,a.arti]),"openAsma",6,"aQ","asma"],
  ["r","Renungan",()=>RENUNGAN.map(r=>[nz(r.t+" "+r.body+" "+r.arti+" "+r.ref),r.t,r.ref]),"openRenungan",20,"",""],
  ["m","Penyemangat",()=>MOTIVASI.map(m=>[nz(m.q+" "+m.tag),m.q.length>90?m.q.slice(0,88).trim()+"…":m.q,m.tag]),"openMotivasi",20,"",""]
];
let GIDX=null;
function gResults(){
  const toks=nz(V.gQ).split(/\s+/).filter(Boolean);
  if(!toks.length)return `<div class="empty">Ketik kata kunci untuk mencari di kajian, doa, dzikir, Asmaul Husna, renungan, dan penyemangat.</div>`;
  if(!GIDX)GIDX=GROUPS.map(g=>g[2]());
  let total=0,out="";
  GROUPS.forEach((g,gi)=>{
    const hits=[];GIDX[gi].forEach((row,i)=>{if(toks.every(t=>row[0].includes(t)))hits.push(i)});
    if(!hits.length)return;total+=hits.length;
    const show=hits.slice(0,g[4]);
    out+=`<div class="gres"><div class="gh"><b>${g[1]}</b><span>${hits.length} hasil</span></div><div class="hits">${show.map(i=>`<button class="hit" onclick="${g[3]}(${i})"><span><b>${esc(GIDX[gi][i][1])}</b><small>${esc(GIDX[gi][i][2])}</small></span>${ic("right")}</button>`).join("")}</div>${hits.length>show.length&&g[5]?`<button class="link" onclick="V.${g[5]}=V.gQ;go('${g[6]}')">Lihat semua ${hits.length} hasil di ${g[1]}</button>`:""}</div>`;
  });
  return total?out:`<div class="empty">Tidak ada hasil untuk "${esc(V.gQ)}". Coba kata yang lebih umum, misalnya sabar, rezeki, atau makan.</div>`;
}
function setGQ(v){V.gQ=v;$("gRes").innerHTML=gResults()}
function quickQ(w){$("gQ").value=w;setGQ(w)}
function pageCari(){
  setTimeout(()=>{const e=$("gQ");if(e)e.focus({preventScroll:true})},0);
  return ptitle("Cari","Satu kolom untuk semua menu.")+searchBox("gQ","Cari kata, misalnya sabar, makan, riba",V.gQ,"setGQ")+
  `<div class="chips">${["sabar","rezeki","makan","tidur","orang tua","syukur"].map(w=>`<button class="chip" aria-pressed="false" onclick="quickQ('${w}')">${w}</button>`).join("")}</div><div id="gRes">${gResults()}</div>`;
}


function pageSimpan(){
  const by=p=>S.favs.filter(f=>f.startsWith(p+":")).map(f=>+f.slice(2));
  const tabs=[["k","Kajian"],["d","Doa"],["a","Asmaul Husna"],["q","Kutipan"]];
  let body="";
  if(V.sTab==="k")body=by("k").map(kCard).join("");
  else if(V.sTab==="d")body=by("d").map(dCard).join("");
  else if(V.sTab==="a")body=by("a").map(i=>{const a=ASMA[i];return `<article class="card item asma-hero"><span class="badge gold" style="align-self:center">Nama ke-${a.n}</span><div class="ar" lang="ar">${a.ar}</div><b>${a.lat}</b><p class="d">${a.arti}</p><div class="actions" style="justify-content:center">${favBtn("a:"+i)}${cpBtn("a",i)}</div></article>`}).join("");
  else body=by("r").map(rCard).join("")+by("m").map(mCard).join("");
  return ptitle("Tersimpan","Semua yang kamu simpan ada di sini, tersimpan di perangkat ini.")+tabsHtml(tabs,V.sTab,"setSTab")+`<div class="list">${body||empty("Belum ada yang disimpan di bagian ini. Ketuk Simpan pada kajian, doa, atau kutipan yang ingin dibaca lagi.")}</div>`;
}
function setSTab(k){V.sTab=k;renderPage("simpan")}

/* ===== PASANG APLIKASI (PWA) ===== */
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);
window.__onInstallReady=()=>{if(V.page==="setelan")renderPage("setelan")};
function installRow(){
  if(isStandalone())return `<div class="srow"><div><strong>Aplikasi terpasang</strong><p>TamanIlmu sudah ada di layar utama.</p></div><span class="muted">Aktif</span></div>`;
  if(window.__installEvt)return `<div class="srow"><div><strong>Pasang di layar utama</strong><p>Dibuka seperti aplikasi biasa dan tetap bisa dibaca saat offline.</p></div><button class="act on" onclick="installApp()">Pasang</button></div>`;
  const h=isIOS()?"Di Safari, ketuk tombol Bagikan lalu pilih Tambahkan ke Layar Utama.":"Di Chrome, buka menu titik tiga lalu pilih Pasang aplikasi atau Tambahkan ke layar utama.";
  return `<div class="srow"><div><strong>Pasang di layar utama</strong><p>${h}</p></div></div>`;
}
function installApp(){
  const e=window.__installEvt;if(!e)return;e.prompt();
  e.userChoice.then(c=>{window.__installEvt=null;if(c&&c.outcome==="accepted")toast("Aplikasi dipasang");if(V.page==="setelan")renderPage("setelan")}).catch(()=>{});
}

/* ===== PENGATURAN ===== */
function pageSetelan(){
  const seg=(items,cur,fn)=>`<div class="seg">${items.map(([k,l])=>`<button aria-pressed="${k===cur}" onclick="${fn}('${k}')">${l}</button>`).join("")}</div>`;
  return ptitle("Pengaturan","Tampilan dan data aplikasi.")+`<div class="card">
  ${installRow()}
  <div class="srow"><div><strong>Tema</strong><p>Malam: gelap hangat, lebih nyaman dibaca di tempat gelap.</p></div>${seg([["system","Otomatis"],["light","Terang"],["dark","Gelap"],["malam","Malam"]],S.theme,"setTheme")}</div>
  <div class="srow"><div><strong>Ukuran huruf Arab</strong><p>Berlaku pada doa dan dzikir.</p></div>${seg([["s","Kecil"],["m","Sedang"],["l","Besar"],["x","Terbesar"]],S.ar,"setAr")}</div>
  <div class="srow"><div><strong>Ukuran huruf teks</strong><p>Berlaku pada kajian, terjemahan, dan renungan.</p></div>${seg([["s","Kecil"],["m","Sedang"],["l","Besar"],["x","Terbesar"]],S.txt,"setTxt")}</div>
  <div class="srow"><div><strong>Tampilkan teks latin</strong><p>Bantu membaca doa dan dzikir.</p></div><button class="switch" role="switch" aria-checked="${S.latin}" aria-label="Tampilkan teks latin" onclick="toggleLatin()"><span></span></button></div>
  <div class="srow"><div><strong>Reset dzikir hari ini</strong><p>Hitungan juga direset otomatis tiap hari.</p></div><button class="act" onclick="twoStep(this,resetDz)">Reset</button></div>
  <div class="srow"><div><strong>Reset hafalan Asmaul Husna</strong><p>${S.hafal.length} nama ditandai hafal.</p></div><button class="act" onclick="twoStep(this,resetHafal)">Reset</button></div>
  <div class="srow"><div><strong>Hapus semua simpanan</strong><p>${S.favs.length} item tersimpan.</p></div><button class="act" onclick="twoStep(this,clearFavs)">Hapus</button></div>
  <div class="srow"><div><strong>Tentang &amp; Rujukan</strong><p>Sumber materi dan cara memberi koreksi.</p></div><button class="act" onclick="go('tentang')">Buka</button></div>
  <div class="srow"><div><strong>TamanIlmu</strong><p>${KAJIAN.length} kajian · ${DOA.length} doa · ${DZIKIR.length} dzikir · 99 Asmaul Husna</p></div><span class="muted">V2.7</span></div>
  </div>
  <p class="muted" style="text-align:center">Data tersimpan di peramban perangkat ini dan tidak dikirim ke mana pun.</p>`;
}

/* ===== TENTANG & RUJUKAN ===== */
/* Nama pengelola yang tampil di halaman Tentang. Kosongkan jika tidak ingin ditampilkan. */
const TENTANG={pengelola:"Ade Supriatna"};
function pageTentang(){
  const row=(t,b)=>`<div class="card about"><h4>${t}</h4>${b}</div>`;
  const p=t=>`<p>${t}</p>`;
  const kelola=TENTANG.pengelola?row("Pengelola",p(esc(TENTANG.pengelola))):"";
  return ptitle("Tentang &amp; Rujukan","Mengenal TamanIlmu dan dari mana materinya berasal.")+
  row("Tentang TamanIlmu",p("TamanIlmu adalah ruang belajar Islam yang ringan: kajian singkat, doa harian, dzikir, Asmaul Husna, renungan, dan penyemangat. Dibuat agar bisa dibaca dalam lima menit sehari.")+p(KAJIAN.length+" kajian, "+DOA.length+" doa, "+DZIKIR.length+" dzikir, 99 Asmaul Husna, "+RENUNGAN.length+" renungan, dan "+MOTIVASI.length+" kutipan penyemangat."))+
  kelola+
  row("Sumber rujukan",p("Setiap kajian, doa, dan renungan mencantumkan sumbernya, berupa ayat Al-Qur'an atau riwayat hadits, misalnya QS. Al-Baqarah: 186 atau HR. Bukhari dan Muslim.")+p("Uraian dan terjemahan ditulis ringkas dengan bahasa sehari-hari, sehingga tidak menggantikan terjemahan resmi maupun kitab aslinya."))+
  row("Catatan penting",p("Materi di sini untuk pengingat dan pengenalan, bukan pengganti fatwa atau pengajaran langsung. Untuk persoalan hukum dan pemahaman yang lebih dalam, rujuklah ustaz, ulama, atau kitab yang terpercaya."))+
  row("Privasi",p("TamanIlmu tidak memakai akun. Simpanan, hafalan, ukuran huruf, dan hitungan dzikir hanya disimpan di peramban perangkatmu dan tidak dikirim ke server mana pun. Jenis huruf dimuat dari Google Fonts.")) +
  `<p class="muted" style="text-align:center">TamanIlmu V2.7</p>`;
}

const PAGES={home:pageHome,kajian:pageKajian,doa:pageDoa,dzikir:()=>{const h=pageDzikir();setTimeout(initDz,0);return h},asma:pageAsma,motivasi:pageMotivasi,simpan:pageSimpan,setelan:pageSetelan,tentang:pageTentang,cari:pageCari,ibadah:()=>pageIbadah(),kisah:()=>pageKisah()};

/* ===== INIT ===== */
$("dock").innerHTML=DOCK.map(d=>`<button data-p="${d[0]}" onclick="go('${d[0]}')" aria-current="false">${ic(d[1])}<span>${d[2]}</span></button>`).join("");
$("btnSearch").innerHTML=ic("search");$("btnSaved").innerHTML=ic("bookmark");$("btnSet").innerHTML=ic("gear");
applyTheme();applyAr();applyTxt();go("home");
addEventListener("hashchange",openFromHash);
if(location.hash)openFromHash();

