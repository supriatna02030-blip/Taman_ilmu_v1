/* TamanIlmu — alat ibadah: jadwal salat, arah kiblat, tasbih, dan pengingat harian.
   Dimuat oleh js/loader.js sebelum app.js. Semua perhitungan dilakukan di perangkat, tanpa server. */

/* ===== PERHITUNGAN (astronomi) ===== */
const IBT=(function(){
  const R=Math.PI/180,fx=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
  const sn=d=>Math.sin(d*R),cs=d=>Math.cos(d*R),tn=d=>Math.tan(d*R);
  const asn=x=>Math.asin(x)/R,acs=x=>Math.acos(x)/R,at2=(y,x)=>Math.atan2(y,x)/R,act=x=>Math.atan(1/x)/R;
  const fa=a=>fx(a,360),fh=h=>fx(h,24);
  function jd(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
  function sun(j){const D=j-2451545,g=fa(357.529+.98560028*D),q=fa(280.459+.98564736*D),L=fa(q+1.915*sn(g)+.02*sn(2*g)),e=23.439-3.6e-7*D,RA=fh(at2(cs(e)*sn(L),cs(L))/15);return{dec:asn(sn(e)*sn(L)),eq:q/15-RA}}
  /* Metode Kemenag RI: Subuh 20°, Isya 18°, Asar bayangan 1x, ihtiyati +2 menit. Hasil: menit dalam sehari [Subuh,Terbit,Zuhur,Asar,Magrib,Isya]. */
  function times(y,m,d,lat,lon,tz){
    const J=jd(y,m,d)-lon/360,mid=t=>fh(12-sun(J+t).eq);
    const ang=(a,t,ccw)=>{const s=sun(J+t),v=acs((-sn(a)-sn(s.dec)*sn(lat))/(cs(s.dec)*cs(lat)))/15;return mid(t)+(ccw?-v:v)};
    const asr=(f,t)=>ang(-act(f+tn(Math.abs(lat-sun(J+t).dec))),t);
    let t={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18,isha:18};
    for(let i=0;i<2;i++){const p={};for(const k in t)p[k]=t[k]/24;
      t={fajr:ang(20,p.fajr,1),sunrise:ang(.833,p.sunrise,1),dhuhr:mid(p.dhuhr),asr:asr(1,p.asr),sunset:ang(.833,p.sunset),isha:ang(18,p.isha)}}
    const off=tz-lon/15,f=(h,add)=>Math.round((h+off)*60+(add||0));
    return[f(t.fajr,2),f(t.sunrise),f(t.dhuhr,2),f(t.asr,2),f(t.sunset,2),f(t.isha,2)];
  }
  function qibla(lat,lon){const p=21.4225,l=39.8262,dl=(l-lon)*R;return fa(at2(Math.sin(dl)*cs(p),cs(lat)*sn(p)-sn(lat)*cs(p)*Math.cos(dl)))}
  return{times,qibla};
})();

/* ===== DATA KOTA: [nama, lintang, bujur, zona waktu] ===== */
const IBKOTA=[["Jakarta",-6.2088,106.8456,7],["Bogor",-6.595,106.8166,7],["Depok",-6.4025,106.7942,7],["Tangerang",-6.1783,106.6319,7],["Bekasi",-6.2383,106.9756,7],["Serang",-6.12,106.1503,7],["Bandung",-6.9175,107.6191,7],["Cirebon",-6.732,108.5523,7],["Tasikmalaya",-7.3274,108.2207,7],["Semarang",-6.9667,110.4167,7],["Yogyakarta",-7.7956,110.3695,7],["Surakarta",-7.5755,110.8243,7],["Surabaya",-7.2575,112.7521,7],["Malang",-7.9666,112.6326,7],["Banda Aceh",5.5483,95.3238,7],["Medan",3.5952,98.6722,7],["Padang",-0.9471,100.4172,7],["Pekanbaru",0.5071,101.4478,7],["Batam",1.0456,104.0305,7],["Jambi",-1.6101,103.6131,7],["Palembang",-2.9761,104.7754,7],["Bengkulu",-3.8004,102.2655,7],["Bandar Lampung",-5.4294,105.261,7],["Pangkal Pinang",-2.1316,106.1169,7],["Pontianak",-0.0263,109.3425,7],["Palangka Raya",-2.2161,113.9135,7],["Banjarmasin",-3.3194,114.5908,8],["Balikpapan",-1.2379,116.8529,8],["Samarinda",-0.5022,117.1536,8],["Denpasar",-8.65,115.2167,8],["Mataram",-8.5833,116.1167,8],["Kupang",-10.1772,123.607,8],["Makassar",-5.1477,119.4327,8],["Palu",-0.9003,119.878,8],["Kendari",-3.9985,122.512,8],["Gorontalo",0.5435,123.0568,8],["Manado",1.4748,124.8421,8],["Ambon",-3.6954,128.1814,9],["Ternate",0.7833,127.3667,9],["Sorong",-0.8762,131.2558,9],["Manokwari",-0.8615,134.062,9],["Jayapura",-2.5337,140.7181,9],["Merauke",-8.4932,140.4018,9]];
const IB={tab:"jadwal",t:0,b:0};
const IBN=["Subuh","Terbit","Zuhur","Asar","Magrib","Isya"];
const ibp=n=>String(n).padStart(2,"0");
const ibHM=m=>ibp(Math.floor(m/60)%24)+":"+ibp(m%60);
const ibLeft=m=>{const h=Math.floor(m/60),mm=m%60;return(h?h+" jam ":"")+mm+" menit lagi"};
const ibKota=()=>store.get("ti2_kota",null);
const ibVib=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};
function ibNow(tz){const d=new Date(Date.now()+tz*36e5);return{y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),min:d.getUTCHours()*60+d.getUTCMinutes()}}
function ibCalc(k,off){const n=ibNow(k.tz),d=new Date(Date.UTC(n.y,n.m-1,n.d+(off||0)));return IBT.times(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),k.lat,k.lon,k.tz)}
function ibNext(k){
  const n=ibNow(k.tz),t=ibCalc(k,0);
  for(const i of [0,2,3,4,5])if(t[i]>n.min)return{i,name:IBN[i],at:t[i],left:t[i]-n.min};
  return{i:0,name:"Subuh",at:ibCalc(k,1)[0],left:ibCalc(k,1)[0]+1440-n.min,tmr:true};
}
const ibNextTxt=x=>`<small>Salat berikutnya</small><b>${x.name} ${ibHM(x.at)}${x.tmr?" (besok)":""}</b><span>${ibLeft(x.left)}</span>`;

