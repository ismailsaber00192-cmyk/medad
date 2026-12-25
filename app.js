/* مِداد — استوديو الاقتباسات | Elgaml Store */
'use strict';

/* ============================ data ============================ */
const SIZES = [
  {id:'sq',   label:'مربع',     w:1080, h:1080, ar:'١٠٨٠ × ١٠٨٠'},
  {id:'p1350',label:'بورتريه',  w:1080, h:1350, ar:'١٠٨٠ × ١٣٥٠'},
  {id:'story',label:'ستوري',    w:1080, h:1920, ar:'١٠٨٠ × ١٩٢٠'},
  {id:'wide', label:'لينكدإن',  w:1200, h:630,  ar:'١٢٠٠ × ٦٣٠'},
  {id:'p1640',label:'بوست كبير',w:1640, h:2360, ar:'١٦٤٠ × ٢٣٦٠'}
];

const FONTS = [
  {id:'aref',       label:'رُقعة',        css:'Aref Ruqaa',      cat:'display'},
  {id:'rakkas',     label:'رقّاص',        css:'Rakkas',          cat:'display'},
  {id:'lalezar',    label:'لاله زار',     css:'Lalezar',         cat:'display'},
  {id:'marhey',     label:'مرحّي',        css:'Marhey',          cat:'display'},
  {id:'vibes',      label:'فايبس',        css:'Vibes',           cat:'display'},
  {id:'katibeh',    label:'كاتبة',        css:'Katibeh',         cat:'display'},
  {id:'jomhuria',   label:'جمهورية',      css:'Jomhuria',        cat:'display'},
  {id:'baloo',      label:'بالو',         css:'Baloo Bhaijaan 2',cat:'display'},
  {id:'hafs',       label:'مصحف حفص',     css:'Uthmanic HAFS',   cat:'naskh'},
  {id:'amiri',      label:'أميري',        css:'Amiri',           cat:'naskh'},
  {id:'notonaskh',  label:'نسخ نوتو',     css:'Noto Naskh Arabic',cat:'naskh'},
  {id:'scheherazade',label:'شهرزاد',      css:'Scheherazade New',cat:'naskh'},
  {id:'messiri',    label:'المسيري',      css:'El Messiri',      cat:'modern'},
  {id:'cairo',      label:'القاهرة',      css:'Cairo',           cat:'modern'},
  {id:'tajawal',    label:'تجوال',        css:'Tajawal',         cat:'modern'},
  {id:'almarai',    label:'المراعي',      css:'Almarai',         cat:'modern'},
  {id:'reemkufi',   label:'ريم كوفي',     css:'Reem Kufi',       cat:'kufi'},
  {id:'kufam',      label:'كوفام',        css:'Kufam',           cat:'kufi'},
  {id:'changa',     label:'شنقا',         css:'Changa',          cat:'modern'},
  {id:'mada',       label:'مدى',          css:'Mada',            cat:'modern'},
  {id:'markazi',    label:'مركزي',        css:'Markazi Text',    cat:'naskh'}
];

const TEMPLATES = [
  {id:'white',  label:'بطاقة بيضاء', card:'#FFFFFF', text:'#101F33', name:'#0B1A2E', handle:'#6E7E93', accent:'#D4AF5F', bg:['#0E2340','#071322'], ring:['#F2DDA6','#C79B45'], orn:'none'},
  {id:'navy',   label:'كحلي فاخر',  card:'#0C2140', text:'#F4EFE4', name:'#F7E7BE', handle:'#A9BBD4', accent:'#D4AF5F', bg:['#16345F','#081527'], ring:['#F2DDA6','#B3893C'], orn:'frame'},
  {id:'night',  label:'ليل',        card:'#0B0D12', text:'#E9EDF4', name:'#FFFFFF', handle:'#8A94A6', accent:'#C9A24A', bg:['#141821','#05070B'], ring:['#C9A24A','#7A5F2A'], orn:'corners'},
  {id:'gold',   label:'ذهبي ملكي',  card:'#E8C97E', text:'#20242B', name:'#0B1A2E', handle:'#4A3A16', accent:'#0B1A2E', bg:['#3B2F1B','#100B05'], ring:['#0B1A2E','#3A2E10'], orn:'frame'},
  {id:'cream',  label:'كلاسيكي',    card:'#F7F1E3', text:'#2B2A26', name:'#1B2A3F', handle:'#7A7466', accent:'#A8894F', bg:['#EFE6D2','#D8C8A8'], ring:['#A8894F','#7A6236'], orn:'double'},
  {id:'typo',   label:'تايبوجرافي', card:null,      text:'#FFFFFF', name:'#F2DDA6', handle:'#B9C6D8', accent:'#D4AF5F', bg:['#0F2B4D','#050B14'], ring:['#F2DDA6','#B3893C'], orn:'none'},
  {id:'naskh',  label:'أنيق نسخ',   card:'#FBF7EF', text:'#1E2A38', name:'#12233A', handle:'#7C8698', accent:'#8C6B2F', bg:['#F3EDE0','#E2D6BF'], ring:['#8C6B2F','#5C4620'], orn:'rules'},
  {id:'ramadan',label:'رمضان',      card:'#0B2E28', text:'#F3EAD5', name:'#E9CF8F', handle:'#9FBFB5', accent:'#D9B65F', bg:['#12463C','#041A16'], ring:['#E9CF8F','#9C7A33'], orn:'crescent'},
  {id:'pink',   label:'وردي حديث',  card:'#FFF1F4', text:'#4A1F2E', name:'#8E1B43', handle:'#A76C82', accent:'#E0507F', bg:['#FFE3EA','#F3C4D2'], ring:['#E0507F','#A72C57'], orn:'none'},
  {id:'emerald',label:'زمردي ملكي', card:'#0C3B33', text:'#F6F1E2', name:'#EFD79B', handle:'#A8C6BC', accent:'#D9B65F', bg:['#135C4E','#041C18'], ring:['#EFD79B','#9C7A33'], orn:'frame'}
];

const PRESETS = [
  {id:'classic',  label:'كلاسيك',    tpl:'white',   font:'aref',       hl:'auto'},
  {id:'night',    label:'ليلي',      tpl:'night',   font:'vibes',      hl:'auto'},
  {id:'royalgold',label:'ذهبي ملكي', tpl:'gold',    font:'lalezar',    hl:'auto'},
  {id:'typo',     label:'تايبوجرافي',tpl:'typo',    font:'rakkas',     hl:'auto'},
  {id:'naskh',    label:'نسخ أنيق',  tpl:'naskh',   font:'notonaskh',  hl:'auto'},
  {id:'ramadan',  label:'رمضان',     tpl:'ramadan', font:'amiri',      hl:'auto'},
  {id:'pink',     label:'وردي حديث', tpl:'pink',    font:'cairo',      hl:'auto'},
  {id:'emerald',  label:'زمردي',     tpl:'emerald', font:'aref',       hl:'auto'}
];

const HL_TINT = {
  white:'#FFD84D', navy:'#FFD84D', night:'#7FD4FF', gold:'#F0B03A', cream:'#F0B03A',
  typo:'#FFD84D', naskh:'#EFC24E', ramadan:'#FFD84D', pink:'#FF8FB4', emerald:'#FFD84D'
};
const KINDS = [
  {id:'quote',  label:'اقتباس',   badge:''},
  {id:'ayah',   label:'آية',      badge:'آية قرآنية'},
  {id:'hadith', label:'حديث',     badge:'حديث شريف'},
  {id:'proverb',label:'مثل',      badge:'مثل عربي'},
  {id:'dhikr',  label:'ذكر',      badge:'ذكر'},
  {id:'store',  label:'عرض متجر', badge:'عرض خاص'}
];
const HL_SHAPES = [
  {id:'swipe',  label:'تظليل'},
  {id:'underline',label:'تسطير'},
  {id:'circle', label:'دايرة'},
  {id:'brush',  label:'فرشاة'}
];

/* ============================ state ============================ */
const DEF = {
  profile:{ name:'أحمد الجمل', handle:'@elgamlstore', verified:true, avatar:null, logo:true, logoText:'الجمل ستور' },
  text:'الحياة مش انتظار العاصفة تعدّي،\nالحياة إنك تتعلم ترقص في المطر.',
  lines:[],            // overrides per logical line
  tpl:'white', preset:'classic', font:'aref',
  size:'sq',
  scale:100, leading:1.42, align:'center',
  kind:'quote', attrib:'', orn2:'none', info:{type:'none', a:'', b:''},
  hl:{ on:true, line:-1, shape:'swipe', color:'auto', alpha:0.85 },
  col:{ bg1:null, bg2:null, card:null, text:null, name:null, handle:null, accent:null },
  scope:'design',
  showAvatar:true, showName:true, showHandle:true, showLogo:true,
  lockSize:false,
  wm:true,
  dark:true
};
let S = JSON.parse(JSON.stringify(DEF));
let BANK=[], CUSTOM=[], FAVS=new Set();
try{ CUSTOM = JSON.parse(localStorage.getItem('medad.bank')||'[]'); }catch(e){ CUSTOM=[]; }
try{ FAVS = new Set(JSON.parse(localStorage.getItem('medad.favs')||'[]')); }catch(e){}
let PROFS = [];
try{ PROFS = JSON.parse(localStorage.getItem('medad.profiles')||'[]'); }catch(e){ PROFS=[]; }
function saveProfs(){ try{ localStorage.setItem('medad.profiles', JSON.stringify(PROFS)); }catch(e){ toast('مساحة التخزين مليانة — امسح بروفايل قديم'); } }
function curProfile(){
  return { id:'p'+Date.now(), name:S.profile.name, handle:S.profile.handle, verified:S.profile.verified,
    avatar:S.profile.avatar, logoText:S.profile.logoText, logo:S.showLogo, tpl:S.tpl, font:S.font, col:Object.assign({},S.col) };
}
function applyProfile(p){
  S.profile.name=p.name||''; S.profile.handle=p.handle||''; S.profile.verified=!!p.verified;
  S.profile.avatar=p.avatar||null; S.profile.logoText=p.logoText||'الجمل ستور'; S.showLogo=p.logo!==false;
  if(p.tpl) S.tpl=p.tpl; if(p.font) S.font=p.font; if(p.col) S.col=Object.assign({},S.col,p.col);
  pushHistory(); syncUI(); render();
}
/* ============================ projects ============================ */
let PROJECTS=[];
try{ PROJECTS=JSON.parse(localStorage.getItem('medad.projects')||'[]'); }catch(e){ PROJECTS=[]; }
function saveProjects(){ try{ localStorage.setItem('medad.projects', JSON.stringify(PROJECTS)); }catch(e){ toast('مساحة التخزين مليانة — امسح مشروع قديم'); } }
function buildProjects(){
  const box=$('projList'); if(!box) return; box.innerHTML='';
  if(!PROJECTS.length){ const e=document.createElement('i'); e.style.fontSize='12px'; e.style.opacity='.7'; e.textContent='مفيش مشاريع محفوظة'; box.appendChild(e); return; }
  PROJECTS.forEach(p=>{
    const b=document.createElement('button'); b.type='button'; b.className='chip'; b.textContent=p.name;
    b.onclick=()=>{
      try{ const st=JSON.parse(p.snap); const keep=S.size; S=Object.assign(JSON.parse(JSON.stringify(DEF)),st); S.hl=Object.assign({},DEF.hl,st.hl||{}); S.col=Object.assign({},DEF.col,st.col||{}); S.profile=Object.assign({},DEF.profile,st.profile||{}); if(S.lockSize) S.size=keep; }
      catch(e){ toast('المشروع تالف'); return; }
      const fixed=normaliseState();
      activeTab='design'; syncUI(); render(); history=[snap()]; hIndex=0; saveLocal(); toast(fixed?'اتفتح: '+p.name+' (اتصلح نوع البطاقة)':'اتفتح: '+p.name);
    };
    const del=document.createElement('button'); del.type='button'; del.className='qstar'; del.textContent='✕';
    del.setAttribute('aria-label','امسح '+p.name);
    del.onclick=(e)=>{ e.stopPropagation(); if(!confirm('تمسح مشروع «'+p.name+'»؟ مفيش رجوع بعد كده.')) return; PROJECTS=PROJECTS.filter(x=>x.id!==p.id); saveProjects(); buildProjects(); toast('اتمسح المشروع'); };
    const w=document.createElement('span'); w.style.display='inline-flex'; w.style.alignItems='center'; w.style.gap='2px';
    w.appendChild(b); w.appendChild(del); box.appendChild(w);
  });
}

function buildProfs(){
  const box=$('profs'); if(!box) return; box.innerHTML='';
  if(!PROFS.length){ const e=document.createElement('i'); e.style.fontSize='12px'; e.style.opacity='.7'; e.textContent='مفيش بروفايلات محفوظة بعد'; box.appendChild(e); return; }
  PROFS.forEach((p,idx)=>{
    const b=document.createElement('button'); b.className='chip'; b.textContent=p.name||('بروفايل '+(idx+1));
    b.onclick=()=>{ applyProfile(p); };
    const x=document.createElement('button'); x.className='chip'; x.textContent='×'; x.title='امسح';
    x.onclick=(ev)=>{ ev.stopPropagation(); if(!confirm('تمسح بروفايل «'+(p.name||'')+'»؟')) return; PROFS=PROFS.filter(q=>q.id!==p.id); saveProfs(); buildProfs(); toast('اتمسح البروفايل'); };
    box.appendChild(b); box.appendChild(x);
  });
}
let history = [], hIndex = -1;

function snap(){ return JSON.stringify(S); }
function pushHistory(){
  const s = snap();
  if(history[hIndex] === s) return;
  history = history.slice(0, hIndex+1);
  history.push(s); if(history.length > 40) history.shift();
  hIndex = history.length-1;
  saveLocal();
}
function undo(){ if(hIndex>0){ hIndex--; S = JSON.parse(history[hIndex]); syncUI(); render(); } }
function redo(){ if(hIndex<history.length-1){ hIndex++; S = JSON.parse(history[hIndex]); syncUI(); render(); } }

function saveLocal(){
  try{
    localStorage.setItem('medad.state', JSON.stringify(S));
    localStorage.setItem('medad.history', JSON.stringify({h:history.slice(-12), i:Math.min(hIndex,11)}));
  }catch(e){}
}
function loadLocal(){
  try{
    const raw = localStorage.getItem('medad.state');
    if(raw){ const o = JSON.parse(raw); S = Object.assign(JSON.parse(JSON.stringify(DEF)), o); S.hl = Object.assign({}, DEF.hl, o.hl||{}); S.col = Object.assign({}, DEF.col, o.col||{}); S.profile = Object.assign({}, DEF.profile, o.profile||{}); }
  }catch(e){}
}

/* ============================ fonts ============================ */
let FONT_MANIFEST = {};
const loaded = new Set();
const AR = 'U+0600-06FF,U+0750-077F,U+0870-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC,U+1EE00-1EEFF';
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';

