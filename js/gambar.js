/* TamanIlmu — bagikan sebagai gambar (kartu 1080x1350 yang cocok untuk WhatsApp dan status).
   Dimuat oleh js/loader.js sebelum app.js. Gambar dibuat di perangkat, tidak dikirim ke server. */
const GM={blob:null,name:"",k:"",i:0};
const GMF={ar:'Amiri,"Traditional Arabic","Noto Naskh Arabic",serif',di:'Fraunces,Georgia,serif',bo:'"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif'};

function imgBtn(k,i){return `<button class="act" onclick="openImg('${k}',${i})" aria-label="Bagikan sebagai gambar">${ic("image")}<span>Gambar</span></button>`}

function gmData(k,i){
  if(k==="d"){const d=DOA[i];return{kick:d.cat,title:d.title,ar:d.ar,lat:d.lat,body:d.arti,src:d.src}}
  if(k==="a"){const a=ASMA[i];return{kick:"Nama ke-"+a.n+" dari 99",big:true,ar:a.ar,title:a.lat,body:a.arti}}
  if(k==="m"){const m=MOTIVASI[i];return{kick:m.tag,quote:m.q}}
  if(k==="r"){const r=RENUNGAN[i];return{kick:"Renungan",title:r.t,ar:r.ar,body:r.arti,src:r.ref}}
  if(k==="z"){const d=DZIKIR[i];return{kick:d.grp,title:d.title,ar:d.ar,lat:d.lat||"",body:d.arti}}
  const a=KAJIAN[i];return{kick:a.cat,title:a.title,quote:a.q,body:"Amalan: "+a.a,src:a.ref}
}

function gmWrap(c,text,w){
  const ws=String(text).split(/\s+/).filter(Boolean),ls=[];let cur="";
  ws.forEach(x=>{const t=cur?cur+" "+x:x;if(cur&&c.measureText(t).width>w){ls.push(cur);cur=x}else cur=t});
  if(cur)ls.push(cur);return ls;
}
/* susun blok teks pada skala tertentu, kembalikan blok dan tinggi total */
function gmPlan(c,d,sc,o){
  const B=[],W=860;
  const add=(text,font,size,color,lh,gap,rtl,pre)=>{
    if(!text)return;const px=Math.round(size*sc);
    c.font=(pre?pre+" ":"")+px+"px "+font;c.direction=rtl?"rtl":"ltr";
    B.push({ls:gmWrap(c,text,W),font:c.font,color,lh:Math.round(px*lh),gap:Math.round(gap*sc),rtl});
  };
  const body=o.cut&&d.body&&d.body.length>240?d.body.slice(0,238).trim()+"…":d.body;
  if(d.big){
    add(d.ar,GMF.ar,130,"#efcf86",1.7,20,true);add(d.title,GMF.di,76,"#ffffff",1.2,22,false,"600");add(body,GMF.bo,38,"rgba(255,255,255,.9)",1.55,0,false);
  }else{
    add(d.title,GMF.di,58,"#ffffff",1.25,28,false,"600");
    add(d.quote,GMF.di,d.title?46:62,"#f4e3b3",1.4,30,false,"italic");
    add(d.ar,GMF.ar,72,"#efcf86",1.9,22,true);
    if(!o.noLat)add(d.lat,GMF.bo,29,"rgba(255,255,255,.72)",1.5,24,false,"italic");
    add(body,GMF.bo,d.quote?32:37,"rgba(255,255,255,.92)",1.55,24,false);
    add(d.src,GMF.bo,27,"#efcf86",1.4,0,false);
  }
  const H=B.reduce((s,b)=>s+b.ls.length*b.lh+b.gap,0)-(B.length?B[B.length-1].gap:0);
  return{B,H};
}
function gmFit(c,d,AV){
  let best=null;
  for(const o of [{},{noLat:true},{noLat:true,cut:true}]){
    for(let sc=1;sc>=.5;sc-=.05){const p=gmPlan(c,d,sc,o);best=p;if(p.H<=AV)return p}
  }
  return best;
}
function gmRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