/* kartu kecil di beranda (hanya jika kota sudah dipilih) */
function ibHome(){
  const k=ibKota();if(!k)return"";const x=ibNext(k);
  return `<button class="resume" onclick="IB.tab='jadwal';go('ibadah')"><span class="ico">${ic("clock")}</span><span class="rt"><small>Salat berikutnya · ${esc(k.n)}</small><b>${x.name} ${ibHM(x.at)}${x.tmr?" (besok)":""} · ${ibLeft(x.left)}</b></span>${ic("right")}</button>`;
}

/* ===== HALAMAN ===== */
function pageIbadah(){
  const tabs=[["jadwal","Jadwal"],["kiblat","Kiblat"],["tasbih","Tasbih"],["ingat","Pengingat"]];
  if(IB.tab!=="jadwal")clearInterval(IB.t);
  return ptitle("Ibadah","Jadwal salat, arah kiblat, tasbih, dan pengingat harian.")+tabsHtml(tabs,IB.tab,"setIb")+`<div class="ibbody">${ibBody()}</div>`;
}
function setIb(k){IB.tab=k;renderPage("ibadah")}
function ibBody(){return({jadwal:ibJadwal,kiblat:ibKiblat,tasbih:ibTasbih,ingat:ibIngat})[IB.tab]()}