async function loadFont(id){
  if(loaded.has(id)) return;
  const f = FONTS.find(x=>x.id===id); if(!f) return;
  const files = FONT_MANIFEST[id] || [];
  if(!files.length) return;
  const jobs = files.map(ent=>{
    const ff = new FontFace(f.css, `url(fonts/${ent.file})`, {
      weight: '100 900',
      unicodeRange: ent.subset==='arabic'? AR : LAT,
      display:'swap'
    });
    document.fonts.add(ff);
    return ff.load().catch(()=>{});
  });
  await Promise.all(jobs);
  loaded.add(id);
}

/* ============================ drawing ============================ */
function rr(ctx,x,y,w,h,r){
  r = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
}

const INFO_TYPES=[
  {id:'none',  label:'بدون'},
  {id:'price', label:'سعر'},
  {id:'score', label:'نتيجة'},
  {id:'term',  label:'مصطلح'}
];
const ORNAMENTS=[
  {id:'none',   label:'بدون'},
  {id:'corners',label:'أركان'},
  {id:'divider',label:'فاصل'},
  {id:'arch',   label:'قوس'},
  {id:'dots',   label:'نقاط'}
];
function drawOrn2(ctx, W, H, area, quoteY, qs){
  const kind=S.orn2||'none'; if(kind==='none') return;
  const col=C('accent')||'#D4AF5F';
  const A = area || {x:W*0.06,y:H*0.06,w:W*0.88,h:H*0.88};
  const m=Math.min(A.w,A.h);
  ctx.save(); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.globalAlpha=.6;
  ctx.lineWidth=Math.max(1.5, m*0.0035);
  const pad=m*0.05, len=m*0.07;
  if(kind==='corners'){
    const pts=[[A.x+pad,A.y+pad,1,1],[A.x+A.w-pad,A.y+pad,-1,1],[A.x+pad,A.y+A.h-pad,1,-1],[A.x+A.w-pad,A.y+A.h-pad,-1,-1]];
    pts.forEach(([x,y,sx,sy])=>{
      ctx.beginPath(); ctx.moveTo(x+sx*len,y); ctx.lineTo(x,y); ctx.lineTo(x,y+sy*len); ctx.stroke();
      ctx.beginPath(); ctx.arc(x+sx*len*0.55, y+sy*len*0.55, len*0.11, 0, 7); ctx.fill();
    });
  } else if(kind==='divider'){
    // the card-kind badge already carries its own divider; drawing both makes them collide
    const kb=(KINDS.find(k=>k.id===S.kind)||{}).badge;
    if(!kb){
      const yy = (quoteY!==undefined ? quoteY - (qs||m*0.05)*0.45 : A.y + A.h*0.5);
      const w=m*0.20;
      ctx.beginPath(); ctx.moveTo(A.x+A.w/2-w,yy); ctx.lineTo(A.x+A.w/2-w*0.16,yy);
      ctx.moveTo(A.x+A.w/2+w*0.16,yy); ctx.lineTo(A.x+A.w/2+w,yy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(A.x+A.w/2,yy-w*0.07); ctx.lineTo(A.x+A.w/2+w*0.07,yy);
      ctx.lineTo(A.x+A.w/2,yy+w*0.07); ctx.lineTo(A.x+A.w/2-w*0.07,yy); ctx.closePath(); ctx.fill();
    }
  } else if(kind==='arch'){
    const r=m*0.15, cy=A.y+m*0.10;
    ctx.beginPath(); ctx.arc(A.x+A.w/2, cy, r, Math.PI*1.05, Math.PI*1.95); ctx.stroke();
    ctx.globalAlpha=.3; ctx.beginPath(); ctx.arc(A.x+A.w/2, cy, r*1.12, Math.PI*1.08, Math.PI*1.92); ctx.stroke();
  } else if(kind==='dots'){
    ctx.globalAlpha=.30;
    const step=m*0.032, r=m*0.0042;
    for(let y=A.y+pad*0.6; y<A.y+A.h-pad*0.6; y+=step){
      for(let x=A.x+pad*0.6; x<A.x+A.w-pad*0.6; x+=step){
        const edge = (x < A.x+A.w*0.10) || (x > A.x+A.w*0.90) || (y < A.y+A.h*0.10) || (y > A.y+A.h*0.90);
        if(!edge) continue;
        ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
      }
    }
  }
  ctx.restore();
}

function tpl(){ return TEMPLATES.find(t=>t.id===S.tpl) || TEMPLATES[0]; }
const QURAN_SAFE = ['hafs'];
function quranFont(){ return QURAN_SAFE.includes(S.font) ? fontDef() : (FONTS.find(f=>f.id==='hafs')||fontDef()); }
function fontDef(){ return FONTS.find(f=>f.id===S.font) || FONTS[0]; }
function sizeDef(){ return SIZES.find(s=>s.id===S.size) || SIZES[0]; }
function C(key){
  const t = tpl(), c = S.col;
  if(key==='bg1') return c.bg1 || t.bg[0];
  if(key==='bg2') return c.bg2 || t.bg[1];
  if(key==='card') return c.card || t.card;
  if(key==='text') return c.text || t.text;
  if(key==='name') return c.name || t.name;
  if(key==='handle') return c.handle || t.handle;
  if(key==='accent') return c.accent || t.accent;
  return '#000';
}
function shade(hex, amt){
  const h=(hex||'#000').replace('#','');
  let r=parseInt(h.substr(0,2),16), g=parseInt(h.substr(2,2),16), b=parseInt(h.substr(4,2),16);
  r=Math.max(0,Math.min(255,Math.round(r+amt))); g=Math.max(0,Math.min(255,Math.round(g+amt))); b=Math.max(0,Math.min(255,Math.round(b+amt)));
  return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function hlColor(){
  if(S.hl.color && S.hl.color!=='auto') return S.hl.color;
  return HL_TINT[S.tpl] || '#FFD84D';
}

/* ---- contrast (WCAG) ---- */
function _hx(c){ c=(c||'#000').replace('#',''); if(c.length===3) c=c.split('').map(x=>x+x).join('');
  return [parseInt(c.substr(0,2),16)||0, parseInt(c.substr(2,2),16)||0, parseInt(c.substr(4,2),16)||0]; }
function _lum(rgb){ const f=v=>{ v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4); };
  return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2]); }
function contrastRatio(a,b){ const l1=_lum(_hx(a)), l2=_lum(_hx(b)); const hi=Math.max(l1,l2), lo=Math.min(l1,l2); return (hi+0.05)/(lo+0.05); }
function mulBlend(hl,bg,alpha){ const h=_hx(hl), b=_hx(bg);
  const out=h.map((v,i)=>Math.round((v*b[i]/255)*alpha + b[i]*(1-alpha)));
  return '#'+out.map(v=>Math.min(255,Math.max(0,v)).toString(16).padStart(2,'0')).join(''); }
function bestText(bg, pref){
  if(pref && contrastRatio(pref,bg) >= 4.5) return {color:pref, ratio:contrastRatio(pref,bg)};
  const cands=[pref,'#101418','#FFFFFF','#0B1A2E','#F7F1E3','#000000'].filter(Boolean);
  let best=pref||'#101418', bc=0;
  cands.forEach(c=>{ const r=contrastRatio(c,bg); if(r>bc){ bc=r; best=c; } });
  return {color:best, ratio:bc};
}
function srcOver(hl,bg,alpha){ const h=_hx(hl), b=_hx(bg);
  const out=h.map((v,i)=>Math.round(v*alpha + b[i]*(1-alpha)));
  return '#'+out.map(v=>Math.min(255,Math.max(0,v)).toString(16).padStart(2,'0')).join(''); }
function hlEffective(){ const cardBg=C('card')||'#0a1a30'; const onL=!isDark(cardBg);
  return onL ? mulBlend(hlColor(), cardBg, Math.min(0.92, S.hl.alpha*0.85)) : srcOver(hlColor(), cardBg, S.hl.alpha); }

function isDark(hex){
  if(!hex) return true;
  const h = hex.replace('#','');
  const r=parseInt(h.substr(0,2),16), g=parseInt(h.substr(2,2),16), b=parseInt(h.substr(4,2),16);
  return (0.299*r + 0.587*g + 0.114*b) < 150;
}

let BGIMG=null;
function drawBg(ctx,W,H){
  if(BGIMG){
    const iw=BGIMG.naturalWidth||BGIMG.width, ih=BGIMG.naturalHeight||BGIMG.height;
    const sc=Math.max(W/iw, H/ih);
    const dw=iw*sc, dh=ih*sc;
    ctx.drawImage(BGIMG, (W-dw)/2, (H-dh)/2, dw, dh);
    ctx.fillStyle='rgba(8,16,28,.45)'; ctx.fillRect(0,0,W,H);
    const vg0=ctx.createRadialGradient(W*0.5,H*0.5,Math.min(W,H)*0.2,W*0.5,H*0.5,Math.max(W,H)*0.75);
    vg0.addColorStop(0,'rgba(0,0,0,0)'); vg0.addColorStop(1,'rgba(0,0,0,.5)');
    ctx.fillStyle=vg0; ctx.fillRect(0,0,W,H);
    return;
  }
  const g = ctx.createLinearGradient(0,0,W*0.6,H);
  g.addColorStop(0, C('bg1')); g.addColorStop(1, C('bg2'));
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  // soft glow
  const rg = ctx.createRadialGradient(W*0.8,H*0.12,0,W*0.8,H*0.12,W*0.8);
  rg.addColorStop(0,'rgba(212,175,95,.18)'); rg.addColorStop(1,'rgba(212,175,95,0)');
  ctx.fillStyle = rg; ctx.fillRect(0,0,W,H);
  // vignette
  const vg = ctx.createRadialGradient(W*0.5,H*0.5,Math.min(W,H)*0.25,W*0.5,H*0.5,Math.max(W,H)*0.8);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.35)');
  ctx.fillStyle = vg; ctx.fillRect(0,0,W,H);
}

function drawOrnaments(ctx,x,y,w,h){
  const o = tpl().orn, a = C('accent');
  ctx.save();
  if(o==='frame'){
    ctx.strokeStyle=a; ctx.globalAlpha=.85; ctx.lineWidth=Math.max(1.5,w*0.0022);
    rr(ctx,x+w*0.035,y+h*0.035,w*0.93,h*0.93,w*0.02); ctx.stroke();
    ctx.globalAlpha=.35; ctx.lineWidth=Math.max(1,w*0.0012);
    rr(ctx,x+w*0.055,y+h*0.055,w*0.89,h*0.89,w*0.016); ctx.stroke();
  } else if(o==='corners'){
    const s=w*0.055; ctx.strokeStyle=a; ctx.lineWidth=Math.max(2,w*0.003); ctx.globalAlpha=.9;
    [[x+w*0.05,y+h*0.05,1,1],[x+w*0.95,y+h*0.05,-1,1],[x+w*0.05,y+h*0.95,1,-1],[x+w*0.95,y+h*0.95,-1,-1]].forEach(([cx,cy,dx,dy])=>{
      ctx.beginPath(); ctx.moveTo(cx,cy+dy*s); ctx.lineTo(cx,cy); ctx.lineTo(cx+dx*s,cy); ctx.stroke();
    });
  } else if(o==='double'){
    ctx.strokeStyle=a; ctx.globalAlpha=.75; ctx.lineWidth=Math.max(1.4,w*0.0018);
    ctx.beginPath(); ctx.moveTo(x+w*0.18,y+h*0.055); ctx.lineTo(x+w*0.82,y+h*0.055);
    ctx.moveTo(x+w*0.18,y+h*0.945); ctx.lineTo(x+w*0.82,y+h*0.945); ctx.stroke();
  } else if(o==='rules'){
    ctx.strokeStyle=a; ctx.globalAlpha=.6; ctx.lineWidth=Math.max(1.4,w*0.0018);
    ctx.beginPath(); ctx.moveTo(x+w*0.2,y+h*0.075); ctx.lineTo(x+w*0.8,y+h*0.075); ctx.stroke();
    ctx.beginPath(); ctx.arc(x+w*0.5,y+h*0.075,w*0.006,0,7); ctx.fillStyle=a; ctx.fill();
  } else if(o==='crescent'){
    ctx.globalAlpha=.5; ctx.strokeStyle=a; ctx.lineWidth=Math.max(1.6,w*0.0026);
    const cx=x+w*0.5, cy=y+h*0.085, r=w*0.028;
    ctx.beginPath(); ctx.arc(cx,cy,r,0.6,Math.PI*2-0.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx+r*0.35,cy-r*0.1,r*0.8,Math.PI*0.9,Math.PI*2.1,true); ctx.stroke();
    ctx.globalAlpha=.85; ctx.beginPath(); ctx.arc(cx+r*1.9,cy-r*0.3,r*0.16,0,7); ctx.fillStyle=a; ctx.fill();
  }
  ctx.restore();
}

function drawCard(ctx,W,H,skipOrn){
  const card = C('card');
  if(!card) return null;
  const m = Math.round(Math.min(W,H)*0.055);
  const x=m, y=m, w=W-2*m, h=H-2*m, r=Math.min(W,H)*0.055;
  ctx.save();
  ctx.shadowColor='rgba(0,0,0,.42)'; ctx.shadowBlur=W*0.045; ctx.shadowOffsetY=W*0.014;
  ctx.fillStyle=card; rr(ctx,x,y,w,h,r); ctx.fill();
  ctx.restore();
  if(!skipOrn) drawOrnaments(ctx,x,y,w,h);
  return {x,y,w,h,r};
}

// Scripture and hadith carry their own frame so the kind of text reads at a glance.
function drawKindFrame(ctx, card, kind){
  if(!card) return;
  const {x,y,w,h}=card, a=C('accent')||'#D4AF5F', m=Math.min(w,h);
  ctx.save();
  ctx.strokeStyle=a; ctx.fillStyle=a; ctx.lineJoin='round';
  if(kind==='ayah'){
    // closed double rule, corner diamonds: quiet, symmetrical, nothing pictorial
    const i1=m*0.028, i2=i1+m*0.017;
    ctx.globalAlpha=.55; ctx.lineWidth=Math.max(1.4,w*0.0022);
    rr(ctx,x+i1,y+i1,w-i1*2,h-i1*2,m*0.032); ctx.stroke();
    ctx.globalAlpha=.28; ctx.lineWidth=Math.max(1,w*0.0013);
    rr(ctx,x+i2,y+i2,w-i2*2,h-i2*2,m*0.028); ctx.stroke();
    const d=m*0.0105;
    ctx.globalAlpha=.8;
    [[x+i1,y+i1],[x+w-i1,y+i1],[x+i1,y+h-i1],[x+w-i1,y+h-i1]].forEach(([px,py])=>{
      ctx.beginPath(); ctx.moveTo(px,py-d); ctx.lineTo(px+d,py); ctx.lineTo(px,py+d); ctx.lineTo(px-d,py);
      ctx.closePath(); ctx.fill();
    });
  } else if(kind==='hadith'){
    // doubled corner brackets: open, so it never reads as the closed scripture rule
    const i=m*0.030, arm=m*0.074, arm2=m*0.044, off=m*0.015;
    const corners=[[x+i,y+i,1,1],[x+w-i,y+i,-1,1],[x+i,y+h-i,1,-1],[x+w-i,y+h-i,-1,-1]];
    ctx.globalAlpha=.62; ctx.lineWidth=Math.max(1.8,w*0.0028);
    corners.forEach(([px,py,dx,dy])=>{
      ctx.beginPath(); ctx.moveTo(px,py+dy*arm); ctx.lineTo(px,py); ctx.lineTo(px+dx*arm,py); ctx.stroke();
    });
    ctx.globalAlpha=.34; ctx.lineWidth=Math.max(1,w*0.0014);
    corners.forEach(([px,py,dx,dy])=>{
      const qx=px-dx*off, qy=py-dy*off;
      ctx.beginPath(); ctx.moveTo(qx,qy+dy*arm2); ctx.lineTo(qx,qy); ctx.lineTo(qx+dx*arm2,qy); ctx.stroke();
    });
  }
  ctx.restore();
}