async function gmRender(k,i){
  const d=gmData(k,i);
  try{await Promise.race([Promise.all([
    document.fonts.load('72px Amiri',d.ar||"ب"),document.fonts.load('600 58px Fraunces',d.title||d.quote||"a"),document.fonts.load('italic 32px "Plus Jakarta Sans"',d.body||"a")
  ]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  const cv=document.createElement("canvas");cv.width=1080;cv.height=1350;const c=cv.getContext("2d");
  const star=new Path2D("M12 2l2.4 4.6 5.1-1.1-1.1 5.1L23 12l-4.6 2.4 1.1 5.1-5.1-1.1L12 22l-2.4-4.6-5.1 1.1 1.1-5.1L1 12l4.6-2.4-1.1-5.1 5.1 1.1z");
  const g=c.createLinearGradient(0,0,1080,1350);g.addColorStop(0,"#04291f");g.addColorStop(1,"#0a5a42");c.fillStyle=g;c.fillRect(0,0,1080,1350);
  c.save();c.translate(1080-250,1350-300);c.scale(30,30);c.globalAlpha=.06;c.fillStyle="#efcf86";c.fill(star);c.restore();
  c.save();c.translate(-170,-170);c.scale(17,17);c.globalAlpha=.05;c.fillStyle="#efcf86";c.fill(star);c.restore();
  c.strokeStyle="rgba(239,207,134,.55)";c.lineWidth=2;c.strokeRect(36,36,1008,1278);c.strokeStyle="rgba(239,207,134,.22)";c.strokeRect(50,50,980,1250);
  /* kepala */
  c.save();c.translate(540-118,86);c.scale(1.7,1.7);c.fillStyle="#efcf86";c.fill(star);c.restore();
  c.textAlign="left";c.direction="ltr";c.textBaseline="middle";c.fillStyle="#ffffff";c.font="600 44px "+GMF.di;c.fillText("TamanIlmu",540-72,108);
  c.font="700 25px "+GMF.bo;c.textAlign="center";const kw=c.measureText(d.kick).width+44;
  gmRR(c,540-kw/2,150,kw,46,23);c.fillStyle="rgba(239,207,134,.14)";c.fill();c.strokeStyle="rgba(239,207,134,.5)";c.lineWidth=1.5;c.stroke();
  c.fillStyle="#efcf86";c.fillText(d.kick,540,174);
  /* isi */
  const AV=960,top=235,p=gmFit(c,d,AV);let y=top+Math.max(0,(AV-p.H)/2);
  c.textAlign="center";c.textBaseline="middle";
  p.B.forEach(b=>{c.font=b.font;c.fillStyle=b.color;c.direction=b.rtl?"rtl":"ltr";b.ls.forEach(l=>{c.fillText(l,540,y+b.lh/2);y+=b.lh});y+=b.gap});
  /* kaki */
  c.direction="ltr";c.strokeStyle="rgba(239,207,134,.3)";c.lineWidth=1.5;c.beginPath();c.moveTo(340,1204);c.lineTo(740,1204);c.stroke();
  c.fillStyle="rgba(255,255,255,.85)";c.font="600 28px "+GMF.bo;c.fillText("Kajian 5 Menit Setiap Hari",540,1240);
  c.fillStyle="#efcf86";c.font="500 24px "+GMF.bo;c.fillText(location.host+location.pathname.replace(/\/$/,""),540,1274);
  return new Promise(r=>cv.toBlob(r,"image/jpeg",.92));
}

async function openImg(k,i){
  toast("Membuat gambar…");
  let blob;try{blob=await gmRender(k,i)}catch(e){console.error(e)}
  if(!blob){toast("Gambar gagal dibuat");return}
  GM.blob=blob;GM.k=k;GM.i=i;GM.name="tamanilmu-"+KN[k]+"-"+i+".jpg";
  const url=URL.createObjectURL(blob),f=new File([blob],GM.name,{type:"image/jpeg"});
  const can=!!(navigator.canShare&&navigator.canShare({files:[f]}));
  openSheet(`<div class="top"><span class="badge gold">Bagikan sebagai gambar</span>${closeBtn}</div>
  <img class="gmimg" src="${url}" alt="Pratinjau gambar">
  <div class="gmact">${can?`<button class="btn" onclick="gmShare()">${ic("share")} Bagikan</button>`:""}<a class="btn${can?" ghost":""}" href="${url}" download="${GM.name}">Simpan gambar</a></div>
  <p class="muted" style="text-align:center;margin-top:10px">Gambar ini bisa langsung dikirim ke WhatsApp atau dipasang di status.</p>`);
}
function gmShare(){
  const f=new File([GM.blob],GM.name,{type:"image/jpeg"});
  navigator.share({files:[f],text:linkOf(GM.k,GM.i)}).catch(()=>{});
}