function ibPicker(k){
  return `<select class="ibsel" onchange="ibSetCity(this.value)" aria-label="Pilih kota"><option value="">${k?"Kota: "+esc(k.n)+" (ganti)":"Pilih kota"}</option>${IBKOTA.map(c=>`<option value="${c[0]}">${c[0]}</option>`).join("")}</select>
  <div class="ibrow"><button class="btn ghost sm" onclick="ibGps()">${ic("compass")} Pakai lokasi saya</button></div>`;
}
function ibSetCity(n){
  const c=IBKOTA.find(x=>x[0]===n);if(!c)return;
  store.set("ti2_kota",{n:c[0],lat:c[1],lon:c[2],tz:c[3]});renderPage("ibadah");
}
function ibGps(){
  if(!navigator.geolocation){toast("Perangkat ini tidak mendukung lokasi");return}
  toast("Mencari lokasi…");
  navigator.geolocation.getCurrentPosition(p=>{
    store.set("ti2_kota",{n:"Lokasi saya",lat:+p.coords.latitude.toFixed(4),lon:+p.coords.longitude.toFixed(4),tz:-new Date().getTimezoneOffset()/60});
    renderPage("ibadah");
  },()=>toast("Lokasi tidak diizinkan. Pilih kota secara manual."),{timeout:10000,maximumAge:6e5});
}