function circleAvatar(ctx,cx,cy,d,img,contain){
  const r=d/2;
  ctx.save();
  // ring
  const g=ctx.createLinearGradient(cx-r,cy-r,cx+r,cy+r);
  const t=tpl(); g.addColorStop(0,t.ring[0]); g.addColorStop(1,t.ring[1]);
  ctx.strokeStyle=g; ctx.lineWidth=Math.max(3,d*0.028);
  ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.stroke();
  // photo
  ctx.save();
  ctx.beginPath(); ctx.arc(cx,cy,r-d*0.045,0,7); ctx.clip();
  if(img && img.complete && img.naturalWidth){
    if(contain){   // the store mark is a wide wordmark: sit it inside the disc, never crop it
      const cardC = C('card') || C('bg1');
      ctx.fillStyle = shade(cardC, isDark(cardC) ? 26 : -18);
      ctx.fillRect(cx-r,cy-r,r*2,r*2);
      const box=d*0.74;
      const s=Math.min(box/img.naturalWidth, box/img.naturalHeight);
      const iw=img.naturalWidth*s, ih=img.naturalHeight*s;
      ctx.drawImage(img, cx-iw/2, cy-ih/2, iw, ih);
    } else {
      const s=Math.max((r*2)/img.naturalWidth,(r*2)/img.naturalHeight);
      const iw=img.naturalWidth*s, ih=img.naturalHeight*s;
      ctx.drawImage(img, cx-iw/2, cy-ih/2, iw, ih);
    }
  } else {
    const cardCol = C('card') || C('bg1');
    ctx.fillStyle = shade(cardCol, isDark(cardCol) ? 26 : -18);
    ctx.fillRect(cx-r,cy-r,r*2,r*2);
    ctx.fillStyle = C('accent');
    ctx.font = `700 ${d*0.5}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    const nm=(S.profile.name||'م').trim();
    ctx.fillText(nm.charAt(0), cx, cy+d*0.02);
  }
  ctx.restore();
  ctx.restore();
}

function tick(ctx,x,y,s,color){
  // verified mark: solid blue disc, clean white check, no ring — proportions of the real mark
  const r=s/2, cx=x+r, cy=y+r;
  ctx.save();
  ctx.fillStyle=color || '#1D9BF0';
  ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#FFFFFF';
  ctx.lineWidth=Math.max(1.8, s*0.115);
  ctx.lineCap='round'; ctx.lineJoin='round'; ctx.miterLimit=2;
  ctx.beginPath();
  ctx.moveTo(cx-r*0.45, cy+r*0.03);
  ctx.lineTo(cx-r*0.11, cy+r*0.36);
  ctx.lineTo(cx+r*0.47, cy-r*0.33);
  ctx.stroke();
  ctx.restore();
}

function measureLines(ctx, lines, maxW, baseSize, family, weight, leading){
  const out=[]; let total=0, widest=0;
  for(let i=0;i<lines.length;i++){
    const ln = lines[i];
    if(!ln) { out.push({words:[], w:0, size:baseSize, text:'', weight}); continue; }
    const size = baseSize * (ln.scale||1);
    const w = ln.weight || weight;
    ctx.font = `${w} ${size}px "${family}", serif`;
    const words = ln.text.split(' ');
    let lineW = ctx.measureText(ln.text).width;
    out.push({words, w:lineW, size, weight:w, text:ln.text, align:ln.align, space:leading});
    total += size*leading; widest = Math.max(widest, lineW);
  }
  return {items:out, height:total, widest};
}

// balanced wrap: even line widths, no stretched gaps, and never a lone word on the last line
function wrapLogical(ctx, text, maxW, size, family, weight){
  ctx.font = `${weight} ${size}px "${family}", serif`;
  const words = text.split(/\s+/).filter(Boolean);
  if(!words.length) return [];
  const n = words.length;
  if(n === 1) return [words[0]];
  const w = words.map(x=>ctx.measureText(x).width);
  const sp = ctx.measureText(' ').width;
  const pref=[0]; for(let i=0;i<n;i++) pref.push(pref[i]+w[i]);
  const span=(i,j)=> pref[j+1]-pref[i] + sp*(j-i);   // words i..j inclusive
  const INF=1e12;
  const dp=new Array(n+1).fill(INF), br=new Array(n+1).fill(0);
  dp[0]=0;
  for(let j=1;j<=n;j++){
    for(let i=0;i<j;i++){
      const sw=span(i,j-1);
      const single=(j-i===1);
      if(sw>maxW && !single) continue;          // a single overlong word may overflow, it gets shrunk later
      const slack=Math.max(0,maxW-sw);
      const isLast=(j===n);
      let cost=dp[i] + (isLast ? slack*slack*0.25 : slack*slack);
      if(isLast && single) cost += 1e9;         // no orphan last line
      if(cost<dp[j]){ dp[j]=cost; br[j]=i; }
    }
  }
  if(dp[n]>=INF){                              // fall back to greedy if the DP found nothing
    const rows=[]; let cur='';
    for(const wd of words){
      const test = cur ? cur+' '+wd : wd;
      if(ctx.measureText(test).width <= maxW || !cur) cur = test; else { rows.push(cur); cur = wd; }
    }
    if(cur) rows.push(cur);
    return rows;
  }
  const rows=[]; let j=n;
  while(j>0){ const i=br[j]; rows.unshift(words.slice(i,j).join(' ')); j=i; }
  return rows;
}

function drawHighlight(ctx, box, size, baseline, color, shape, alpha, onLight){
  // box: {x0,x1} ink extents in px; baseline in px
  const w = Math.max(10, box.x1-box.x0);
  const cxm = (box.x0+box.x1)/2;
  const h = size;
  const top = (box.y0!=null) ? box.y0 : baseline - h*0.78;
  const bot = (box.y1!=null) ? box.y1 : baseline + h*0.10;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  if(onLight && shape!=='circle'){ ctx.globalCompositeOperation='multiply'; ctx.globalAlpha=Math.min(0.92, alpha*0.85); }
  if(shape==='swipe' || shape==='brush'){
    const padX = h*0.16;
    if(shape==='brush'){
      ctx.beginPath();
      const x0=box.x0-padX, x1=box.x1+padX;
      ctx.moveTo(x0, top+h*0.10);
      ctx.quadraticCurveTo(cxm-w*0.25, top-h*0.05, cxm+w*0.05, top+h*0.02);
      ctx.quadraticCurveTo(cxm+w*0.35, top+h*0.06, x1, top+h*0.10);
      ctx.lineTo(x1, bot-h*0.04);
      ctx.quadraticCurveTo(cxm, bot+h*0.04, x0, bot-h*0.02);
      ctx.closePath(); ctx.fill();
    } else {
      rr(ctx, box.x0-padX, top, w+padX*2, bot-top, (bot-top)*0.34); ctx.fill();
    }
  } else if(shape==='underline'){
    rr(ctx, box.x0-h*0.1, baseline+h*0.14, w+h*0.2, h*0.15, h*0.075); ctx.fill();
  } else if(shape==='circle'){
    ctx.strokeStyle=color; ctx.lineWidth=h*0.06;
    ctx.beginPath(); ctx.ellipse(cxm, baseline-h*0.30, w/2+h*0.30, h*0.60, -0.02, 0, 7); ctx.stroke();
  }
  ctx.restore();
}

function drawWatermark(ctx, area, pad){
  if(!S.wm) return;
  const s = Math.min(area.w, area.h)*0.095;
  const cardBg = C('card') || C('bg1');
  const ink = isDark(cardBg) ? '#F3E3B8' : '#0B1A2E';
  const x = area.x + pad*0.42, yb = area.y + area.h - pad*0.42;
  ctx.save();
  ctx.translate(x, yb - s);
  ctx.scale(s/100, s/100);
  ctx.globalAlpha = .92;
  ctx.fillStyle = '#D4AF5F';
  rr(ctx, 6, 71, 68, 8.6, 4.3); ctx.fill();
  ctx.globalAlpha = .9;
  const p2 = new Path2D(WM_PATH);
  ctx.fillStyle = ink; ctx.fill(p2);
  ctx.restore();
}

function renderTo(canvas, W, H, img){
  const ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  const t = tpl(), f = (S.kind==='ayah' ? quranFont() : fontDef());

  drawBg(ctx,W,H);
  const kindFrame = (S.kind==='ayah' || S.kind==='hadith');
  const card = drawCard(ctx,W,H,kindFrame);
  if(kindFrame) drawKindFrame(ctx,card,S.kind);

  const area = card ? {x:card.x, y:card.y, w:card.w, h:card.h} : {x:W*0.06, y:H*0.06, w:W*0.88, h:H*0.88};
  const pad = Math.min(area.w,area.h) * (card?0.075:0.05);

  // ---- measure blocks
  const base = Math.min(area.w, area.h);
  const tall = H > W*1.25;              // story / big portrait: type has to fill the height
  const avD = S.showAvatar ? base*(tall ? 0.275 : 0.20) : 0;
  const nameSize = base * (tall ? 0.072 : 0.055);
  const handleSize = nameSize*0.62;
  const gapA = avD? nameSize*0.55 : 0;
  const gapB = S.showName? handleSize*0.55 : 0;
  const gapQ = nameSize*(tall ? 0.95 : 0.75);
  const footerH = S.showLogo ? nameSize*0.62 : 0;

  const headerH = avD + gapA + (S.showName?nameSize*1.25:0) + (S.showHandle?gapB+handleSize*1.3:0);
  const availW = area.w - pad*2;
  const availQH = area.h - pad*2 - headerH - gapQ - footerH;

  // ---- quote layout (auto-fit)
  const logical = S.text.split('\n').map((tx,i)=>{
    const o = (S.lines && S.lines[i]) || {};
    return {text: tx, scale:o.scale||1, weight:o.weight||0, align:o.align||S.align};
  }).filter(l=>l.text.trim()!=='' || true);

  function measureRow(ctx,r){
    ctx.font = `${r.weight||700} ${r.size}px "${f.css}", serif`;
    ctx.direction='rtl'; ctx.textAlign='right';
    const m = ctx.measureText(r.text);
    const inkL = (m.actualBoundingBoxLeft!=null && isFinite(m.actualBoundingBoxLeft)) ? m.actualBoundingBoxLeft : m.width;
    const inkR = (m.actualBoundingBoxRight!=null && isFinite(m.actualBoundingBoxRight)) ? m.actualBoundingBoxRight : 0;
    const asc = (m.actualBoundingBoxAscent!=null && isFinite(m.actualBoundingBoxAscent)) ? m.actualBoundingBoxAscent : r.size*0.80;
    const desc = (m.actualBoundingBoxDescent!=null && isFinite(m.actualBoundingBoxDescent)) ? m.actualBoundingBoxDescent : r.size*0.30;
    return {w: inkL + inkR, asc, desc};
  }

  const buildRows = (size)=>{
    const out = [];
    logical.forEach((l,li)=>{
      if(!l.text.trim()){ out.push({text:'', size, weight:0, li, blank:true}); return; }
      const w = l.weight || (700);
      const parts = wrapLogical(ctx, l.text, availW/(l.scale||1), size*(l.scale||1), f.css, w);
      parts.forEach(p=>out.push({text:p, size:size*(l.scale||1), weight:w, li, align:l.align}));
    });
    // one uniform band box for the whole block: the tallest ink ascent and the
    // deepest descender in it, so every highlighted row gets the same band height
    let blkAsc=0, blkDesc=0, maxSize=0;
    out.forEach(r=>{ if(r.blank) return;
      const mm = measureRow(ctx,r);
      r.inkW=mm.w; r.asc=mm.asc; r.desc=mm.desc;
      if(mm.asc>blkAsc) blkAsc=mm.asc;
      if(mm.desc>blkDesc) blkDesc=mm.desc;
      if(r.size>maxSize) maxSize=r.size;
    });
    if(!maxSize) maxSize=size;
    const padY = maxSize*0.14;                 // even padding above and below the ink
    const bandH = blkAsc + blkDesc + padY*2;   // the band is never smaller than this
    const gap = Math.max(2, maxSize*0.07);     // air between two neighbouring bands
    let h=0;
    out.forEach(r=>{ r.rowH = r.blank ? maxSize*0.4 : Math.max(r.size*S.leading, bandH+gap); h += r.rowH; });
    const fits = h <= availQH && out.every(r=> r.blank || r.inkW <= availW);
    return {rows:out, h, fits, blkAsc, blkDesc, padY, bandH};
  };

  const qCap = (tall ? base*0.26 : Math.min(area.h*0.26, area.w*0.20))*(S.scale/100);
  let qSize = base*(tall ? 0.118 : 0.082)*(S.scale/100);
  let rows = [], qH = 0, meta = {blkAsc:0, blkDesc:0, padY:0, bandH:0};
  for(let guard=0; guard<60; guard++){
    const lay = buildRows(qSize); rows = lay.rows; qH = lay.h; meta = lay;
    if(lay.fits) break;
    qSize *= 0.95;
    if(qSize < base*0.03) break;
  }
  // short quotes grow into the spare height, but keep the same line breaks the fit chose
  const rowCount = rows.length;
  for(let guard=0; guard<90; guard++){
    const next = qSize*1.03;
    if(next > qCap) break;
    const lay = buildRows(next);
    if(!lay.fits) break;
    qSize = next; rows = lay.rows; qH = lay.h; meta = lay;
  }

  const KB = KINDS.find(k=>k.id===S.kind) || KINDS[0];
  const badgeOn = !!(KB.badge && (S.kind!=='ayah' || quranAllowed()));
  const badgeBs = Math.max(11, nameSize*0.42);
  const badgeH = badgeOn ? badgeBs*2.15 : 0;
  const attribOn = !!(S.attrib && S.attrib.trim() && !(S.info && S.info.type && S.info.type!=='none'));
  const attribH = attribOn ? Math.max(11, qSize*0.30)*2.6 : 0;
  const totalH = headerH + gapQ + badgeH + qH + attribH + footerH;
  let y = area.y + (area.h - totalH)/2;

  // ---- avatar
  const cx = area.x + area.w/2;
  if(S.showAvatar){
    const own = !!(img && img.complete && img.naturalWidth);
    const logo = (!own && LOGO_AV && LOGO_AV.complete && LOGO_AV.naturalWidth) ? LOGO_AV : null;
    circleAvatar(ctx, cx, y + avD/2, avD, own?img:logo, !own);
    y += avD + gapA;
  }
  // ---- name + tick
  if(S.showName){
    const nm = (S.profile.name||'').trim();
    ctx.save();
    ctx.font = `700 ${nameSize}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle = C('name');
    const tw = ctx.measureText(nm).width;
    const tickS = nameSize*0.68;
    const totalW = tw + (S.profile.verified? tickS*1.35 : 0);
    const startX = cx - totalW/2;
    ctx.textAlign='right';
    ctx.fillText(nm, startX + tw, y + nameSize*0.62);
    if(S.profile.verified) tick(ctx, startX + tw + tickS*0.30, y + nameSize*0.62 - tickS/2, tickS);
    ctx.restore();
    y += nameSize*1.25;
  }
  // ---- handle
  if(S.showHandle){
    ctx.save();
    ctx.font = `500 ${handleSize}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle = C('handle');
    ctx.direction='ltr';
    ctx.fillText(S.profile.handle||'', cx, y + gapB*0.2 + handleSize*0.6);
    ctx.direction='rtl';
    ctx.restore();
    y += gapB + handleSize*1.3;
  }
  y += gapQ;

  // ---- quote
  const textColor = C('text');
  const K = KINDS.find(k=>k.id===S.kind) || KINDS[0];
  if(badgeOn){
    const bs = badgeBs;
    const by = y + badgeH*0.44;
    {
      ctx.save();
      ctx.font = `600 ${bs}px "Cairo", sans-serif`;
      ctx.textAlign='center'; ctx.textBaseline='middle';
      const bw = ctx.measureText(K.badge).width;
      // opaque backing in the card colour so template rules never strike through the badge
      if(C('card')){
        ctx.globalAlpha=1; ctx.fillStyle=C('card');
        rr(ctx, cx-bw/2-bs*0.75, by-bs*0.92, bw+bs*1.5, bs*1.84, bs*0.35); ctx.fill();
      }
      ctx.globalAlpha=.95; ctx.fillStyle=C('accent');
      ctx.fillText(K.badge, cx, by);
      ctx.globalAlpha=.32; ctx.strokeStyle=C('accent'); ctx.lineWidth=Math.max(1, bs*0.07);
      ctx.beginPath(); ctx.moveTo(cx+bw/2+bs*0.95, by); ctx.lineTo(cx+bw/2+bs*0.95+bs*1.6, by); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx-bw/2-bs*0.95, by); ctx.lineTo(cx-bw/2-bs*0.95-bs*1.6, by); ctx.stroke();
      ctx.restore();
    }
    y += badgeH;
  }
  let hlIdx = Math.min(S.hl.line, rows.length-1);
  if(S.hl.line<0){
    let best=-1,bestW=0,lastI=-1,lastW=0;
    rows.forEach((r,i)=>{ if(r.blank) return; ctx.font=`${r.weight||700} ${r.size}px "${f.css}", serif`;
      const w=ctx.measureText((r.text||'').trim()).width;
      if(w>bestW){bestW=w;best=i;} lastI=i; lastW=w; });
    hlIdx = (lastW < bestW*0.55) ? best : lastI;
    if(hlIdx<0) hlIdx = rows.length-1;
  }
  let ry = y;
  rows.forEach((r,i)=>{
    const rowH = r.rowH || (r.blank ? qSize*0.4 : r.size*S.leading);
    if(!r.blank){
      // the ink box is centred in its row, so the band has the same air above and below
      const baseline = ry + (rowH - meta.bandH)/2 + meta.blkAsc + meta.padY;
      const al = r.align || S.align;
      ctx.save();
      ctx.font = `${r.weight||700} ${r.size}px "${f.css}", serif`;
      // one shaped RTL run: the browser spaces the words, nothing is stretched
      ctx.direction='rtl'; ctx.textAlign='right'; ctx.textBaseline='alphabetic';
      const m = ctx.measureText(r.text);
      const inkL = (m.actualBoundingBoxLeft!=null && isFinite(m.actualBoundingBoxLeft)) ? m.actualBoundingBoxLeft : m.width;
      const inkR = (m.actualBoundingBoxRight!=null && isFinite(m.actualBoundingBoxRight)) ? m.actualBoundingBoxRight : 0;
      const inkW = inkL + inkR;
      // anchor so the ink sits inside the safe margins
      let ax;
      if(al==='right') ax = area.x + area.w - pad;
      else if(al==='left') ax = area.x + pad + inkW;
      else ax = cx + inkW/2;
      const x0 = ax - inkL, x1 = ax + inkR;
      // the band is the block's full ink box plus even padding — never clipped to the row
      const y0 = baseline - meta.blkAsc - meta.padY;
      const y1 = baseline + meta.blkDesc + meta.padY;
      if(S.hl.on && i===hlIdx) drawHighlight(ctx, {x0, x1, y0, y1}, r.size, baseline, hlColor(), S.hl.shape, S.hl.alpha, !isDark(C('card')||'#0a1a30'));
      let rowText = textColor, onHl = false;
      if(S.hl.on && i===hlIdx){ onHl = true; rowText = bestText(hlEffective(), textColor).color; }
      ctx.fillStyle = rowText;
      if(!isDark(C('card')||'#0a1a30') && !onHl){ ctx.shadowColor='rgba(0,0,0,.10)'; ctx.shadowBlur=r.size*0.06; }
      ctx.fillText(r.text, ax, baseline);
      ctx.restore();
    }
    ry += rowH;
  });

  // ---- attribution
  if(S.attrib && S.attrib.trim() && !(S.info && S.info.type && S.info.type!=='none')){
    const as = Math.max(11, qSize*0.30);
    const ay = ry + as*1.5;
    if(ay < area.y + area.h - footerH*1.3){
      ctx.save();
      ctx.font = `500 ${as}px "Cairo", sans-serif`;
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.globalAlpha=1; ctx.fillStyle=bestText(C('card')||'#0a1a30', C('handle')).color;
      ctx.fillText('— '+S.attrib.trim(), cx, ay);
      ctx.restore();
    }
  }

  // ---- info strip (price / score / term)
  if(S.info && S.info.type && S.info.type!=='none' && (S.info.a||S.info.b)){
    const iw = area.w - pad*2;
    const icx = cx;
    const base2 = Math.max(14, qSize*0.34);
    let iy = ry + base2*0.7;
    const bottomLimit = area.y + area.h - footerH*1.9;
    const estH = S.info.type==='price' ? base2*3.6 : (S.info.type==='score' ? base2*4.2 : base2*3.2);
    if(iy + estH > bottomLimit) iy = Math.max(area.y + area.h*0.5, bottomLimit - estH);
    if(iy < bottomLimit){
      ctx.save();
      ctx.textAlign='center'; ctx.textBaseline='middle';
      const accent = C('accent')||'#D4AF5F';
      if(S.info.type==='price'){
        const big = Math.max(18, qSize*0.62);
        ctx.font = `700 ${big}px "Cairo", sans-serif`;
        ctx.fillStyle = accent;
        const price = (S.info.a||'').trim();
        const note = (S.info.b||'').trim();
        ctx.fillText(price, icx, iy + big*0.35);
        if(note){
          ctx.font = `500 ${base2}px "Cairo", sans-serif`;
          ctx.fillStyle = bestText(C('card')||'#0a1a30', C('text')).color;
          ctx.fillText(note, icx, iy + big*0.35 + big*0.72);
        }
      } else if(S.info.type==='score'){
        const big = Math.max(18, qSize*0.62);
        const a=(S.info.a||'').trim(), b2=(S.info.b||'').trim();
        const parts = a.split(/\s+/);
        const score = b2.match(/^(\d+\s*[-–:]\s*\d+)\s*(.*)$/);
        const num = score ? score[1] : b2;
        const rest = score ? score[2] : '';
        ctx.font = `700 ${big}px "Cairo", sans-serif`;
        ctx.fillStyle = accent;
        ctx.fillText(num, icx, iy + big*0.4);
        ctx.font = `600 ${base2}px "Cairo", sans-serif`;
        ctx.fillStyle = bestText(C('card')||'#0a1a30', C('text')).color;
        if(a) ctx.fillText(a, icx, iy + big*0.4 + big*0.72);
        if(rest){ ctx.font = `500 ${base2*0.85}px "Cairo", sans-serif`;
          ctx.fillStyle = bestText(C('card')||'#0a1a30', C('text')).color;
          ctx.fillText(rest, icx, iy + big*0.4 + big*0.72 + base2*1.25); }
      } else if(S.info.type==='term'){
        const term=(S.info.a||'').trim(), def=(S.info.b||'').trim();
        ctx.font = `700 ${Math.max(16, qSize*0.42)}px "Cairo", sans-serif`;
        ctx.fillStyle = accent;
        ctx.fillText(term, icx, iy + base2*0.3);
        if(def){
          ctx.font = `500 ${base2*0.9}px "Cairo", sans-serif`;
          ctx.fillStyle = bestText(C('card')||'#0a1a30', C('text')).color;
          ctx.fillText(def, icx, iy + base2*0.3 + base2*1.5);
        }
      }
      ctx.restore();
    }
  }

  // ---- footer
  if(S.showLogo){
    ctx.save();
    ctx.globalAlpha=.88;
    ctx.font = `600 ${Math.max(footerH*0.62, base*0.028)}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle=C('handle');
    const t2 = tpl();
    const inset = (t2.orn==='frame'||t2.orn==='double') ? Math.min(area.w,area.h)*0.085 : pad*0.72;
    ctx.fillText(S.profile.logoText||'الجمل ستور', cx, area.y + area.h - Math.max(pad*0.72, inset));
    ctx.restore();
  }
  drawWatermark(ctx, area, pad);
  drawOrn2(ctx, W, H, area, y, qSize);
  return {rows, qSize};
}

/* ============================ export ============================ */
// مِداد watermark: the د ٢ cut, a gold band behind its foot, drawn in the card's own ink
const WM_PATH=' M46 31 A15 11 -10 1 0 76 31 A15 11 -10 1 0 46 31 Z M53.2 28.5 A6.8 2.4 -10 1 1 66.8 28.5 A6.8 2.4 -10 1 1 53.2 28.5 ZM58.04 25.05 L57.83 25.22 L57.61 25.40 L57.35 25.60 L57.06 25.82 L56.75 26.05 L56.41 26.29 L56.05 26.55 L55.67 26.82 L55.28 27.09 L54.86 27.38 L54.43 27.68 L53.99 27.98 L53.54 28.29 L53.07 28.61 L52.60 28.93 L52.12 29.25 L51.63 29.58 L51.14 29.91 L50.64 30.25 L50.15 30.59 L49.65 30.92 L49.16 31.26 L48.67 31.59 L48.19 31.92 L47.71 32.25 L47.24 32.58 L46.78 32.90 L46.33 33.22 L45.89 33.53 L45.46 33.84 L45.05 34.14 L44.66 34.42 L44.30 34.68 L43.95 34.94 L43.60 35.19 L43.25 35.44 L42.90 35.69 L42.56 35.94 L42.21 36.19 L41.87 36.43 L41.52 36.68 L41.18 36.93 L40.84 37.17 L40.50 37.42 L40.15 37.67 L39.81 37.92 L39.47 38.17 L39.13 38.42 L38.79 38.67 L38.45 38.93 L38.11 39.19 L37.77 39.45 L37.43 39.72 L37.09 39.99 L36.75 40.26 L36.41 40.53 L36.07 40.81 L35.74 41.10 L35.40 41.38 L35.06 41.68 L34.72 41.98 L34.39 42.28 L34.05 42.59 L33.74 42.89 L33.45 43.18 L33.17 43.46 L32.89 43.74 L32.59 44.03 L32.30 44.32 L31.99 44.62 L31.69 44.92 L31.38 45.23 L31.06 45.54 L30.75 45.86 L30.43 46.18 L30.11 46.51 L29.80 46.84 L29.48 47.17 L29.16 47.51 L28.85 47.86 L28.53 48.21 L28.22 48.57 L27.92 48.94 L27.61 49.31 L27.32 49.68 L27.02 50.07 L26.74 50.46 L26.46 50.86 L26.19 51.27 L25.93 51.69 L25.68 52.12 L25.44 52.55 L25.21 53.00 L25.00 53.45 L24.80 53.91 L24.62 54.38 L24.45 54.82 L24.30 55.26 L24.15 55.70 L24.02 56.14 L23.90 56.59 L23.79 57.04 L23.68 57.49 L23.59 57.95 L23.51 58.41 L23.44 58.87 L23.37 59.33 L23.32 59.79 L23.27 60.25 L23.24 60.72 L23.22 61.18 L23.20 61.65 L23.20 62.11 L23.20 62.58 L23.21 63.04 L23.24 63.51 L23.27 63.97 L23.32 64.43 L23.38 64.88 L23.44 65.34 L23.52 65.79 L23.61 66.24 L23.71 66.68 L23.82 67.12 L23.94 67.56 L24.07 67.99 L24.22 68.41 L24.38 68.83 L24.54 69.24 L24.72 69.64 L24.90 70.04 L25.10 70.44 L25.30 70.83 L25.52 71.22 L25.75 71.60 L25.98 71.99 L26.23 72.36 L26.48 72.74 L26.74 73.11 L27.01 73.47 L27.29 73.83 L27.58 74.19 L27.88 74.54 L28.18 74.88 L28.49 75.23 L28.81 75.56 L29.14 75.89 L29.47 76.22 L29.81 76.54 L30.16 76.85 L30.51 77.16 L30.87 77.46 L31.24 77.75 L31.61 78.04 L31.99 78.31 L32.37 78.59 L32.76 78.85 L33.16 79.11 L33.56 79.35 L33.96 79.59 L34.37 79.82 L34.79 80.05 L35.22 80.27 L35.66 80.49 L36.11 80.71 L36.57 80.92 L37.03 81.12 L37.51 81.33 L37.99 81.52 L38.47 81.71 L38.97 81.90 L39.47 82.08 L39.97 82.25 L40.48 82.42 L41.00 82.58 L41.52 82.73 L42.04 82.88 L42.56 83.02 L43.09 83.15 L43.62 83.28 L44.15 83.40 L44.68 83.51 L45.21 83.61 L45.74 83.70 L46.27 83.78 L46.80 83.86 L47.33 83.92 L47.86 83.98 L48.38 84.03 L48.90 84.06 L49.42 84.08 L49.93 84.10 L50.44 84.11 L50.96 84.11 L51.48 84.10 L52.01 84.09 L52.54 84.06 L53.07 84.02 L53.61 83.98 L54.15 83.93 L54.69 83.86 L55.23 83.79 L55.77 83.71 L56.31 83.63 L56.86 83.53 L57.40 83.43 L57.94 83.33 L58.47 83.21 L59.01 83.09 L59.54 82.96 L60.06 82.82 L60.59 82.68 L61.10 82.53 L61.61 82.38 L62.12 82.22 L62.61 82.05 L63.10 81.88 L63.58 81.70 L64.05 81.52 L64.51 81.34 L64.97 81.15 L65.41 80.95 L65.83 80.75 L66.25 80.54 L66.67 80.32 L67.09 80.08 L67.50 79.83 L67.90 79.56 L68.30 79.27 L68.69 78.97 L69.08 78.66 L69.46 78.34 L69.84 78.01 L70.21 77.67 L70.57 77.33 L70.92 76.98 L71.27 76.63 L71.61 76.28 L71.95 75.93 L72.27 75.57 L72.59 75.22 L72.89 74.87 L73.19 74.53 L73.48 74.19 L73.76 73.86 L74.03 73.54 L74.29 73.23 L74.54 72.93 L74.78 72.65 L75.00 72.37 L75.22 72.12 L75.42 71.88 L75.61 71.65 L75.79 71.45 L75.95 71.27 L76.10 71.11 L75.90 70.89 L75.72 71.03 L75.53 71.20 L75.33 71.39 L75.12 71.59 L74.89 71.82 L74.66 72.06 L74.41 72.31 L74.15 72.58 L73.88 72.86 L73.60 73.16 L73.31 73.46 L73.01 73.76 L72.70 74.08 L72.39 74.40 L72.06 74.73 L71.73 75.05 L71.39 75.38 L71.04 75.71 L70.69 76.03 L70.33 76.35 L69.97 76.67 L69.60 76.98 L69.23 77.29 L68.85 77.58 L68.47 77.87 L68.08 78.14 L67.70 78.40 L67.31 78.65 L66.92 78.87 L66.53 79.09 L66.14 79.28 L65.75 79.46 L65.34 79.62 L64.92 79.78 L64.49 79.94 L64.05 80.10 L63.59 80.25 L63.13 80.39 L62.66 80.53 L62.18 80.67 L61.70 80.80 L61.21 80.92 L60.71 81.04 L60.21 81.15 L59.70 81.26 L59.19 81.36 L58.67 81.45 L58.15 81.54 L57.63 81.62 L57.11 81.69 L56.59 81.76 L56.07 81.82 L55.55 81.87 L55.03 81.92 L54.51 81.95 L53.99 81.98 L53.48 82.00 L52.98 82.01 L52.48 82.02 L51.98 82.01 L51.49 82.00 L51.01 81.97 L50.54 81.94 L50.07 81.90 L49.61 81.84 L49.14 81.77 L48.67 81.69 L48.20 81.60 L47.72 81.51 L47.25 81.40 L46.77 81.28 L46.29 81.16 L45.81 81.03 L45.33 80.89 L44.85 80.74 L44.37 80.58 L43.89 80.42 L43.42 80.25 L42.95 80.07 L42.48 79.89 L42.02 79.71 L41.57 79.51 L41.11 79.31 L40.67 79.11 L40.23 78.90 L39.80 78.69 L39.38 78.47 L38.96 78.25 L38.56 78.03 L38.16 77.80 L37.78 77.57 L37.40 77.34 L37.04 77.11 L36.69 76.88 L36.36 76.64 L36.04 76.41 L35.73 76.17 L35.43 75.93 L35.13 75.68 L34.84 75.42 L34.55 75.16 L34.27 74.89 L33.99 74.62 L33.72 74.34 L33.46 74.06 L33.21 73.77 L32.96 73.48 L32.71 73.19 L32.48 72.89 L32.25 72.60 L32.03 72.29 L31.82 71.99 L31.62 71.69 L31.42 71.38 L31.23 71.07 L31.05 70.76 L30.88 70.45 L30.72 70.15 L30.57 69.84 L30.42 69.53 L30.29 69.22 L30.16 68.92 L30.05 68.62 L29.94 68.32 L29.85 68.03 L29.76 67.74 L29.69 67.45 L29.62 67.17 L29.57 66.89 L29.53 66.61 L29.49 66.32 L29.46 66.03 L29.44 65.73 L29.43 65.43 L29.42 65.12 L29.42 64.80 L29.42 64.49 L29.44 64.17 L29.46 63.85 L29.49 63.52 L29.53 63.20 L29.57 62.88 L29.62 62.55 L29.67 62.23 L29.74 61.90 L29.81 61.58 L29.89 61.26 L29.97 60.95 L30.06 60.63 L30.15 60.33 L30.26 60.02 L30.36 59.72 L30.47 59.43 L30.59 59.15 L30.71 58.87 L30.84 58.60 L30.97 58.34 L31.11 58.09 L31.24 57.84 L31.38 57.62 L31.53 57.43 L31.68 57.25 L31.84 57.07 L32.02 56.88 L32.20 56.70 L32.40 56.51 L32.60 56.32 L32.82 56.12 L33.05 55.93 L33.28 55.73 L33.53 55.53 L33.79 55.33 L34.06 55.13 L34.33 54.92 L34.61 54.72 L34.90 54.51 L35.20 54.31 L35.51 54.10 L35.82 53.90 L36.14 53.69 L36.46 53.48 L36.79 53.27 L37.13 53.06 L37.47 52.85 L37.81 52.63 L38.15 52.42 L38.50 52.20 L38.86 51.99 L39.21 51.77 L39.56 51.55 L39.92 51.32 L40.26 51.11 L40.57 50.92 L40.87 50.74 L41.16 50.57 L41.46 50.39 L41.76 50.23 L42.06 50.06 L42.36 49.90 L42.67 49.73 L42.98 49.57 L43.29 49.41 L43.60 49.25 L43.92 49.09 L44.25 48.93 L44.58 48.77 L44.91 48.61 L45.24 48.45 L45.59 48.29 L45.93 48.13 L46.28 47.97 L46.64 47.80 L47.00 47.63 L47.37 47.46 L47.74 47.29 L48.12 47.11 L48.50 46.94 L48.89 46.75 L49.28 46.57 L49.68 46.38 L50.09 46.18 L50.50 45.98 L50.92 45.78 L51.34 45.58 L51.75 45.39 L52.17 45.19 L52.62 44.98 L53.08 44.77 L53.55 44.54 L54.04 44.31 L54.54 44.08 L55.05 43.84 L55.56 43.60 L56.09 43.35 L56.61 43.11 L57.14 42.86 L57.67 42.61 L58.20 42.36 L58.73 42.12 L59.26 41.87 L59.78 41.63 L60.29 41.40 L60.80 41.16 L61.30 40.94 L61.78 40.72 L62.25 40.51 L62.71 40.30 L63.15 40.11 L63.58 39.92 L63.99 39.74 L64.37 39.58 L64.74 39.43 L65.08 39.29 L65.40 39.16 L65.70 39.05 L65.96 38.95 Z';
let currentImg = null;
// default avatar: the real Elgaml Store mark, not a monogram
let LOGO_AV = new Image();
LOGO_AV.onload = ()=>{ try{ if(!S.profile.avatar) render(); }catch(e){} };
LOGO_AV.src = 'logo-avatar.png';