/* --- jadwal --- */
function ibJadwal(){
  const k=ibKota(),h=ibPicker(k);
  if(!k)return `<p class="muted" style="margin:0 0 10px">Pilih kota agar jadwal dihitung sesuai lokasimu.</p>`+h;
  const t=ibCalc(k,0),x=ibNext(k),n=ibNow(k.tz);
  const dt=new Date(Date.UTC(n.y,n.m-1,n.d)).toLocaleDateString("id-ID",{timeZone:"UTC",weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const zone=k.tz===7?"WIB":k.tz===8?"WITA":k.tz===9?"WIT":"UTC"+(k.tz>=0?"+":"")+k.tz;
  clearInterval(IB.t);IB.t=setInterval(ibRefresh,30000);
  return h+`<div class="pnext" id="ibNext">${ibNextTxt(x)}</div>
  <div class="ptimes">${IBN.map((nm,i)=>`<div class="pt${i===x.i&&!x.tmr?" next":""}${i===1?" dim":""}"><span>${nm}</span><b>${ibHM(t[i])}</b></div>`).join("")}</div>
  <p class="muted" style="margin-top:12px">${esc(k.n)} · ${dt} · ${zone}<br>Jadwal dihitung di perangkat dengan metode Kemenag RI (Subuh 20°, Isya 18°, ihtiyati 2 menit). Selisih 1 sampai 2 menit dari jadwal masjid bisa terjadi. Untuk acuan resmi, lihat jadwal Kemenag atau masjid setempat.</p>`;
}
function ibRefresh(){
  const e=$("ibNext"),k=ibKota();
  if(!e||V.page!=="ibadah"||!k){clearInterval(IB.t);return}
  e.innerHTML=ibNextTxt(ibNext(k));
}

/* --- kiblat --- */
function ibDial(b){
  let tk="";for(let a=0;a<360;a+=30)tk+=`<line x1="100" y1="${a%90?16:12}" x2="100" y2="22" transform="rotate(${a} 100 100)"/>`;
  return `<svg class="dial" viewBox="0 0 200 200" role="img" aria-label="Kompas arah kiblat"><g id="ibRot"><circle class="ring" cx="100" cy="100" r="88"/><g class="tk">${tk}</g>
  <text x="100" y="40">U</text><text x="160" y="100">T</text><text x="100" y="166">S</text><text x="40" y="100">B</text>
  <g transform="rotate(${b} 100 100)"><line class="nd" x1="100" y1="100" x2="100" y2="40"/><path class="kb" d="M100 12l4 7 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1z"/></g></g>
  <path class="me" d="M93 3h14l-7 13z"/><circle class="hub" cx="100" cy="100" r="4"/></svg>`;
}
function ibKiblat(){
  const k=ibKota(),h=ibPicker(k);
  if(!k)return `<p class="muted" style="margin:0 0 10px">Pilih kota dulu agar arah kiblat bisa dihitung.</p>`+h;
  const b=IBT.qibla(k.lat,k.lon),dir=["utara","timur laut","timur","tenggara","selatan","barat daya","barat","barat laut"][Math.round(b/45)%8];
  IB.b=b;
  return h+`<div class="card" style="text-align:center"><b class="bnum">${b.toFixed(1)}°</b><p class="d">dari arah utara, ke arah ${dir} (${esc(k.n)})</p>${ibDial(b)}
  <p id="ibHead" class="muted">Kompas belum aktif</p><button class="btn" id="ibCompBtn" onclick="ibCompass()">${ic("compass")} Aktifkan kompas</button></div>
  <p class="muted" style="margin-top:12px">Letakkan HP mendatar, jauh dari logam dan magnet. Jika arah terasa meleset, gerakkan HP membentuk angka 8 untuk kalibrasi. Kompas HP bisa kurang akurat, jadi cocokkan juga dengan penunjuk kiblat di masjid atau tempat salat.</p>`;
}
function ibCompass(){
  const start=()=>{
    let seen=false,hit=false;
    const on=e=>{
      if(!$("ibRot")){removeEventListener("deviceorientationabsolute",on,true);removeEventListener("deviceorientation",on,true);return}
      let a=null;
      if(e.webkitCompassHeading!=null)a=e.webkitCompassHeading;
      else if((e.absolute||e.type==="deviceorientationabsolute")&&e.alpha!=null)a=360-e.alpha;
      if(a==null)return;
      seen=true;a=(a+((screen.orientation&&screen.orientation.angle)||0)+360)%360;
      $("ibRot").setAttribute("transform","rotate("+(-a).toFixed(1)+" 100 100)");
      const d=((IB.b-a+540)%360)-180,el=$("ibHead");
      if(Math.abs(d)<4){el.textContent="Kamu sudah menghadap kiblat";if(!hit){hit=true;ibVib(40)}}
      else{hit=false;el.textContent="Putar ke "+(d>0?"kanan":"kiri")+" sekitar "+Math.round(Math.abs(d))+"°"}
    };
    addEventListener("deviceorientationabsolute",on,true);addEventListener("deviceorientation",on,true);
    $("ibHead").textContent="Mencari arah…";$("ibCompBtn").hidden=true;
    setTimeout(()=>{const el=$("ibHead");if(!seen&&el){el.textContent="Kompas tidak terbaca di perangkat ini. Pakai angka derajat di atas bersama kompas lain.";$("ibCompBtn").hidden=false}},3500);
  };
  if(typeof DeviceOrientationEvent!=="undefined"&&DeviceOrientationEvent.requestPermission)
    DeviceOrientationEvent.requestPermission().then(r=>r==="granted"?start():toast("Izin kompas ditolak")).catch(()=>toast("Kompas tidak tersedia"));
  else start();
}

/* --- tasbih --- */
const IBZ=[["Subhanallah","سُبْحَانَ اللّٰهِ"],["Alhamdulillah","اَلْحَمْدُ لِلّٰهِ"],["Allahu Akbar","اَللّٰهُ أَكْبَرُ"],["Laa ilaaha illallah","لَا إِلٰهَ إِلَّا اللّٰهُ"],["Astaghfirullah","أَسْتَغْفِرُ اللّٰهَ"],["Bebas",""]];
const IBTG=[33,99,100,0],IBTL=["33","99","100","Tanpa target"];
const ibTs=()=>store.get("ti2_tasbih",{z:0,t:33,n:0,r:0,tot:0});
const ibTsInfo=s=>(s.t?"dari "+s.t+" · ":"")+"Putaran "+(s.r+1)+" · Total "+s.tot;
function ibTasbih(){
  const s=ibTs(),z=IBZ[s.z];
  return `<div class="card" style="text-align:center"><div class="chips">${chipsHtml(IBZ.map(x=>x[0]),z[0],"ibZ")}</div>
  <div class="chips" style="margin-top:8px">${chipsHtml(IBTL,s.t?String(s.t):IBTL[3],"ibTg")}</div>
  ${z[1]?`<div class="tsar" lang="ar">${z[1]}</div>`:`<div class="tsar" style="visibility:hidden">.</div>`}
  <button class="tsb" onclick="ibTap()" aria-label="Hitung"><span id="tsn">${s.n}</span></button>
  <p class="muted" id="tsi">${ibTsInfo(s)}</p>
  <div style="margin-top:12px"><button class="act" onclick="twoStep(this,ibTsReset)">Ulang dari nol</button></div></div>`;
}
function ibZ(i){const s=ibTs();s.z=i;store.set("ti2_tasbih",s);renderPage("ibadah")}
function ibTg(i){const s=ibTs();s.t=IBTG[i];s.n=0;store.set("ti2_tasbih",s);renderPage("ibadah")}
function ibTap(){
  const s=ibTs();s.n++;s.tot++;
  if(s.t&&s.n>=s.t){s.r++;s.n=0;toast("Target "+s.t+" tercapai, masyaAllah");ibVib(70)}else ibVib(12);
  store.set("ti2_tasbih",s);$("tsn").textContent=s.n;$("tsi").textContent=ibTsInfo(s);
}
function ibTsReset(){const s=ibTs();s.n=0;s.r=0;s.tot=0;store.set("ti2_tasbih",s);renderPage("ibadah")}

/* --- pengingat harian (lewat Kalender HP, tetap bunyi walau aplikasi ditutup) --- */
function ibIngat(){
  const v=store.get("ti2_remind","05:00");
  return `<div class="card"><h4>Pengingat kajian harian</h4><p class="d" style="margin-top:6px">Pilih jam, lalu buat pengingat di Kalender HP. Pengingat berulang setiap hari dan tetap berbunyi walau aplikasi ditutup.</p>
  <input type="time" id="ibTime" class="ibsel" value="${v}" style="margin:12px 0" aria-label="Jam pengingat">
  <button class="btn" onclick="ibIcs()">${ic("clock")} Buat pengingat</button></div>
  <p class="muted" style="margin-top:12px">Setelah file terunduh, ketuk file itu dan pilih aplikasi Kalender, lalu simpan. Untuk mengganti jam, hapus acara lama di Kalender lalu buat lagi.</p>`;
}
function ibIcs(){
  const v=($("ibTime")||{}).value||"05:00";store.set("ti2_remind",v);
  const now=new Date(),hm=v.split(":").map(Number);
  let d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),hm[0],hm[1]);if(d<=now)d.setDate(d.getDate()+1);
  const f=x=>x.getFullYear()+ibp(x.getMonth()+1)+ibp(x.getDate())+"T"+ibp(x.getHours())+ibp(x.getMinutes())+"00";
  const e=new Date(d.getTime()+15*6e4),url=location.origin+location.pathname;
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//TamanIlmu//ID","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:kajian-harian-"+Date.now()+"@tamanilmu",
    "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+f(d),"DTEND:"+f(e),"RRULE:FREQ=DAILY",
    "SUMMARY:Kajian 5 menit TamanIlmu","DESCRIPTION:Luangkan 5 menit untuk kajian hari ini. "+url,"URL:"+url,
    "BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:Kajian 5 menit TamanIlmu","END:VALARM","END:VEVENT","END:VCALENDAR"];
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([L.join("\r\n")+"\r\n"],{type:"text/calendar"}));
  a.download="pengingat-tamanilmu.ics";document.body.appendChild(a);a.click();a.remove();toast("File pengingat diunduh");
}