function render(){
  const s = sizeDef();
  const lay = renderTo(document.getElementById('stage'), s.w, s.h, currentImg);
  document.getElementById('stageNote').textContent = s.ar;
  // the size control must never look live when the text already fills the canvas
  const want = Math.min(s.w,s.h)*(s.h > s.w*1.25 ? 0.118 : 0.082)*(S.scale/100);
  const squeezed = !!(lay && lay.qSize && lay.qSize < want*0.985);
  const note = document.getElementById('scaleNote');
  if(note){ note.textContent = squeezed ? (arNum(S.scale)+'٪ — أقصى حجم يظهر كامل') : (arNum(S.scale)+'٪'); note.classList.toggle('lim', squeezed); }
  const sc = document.getElementById('scale'); if(sc) sc.classList.toggle('lim', squeezed);
  return lay;
}

function toBlob(W,H){
  const c = document.createElement('canvas');
  renderTo(c, W, H, currentImg);
  return new Promise(res=>c.toBlob(res,'image/png'));
}
function download(blob, name){
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 6000);
}
async function exportOne(){
  const s=sizeDef(); const b=await toBlob(s.w,s.h);
  download(b, `medad-${s.w}x${s.h}.png`); toast('نزلت '+s.ar);
}
function zipStore(files){ // files: [{name, data:Uint8Array}]
  let size=0; const enc=new TextEncoder();
  const chunks=[]; const central=[];
  files.forEach(f=>{
    const nameBytes=enc.encode(f.name);
    const crc=crc32(f.data);
    const lh=new Uint8Array(30+nameBytes.length); const dv=new DataView(lh.buffer);
    dv.setUint32(0,0x04034b50,true); dv.setUint16(4,20,true); dv.setUint16(6,0,true);
    dv.setUint16(8,0,true); dv.setUint16(10,0,true); dv.setUint16(12,0,true);
    dv.setUint32(14,crc,true); dv.setUint32(18,f.data.length,true); dv.setUint32(22,f.data.length,true);
    dv.setUint16(26,nameBytes.length,true); dv.setUint16(28,0,true);
    lh.set(nameBytes,30);
    chunks.push(lh, f.data);
    const ch=new Uint8Array(46+nameBytes.length); const cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true);
    cv.setUint32(16,crc,true); cv.setUint32(20,f.data.length,true); cv.setUint32(24,f.data.length,true);
    cv.setUint16(28,nameBytes.length,true); cv.setUint32(42,size,true);
    ch.set(nameBytes,46);
    central.push(ch);
    size += lh.length + f.data.length;
  });
  let cdSize=0; central.forEach(c=>cdSize+=c.length);
  const end=new Uint8Array(22); const ev=new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(8,files.length,true); ev.setUint16(10,files.length,true);
  ev.setUint32(12,cdSize,true); ev.setUint32(16,size,true);
  return new Blob([...chunks,...central,end],{type:'application/zip'});
}
let CRC_TABLE=null;
function crc32(buf){
  if(!CRC_TABLE){ CRC_TABLE=new Uint32Array(256);
    for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c = c&1 ? 0xEDB88320^(c>>>1) : c>>>1; CRC_TABLE[n]=c>>>0; } }
  let c=0xFFFFFFFF;
  for(let i=0;i<buf.length;i++) c = CRC_TABLE[(c^buf[i])&0xFF] ^ (c>>>8);
  return (c^0xFFFFFFFF)>>>0;
}
async function exportAll(){
  const files=[], bad=[];
  for(const s of SIZES){
    try{
      const b=await toBlob(s.w,s.h);
      if(!b){ bad.push(s.ar); continue; }
      const ab=await b.arrayBuffer();
      if(!ab || !ab.byteLength){ bad.push(s.ar); continue; }
      files.push({name:`medad-${s.w}x${s.h}.png`, data:new Uint8Array(ab)});
    }catch(e){ bad.push(s.ar); }
  }
  if(!files.length){ toast('التصدير فشل، جرب تاني'); return; }
  download(zipStore(files), 'medad-كل-المقاسات.zip');
  bumpStat('zips', files.length);
  toast('نزلت '+arNum(files.length)+' مقاسات في ملف ZIP'+(bad.length?(' — فشل: '+bad.join('، ')):''));
}

/* ============================ library ============================ */
let qCat='الكل', qFavOnly=false, qTerm='';
async function loadBank(){
  try{ const r=await fetch('bank.json'); BANK=await r.json(); }catch(e){ BANK=[]; }
  BANK = BANK.concat(CUSTOM);
  buildQuranIndex();
  refreshLib();
  if(BANK.length && normaliseState()){ syncUI(); render(); }
}
function cats(){
  const set=new Set(['الكل']);
  BANK.forEach(q=>set.add(q.c||'عام'));
  return Array.from(set);
}
function refreshLib(){
  const catsEl=$('qcats'); if(!catsEl) return;
  catsEl.innerHTML='';
  cats().forEach(c=>{ catsEl.appendChild(chip(c, c===qCat, ()=>{ qCat=c; qFavOnly=false; refreshLib(); })); });
  const list=$('qlist'); list.innerHTML='';
  const rows = BANK.filter(q=>{
    if(qFavOnly && !FAVS.has(q.t)) return false;
    if(qCat!=='الكل' && (q.c||'عام')!==qCat) return false;
    if(qTerm){ const nt=normAr(qTerm); if(!nt) {} else if(normAr(q.t).indexOf(nt)===-1 && normAr(q.s||'').indexOf(nt)===-1) return false; }
    return true;
  });
  $('bankCount').textContent = (rows.length===BANK.length)
    ? arNum(BANK.length)+' اقتباس'
    : arNum(rows.length)+' من '+arNum(BANK.length);
  if(!rows.length){ list.innerHTML='<p class="foot">مفيش نتايج</p>'; return; }
  rows.slice(0,300).forEach(q=>{
    const d=document.createElement('div'); d.className='qitem';
    const star=document.createElement('button'); star.className='qstar'; star.textContent='★';
    star.setAttribute('aria-pressed', FAVS.has(q.t)?'true':'false');
    star.onclick=(e)=>{ e.stopPropagation(); if(FAVS.has(q.t)) FAVS.delete(q.t); else FAVS.add(q.t);
      localStorage.setItem('medad.favs', JSON.stringify(Array.from(FAVS))); refreshLib(); };
    const p=document.createElement('p'); p.textContent=q.t;
    if(q.s){ const sm=document.createElement('small'); sm.textContent='— '+q.s; p.appendChild(sm); }
    d.appendChild(p); d.appendChild(star);
    d.onclick=()=>{ applyQuote(q.t, q.s, q.c); };
    list.appendChild(d);
  });
}
// bank category -> card kind, so the type always follows the item itself
const KIND_BY_CAT={'أمثال مصرية':'proverb','أذكار':'dhikr','حكم وأقوال':'quote','اقتباسات أدبية':'quote','تشجيع':'quote','قرآن كريم':'ayah','قرآن':'ayah','القرآن الكريم':'ayah'};
const QURAN_CATS=new Set(['قرآن كريم','قرآن','القرآن الكريم']);
let QURAN_TEXTS=new Set();
function normAr(t){
  return (t||'').replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/[\u200f\u200e]/g,'').replace(/\s+/g,' ').trim();
}
function buildQuranIndex(){
  QURAN_TEXTS=new Set(BANK.filter(q=>QURAN_CATS.has(q.c)).map(q=>normAr(q.t)));
}
function isQuranText(t){ return !!t && QURAN_TEXTS.has(normAr(t)); }
function findBankItem(t){
  const n=normAr(t); if(!n) return null;
  return BANK.find(q=>normAr(q.t)===n) || null;
}
// a surah:ayah style source line, e.g. «سورة الشرح: ٥»
const AYAH_REF=/[:：]\s*[\u0660-\u0669\d]{1,3}\s*$/;
// Every way into the editor (refresh, saved project, share link) goes through this,
// so a saved card can never keep a Quran type, badge or surah reference that its
// text does not deserve.
function normaliseState(){
  let changed=false;
  const it=findBankItem(S.text);
  const isQ=it ? QURAN_CATS.has(it.c) : isQuranText(S.text);
  if(S.kind==='ayah' && !isQ){ S.kind=(it && kindForItem(it)) || 'quote'; changed=true; }
  if(!isQ && AYAH_REF.test(S.attrib||'')){ S.attrib=it ? (it.s||'') : ''; changed=true; }
  if(S.kind!=='store' && S.info && S.info.type!=='none'){ S.info={type:'none',a:'',b:''}; changed=true; }
  if(changed) saveLocal();
  return changed;
}
// a Quran label may only ever appear on a verse that came from the Quran bank
function quranAllowed(){ return S.kind==='ayah' && isQuranText(S.text); }
function kindForItem(item){
  if(!item) return null;
  if(item.c && KIND_BY_CAT[item.c]) return KIND_BY_CAT[item.c];
  return 'quote';
}
function applyQuote(t, src, cat){
  S.text=t; S.lines=[];
  const k=kindForItem({t,c:cat});
  if(k) S.kind=k;
  S.attrib = src||'';
  if(S.kind!=='store') S.info={type:'none',a:'',b:''};
  if(S.kind==='ayah' && !isQuranText(t)) S.kind='quote';
  if(S.kind==='ayah') loadFont('hafs').then(()=>render());
  pushHistory(); activeTab='design'; syncUI(); render();
  toast('اتحط الاقتباس في البطاقة');
}
function quoteOfDay(){
  if(!BANK.length) return null;
  const d=new Date(); const seed=d.getFullYear()*372+d.getMonth()*31+d.getDate();
  return BANK[seed % BANK.length];
}

/* ============================ share ============================ */
function encodeDesign(){
  const o={v:1,t:S.text,p:{n:S.profile.name,h:S.profile.handle,v:S.profile.verified},tpl:S.tpl,f:S.font,sz:S.size,sc:S.scale,ld:S.leading,al:S.align,hl:S.hl,col:S.col,k:S.kind,a:S.attrib,o2:S.orn2,inf:S.info};
  return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeDesign(str){
  try{
    const b=str.replace(/-/g,'+').replace(/_/g,'/');
    const o=JSON.parse(decodeURIComponent(escape(atob(b))));
    if(o.t!==undefined) S.text=o.t;
    if(o.p){ S.profile.name=o.p.n||S.profile.name; S.profile.handle=o.p.h||S.profile.handle; S.profile.verified=!!o.p.v; }
    if(o.tpl) S.tpl=o.tpl; if(o.f) S.font=o.f; if(o.sz && !S.lockSize) S.size=o.sz;
    if(o.sc) S.scale=o.sc; if(o.ld) S.leading=o.ld; if(o.al) S.align=o.al;
    if(o.hl) S.hl=Object.assign({},S.hl,o.hl);
    if(o.col) S.col=Object.assign({},S.col,o.col);
    if(o.k) S.kind=o.k; if(o.a!==undefined) S.attrib=o.a; if(o.o2) S.orn2=o.o2; if(o.inf) S.info=Object.assign({type:'none',a:'',b:''},o.inf);
    normaliseState();
    return true;
  }catch(e){ return false; }
}

/* ============================ caption ============================ */
function buildCaption(){
  const first=(S.text||'').split('\n').map(t=>t.trim()).filter(Boolean)[0]||'';
  const K=KINDS.find(k=>k.id===S.kind)||KINDS[0];
  const tags=['#اقتباسات','#اقتباس','#كلام_من_القلب','#الجمل_ستور','#مداد'];
  if(quranAllowed()) tags.push('#قرآن','#آية','#تدبر');
  if(S.kind==='hadith') tags.push('#حديث','#سنة','#رسول_الله');
  if(S.kind==='proverb') tags.push('#أمثال','#حكم');
  if(S.kind==='dhikr') tags.push('#ذكر','#أذكار');
  if(S.kind==='store') tags.push('#عرض','#خصم','#تخفيضات');
  const t=(S.tpl||'');
  if(['gold','navy','night'].includes(t)) tags.push('#تصميم','#هوية_بصرية');
  if(['ramadan'].includes(t)) tags.push('#رمضان','#رمضان_كريم');
  const attr=(S.attrib||'').trim();
  let out = first ? first : 'اقتباس من مِداد';
  if(attr) out += '\n— ' + attr;
  if(K.badge && (S.kind!=='ayah' || quranAllowed())) out += '\n(' + K.badge + ')';
  out += '\n\n' + tags.join(' ');
  return out;
}

/* ============================ background image + palette ============================ */
function extractPalette(img, n){
  n=n||6;
  const c=document.createElement('canvas'); c.width=64; c.height=64;
  const x=c.getContext('2d'); x.drawImage(img,0,0,64,64);
  let data; try{ data=x.getImageData(0,0,64,64).data; }catch(e){ return []; }
  const buckets={};
  for(let i=0;i<data.length;i+=4){
    const a=data[i+3]; if(a<200) continue;
    const r=data[i],g=data[i+1],b=data[i+2];
    const key=((r>>4)<<8)|((g>>4)<<4)|(b>>4);
    const e=buckets[key]||(buckets[key]={n:0,r:0,g:0,b:0});
    e.n++; e.r+=r; e.g+=g; e.b+=b;
  }
  const list=Object.values(buckets).sort((a,b)=>b.n-a.n).slice(0,n*4)
    .map(e=>({n:e.n, hex:'#'+[e.r,e.g,e.b].map(v=>Math.round(v/e.n).toString(16).padStart(2,'0')).join('')}));
  // keep distinct colours
  const out=[];
  list.forEach(e=>{ if(out.length<n && !out.some(o=>contrastRatio(o.hex,e.hex)<1.6)) out.push(e); });
  return out.map(e=>e.hex);
}
function buildPalette(hexes){
  const box=$('palette'); if(!box) return; box.innerHTML='';
  if(!hexes || !hexes.length) return;
  hexes.forEach(hx=>{
    const b=document.createElement('button'); b.className='chip'; b.title=hx;
    b.style.background=hx; b.style.width='34px'; b.style.height='26px'; b.style.padding='0';
    b.onclick=()=>{ S.col.bg1=hx; S.col.bg2=shade(hx,-26); S.col.accent=shade(hx, 70); pushHistory(); syncUI(); render(); };
    box.appendChild(b);
  });
}

/* ============================ generator ============================ */
const GEN_TOPICS=['حب','صبر','نجاح','فلوس','أم','صحاب','دين','سخرية','شغل','حياة'];
const GEN_TONES=[{id:'calm',label:'هادي'},{id:'boost',label:'تحفيزي'},{id:'light',label:'خفيف'}];
let genTopic='حب', genTone='calm';

function genCandidates(topic, tone){
  const pool = BANK.filter(q=> (q.c||'').indexOf(topic)>=0 || (q.t||'').indexOf(topic)>=0);
  const base = pool.length>=3 ? pool : BANK;
  const scored = base.map(q=>{
    let sc = 0;
    if((q.c||'').indexOf(topic)>=0) sc+=3;
    if((q.t||'').indexOf(topic)>=0) sc+=2;
    if(tone==='boost' && /(اقدر|تقدر|ابدأ|كمّل|كمل|نجح|نجاح|أمل|امل|فجر)/.test(q.t)) sc+=2;
    if(tone==='light' && /(ضحك|مش|بس|حلوة|نكتة)/.test(q.t)) sc+=1;
    if(tone==='calm' && /(صبر|هدوء|راحة|راحه|قلب|سكون)/.test(q.t)) sc+=1;
    return {q, sc};
  });
  scored.sort((a,b)=>b.sc-a.sc);
  const seen=new Set(); const out=[];
  for(const it of scored){ if(out.length>=3) break; if(seen.has(it.q.t)) continue; seen.add(it.q.t); out.push(it.q); }
  return out;
}
function buildGenerator(){
  const tp=$('genTopics'), tn=$('genTones');
  if(tp && !tp.childElementCount){
    GEN_TOPICS.forEach(t=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=t; b.dataset.topic=t;
      b.onclick=()=>{ genTopic=t; buildGenerator(); }; tp.appendChild(b); });
    GEN_TONES.forEach(t=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=t.label; b.dataset.tone=t.id;
      b.onclick=()=>{ genTone=t.id; buildGenerator(); }; tn.appendChild(b); });
  }
  if(tp) [...tp.children].forEach(b=>b.setAttribute('aria-pressed', b.dataset.topic===genTopic?'true':'false'));
  if(tn) [...tn.children].forEach(b=>b.setAttribute('aria-pressed', b.dataset.tone===genTone?'true':'false'));
}
function runGenerator(){
  const out=$('genOut'); if(!out) return;
  out.innerHTML='';
  const picks=genCandidates(genTopic, genTone);
  if(!picks.length){ out.innerHTML='<p class="foot">البنك فاضي — ضيف اقتباسات من المكتبة.</p>'; return; }
  picks.forEach(q=>{
    const row=document.createElement('div'); row.className='qitem';
    const t=document.createElement('div'); t.style.flex='1'; t.style.fontSize='13px'; t.textContent=q.t;
    const b=document.createElement('button'); b.className='chip'; b.textContent='استخدم'; b.style.fontSize='11px';
    b.onclick=()=>{ S.text=q.t; S.kind=q.k||'quote'; S.attrib=q.s||''; pushHistory(); activeTab='design'; syncUI(); render(); toast('اتحط في المحرر'); };
    row.appendChild(t); row.appendChild(b); out.appendChild(row);
  });
}

/* ============================ gallery ============================ */
const PACKS = [
  {id:'ramadan',  label:'رمضان',      tpl:'ramadan', font:'amiri',    kind:'dhikr'},
  {id:'eid',      label:'العيد',      tpl:'gold',    font:'lalezar',  kind:'quote'},
  {id:'football', label:'كورة',       tpl:'emerald', font:'rakkas',   kind:'store'},
  {id:'offer',    label:'عروض المتجر',tpl:'gold',    font:'cairo',    kind:'store'},
  {id:'study',    label:'مذاكرة',     tpl:'naskh',   font:'notonaskh',kind:'proverb'},
  {id:'quran',    label:'قرآن',       tpl:'cream',   font:'amiri',    kind:'ayah'},
  {id:'hadith',   label:'حديث',       tpl:'white',   font:'notonaskh',kind:'hadith'},
  {id:'night',    label:'ليلي',       tpl:'night',   font:'vibes',    kind:'quote'}
];

function thumbFor(tplId, px){
  const c=document.createElement('canvas');
  const keepTpl=S.tpl, keepCol=S.col;
  S.tpl=tplId; S.col={bg1:null,bg2:null,card:null,text:null,name:null,handle:null,accent:null};
  try{ renderTo(c, px, px, currentImg); }catch(e){}
  S.tpl=keepTpl; S.col=keepCol;
  return c;
}

function buildGallery(){
  const g=$('galGrid'); if(!g) return;
  g.innerHTML='';
  TEMPLATES.forEach(t=>{
    const b=document.createElement('button'); b.type='button';
    b.setAttribute('aria-pressed', S.tpl===t.id?'true':'false');
    b.appendChild(thumbFor(t.id, 240));
    const sm=document.createElement('small'); sm.textContent=t.label; b.appendChild(sm);
    b.onclick=()=>{ S.tpl=t.id; S.col={bg1:null,bg2:null,card:null,text:null,name:null,handle:null,accent:null};
      pushHistory(); syncUI(); render(); toast(t.label); };
    g.appendChild(b);
  });
  const pk=$('galPacks'); if(pk && !pk.childElementCount){
    PACKS.forEach(p=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=p.label;
      b.onclick=()=>{ S.tpl=p.tpl; S.font=p.font; S.kind=p.kind; S.col={bg1:null,bg2:null,card:null,text:null,name:null,handle:null,accent:null};
        pushHistory(); syncUI(); render(); toast('باك '+p.label); };
      pk.appendChild(b); });
  }
}

/* ============================ calendar ============================ */
let CAL=[];
try{ CAL = JSON.parse(localStorage.getItem('medad.cal')||'[]'); }catch(e){ CAL=[]; }
function saveCal(){ try{ localStorage.setItem('medad.cal', JSON.stringify(CAL)); }catch(e){} }

function buildCalendar(){
  const box=$('calList'); if(!box) return;
  box.innerHTML='';
  if(!CAL.length){ const p=document.createElement('p'); p.className='foot'; p.textContent='اضغط «جهّز شهر» — هيطلع 30 يوم من بنك الاقتباسات.'; box.appendChild(p); return; }
  CAL.forEach((it,idx)=>{
    const row=document.createElement('div'); row.className='qitem';
    const day=document.createElement('b'); day.style.fontSize='11px'; day.style.opacity='.7'; day.style.minWidth='44px';
    day.textContent=arNum(idx+1)+'';
    const txt=document.createElement('div'); txt.style.flex='1'; txt.style.fontSize='13px'; txt.textContent=it.t.slice(0,90);
    const apply=document.createElement('button'); apply.className='chip'; apply.textContent='طبّق'; apply.style.fontSize='11px';
    apply.onclick=()=>{ S.text=it.t; S.kind=it.k||'quote'; S.attrib=it.s||''; if(it.tpl) S.tpl=it.tpl;
      pushHistory(); activeTab='design'; syncUI(); render(); toast('اتحط في المحرر'); };
    const cap=document.createElement('button'); cap.className='chip'; cap.textContent='كابشن'; cap.style.fontSize='11px';
    cap.onclick=async()=>{ const v=it.cap||(''); try{ await navigator.clipboard.writeText(v); toast('الكابشن اتنسخ'); }catch(e){ toast('تعذر النسخ'); } };
    row.appendChild(day); row.appendChild(txt); row.appendChild(apply); row.appendChild(cap);
    box.appendChild(row);
  });
}

function buildMonth(){
  const pool = BANK.length? BANK : [];
  if(!pool.length){ toast('البنك فاضي'); return; }
  const start=new Date(); const dayMs=86400000;
  CAL = [];
  for(let i=0;i<30;i++){
    const q = pool[(i*7)%pool.length];
    const d = new Date(start.getTime()+i*dayMs);
    const keepText=S.text, keepKind=S.kind, keepAttr=S.attrib;
    S.text=q.t; S.kind=q.k||'quote'; S.attrib=q.s||'';
    const cap = buildCaption();
    S.text=keepText; S.kind=keepKind; S.attrib=keepAttr;
    CAL.push({t:q.t, k:q.k||'quote', s:q.s||'', tpl:S.tpl, date:d.toISOString().slice(0,10), cap});
  }
  saveCal(); buildCalendar(); toast('30 يوم جاهزين');
}

function calCsv(){
  if(!CAL.length) buildMonth();
  const rows=[['التاريخ','الاقتباس','الكابشن']].concat(CAL.map(it=>[it.date, it.t.replace(/"/g,'""'), (it.cap||'').replace(/"/g,'""')]));
  const csv='\ufeff'+rows.map(r=>r.map(c=>'"'+c+'"').join(',')).join('\n');
  download(new Blob([csv],{type:'text/csv;charset=utf-8'}),'medad-calendar.csv');
  toast('نزل الجدول');
}

/* ============================ stats ============================ */
let STATS={cards:0,zips:0,tpl:{}};
try{ STATS=Object.assign(STATS, JSON.parse(localStorage.getItem('medad.stats')||'{}')); }catch(e){}
function saveStats(){ try{ localStorage.setItem('medad.stats', JSON.stringify(STATS)); }catch(e){} }
function bumpStat(k, cards){
  STATS[k]=(STATS[k]||0)+1;
  STATS.cards=(STATS.cards||0)+(cards||0);
  STATS.tpl[S.tpl]=(STATS.tpl[S.tpl]||0)+1;
  saveStats(); paintStats();
}
function paintStats(){
  const el=$('statsLine'); if(!el) return;
  const n=STATS.cards||0, z=STATS.zips||0;
  const top=Object.entries(STATS.tpl||{}).sort((a,b)=>b[1]-a[1])[0];
  el.textContent = (n||z) ? ('عملت '+arNum(n)+' كارت في '+arNum(z)+' ملف ZIP'+(top?(' — أكتر قالب مستخدم: '+((TEMPLATES.find(t=>t.id===top[0])||{}).label||'')):'')) : 'التصدير بيحصل من المتصفح مباشرة — مفيش سيرفر.';
}


/* ============================ PDF ============================ */
function canvasFor(W,H){
  const c=document.createElement('canvas'); renderTo(c,W,H,currentImg); return c;
}
function makePdf(jpegBytes, w, h){
  const enc=new TextEncoder();
  const parts=[]; let len=0;
  const push=(u8)=>{ parts.push(u8); len+=u8.length; };
  const pushStr=(str)=>push(enc.encode(str));
  pushStr('%PDF-1.4\n');
  const offsets={};
  const obj=(n, body)=>{ offsets[n]=len; pushStr(n+' 0 obj\n'+body+'\nendobj\n'); };
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
  const content='q '+w+' 0 0 '+h+' 0 0 cm /Im0 Do Q';
  obj(4,'<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
  // image object (raw bytes)
  offsets[5]=len;
  pushStr('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpegBytes.length+' >>\nstream\n');
  push(jpegBytes);
  pushStr('\nendstream\nendobj\n');
  const xrefStart=len;
  let xref='xref\n0 6\n0000000000 65535 f \n';
  for(let i=1;i<=5;i++) xref += String(offsets[i]).padStart(10,'0')+' 00000 n \n';
  xref += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xrefStart+'\n%%EOF\n';
  pushStr(xref);
  const out=new Uint8Array(len); let p=0; parts.forEach(u=>{ out.set(u,p); p+=u.length; });
  return out;
}
async function exportPdf(){
  const s=sizeDef();
  const c=canvasFor(s.w,s.h);
  const dataUrl=c.toDataURL('image/jpeg',0.94);
  const bin=atob(dataUrl.split(',')[1]);
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
  const pdf=makePdf(bytes, s.w, s.h);
  download(new Blob([pdf],{type:'application/pdf'}), 'medad-'+s.w+'x'+s.h+'.pdf');
  toast('نزل PDF');
}

/* ============================ batch ============================ */
async function exportBatch(){
  const raw=($('batchIn')&&$('batchIn').value||'').split('\n').map(t=>t.trim()).filter(Boolean);
  if(!raw.length){ toast('اكتب سطر واحد على الأقل'); return; }
  if(raw.length>40){ toast('الحد 40 سطر في المرة'); return; }
  const s=sizeDef();
  const files=[]; const keepText=S.text, keepAttr=S.attrib;
  toast('بجهّز '+raw.length+' كارت…');
  for(let i=0;i<raw.length;i++){
    const line=raw[i];
    const bits=line.split('|');
    S.text=(bits[0]||'').trim(); S.attrib=(bits[1]||'').trim();
    const c=canvasFor(s.w,s.h);
    const blob=await new Promise(res=>c.toBlob(res,'image/png'));
    if(!blob) continue;
    const ab=await blob.arrayBuffer();
    if(!ab || !ab.byteLength) continue;
    files.push({name:`medad-${String(i+1).padStart(2,'0')}.png`, data:new Uint8Array(ab)});
  }
  S.text=keepText; S.attrib=keepAttr; render();
  if(!files.length){ toast('التصدير فشل، جرب تاني'); return; }
  download(zipStore(files), 'medad-batch-'+files.length+'.zip');
  bumpStat('zips', files.length);
  toast('نزل '+arNum(files.length)+' كارت في ملف ZIP');
}

/* ============================ video ============================ */
async function exportVideo(){
  if(!window.MediaRecorder){ toast('المتصفح مش بيدعم التسجيل'); return; }
  const W=1080,H=1920;
  const keepSize=S.size;
  S.size='story';
  const src=document.createElement('canvas');
  renderTo(src, W, H, currentImg);
  S.size=keepSize;
  const c=document.createElement('canvas'); c.width=W; c.height=H;
  const ctx=c.getContext('2d');
  const drawFrame=(t)=>{
    const ease = t<0.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
    const sc = 0.90 + 0.10*ease;
    ctx.fillStyle='#0a1729'; ctx.fillRect(0,0,W,H);
    ctx.save();
    ctx.translate(W/2,H/2); ctx.scale(sc,sc); ctx.translate(-W/2,-H/2);
    ctx.drawImage(src,0,0,W,H);
    ctx.restore();
    if(t<0.3){ ctx.save(); ctx.globalAlpha=(0.3-t)/0.3*0.45; ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H); ctx.restore(); }
  };
  drawFrame(0);
  const stream=c.captureStream(30);
  let mime='video/mp4;codecs=avc1.42E01E';
  if(!MediaRecorder.isTypeSupported(mime)){
    mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
  }
  const rec=new MediaRecorder(stream,{mimeType:mime, videoBitsPerSecond:6_000_000});
  const chunks=[];
  rec.ondataavailable=e=>{ if(e.data && e.data.size) chunks.push(e.data); };
  const done=new Promise(res=>{ rec.onstop=res; });
  rec.start();
  const dur=4000, t0=performance.now();
  await new Promise(res=>{
    function tick(){
      const t=Math.min(1,(performance.now()-t0)/dur);
      drawFrame(t);
      if(t<1) requestAnimationFrame(tick); else res();
    }
    requestAnimationFrame(tick);
  });
  rec.stop(); await done;
  const ext = mime.indexOf('mp4')>=0 ? 'mp4' : 'webm';
  download(new Blob(chunks,{type:mime.split(';')[0]}), 'medad-video.'+ext);
  toast('نزل الفيديو ('+ext.toUpperCase()+')');
}


/* ============================ OCR (lazy) ============================ */
let ocrWorker=null, ocrLoading=false;
function loadScript(src){
  return new Promise((res,rej)=>{
    const sc=document.createElement('script'); sc.src=src; sc.async=true;
    sc.onload=res; sc.onerror=()=>rej(new Error('failed '+src));
    document.head.appendChild(sc);
  });
}
async function ensureOcr(){
  if(ocrWorker) return ocrWorker;
  if(ocrLoading) throw new Error('busy');
  ocrLoading=true;
  const note=$('ocrNote');
  try{
    if(!window.Tesseract){ if(note) note.textContent='بنزّل محرّك القراءة (~10 ميجا، مرة واحدة)…'; await loadScript('ocr/tesseract.min.js'); }
    if(note) note.textContent='بحمّل النموذج العربي…';
    ocrWorker = await Tesseract.createWorker('ara', 1, {
      workerPath: 'ocr/worker.min.js',
      corePath: 'ocr/tesseract-core-simd.wasm.js',
      langPath: 'ocr',
      workerBlobURL: false
    });
    if(note) note.textContent='المحرّك جاهز — ارفع صورة.';
    return ocrWorker;
  } finally { ocrLoading=false; }
}
async function runOcr(file){
  const note=$('ocrNote');
  try{
    const w=await ensureOcr();
    if(note) note.textContent='بقرأ الصورة…';
    const url=URL.createObjectURL(file);
    const {data}=await w.recognize(url);
    URL.revokeObjectURL(url);
    const txt=(data.text||'').trim();
    $('ocrOut').value=txt;
    if(note) note.textContent = txt ? 'خلصت — راجع النص قبل ما تستخدمه.' : 'مفيش نص واضح في الصورة.';
    toast('القراءة خلصت');
  }catch(e){
    if(note) note.textContent='القراءة مش متاحة دلوقتي ('+(e.message||'خطأ')+').';
    toast('OCR وقع');
  }
}

/* ============================ UI ============================ */
function $(id){ return document.getElementById(id); }
function ar(n){ return String(n).replace(/[0-9]/g,'٠١٢٣٤٥٦٧٨٩'[+arguments[0]]); }
function arNum(n){ return String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]); }
function toast(m){ const t=$('toast'); t.textContent=m; t.classList.add('on'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),2000); }

function chip(label, active, onclick, extra){
  const b=document.createElement('button'); b.type='button'; b.className='chip'+(extra?' '+extra:''); b.textContent=label;
  b.setAttribute('aria-pressed', active?'true':'false'); b.onclick=onclick; return b;
}

function buildPresets(){
  const el=$('presets'); el.innerHTML='';
  PRESETS.forEach(p=>{
    const b=document.createElement('button'); b.type='button'; b.className='preset';
    b.setAttribute('aria-pressed', S.preset===p.id?'true':'false');
    const t=TEMPLATES.find(x=>x.id===p.tpl);
    b.innerHTML=`<span class="pdot" style="background:linear-gradient(140deg,${t.bg[0]},${t.bg[1]})"></span><small>${p.label}</small>`;
    b.onclick=()=>{ S.preset=p.id; S.tpl=p.tpl; S.font=p.font; S.col={bg1:null,bg2:null,card:null,text:null,name:null,handle:null,accent:null}; S.hl.color=p.hl; pushHistory(); syncUI(); render(); };
    el.appendChild(b);
  });
}

function buildTemplates(){
  const el=$('templates'); el.innerHTML='';
  TEMPLATES.forEach(t=>{
    const b=document.createElement('button'); b.type='button'; b.className='tpl';
    b.setAttribute('aria-pressed', S.tpl===t.id?'true':'false');
    b.innerHTML=`<span class="tplsw" style="background:linear-gradient(140deg,${t.bg[0]},${t.bg[1]})"><i style="background:${t.card||'transparent'};border-color:${t.card?'transparent':t.accent}"></i></span><small>${t.label}</small>`;
    b.onclick=()=>{ S.tpl=t.id; S.col={bg1:null,bg2:null,card:null,text:null,name:null,handle:null,accent:null}; pushHistory(); syncUI(); render(); };
    el.appendChild(b);
  });
}

function buildFonts(){
  const el=$('fonts'); el.innerHTML='';
  FONTS.forEach(f=>{
    const b=document.createElement('button'); b.type='button'; b.className='chip fontchip';
    b.style.fontFamily=`"${f.css}", serif`;
    b.textContent=f.label;
    b.setAttribute('aria-pressed', S.font===f.id?'true':'false');
    b.onclick=async()=>{ await loadFont(f.id); S.font=f.id; pushHistory(); syncUI(); render(); };
    el.appendChild(b);
  });
}

function buildLines(){
  const el=$('lines'); el.innerHTML='';
  const logical=S.text.split('\n');
  logical.forEach((ln,i)=>{
    const o=(S.lines&&S.lines[i])||{};
    const row=document.createElement('div'); row.className='linerow';
    const t=document.createElement('div'); t.className='ltxt'; t.textContent=ln||'—';
    const sc=document.createElement('div'); sc.className='lctl';
    const mk=(txt,fn,act)=>{ const b=document.createElement('button'); b.type='button'; b.textContent=txt; b.setAttribute('aria-pressed',act?'true':'false'); b.onclick=fn; return b; };
    sc.appendChild(mk('أ−',()=>{ setLine(i,'scale',Math.max(0.6,((S.lines[i]&&S.lines[i].scale)||1)-0.08)); }));
    sc.appendChild(mk('أ+',()=>{ setLine(i,'scale',Math.min(1.8,((S.lines[i]&&S.lines[i].scale)||1)+0.08)); }));
    sc.appendChild(mk('ع',()=>{ setLine(i,'weight',((S.lines[i]&&S.lines[i].weight)===700?400:700)); },((S.lines[i]&&S.lines[i].weight)===700)));
    sc.appendChild(mk('↔',()=>{ const cur=(S.lines[i]&&S.lines[i].align)||S.align; setLine(i,'align', cur==='center'?'right':(cur==='right'?'left':'center')); }));
    row.appendChild(t); row.appendChild(sc);
    el.appendChild(row);
  });
}
function setLine(i,key,val){
  S.lines = S.lines||[];
  while(S.lines.length<=i) S.lines.push({});
  S.lines[i] = Object.assign({}, S.lines[i], {[key]:val});
  pushHistory(); render(); buildLines();
}

function syncUI(){
  document.body.classList.toggle('light', !S.dark);
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.tab===activeTab?'true':'false'));
  document.querySelectorAll('.panel').forEach(p=>p.hidden = p.id!=='panel-'+activeTab);
  const at=document.querySelector('#tabs button[aria-pressed="true"]');
  if(at && at.scrollIntoView) at.scrollIntoView({inline:'center',block:'nearest'});
  buildPresets(); buildTemplates(); buildFonts(); buildLines();
  const qh=document.getElementById('quranHint');
  if(qh) qh.hidden = !(S.kind==='ayah' && !QURAN_SAFE.includes(S.font));
  if(activeTab==='gallery') buildGallery();
  if(activeTab==='calendar') buildCalendar();
  if(activeTab==='generator') buildGenerator();
  paintStats();
  const lk=$('sizeLock'); if(lk) lk.setAttribute('aria-pressed', S.lockSize?'true':'false');
  const sm=$('simple'); if(sm) sm.setAttribute('aria-pressed', document.body.classList.contains('simple')?'true':'false');
  buildProjects();
  document.querySelectorAll('#sizes .chip').forEach((b,i)=>b.setAttribute('aria-pressed', SIZES[i].id===S.size?'true':'false'));
  document.querySelectorAll('#shapes .chip').forEach((b,i)=>b.setAttribute('aria-pressed', HL_SHAPES[i].id===S.hl.shape?'true':'false'));
  document.querySelectorAll('#align .chip').forEach((b,i)=>b.setAttribute('aria-pressed', ['center','right','left'][i]===S.align?'true':'false'));
  document.querySelectorAll('#scope .chip').forEach((b,i)=>b.setAttribute('aria-pressed', ['design','card'][i]===S.scope?'true':'false'));
  $('text').value=S.text;
  $('name').value=S.profile.name; $('handle').value=S.profile.handle;
  $('verified').setAttribute('aria-pressed', S.profile.verified?'true':'false');
  document.querySelectorAll('#kinds .chip').forEach((b,i)=>b.setAttribute('aria-pressed', KINDS[i].id===S.kind?'true':'false'));
  $('attrib').value=S.attrib||'';
  if($('profs')){ buildProfs();
    $('logoText').value=S.profile.logoText||'';
    $('logoOn').setAttribute('aria-pressed', S.showLogo?'true':'false');
    const kc=$('kitColors'); if(kc && !kc.childElementCount){
      [['bg1','خلفية ١'],['bg2','خلفية ٢'],['card','البطاقة'],['text','النص'],['accent','الأكسنت']].forEach(([k,lab])=>{
        const l=document.createElement('label'); l.className='colrow'; l.textContent=lab;
        const i2=document.createElement('input'); i2.type='color'; i2.value=C(k)||'#000000';
        i2.oninput=()=>{ S.col[k]=i2.value; pushHistory(); render(); };
        l.appendChild(i2); kc.appendChild(l);
      });
      const kt=$('kitTpls'); TEMPLATES.forEach(t=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=t.label;
        b.onclick=()=>{ S.tpl=t.id; pushHistory(); syncUI(); render(); }; kt.appendChild(b); });
    }
  }
  const irow=$('infoKinds');
  if(irow && !irow.childElementCount){
    INFO_TYPES.forEach(t=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=t.label; b.dataset.info=t.id;
      b.onclick=()=>{ S.info.type=t.id; pushHistory(); syncUI(); render(); }; irow.appendChild(b); });
  }
  if(irow) [...irow.children].forEach(b=>b.setAttribute('aria-pressed', b.dataset.info===(S.info&&S.info.type||'none')?'true':'false'));
  if($('infoA')) $('infoA').value=(S.info&&S.info.a)||'';
  if($('infoB')) $('infoB').value=(S.info&&S.info.b)||'';
  const orow=$('ornRow'); if(orow && !orow.childElementCount){
    ORNAMENTS.forEach(o=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=o.label;
      b.dataset.orn=o.id; b.onclick=()=>{ S.orn2=o.id; pushHistory(); syncUI(); render(); }; orow.appendChild(b); });
  }
  if(orow) [...orow.children].forEach(b=>b.setAttribute('aria-pressed', b.dataset.orn===S.orn2?'true':'false'));
  $('hlOn').setAttribute('aria-pressed', S.hl.on?'true':'false');
  $('hlColor').value=hlColor();
  $('scale').value=S.scale; $('scaleNote').textContent=arNum(S.scale)+'٪';
  $('leading').value=Math.round(S.leading*100); $('leadingNote').textContent=arNum(Math.round(S.leading*100))+'٪';
  $('colCard').value=C('card')||'#0C2140';
  $('colText').value=C('text');
  $('colName').value=C('name');
  $('colAccent').value=C('accent');
  $('colBg1').value=C('bg1'); $('colBg2').value=C('bg2');
  $('sizeNote').textContent=sizeDef().ar;
  const av=$('avatarPrev');
  if(S.profile.avatar){ av.style.backgroundImage=`url(${S.profile.avatar})`; av.textContent=''; }
  else { av.style.backgroundImage="url(logo-avatar.png)"; av.style.backgroundSize='72%'; av.style.backgroundPosition='center'; av.style.backgroundRepeat='no-repeat'; av.textContent=''; }
}

let activeTab='design';
function init(){
  loadLocal();
  try{ if(localStorage.getItem('medad.simple')==='1') document.body.classList.add('simple'); }catch(e){}
  fetch('fonts.json').then(r=>r.json()).then(m=>{ FONT_MANIFEST=m; return Promise.all([loadFont(S.font),loadFont('cairo'),loadFont('hafs')]); }).then(()=>{ if(BANK.length) normaliseState(); render(); }).catch(()=>{ render(); });

  document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{ activeTab=b.dataset.tab; syncUI(); if(activeTab==='library') refreshLib(); });

  let saveT=null;
  const queueSave=()=>{ clearTimeout(saveT); saveT=setTimeout(()=>{
    if(S.kind==='ayah' && !isQuranText(S.text)){ S.kind='quote'; }
    if(S.kind!=='ayah' && AYAH_REF.test(S.attrib||'') && !isQuranText(S.text)) S.attrib='';
    if(S.kind!=='store' && S.info && S.info.type!=='none') S.info={type:'none',a:'',b:''};
    saveLocal();
  },450); };
  $('text').addEventListener('input', e=>{ S.text=e.target.value; S.lines=[]; schedule(); buildLines(); queueSave(); });
  $('name').addEventListener('input', e=>{ S.profile.name=e.target.value; schedule(); });
  $('handle').addEventListener('input', e=>{ S.profile.handle=e.target.value; schedule(); });
  $('attrib').addEventListener('input', e=>{ S.attrib=e.target.value; schedule(); queueSave(); });
  if($('pdfBtn')) $('pdfBtn').onclick=exportPdf;
  if($('mp4Btn')) $('mp4Btn').onclick=exportVideo;
  if($('batchBtn')) $('batchBtn').onclick=exportBatch;
  if($('bgFile')) $('bgFile').addEventListener('change', e=>{
    const f=e.target.files[0]; if(!f) return;
    const rd=new FileReader();
    rd.onload=()=>{ const img=new Image(); img.onload=()=>{ BGIMG=img; buildPalette(extractPalette(img,6)); render(); toast('الخلفية اتغيرت'); }; img.src=rd.result; };
    rd.readAsDataURL(f);
  });
  if($('bgClear')) $('bgClear').onclick=()=>{ BGIMG=null; const p=$('palette'); if(p) p.innerHTML=''; render(); toast('اتمسحت'); };
  if($('ocrFile')) $('ocrFile').addEventListener('change', e=>{ const f=e.target.files[0]; if(f) runOcr(f); });
  if($('ocrUse')) $('ocrUse').onclick=()=>{ const v=($('ocrOut').value||'').trim(); if(!v){ toast('مفيش نص'); return; } S.text=v; S.lines=[]; pushHistory(); activeTab='design'; syncUI(); render(); toast('اتحط في المحرر'); };
  if($('genBtn')) $('genBtn').onclick=runGenerator;
  if($('calBuild')) $('calBuild').onclick=buildMonth;
  if($('calCsv')) $('calCsv').onclick=calCsv;
  if($('infoA')) $('infoA').addEventListener('input', e=>{ S.info.a=e.target.value; schedule(); });
  if($('infoB')) $('infoB').addEventListener('input', e=>{ S.info.b=e.target.value; schedule(); });
  if($('capBtn')) $('capBtn').onclick=()=>{ $('capOut').value=buildCaption(); toast('جاهز — انسخه'); };
  if($('capCopy')) $('capCopy').onclick=async()=>{
    const v=$('capOut').value||buildCaption(); $('capOut').value=v;
    try{ await navigator.clipboard.writeText(v); toast('اتنسخ'); }
    catch(e){ $('capOut').select(); document.execCommand&&document.execCommand('copy'); toast('حدده وانسخه'); }
  };
  if($('profSave')) $('profSave').onclick=()=>{ PROFS.push(curProfile()); saveProfs(); buildProfs(); toast('اتحفظ البروفايل'); };
  if($('logoText')) $('logoText').addEventListener('input', e=>{ S.profile.logoText=e.target.value; schedule(); });
  if($('logoOn')) $('logoOn').onclick=()=>{ S.showLogo=!S.showLogo; pushHistory(); syncUI(); render(); };
  KINDS.forEach(k=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=k.label;
    b.onclick=()=>{
      S.kind=k.id; pushHistory(); syncUI(); render();
      if(k.id==='ayah' && !isQuranText(S.text)) toast('علامة «آية قرآنية» بتظهر بس على آية من بنك القرآن');
    }; $('kinds').appendChild(b); });
  $('verified').onclick=()=>{ S.profile.verified=!S.profile.verified; pushHistory(); syncUI(); render(); };
  $('hlOn').onclick=()=>{ S.hl.on=!S.hl.on; pushHistory(); syncUI(); render(); };
  $('hlColor').oninput=e=>{ S.hl.color=e.target.value; schedule(); saveLocal(); };
  $('scale').oninput=e=>{ S.scale=+e.target.value; $('scaleNote').textContent=arNum(S.scale)+'٪'; schedule(); };
  $('leading').oninput=e=>{ S.leading=+e.target.value/100; $('leadingNote').textContent=arNum(e.target.value)+'٪'; schedule(); };
  $('colCard').oninput=e=>{ S.col.card=e.target.value; schedule(); };
  $('colText').oninput=e=>{ S.col.text=e.target.value; schedule(); };
  $('colName').oninput=e=>{ S.col.name=e.target.value; schedule(); };
  $('colAccent').oninput=e=>{ S.col.accent=e.target.value; schedule(); };
  $('colBg1').oninput=e=>{ S.col.bg1=e.target.value; schedule(); };
  $('colBg2').oninput=e=>{ S.col.bg2=e.target.value; schedule(); };

  $('avatarFile').onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    const img=new Image();
    const fr=new FileReader();
    fr.onload=()=>{ img.onload=()=>{
      const c=document.createElement('canvas'); const s=Math.min(img.width,img.height);
      c.width=c.height=360;
      const cx=c.getContext('2d');
      cx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,360,360);
      S.profile.avatar=c.toDataURL('image/jpeg',0.9);
      currentImg=new Image(); currentImg.onload=()=>{ pushHistory(); syncUI(); render(); }; currentImg.src=S.profile.avatar;
    }; img.src=fr.result; };
    fr.readAsDataURL(f);
  };

  const buildRow=(id,items,onPick,active)=>{ const el=$(id); el.innerHTML='';
    items.forEach((it,i)=>{ const b=chip(it.label, active(it), ()=>{ onPick(it); }); el.appendChild(b); }); };
  buildRow('sizes', SIZES, it=>{
    if(S.lockSize){ toast('المقاس مقفول — افتح القفل الأول'); return; }
    S.size=it.id; pushHistory(); syncUI(); render();
  }, it=>it.id===S.size);
  buildRow('shapes', HL_SHAPES, it=>{ S.hl.shape=it.id; pushHistory(); syncUI(); render(); }, it=>it.id===S.hl.shape);
  buildRow('align', [{id:'center',label:'وسط'},{id:'right',label:'يمين'},{id:'left',label:'شمال'}], it=>{ S.align=it.id; S.lines=[]; pushHistory(); syncUI(); render(); }, it=>it.id===S.align);
  buildRow('scope', [{id:'design',label:'التصميم كله'},{id:'card',label:'البطاقة بس'}], it=>{ S.scope=it.id; toast('تغيير الخلفية: '+(it.id==='design'?'التصميم كله':'البطاقة بس')); syncUI(); }, it=>it.id===S.scope);

  // ---- format lock
  if($('sizeLock')) $('sizeLock').onclick=()=>{
    S.lockSize=!S.lockSize; saveLocal(); syncUI();
    toast(S.lockSize?'المقاس اتقفل':'المقاس اتفتح');
  };
  // ---- simple mode
  if($('simple')) $('simple').onclick=()=>{
    const on=!document.body.classList.contains('simple');
    document.body.classList.toggle('simple', on);
    try{ localStorage.setItem('medad.simple', on?'1':'0'); }catch(e){}
    if(on && ['profiles','gallery','calendar','generator'].includes(activeTab)){ activeTab='design'; }
    syncUI(); toast(on?'وضع بسيط':'كل الأدوات');
  };
  // ---- projects (save / open / delete)
  $('projSave').onclick=()=>{
    const nm=($('projName').value||'').trim() || ('مشروع '+arNum(PROJECTS.length+1));
    const item={ id:'pr'+Date.now(), name:nm, at:Date.now(), snap:snap() };
    PROJECTS.unshift(item); PROJECTS=PROJECTS.slice(0,24); saveProjects();
    $('projName').value=''; buildProjects(); toast('اتحفظ: '+nm);
  };
  loadBank();
  $('qsearch').addEventListener('input', e=>{ qTerm=e.target.value.trim(); refreshLib(); });
  $('qfav').onclick=()=>{ qFavOnly=!qFavOnly; qCat='الكل'; refreshLib(); toast(qFavOnly?'المفضلة بس':'كل الاقتباسات'); };
  $('qrand').onclick=()=>{ if(BANK.length){ const q=BANK[Math.floor(Math.random()*BANK.length)]; applyQuote(q.t,q.s,q.c); } };
  $('qday').onclick=()=>{ const q=quoteOfDay(); if(q){ applyQuote(q.t,q.s,q.c); toast('اقتباس اليوم'); } };
  $('qadd').onclick=()=>{
    const lines=$('qimport').value.split('\n').map(x=>x.trim()).filter(Boolean);
    if(!lines.length) return;
    lines.forEach(t=>{ CUSTOM.push({t,c:'اقتباساتي'}); BANK.push({t,c:'اقتباساتي'}); });
    localStorage.setItem('medad.bank', JSON.stringify(CUSTOM));
    $('qimport').value=''; refreshLib(); toast('اتضاف '+arNum(lines.length)+' اقتباس');
  };
  $('qexport').onclick=()=>{ download(new Blob([JSON.stringify(BANK,null,1)],{type:'application/json'}),'medad-quotes.json'); toast('نزل ملف البنك'); };
  $('share').onclick=()=>{
    const url=location.origin+location.pathname+'#d='+encodeDesign();
    $('shareUrl').value=url;
    if(navigator.clipboard) navigator.clipboard.writeText(url).then(()=>toast('اتنسخ اللينك'),()=>toast('اللينك جاهز تحت'));
    else toast('اللينك جاهز تحت');
  };
  $('dl').onclick=()=>{ bumpStat('cards'); exportOne(); };
  $('dlAll').onclick=()=>{ exportAll(); };
  $('undo').onclick=undo; $('redo').onclick=redo;
  $('theme').onclick=()=>{ S.dark=!S.dark; saveLocal(); syncUI(); };

  document.addEventListener('keydown', e=>{
    if((e.ctrlKey||e.metaKey) && e.key==='z'){ e.preventDefault(); e.shiftKey?redo():undo(); }
    if((e.ctrlKey||e.metaKey) && e.key==='s'){ e.preventDefault(); exportOne(); }
  });

  if(location.hash.indexOf('#d=')===0){ if(decodeDesign(location.hash.slice(3))) toast('اتفتح تصميم من اللينك'); }
  if(S.profile.avatar){ currentImg=new Image(); currentImg.src=S.profile.avatar; }
  syncUI(); render();
  history=[snap()]; hIndex=0;
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
}
let raf=null;
function schedule(){ if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ render(); }); }

document.addEventListener('DOMContentLoaded', init);
