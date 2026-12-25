/* مِداد — استوديو الاقتباسات | Elgaml Store */
'use strict';
const BUILD='1798177734';   // stamped at deploy time, shown in the UI

/* ============================ data ============================ */
const SIZES = [
  {id:'sq',   label:'مربع — إنستجرام وواتساب', w:1080, h:1080, ar:'١٠٨٠ × ١٠٨٠'},
  {id:'p1350',label:'بورتريه — إنستجرام',      w:1080, h:1350, ar:'١٠٨٠ × ١٣٥٠'},
  {id:'story',label:'ستوري — واتساب وتليجرام', w:1080, h:1920, ar:'١٠٨٠ × ١٩٢٠'},
  {id:'wide', label:'فيسبوك ولينكدإن',          w:1200, h:630,  ar:'١٢٠٠ × ٦٣٠'},
  {id:'tg',   label:'تليجرام عريض',             w:1280, h:720,  ar:'١٢٨٠ × ٧٢٠'},
  {id:'p1640',label:'بوست كبير',                w:1640, h:2360, ar:'١٦٤٠ × ٢٣٦٠'}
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
  {id:'emerald',label:'زمردي ملكي', card:'#0C3B33', text:'#F6F1E2', name:'#EFD79B', handle:'#A8C6BC', accent:'#D9B65F', bg:['#135C4E','#041C18'], ring:['#EFD79B','#9C7A33'], orn:'frame'},
  // new compositions: the header moves to a side row or under the quote
  {id:'paper', label:'بطاقة جانبية',card:'#FBF8F1', text:'#1B2A3F', name:'#12233A', handle:'#77839A', accent:'#B08D3F', bg:['#EFE7D6','#D9C9AC'], ring:['#B08D3F','#7A6236'], orn:'none',   lay:'side', ts:1.02},
  {id:'dusk',  label:'غروب',       card:'#1B1A2E', text:'#F5EFE6', name:'#F0D6A8', handle:'#A9A2C4', accent:'#E0B25C', bg:['#2B2748','#0B0A16'], ring:['#F0D6A8','#8A6B33'], orn:'none',   lay:'row',  ts:1.08},
  {id:'sky',   label:'سماوي',      card:'#EAF2FB', text:'#12314F', name:'#0E2C4A', handle:'#6E86A0', accent:'#3D7BB5', bg:['#DCEAF8','#BBD3EC'], ring:['#3D7BB5','#1E4C7A'], orn:'double', lay:'side', ts:1.00},
  {id:'sand',  label:'رملي دافئ',  card:'#F4E8D4', text:'#3A2C1C', name:'#5A3E1B', handle:'#8A7350', accent:'#B07A33', bg:['#EADCC2','#CFB992'], ring:['#B07A33','#6E4A1B'], orn:'rules',  lay:'row',  ts:1.04},
  {id:'ink',   label:'حبر',        card:'#14161C', text:'#EDEFF4', name:'#FFFFFF', handle:'#8B93A5', accent:'#C9A24A', bg:['#1D2029','#06070A'], ring:['#C9A24A','#6E5522'], orn:'corners',lay:'side', ts:1.06},
  {id:'mint',  label:'نعناعي',     card:'#EAF6F0', text:'#123A2E', name:'#0F3D30', handle:'#5F8577', accent:'#2E8B6E', bg:['#DCF0E6','#B6D9C9'], ring:['#2E8B6E','#175945'], orn:'none',   lay:'row',  ts:1.00}
];

const PRESETS = [
  {id:'classic',  label:'ورق ناصع',   tpl:'white',   font:'aref',       hl:'auto'},
  {id:'night',    label:'هدوء داكن',  tpl:'night',   font:'vibes',      hl:'auto'},
  {id:'royalgold',label:'عزّ وإشراق', tpl:'gold',    font:'lalezar',    hl:'auto'},
  {id:'typo',     label:'حرف طليق',   tpl:'typo',    font:'rakkas',     hl:'auto'},
  {id:'naskh',    label:'سطر كتابي',  tpl:'naskh',   font:'notonaskh',  hl:'auto'},
  {id:'ramadan',  label:'هلال ودفء',  tpl:'ramadan', font:'amiri',      hl:'auto'},
  {id:'pink',     label:'زهر يانع',   tpl:'pink',    font:'cairo',      hl:'auto'},
  {id:'emerald',  label:'مخمل أخضر',  tpl:'emerald', font:'aref',       hl:'auto'}
,
  {id:'p_linen',  label:'كتّان وهدوء', tpl:'paper',  font:'messiri',     hl:'auto'},
  {id:'p_dusk',   label:'شفق بنفسجي', tpl:'dusk',   font:'rakkas',      hl:'auto'},
  {id:'p_sky',    label:'نسيم أزرق',  tpl:'sky',    font:'tajawal',     hl:'auto'},
  {id:'p_sand',   label:'تراب وضوء',  tpl:'sand',   font:'amiri',       hl:'auto'},
  {id:'p_ink',    label:'سواد وذهب',  tpl:'ink',    font:'kufam',       hl:'auto'},
  {id:'p_mint',   label:'ظل ونسمة',   tpl:'mint',   font:'marhey',      hl:'auto'},
  {id:'p_ivory',  label:'عاج وورق',   tpl:'cream',  font:'scheherazade',hl:'auto'},
  {id:'p_hush',   label:'همس خافت',   tpl:'night',  font:'jomhuria',    hl:'auto'}
];

const HL_TINT = {
  white:'#FFD84D', navy:'#FFD84D', night:'#7FD4FF', gold:'#F0B03A', cream:'#F0B03A',
  typo:'#FFD84D', naskh:'#EFC24E', ramadan:'#FFD84D', pink:'#FF8FB4', emerald:'#FFD84D',
  paper:'#F0B03A', dusk:'#FFD84D', sky:'#8FD0FF', sand:'#E8A64B', ink:'#FFD84D', mint:'#9BE3C2'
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
  profile:{ name:'', handle:'', verified:false, avatar:null, logo:true, logoText:'الجمل ستور' },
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
  wm:true, wmV:2,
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
    if(raw){ const o = JSON.parse(raw); S = Object.assign(JSON.parse(JSON.stringify(DEF)), o);
      // the staging page must never open as the store owner's verified post
      if(S.profile && ((S.profile.name||'').trim()==='أحمد الجمل' || (S.profile.handle||'').trim()==='@elgamlstore')){
        S.profile.name=''; S.profile.handle=''; S.profile.verified=false;
      } S.hl = Object.assign({}, DEF.hl, o.hl||{}); S.col = Object.assign({}, DEF.col, o.col||{}); S.profile = Object.assign({}, DEF.profile, o.profile||{});
      // the highlight is on and drawn on every fresh open, whatever a previous session stored;
      // toggling it off still works for the session (a share link may still carry its own state)
      S.hl.on = true; }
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
    // same by-construction inset as the crescent: the arch's crown sits below the inner frame line
    const fiY=A.h*0.055;
    const r=Math.min(A.w,A.h)*0.15, cy=A.y+fiY+r*1.12+Math.max(4,m*0.006);   // r*1.12: the outer arc is the tallest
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
// a highlight has to read AS a highlight: the band's own colour is deepened (identity kept,
// presence added) until it separates from the card by at least 1.8:1. The ink is untouched.
function hlBand(){
  const cardBg=C('card')||'#0a1a30', onL=!isDark(cardBg);
  const a0=(S.hl.alpha==null?0.55:S.hl.alpha);
  let col=hlColor(), a=a0;
  const eff=()=> onL ? mulBlend(col, cardBg, Math.min(0.92, a*0.85)) : srcOver(col, cardBg, a);
  let g=0;
  while(contrastRatio(eff(), cardBg) < 1.8 && g++ < 30){
    col = shade(col, isDark(col) ? 8 : -8);
    a = Math.min(1, a + 0.03);
  }
  return {color:col, alpha:a, ratio:contrastRatio(eff(), cardBg)};
}
function hlEffective(){ const b=hlBand(); const cardBg=C('card')||'#0a1a30'; const onL=!isDark(cardBg);
  return onL ? mulBlend(b.color, cardBg, Math.min(0.92, b.alpha*0.85)) : srcOver(b.color, cardBg, b.alpha); }


// every piece of text on the card goes through this: measure against the surface it sits on and
// move to a passing colour when the palette's choice fails. Nothing is a pale tint on a pale ground.
function inkOn(pref){ const bg=C('card')||C('bg1')||'#0a1a30'; return bestText(bg, pref).color; }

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
    // the crescent sits inside the inner frame line, in the top corner, clear of the centred avatar
    const fiY=h*0.055, r=Math.min(w,h)*0.030;
    const cx=x+w*0.84, cy=y+fiY+r+Math.max(6,Math.min(w,h)*0.012);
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
  if(!skipOrn){
    // ornaments are clipped to the card: a crescent or an arc can never cross the edge
    // the inner frame line is inset by 5.5% of the card's WIDTH horizontally and HEIGHT
    // vertically (exactly how the frame itself is drawn), so the clip and the line coincide
    ctx.save(); rr(ctx,x+w*0.055,y+h*0.055,w*0.89,h*0.89,Math.max(4,r*0.6)); ctx.clip();
    drawOrnaments(ctx,x,y,w,h);
    ctx.restore();
  }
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
    if(contain){   // the store mark sits whole inside the disc: nothing sliced at the rim
      const cardC = C('card') || C('bg1');
      ctx.fillStyle = (contain===2) ? '#ffffff' : shade(cardC, isDark(cardC) ? 26 : -18);
      ctx.fillRect(cx-r,cy-r,r*2,r*2);
      if(contain===3){
        // the app-icon tile carries six circles on its own rim: the whole tile goes in
        // on a rounded square that stays inside the ring, so no nub is ever cut
        const s=d*0.84, rad=s*0.20;
        ctx.save(); ctx.beginPath(); rr(ctx, cx-s/2, cy-s/2, s, s, rad); ctx.clip();
        ctx.drawImage(img, cx-s/2, cy-s/2, s, s);
        ctx.restore();
      } else {
        const box=d*0.74;
        const sc=Math.min(box/img.naturalWidth, box/img.naturalHeight);
        const iw=img.naturalWidth*sc, ih=img.naturalHeight*sc;
        ctx.drawImage(img, cx-iw/2, cy-ih/2, iw, ih);
      }
    } else {
      const s=Math.max((r*2)/img.naturalWidth,(r*2)/img.naturalHeight);
      const iw=img.naturalWidth*s, ih=img.naturalHeight*s;
      ctx.drawImage(img, cx-iw/2, cy-ih/2, iw, ih);
    }
  } else {
    const cardCol = C('card') || C('bg1');
    ctx.fillStyle = shade(cardCol, isDark(cardCol) ? 26 : -18);
    ctx.fillRect(cx-r,cy-r,r*2,r*2);
    ctx.fillStyle = inkOn(C('accent'));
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
      // the corner follows the type, not the block: a tall band must not round into a blob
      rr(ctx, box.x0-padX, top, w+padX*2, bot-top, Math.min((bot-top)*0.34, h*0.30)); ctx.fill();
    }
  } else if(shape==='underline'){
    rr(ctx, box.x0-h*0.1, baseline+h*0.14, w+h*0.2, h*0.15, h*0.075); ctx.fill();
  } else if(shape==='circle'){
    ctx.strokeStyle=color; ctx.lineWidth=h*0.06;
    // the oval shrinks to the card's content box, so a long line never pushes it past the edge
    const rx = Math.min(w/2+h*0.30, (box.maxRx!=null ? box.maxRx : 1e9) - h*0.06);
    ctx.beginPath(); ctx.ellipse(cxm, baseline-h*0.30, Math.max(h*0.4, rx), h*0.60, -0.02, 0, 7); ctx.stroke();
  }
  ctx.restore();
}

// the brand's reserved corner: one geometry, used by the mark itself and by anything that
// must stay out of its way (the highlight band). The mark is never behind anything.
function wmGeom(area){
  const v = S.wmV || 2;
  const lineX = area.x + area.w*0.055, lineY = area.y + area.h - area.h*0.055;
  const edgeGap = Math.max(area.h*0.030, Math.min(area.w,area.h)*0.020);
  const s = Math.min(area.w, area.h) * (v===1 ? 0.155 : 0.125);
  const x = lineX + edgeGap, yb = lineY - edgeGap;
  return {x0:x, y0:yb-s, x1:x+s, y1:yb, s, edgeGap, v};
}
function drawWatermark(ctx, area, pad){
  if(!S.wm) return;
  const v = S.wmV || 2;
  const cardBg = C('card') || C('bg1');
  const ink = isDark(cardBg) ? '#F3E3B8' : '#0B1A2E';
  const gold = '#C9A227';
  // on a tall card the corner mark steps down so it never crowds the footer line
  // the mark sits on the same margin as the footer: its box bottom on the footer's ink line,
  // its left edge inside the frame's inner line, so it can never cross either border
  const lineX = area.x + area.w*0.055, lineY = area.y + area.h - area.h*0.055;
  const edgeGap = Math.max(area.h*0.030, Math.min(area.w,area.h)*0.020);
  const s = Math.min(area.w, area.h) * (v===1 ? 0.155 : 0.125);
  const x = lineX + edgeGap, yb = lineY - edgeGap;
  const k = s/WM_VB[2];
  ctx.save();
  ctx.translate(x, yb - s);
  ctx.scale(k, k);
  ctx.translate(-WM_VB[0], -WM_VB[1]);
  if(v===2){
    // one unit: a hairline of gold that meets the foot of the letter
    ctx.fillStyle = gold; ctx.globalAlpha = .95;
    rr(ctx, WM_BAND[0]-0.6, WM_BAND[1]+WM_BAND[3]*0.56, WM_BAND[2]*0.64, Math.max(2.2, WM_BAND[3]*0.46), WM_BAND[3]*0.23); ctx.fill();
  }
  if(v===3){
    ctx.fillStyle = '#D4AF5F'; ctx.globalAlpha = .95;
    rr(ctx, WM_BAND[0], WM_BAND[1], WM_BAND[2], WM_BAND[3], WM_BAND[3]/2); ctx.fill();
  }
  ctx.globalAlpha = .9;
  ctx.fillStyle = ink; ctx.fill(new Path2D(WM_PATH));
  ctx.restore();
}

function renderTo(canvas, W, H, img){
  const ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  const t = tpl(), f = (S.kind==='ayah' ? quranFont() : fontDef());

  drawBg(ctx,W,H);
  const kindFrame = (S.kind==='ayah' || S.kind==='hadith');
  const card = drawCard(ctx,W,H,false);   // the template's own ornament draws on every kind; the kind frame goes on top
  if(kindFrame) drawKindFrame(ctx,card,S.kind);

  const area = card ? {x:card.x, y:card.y, w:card.w, h:card.h} : {x:W*0.06, y:H*0.06, w:W*0.88, h:H*0.88};
  const pad = Math.min(area.w,area.h) * (card?0.075:0.05);

  // ---- measure blocks
  const base = Math.min(area.w, area.h);
  const tall = H > W*1.25;              // story / big portrait: type has to fill the height
  const lay = t.lay || 'stack';   // stack | side | corner | row
  const avFrac = lay==='corner' ? 0.135 : (lay==='row' ? 0.145 : (lay==='side' ? 0.20 : (tall ? 0.24 : 0.17)));
  const avD = S.showAvatar ? base*avFrac : 0;
  const nameSize = base * (tall ? 0.068 : 0.052);
  const handleSize = nameSize*0.62;
  const gapA = nameSize*(tall?0.50:0.45);   // air under the avatar, and above the name when there is none
  const gapB = S.showName? handleSize*0.55 : 0;
  const gapQ = nameSize*(tall ? 0.80 : 0.62);
  const footerH = S.showLogo ? nameSize*0.62 : 0;
  // the footer has to read at a glance on a phone, so it gets a hard floor per layout
  const footerSize = Math.max(footerH*0.85, base*(tall?0.052:0.055), Math.min(W,H)*0.030);
  const footerReserve = footerSize*1.9 + base*0.055;

  // everything is placed inside the card's own frame: the header clears the inner
  // frame line, the store footer owns the bottom band, the credit sits above it
  const framed = (t.orn==='frame' || t.orn==='double');
  // one margin, measured from the frame's inner line at the top and at the bottom, so the card
  // reads symmetric: the avatar's air above equals the footer's air below, on every size
  const frameTopY = framed ? area.y + area.h*0.055 : area.y + area.h*0.022;
  const innerBottomY = framed ? area.y + area.h - area.h*0.055 : area.y + area.h - area.h*0.022;
  // the gap is a fraction of the card's height, the same quantity the frame inset uses, so it
  // keeps its proportion on wide/short cards instead of collapsing (630- and 720-tall sizes)
  const edgeGap = Math.max(area.h*0.030, base*0.020);
  const topMin = frameTopY + edgeGap;
  const footerBaseY = innerBottomY - edgeGap - footerSize*0.45;
  const footerTopY = footerBaseY - footerSize*0.62;
  { const _wm = wmGeom(area);
  window.__L = {topMin:Math.round(topMin), frameTopY:Math.round(frameTopY), edgeGap:Math.round(edgeGap), innerBottomY:Math.round(innerBottomY), footerBaseY:Math.round(footerBaseY), footerSize:Math.round(footerSize), avD:Math.round(avD),
    markBox:{x0:Math.round(_wm.x0),y0:Math.round(_wm.y0),x1:Math.round(_wm.x1),y1:Math.round(_wm.y1)}}; }

  const stackH = avD + gapA + (S.showName?nameSize*1.25:0) + (S.showHandle?gapB+handleSize*1.3:0);
  const rowBlockH = Math.max(avD, nameSize*1.25 + (S.showHandle?gapB+handleSize*1.3:0));
  const headerH = lay==='row' ? 0 : (lay==='side'||lay==='corner' ? rowBlockH + gapA*0.55 : stackH);
  const idRowH = lay==='row' ? rowBlockH + gapQ*0.55 : 0;   // the identity row under the quote
  const availW = area.w - pad*2;
  // the credit and the badge come out of the same height budget as the quote
  const KB0 = KINDS.find(k=>k.id===S.kind) || KINDS[0];
  const labelInCredit0 = !!((S.kind==='quote'||S.kind==='proverb') && S.attrib && S.attrib.trim());
  const badgeOn0 = !!(KB0.badge && (S.kind!=='ayah' || quranAllowed()) && !labelInCredit0);
  const badgeH0 = badgeOn0 ? Math.max(11, nameSize*0.42)*2.15 : 0;
  const attribOn0 = !!(S.attrib && S.attrib.trim() && !(S.info && S.info.type && S.info.type!=='none'));
  const attribReserve = attribOn0 ? Math.max(11, Math.max(base*0.05, footerSize*1.10))*2.2 : 0;
  // the brand's corner: the quote may pass BELOW the mark's top only if it stays to the
  // right of the mark's box — so the fit shrinks the type instead of capping every size
  const wmG0 = wmGeom(area);
  const markTop = wmG0.y0 - wmG0.edgeGap;
  // FOOTER ZONE: the bottom strip that holds the mark, the credit and the store footer. Its top
  // edge is a hard line — the quote block and its band end above it on every size, so the band
  // is never notched or cut and the mark can never meet it.
  const zoneGap = Math.max(base*0.02, gapQ*0.30);
  // the credit is a source line: it has a minimum legible size, and the zone grows for it
  // rather than the credit going smaller
  const creditMin = Math.max(24, base*(area.h < area.w*0.85 ? 0.042 : 0.032));
  const creditTxt0 = '— '+((S.attrib||'').trim());
  const creditMaxW0 = area.w - area.w*0.055*2 - pad*0.40;
  let creditLinesNeeded = 0;
  if(attribOn0){
    // same greedy wrap the drawing uses, so the reserved zone matches the real line count
    ctx.save(); ctx.font = `500 ${creditMin}px "Cairo", sans-serif`;
    let cur=''; const ws=creditTxt0.split(' '); let n=0;
    for(const w of ws){
      const t=cur? cur+' '+w : w;
      if(!cur || ctx.measureText(t).width<=creditMaxW0) cur=t;
      else { n++; cur=w; }
    }
    if(cur) n++;
    ctx.restore();
    creditLinesNeeded = Math.max(1, Math.min(6, n));
  }
  // reserve the credit's lines AND a real gap above them, so the band can never crowd the credit
  const zoneExtra = creditLinesNeeded>1 ? ((creditLinesNeeded-1)*creditMin*1.30 + creditMin*0.95) : 0;
  const footerZoneTop = markTop - zoneGap - zoneExtra;
  const bottomLimit = Math.min(footerTopY - zoneGap, footerZoneTop);
  // on a short card the band, the credit and the footer have very little room: reserve the
  // band→credit gap up front so the quote shrinks instead of the stack closing up
  const shortCard = area.h < area.w*0.85;
  const stackReserve = shortCard ? Math.max(base*0.035, footerSize*0.90) : 0;
  const availQH = Math.max(base*0.10, bottomLimit - attribReserve - badgeTopReserve() - stackReserve - topMin - headerH - idRowH - gapQ);
  function badgeTopReserve(){ return badgeH0; }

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
    let asc = (m.actualBoundingBoxAscent!=null && isFinite(m.actualBoundingBoxAscent)) ? m.actualBoundingBoxAscent : r.size*0.80;
    let desc = (m.actualBoundingBoxDescent!=null && isFinite(m.actualBoundingBoxDescent)) ? m.actualBoundingBoxDescent : r.size*0.30;
    // Chrome under-reports deep Arabic tails (ي ج ح) on shaped RTL runs, so the band
    // gets a floor plus a margin: the highlight must clear the descender, not cut it
    asc = Math.max(asc, r.size*0.66);
    desc = Math.max(desc, r.size*0.27)*1.14;
    return {w: inkL + inkR, asc, desc};
  }

  let bandOn = !!S.hl.on;
  let QW = availW;   // the quote's own column width; narrowed when the block would reach the mark
  const buildRows = (size)=>{
    const out = [];
    logical.forEach((l,li)=>{
      if(!l.text.trim()){ out.push({text:'', size, weight:0, li, blank:true}); return; }
      const w = l.weight || (700);
      let parts = wrapLogical(ctx, l.text, QW/(l.scale||1), size*(l.scale||1), f.css, w);
      // a single unbroken run (a pasted sentence with no spaces) can still be wider than the
      // column: break it by characters rather than let it run off the card
      const lim = QW/(l.scale||1);
      if(parts.length===1 && measureRow(ctx,{text:parts[0], size:size*(l.scale||1), weight:w}).w > lim){
        const chars=[...parts[0]]; let cur=''; const cut=[];
        for(const ch of chars){
          const t2=cur+ch;
          if(cur && measureRow(ctx,{text:t2, size:size*(l.scale||1), weight:w}).w > lim){ cut.push(cur); cur=ch; }
          else cur=t2;
        }
        if(cur) cut.push(cur);
        parts = cut;
      }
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
    // the band's padding is also the gap to the category label above it: keep a floor so the
    // band can never crowd that label as the band grows
    const badgeGap = badgeOn0 ? Math.max(base*0.022, Math.max(11, nameSize*0.42)*0.75) : 0;
    const padY = Math.max(maxSize*(tall ? 0.10 : 0.14), badgeGap);
    const bandH = blkAsc + blkDesc + padY*2;   // the band is never smaller than this
    const gap = Math.max(2, maxSize*(tall ? 0.05 : 0.07));     // air between two neighbouring bands
    let h=0;
    out.forEach(r=>{ r.rowH = r.blank ? maxSize*0.4 : r.size*S.leading; h += r.rowH; });
    // the band wraps the whole quote, so its padding comes out of the height budget
    const bandPad = bandOn ? padY*2 : 0;
    const fits = h + bandPad <= availQH && out.every(r=> r.blank || r.inkW <= availW);
    return {rows:out, h, fits, blkAsc, blkDesc, padY, bandH};
  };

  const qCap = (tall ? base*0.62 : Math.min(area.h*0.34, area.w*0.26))*(S.scale/100);
  const qIdeal = base*(tall ? 0.118 : 0.082)*(S.scale/100)*(t.ts||1);
  const fitQuote = ()=>{
    let q = qIdeal, best = null;
    for(let g=0; g<60; g++){
      const lay = buildRows(q);
      if(lay.fits){ best = {q, lay}; break; }
      q *= 0.95;
      if(q < base*0.012) break;
    }
    if(!best) best = {q:base*0.012, lay:buildRows(base*0.012)};
    for(let g=0; g<90; g++){
      const next = best.q*1.03;
      if(next > qCap) break;
      const lay = buildRows(next);
      if(!lay.fits) break;
      best = {q:next, lay};
    }
    return best;
  };
  let res = fitQuote();
  // by construction: if the block can reach the brand's corner, the quote's column is narrowed by
  // the mark's width, so the text wraps AROUND the mark and no line can be drawn into its box
  // (the footer zone keeps every line above the mark, so the column keeps its full width)
  // two states only: the whole quote in the band, or the whole quote plain and bigger
  // the highlight stays on when the user turned it on: the fit already reserves its padding
  if(bandOn && !res.lay.fits){ bandOn = false; }
  let qSize = res.q, rows = res.lay.rows, qH = res.lay.h, meta = res.lay;

  const KB = KINDS.find(k=>k.id===S.kind) || KINDS[0];
  // one label only: when the credit line already carries the item's label, no badge
  const labelInCredit = !!((S.kind==='quote'||S.kind==='proverb') && S.attrib && S.attrib.trim());
  const badgeOn = !!(KB.badge && (S.kind!=='ayah' || quranAllowed()) && !labelInCredit);
  const badgeBs = Math.max(11, nameSize*0.42);
  const badgeH = badgeOn ? badgeBs*2.15 : 0;
  const attribOn = !!(S.attrib && S.attrib.trim() && !(S.info && S.info.type && S.info.type!=='none'));
  // the credit stays the bigger, separate line above the store footer
  const attribSize = Math.max(11, Math.min(qSize*0.30, base*0.05), footerSize*1.10);
  const attribH = attribOn ? attribSize*2.2 : 0;
  const bandPadH = bandOn ? meta.padY*2 : 0;
  // the store footer is drawn on its own line at the bottom, so the block stops above it
  const blockH = headerH + gapQ + badgeH + qH + bandPadH + idRowH + attribH;
  const totalH = blockH + footerH;
  let y = Math.max(topMin, topMin + (bottomLimit - topMin - blockH)/2);

  // ---- avatar
  const cx = area.x + area.w/2;
  const blockTop = y;
  const own = !!(img && img.complete && img.naturalWidth);
  const mk = avatarMark();
  const logo = (!own && mk && mk.complete && mk.naturalWidth) ? mk : null;
  const markImg = own ? img : logo;
  const markContain = own ? false : ((S.avatarV||1)===2 ? 2 : 3);
  const nmRaw0 = (S.profile.name||'').trim();
  const nm0 = nmRaw0 || 'اسمك';
  const nameIsHint0 = !nmRaw0;
  const hd0 = (S.profile.handle||'').trim();

  if(lay==='side' || lay==='corner'){
    // header row: the disc on the right, the name over the handle beside it
    const avCy = y + avD/2;   // pinned to the card's top line, same as the stacked header
    const avCx = area.x + area.w - pad - avD/2;
    if(S.showAvatar) circleAvatar(ctx, avCx, avCy, avD, markImg, markContain);
    const rightX = S.showAvatar ? avCx - avD/2 - gapA*0.9 : area.x + area.w - pad;
    const tickS = nameSize*0.68;
    let ny = avCy;
    if(S.showName && S.showHandle) ny = avCy - nameSize*0.46;
    if(!S.showName && S.showHandle) ny = avCy;
    ctx.save(); ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.direction='rtl';
    if(S.showName){
      ctx.font = `700 ${nameSize}px "Cairo", sans-serif`;
      ctx.fillStyle = inkOn(C('name')); ctx.globalAlpha = nameIsHint0 ? 0.45 : 1;
      const hasTick = !!(S.profile.verified && !nameIsHint0);
      ctx.fillText(nm0, rightX - (hasTick? tickS*1.34 : 0), ny);
      if(hasTick) tick(ctx, rightX - tickS, ny - tickS/2, tickS);
      ctx.globalAlpha = 1;
    }
    if(S.showHandle){
      ctx.font = `500 ${handleSize}px "Cairo", sans-serif`;
      ctx.fillStyle = inkOn(C('handle')); ctx.globalAlpha = hd0 ? 1 : 0.45;
      ctx.direction='ltr';
      ctx.fillText(hd0 || '@حسابك', rightX, ny + nameSize*1.00);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    y += headerH + gapQ;
  } else if(lay==='row'){
    y += gapQ;   // no header above the quote; the identity row comes after it
  } else {
  if(S.showAvatar){
    circleAvatar(ctx, cx, y + avD/2, avD, markImg, markContain);
    y += avD + gapA;
  }
  // ---- name + tick
  if(S.showName){
    const nmRaw = (S.profile.name||'').trim();
    const nm = nmRaw || 'اسمك';
    const nameIsHint = !nmRaw;
    ctx.save();
    ctx.font = `700 ${nameSize}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle = inkOn(C('name')); ctx.globalAlpha = nameIsHint ? 0.45 : 1;
    const tw = ctx.measureText(nm).width;
    const tickS = nameSize*0.68;
    const totalW = tw + ((S.profile.verified && !nameIsHint)? tickS*1.35 : 0);
    const startX = cx - totalW/2;
    ctx.textAlign='right';
    ctx.fillText(nm, startX + tw, y + nameSize*0.62);
    if(S.profile.verified && !nameIsHint) tick(ctx, startX + tw + tickS*0.30, y + nameSize*0.62 - tickS/2, tickS);
    ctx.restore();
    y += nameSize*1.25;
  }
  // ---- handle
  if(S.showHandle){
    ctx.save();
    ctx.font = `500 ${handleSize}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle = inkOn(C('handle'));
    ctx.direction='ltr';
    const hd = (S.profile.handle||'').trim();
    ctx.globalAlpha = hd ? 1 : 0.45;
    ctx.fillText(hd || '@حسابك', cx, y + gapB*0.2 + handleSize*0.6);
    ctx.globalAlpha = 1;
    ctx.direction='rtl';
    ctx.restore();
    y += gapB + handleSize*1.3;
  }
  y += gapQ;
  }

  // ---- quote
  // the quote's ink must reach a real ratio against the surface it actually lands on, whatever
  // the template and whatever the scale — the palette's colour is a preference, not a decision
  const textColor = bestText(C('card')||C('bg1')||'#0a1a30', C('text')).color;
  window.__L = Object.assign(window.__L||{}, {textColor:textColor, textRatio:+contrastRatio(textColor, C('card')||C('bg1')||'#0a1a30').toFixed(2)});
  const K = KINDS.find(k=>k.id===S.kind) || KINDS[0];
  if(badgeOn){
    const bs = Math.max(badgeBs, Math.max(12, base*0.030));   // the label must read at any size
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
      window.__L = Object.assign(window.__L||{}, {badgeBox:{y0:Math.round(by-bs*0.62), y1:Math.round(by+bs*0.38), size:Math.round(bs)}});
      ctx.globalAlpha=.95; ctx.fillStyle=inkOn(C('accent'));
      ctx.fillText(K.badge, cx, by);
      ctx.globalAlpha=.32; ctx.strokeStyle=C('accent'); ctx.lineWidth=Math.max(1, bs*0.07);
      ctx.beginPath(); ctx.moveTo(cx+bw/2+bs*0.95, by); ctx.lineTo(cx+bw/2+bs*0.95+bs*1.6, by); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx-bw/2-bs*0.95, by); ctx.lineTo(cx-bw/2-bs*0.95-bs*1.6, by); ctx.stroke();
      ctx.restore();
    }
    // the band's top must clear the category label: reserve the gap in the layout, not after
    const _badgeGap = Math.max(base*0.030, Math.max(11, nameSize*0.42)*0.90);
    y += badgeH + (bandOn ? _badgeGap : 0);
  }
  // the band's padding must not eat into the header above it
  // balanced air: the band sits optically between the header above and the credit below
  if(bandOn) y += meta.padY*1.95;
  // lay out every row's ink box first, then draw one band behind the whole quote
  const geo = [];
  let ry = y;
  rows.forEach(r=>{
    const rowH = r.rowH || (r.blank ? qSize*0.4 : r.size*S.leading);
    if(!r.blank){
      ctx.save();
      ctx.font = `${r.weight||700} ${r.size}px "${f.css}", serif`;
      ctx.direction='rtl'; ctx.textAlign='right'; ctx.textBaseline='alphabetic';
      const m = ctx.measureText(r.text);
      const inkL = (m.actualBoundingBoxLeft!=null && isFinite(m.actualBoundingBoxLeft)) ? m.actualBoundingBoxLeft : m.width;
      const inkR = (m.actualBoundingBoxRight!=null && isFinite(m.actualBoundingBoxRight)) ? m.actualBoundingBoxRight : 0;
      const inkW = inkL + inkR;
      const al = r.align || S.align;
      let ax;
      if(al==='right') ax = area.x + area.w - pad;
      else if(al==='left') ax = area.x + pad + inkW;
      else ax = cx + inkW/2;
      // the ink sits optically centred in its own line box
      const baseline = ry + (rowH + r.asc - r.desc)/2;
      geo.push({r, ax, baseline, x0:ax-inkL, x1:ax+inkR});
      ctx.restore();
    }
    ry += rowH;
  });
  window.__L.lines = geo.map(g=>({y0:Math.round(g.baseline-g.r.size*0.92), y1:Math.round(g.baseline+g.r.size*0.30),
    x0:Math.round(g.x0), x1:Math.round(g.x1)}));
  let bandTop=null, bandBot=null;
  if(bandOn && geo.length){
    const padX = meta.padY*0.60;
    // every decoration stays inside the card's content box with a margin
    const clipIn = framed ? base*0.055 : base*0.022;
    const cx0 = area.x + clipIn, cx1 = area.x + area.w - clipIn;
    let bx0 = Math.min(...geo.map(g=>g.x0)) - padX;
    let bx1 = Math.max(...geo.map(g=>g.x1)) + padX;
    if(bx0 < cx0){ bx1 += (cx0-bx0); bx0 = cx0; }
    if(bx1 > cx1){ bx0 -= (bx1-cx1); bx1 = cx1; }
    bx0 = Math.max(bx0, cx0); bx1 = Math.min(bx1, cx1);
    const by0 = geo[0].baseline - meta.blkAsc - meta.padY;
    const by1 = geo[geo.length-1].baseline + meta.blkDesc + meta.padY;
    const bcx = (bx0+bx1)/2;
    const maxRx = Math.max(qSize*0.5, Math.min(bcx-cx0, cx1-bcx));
    // the brand's corner is reserved: the band is clipped above the mark, at every size
    const wmG = wmGeom(area);
    const clipTop = area.y+clipIn*0.5;
    const clipBot = Math.min(area.y+area.h-clipIn, footerZoneTop);   // the band ends at the footer zone
    window.__L = Object.assign(window.__L||{}, {bandY0:Math.round(by0), bandY1:Math.round(by1), bandClipBot:Math.round(clipBot), wmTop:Math.round(wmG.y0), wmLeft:Math.round(wmG.x0), bandMarkGap:Math.round(wmG.y0 - by1)});
    ctx.save();
    // clip = the content box minus the brand's corner (even-odd), so the band never enters
    // the mark's box but can still run full width past it
    ctx.beginPath();
    rr(ctx, cx0, clipTop, cx1-cx0, Math.max(1,clipBot-clipTop), base*0.02);
    ctx.clip();
    const _band = hlBand();
    drawHighlight(ctx, {x0:bx0, x1:bx1, y0:by0, y1:by1, maxRx}, qSize, geo[geo.length-1].baseline, _band.color,
      S.hl.shape||'swipe', _band.alpha, !isDark(C('card')||'#0a1a30'));
    ctx.restore();
    // where the band actually ends: the clip may have cut it above the mark's corner
    bandTop = by0; bandBot = Math.min(by1, clipBot);
    window.__L.bandY1 = Math.round(bandBot);
    window.__L.markBox = {x0:Math.round(wmG.x0),y0:Math.round(wmG.y0),x1:Math.round(wmG.x1),y1:Math.round(wmG.y1)};
  }
  const hlInk = bandOn ? bestText(hlEffective(), textColor).color : null;
  if(bandOn) window.__L = Object.assign(window.__L||{}, {hlBandColor:hlBand().color, hlBandRatio:+hlBand().ratio.toFixed(2), hlInk:hlInk, hlSurface:hlEffective(),
    hlRatio: bandOn ? +contrastRatio(hlInk, hlEffective()).toFixed(2) : null});
  ctx.save();
  ctx.beginPath();
  rr(ctx, area.x+pad*0.35, topMin - base*0.02, area.w-pad*0.70, (innerBottomY - topMin) + base*0.02, base*0.02);
  { const _m = wmGeom(area); ctx.rect(_m.x0, _m.y0, _m.x1-_m.x0, _m.y1-_m.y0); }
  ctx.clip('evenodd');
  geo.forEach(g=>{
    const r = g.r;
    ctx.save();
    ctx.font = `${r.weight||700} ${r.size}px "${f.css}", serif`;
    ctx.direction='rtl'; ctx.textAlign='right'; ctx.textBaseline='alphabetic';
    // the ink follows where the line actually is: only a line inside the band takes the on-band colour
    const inBand = bandOn && hlInk && bandTop!=null && g.baseline - r.size*0.92 >= bandTop && g.baseline + r.size*0.30 <= bandBot;
    ctx.fillStyle = inBand ? hlInk : textColor;
    if(!isDark(C('card')||'#0a1a30') && !hlInk){ ctx.shadowColor='rgba(0,0,0,.10)'; ctx.shadowBlur=r.size*0.06; }
    ctx.fillText(r.text, g.ax, g.baseline);
    ctx.restore();
  });
  ctx.restore();

  // ---- identity row (row layout): the disc beside the name over the handle, under the quote
  let rowTopY = null;
  if(lay==='row'){
    // the identity row clears the highlight band itself, not just the row boxes:
    // on a short or tall aspect the band hangs below the last baseline
    const bandBottom = bandOn ? (ry + meta.blkDesc + meta.padY*1.6) : (ry + meta.blkDesc*0.5);
    rowTopY = Math.max(blockTop + gapQ + badgeH + qH + bandPadH + gapQ*0.55, bandBottom + gapQ*0.45);
    ctx.save();
    ctx.font = `700 ${nameSize}px "Cairo", sans-serif`;
    const hasTick0 = !!(S.profile.verified && !nameIsHint0);
    const tw2 = ctx.measureText(nm0).width + (hasTick0? nameSize*0.68*1.34 : 0);
    ctx.font = `500 ${handleSize}px "Cairo", sans-serif`;
    const hw2 = ctx.measureText(hd0 || '@حسابك').width;
    ctx.restore();
    const textW = Math.max(tw2, hw2);
    const gapRow = nameSize*0.60;
    const totalW = (S.showAvatar? avD + gapRow : 0) + textW;
    let x0 = cx - totalW/2;
    const rowCy = rowTopY + rowBlockH/2;
    if(S.showAvatar){ circleAvatar(ctx, x0 + avD/2, rowCy, avD, markImg, markContain); x0 += avD + gapRow; }
    const tickS = nameSize*0.68;
    let ny = rowCy;
    if(S.showName && S.showHandle) ny = rowCy - nameSize*0.46;
    ctx.save(); ctx.textAlign='left'; ctx.textBaseline='middle';
    if(S.showName){
      ctx.font = `700 ${nameSize}px "Cairo", sans-serif`;
      ctx.fillStyle = inkOn(C('name')); ctx.globalAlpha = nameIsHint0 ? 0.45 : 1;
      ctx.direction='rtl';
      ctx.fillText(nm0, x0, ny);
      if(hasTick0) tick(ctx, x0 + ctx.measureText(nm0).width + tickS*0.34, ny - tickS/2, tickS);
      ctx.globalAlpha = 1;
    }
    if(S.showHandle){
      ctx.font = `500 ${handleSize}px "Cairo", sans-serif`;
      ctx.fillStyle = inkOn(C('handle')); ctx.globalAlpha = hd0 ? 1 : 0.45;
      ctx.direction='ltr';
      ctx.fillText(hd0 || '@حسابك', x0, ny + nameSize*1.00);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  // ---- attribution
  if(S.attrib && S.attrib.trim() && !(S.info && S.info.type && S.info.type!=='none')){
    const as = attribSize;
    // the credit sits a clear line above the store footer, never on it
    // the credit keeps a real gap above the footer: on a 630-tall card the old reserve left ~13px
    const ayMax = footerTopY - Math.max(base*0.030, as*0.60) - as*0.50;
    const ayBase = (lay==='row' && rowTopY!=null) ? (rowTopY + rowBlockH + gapQ*0.55 + as*0.62)
                                                  : (ry + (bandOn ? meta.padY*1.15 : 0) + as*1.65);
    // the credit sits a clear line below the band AND a clear line above the footer: push it
    // down to the band's gap when the block is short, then clamp it above the footer
    const bandBotC = (bandOn && bandBot!=null) ? bandBot : null;
    const ayFloor = bandBotC!=null ? (bandBotC + as*1.40) : ayBase;
    const ay = Math.max(Math.min(ayBase, ayMax), Math.min(ayFloor, ayMax));
    if(ay + as*0.7 < footerTopY){
      ctx.save();
      // the credit is the line most likely to grow (long collection, long narrator, or a typed
      // author): it shrinks to stay inside the frame instead of running past the border
      const creditTxt = '— '+S.attrib.trim();
      // the brand's corner owns a column: no credit line may run under the mark, so the credit's
      // usable width stops at the mark's right edge (plus a gap)
      const _markCol = wmGeom(area);
      const _markSteal = Math.max(0, (_markCol.x1 + base*0.030) - (area.x + pad*0.35));
      // the credit is centred, so the steal has to count twice for its LEFT edge to clear the mark
      const _steal2 = Math.min(_markSteal*2, area.w*0.42);
      const creditMaxW = area.w - area.w*0.055*2 - pad*0.40 - (S.wm ? _steal2 : 0);
      // ORDER OF OPERATIONS: size floor first, then wrap inside the inner frame, then shrink only
      // when the lines are exhausted (a single word wider than the frame). The frame edge is hard.
      const wrapCredit = (size)=>{
        ctx.font = `500 ${size}px "Cairo", sans-serif`;
        const words = creditTxt.split(' ');
        const lines = []; let cur = '';
        for(const w of words){
          const t = cur ? cur+' '+w : w;
          if(!cur || ctx.measureText(t).width <= creditMaxW) cur = t;
          else { lines.push(cur); cur = w; }
        }
        if(cur) lines.push(cur);
        return lines;
      };
      let asFit = Math.max(as, creditMin);
      let creditLines = wrapCredit(asFit);
      // wrap may need a couple of steps: if a line still overflows (a very long word), shrink, but
      // only down to a hard minimum — never paint outside the frame
      let g3 = 0;
      const hardMin = Math.max(10, creditMin*0.55);
      // the credit block also has to FIT VERTICALLY between the band and the footer: when the
      // wrapped lines run out of room, the size gives way (the frame and the footer never do)
      const gapMin = Math.max(base*0.020, creditMin*0.45);
      const creditRoom = Math.max(0, footerTopY - (bandBot!=null? bandBot : footerZoneTop) - gapMin*2);
      const fitsBoth = (size, lines)=>{
        const pitch = size*1.24;
        const blockH = (lines.length-1)*pitch + size*1.0;
        const tooWide = lines.some(l=>{ ctx.font = `500 ${size}px "Cairo", sans-serif`; return ctx.measureText(l).width > creditMaxW; });
        return !tooWide && blockH <= creditRoom;
      };
      while(!fitsBoth(asFit, creditLines) && asFit > hardMin && g3++ < 40){
        asFit *= 0.94;
        creditLines = wrapCredit(asFit);
      }
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.globalAlpha=1; ctx.fillStyle=bestText(C('card')||'#0a1a30', C('handle')).color;
      window.__L.creditY = Math.round(ay); window.__L.creditSize = Math.round(as);
      window.__L.creditFit = Math.round(asFit); window.__L.creditW = Math.round(Math.max(...creditLines.map(l=>ctx.measureText(l).width)));
      window.__L.creditLines = creditLines.length;
      if(creditLines.length === 1){
        window.__L.creditBox = {top:Math.round(ay - asFit*0.5), bot:Math.round(ay + asFit*0.5)};
        { const w=ctx.measureText(creditLines[0]).width;
          window.__L.creditLineBoxes=[{x0:Math.round(cx-w/2), x1:Math.round(cx+w/2), y0:Math.round(ay-asFit*0.62), y1:Math.round(ay+asFit*0.35)}]; }
        ctx.fillText(creditLines[0], cx, ay);
      } else {
        // anchor the block's LAST line just above the footer, so the block grows upward and its
        // bottom can never drift into the footer (and its top is checked against the band)
        const pitch = asFit*1.24;
        const n = creditLines.length;
        const gapFoot = Math.max(base*0.018, asFit*0.45);
        const lastBase = footerTopY - gapFoot - asFit*0.35;
        const ayTop = lastBase - (n-1)*pitch;
        creditLines.forEach((ln,i)=>ctx.fillText(ln, cx, ayTop + pitch*i));
        window.__L.creditLineBoxes = creditLines.map((ln,i)=>{
          const w=ctx.measureText(ln).width;
          return {x0:Math.round(cx-w/2), x1:Math.round(cx+w/2), y0:Math.round(ayTop+pitch*i-asFit*0.62), y1:Math.round(ayTop+pitch*i+asFit*0.35)};
        });
        window.__L.creditBox = {top:Math.round(ayTop - asFit*0.62), bot:Math.round(lastBase + asFit*0.35)};
      }
      ctx.restore();
    }
  }

  // ---- info strip (price / score / term)
  if(S.info && S.info.type && S.info.type!=='none' && (S.info.a||S.info.b)){
    const iw = area.w - pad*2;
    const icx = cx;
    const base2 = Math.max(14, qSize*0.34);
    let iy = ry + base2*0.7;
    const bottomLimit2 = footerTopY;
    const estH = S.info.type==='price' ? base2*3.6 : (S.info.type==='score' ? base2*4.2 : base2*3.2);
    if(iy + estH > bottomLimit2) iy = Math.max(area.y + area.h*0.5, bottomLimit2 - estH);
    if(iy < bottomLimit2){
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
    ctx.font = `600 ${footerSize}px "Cairo", sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    // the line must read on a navy card as well as a white one
    ctx.fillStyle = inkOn(isDark(C('card')||C('bg1')||'#0a1a30') ? '#EFE3C6' : '#33425A');
    const t2 = tpl();
    { const _fw = ctx.measureText(S.profile.logoText||'الجمل ستور').width;
      window.__L.footerBox = {x0:Math.round(cx-_fw/2), x1:Math.round(cx+_fw/2), y0:Math.round(footerBaseY-footerSize*0.62), y1:Math.round(footerBaseY+footerSize*0.35)}; }
    ctx.fillText(S.profile.logoText||'الجمل ستور', cx, footerBaseY);
    ctx.restore();
  }
  drawWatermark(ctx, area, pad);
  const fi2 = area.h*0.055;
  ctx.save(); rr(ctx, area.x+fi2, area.y+fi2, area.w-fi2*2, area.h-fi2*2, Math.max(4,(area.r||base*0.02)*0.6)); ctx.clip();
  drawOrn2(ctx, W, H, area, y, qSize);
  ctx.restore();
  return {rows, qSize};
}

/* ============================ export ============================ */
// مِداد watermark: the د ٢ cut, a gold band behind its foot, drawn in the card's own ink
const WM_PATH=' M46 30.5 A15 11.2 -8 1 0 76 30.5 A15 11.2 -8 1 0 46 30.5 Z M52.4 27.6 A7.6 2.9 -8 1 1 67.6 27.6 A7.6 2.9 -8 1 1 52.4 27.6 ZM57.51 24.28 L57.29 24.48 L57.03 24.70 L56.75 24.95 L56.43 25.20 L56.09 25.48 L55.72 25.77 L55.33 26.08 L54.92 26.40 L54.48 26.73 L54.03 27.08 L53.57 27.43 L53.09 27.79 L52.59 28.16 L52.09 28.53 L51.59 28.91 L51.08 29.29 L50.56 29.68 L50.04 30.06 L49.53 30.44 L49.02 30.83 L48.51 31.21 L48.01 31.58 L47.52 31.95 L47.04 32.31 L46.57 32.67 L46.12 33.02 L45.69 33.35 L45.28 33.67 L44.91 33.97 L44.54 34.25 L44.18 34.54 L43.81 34.83 L43.44 35.11 L43.07 35.39 L42.69 35.68 L42.32 35.96 L41.94 36.24 L41.56 36.53 L41.18 36.82 L40.80 37.10 L40.41 37.39 L40.03 37.69 L39.64 37.98 L39.25 38.28 L38.86 38.59 L38.47 38.90 L38.08 39.21 L37.69 39.53 L37.30 39.85 L36.91 40.18 L36.51 40.52 L36.12 40.86 L35.73 41.21 L35.34 41.57 L34.95 41.93 L34.58 42.29 L34.25 42.62 L33.93 42.94 L33.61 43.27 L33.27 43.60 L32.93 43.94 L32.58 44.29 L32.23 44.64 L31.87 44.99 L31.51 45.35 L31.15 45.72 L30.78 46.10 L30.42 46.48 L30.06 46.87 L29.70 47.27 L29.34 47.67 L28.99 48.08 L28.64 48.51 L28.29 48.94 L27.95 49.38 L27.62 49.83 L27.30 50.29 L26.99 50.76 L26.69 51.24 L26.40 51.73 L26.13 52.24 L25.87 52.76 L25.63 53.29 L25.41 53.83 L25.21 54.34 L25.03 54.86 L24.87 55.37 L24.71 55.89 L24.57 56.42 L24.45 56.94 L24.33 57.47 L24.23 58.01 L24.15 58.54 L24.07 59.08 L24.01 59.62 L23.95 60.15 L23.91 60.69 L23.89 61.23 L23.87 61.77 L23.86 62.31 L23.87 62.84 L23.89 63.37 L23.92 63.91 L23.97 64.43 L24.02 64.96 L24.09 65.48 L24.17 65.99 L24.27 66.50 L24.38 67.01 L24.50 67.50 L24.63 68.00 L24.78 68.47 L24.93 68.94 L25.10 69.40 L25.27 69.85 L25.46 70.31 L25.65 70.76 L25.86 71.20 L26.08 71.65 L26.31 72.09 L26.56 72.53 L26.81 72.96 L27.07 73.39 L27.35 73.81 L27.64 74.23 L27.94 74.64 L28.25 75.04 L28.57 75.44 L28.90 75.84 L29.24 76.22 L29.60 76.60 L29.96 76.97 L30.34 77.33 L30.72 77.68 L31.12 78.03 L31.53 78.36 L31.95 78.68 L32.38 78.99 L32.82 79.30 L33.27 79.59 L33.73 79.87 L34.22 80.15 L34.72 80.43 L35.23 80.69 L35.77 80.95 L36.31 81.20 L36.87 81.45 L37.44 81.68 L38.01 81.91 L38.60 82.14 L39.20 82.35 L39.80 82.56 L40.41 82.76 L41.02 82.95 L41.64 83.13 L42.25 83.30 L42.87 83.47 L43.48 83.62 L44.09 83.77 L44.70 83.90 L45.31 84.02 L45.90 84.13 L46.49 84.23 L47.07 84.32 L47.64 84.40 L48.20 84.46 L48.74 84.51 L49.28 84.54 L49.80 84.58 L50.33 84.60 L50.85 84.60 L51.36 84.58 L51.87 84.55 L52.38 84.51 L52.88 84.45 L53.37 84.39 L53.86 84.31 L54.35 84.22 L54.83 84.12 L55.30 84.01 L55.77 83.90 L56.24 83.77 L56.69 83.64 L57.15 83.51 L57.60 83.37 L58.04 83.22 L58.48 83.08 L58.92 82.93 L59.35 82.77 L59.78 82.62 L60.20 82.47 L60.61 82.31 L61.03 82.16 L61.43 82.01 L61.84 81.86 L62.24 81.71 L62.64 81.57 L63.04 81.42 L63.44 81.26 L63.84 81.11 L64.24 80.95 L64.64 80.79 L65.03 80.62 L65.42 80.45 L65.80 80.28 L66.18 80.10 L66.56 79.92 L66.94 79.74 L67.31 79.55 L67.68 79.36 L68.04 79.17 L68.40 78.97 L68.75 78.77 L69.10 78.57 L69.44 78.36 L69.78 78.15 L70.12 77.94 L70.44 77.72 L70.77 77.50 L71.08 77.28 L71.39 77.05 L71.69 76.82 L71.99 76.59 L72.28 76.35 L72.57 76.10 L72.86 75.84 L73.14 75.56 L73.41 75.27 L73.68 74.97 L73.95 74.67 L74.21 74.35 L74.47 74.03 L74.72 73.71 L74.96 73.38 L75.20 73.05 L75.43 72.72 L75.66 72.39 L75.88 72.07 L76.09 71.74 L76.30 71.43 L76.50 71.12 L76.69 70.81 L76.88 70.52 L77.05 70.23 L77.22 69.96 L77.38 69.70 L77.53 69.46 L77.67 69.23 L77.80 69.02 L77.92 68.83 L78.04 68.66 L78.14 68.51 L77.86 68.29 L77.74 68.44 L77.61 68.60 L77.47 68.79 L77.32 68.99 L77.16 69.21 L76.99 69.44 L76.81 69.69 L76.63 69.95 L76.44 70.23 L76.24 70.51 L76.03 70.80 L75.82 71.10 L75.60 71.40 L75.37 71.71 L75.14 72.02 L74.90 72.33 L74.65 72.64 L74.41 72.95 L74.15 73.26 L73.89 73.56 L73.63 73.86 L73.37 74.15 L73.10 74.43 L72.83 74.70 L72.55 74.96 L72.28 75.20 L72.00 75.43 L71.72 75.65 L71.43 75.86 L71.14 76.06 L70.84 76.27 L70.53 76.47 L70.21 76.66 L69.89 76.86 L69.57 77.05 L69.24 77.23 L68.90 77.42 L68.56 77.60 L68.21 77.77 L67.86 77.95 L67.51 78.12 L67.15 78.29 L66.78 78.45 L66.42 78.61 L66.05 78.77 L65.67 78.92 L65.29 79.07 L64.91 79.22 L64.53 79.37 L64.14 79.51 L63.75 79.65 L63.36 79.78 L62.96 79.91 L62.57 80.04 L62.17 80.17 L61.76 80.29 L61.35 80.41 L60.94 80.53 L60.52 80.66 L60.10 80.78 L59.68 80.91 L59.25 81.03 L58.83 81.16 L58.40 81.28 L57.97 81.40 L57.54 81.51 L57.10 81.62 L56.67 81.73 L56.23 81.83 L55.79 81.93 L55.35 82.01 L54.91 82.10 L54.46 82.17 L54.02 82.23 L53.57 82.29 L53.13 82.33 L52.68 82.36 L52.23 82.39 L51.78 82.40 L51.33 82.40 L50.88 82.38 L50.43 82.35 L49.98 82.31 L49.52 82.26 L49.05 82.17 L48.57 82.07 L48.06 81.96 L47.55 81.84 L47.02 81.70 L46.49 81.56 L45.95 81.40 L45.40 81.23 L44.84 81.05 L44.29 80.87 L43.73 80.67 L43.17 80.46 L42.61 80.25 L42.05 80.03 L41.50 79.80 L40.96 79.56 L40.42 79.32 L39.90 79.07 L39.38 78.82 L38.88 78.56 L38.39 78.30 L37.92 78.03 L37.47 77.76 L37.03 77.49 L36.62 77.22 L36.23 76.95 L35.87 76.68 L35.53 76.41 L35.22 76.14 L34.91 75.85 L34.61 75.56 L34.33 75.27 L34.05 74.96 L33.78 74.65 L33.53 74.34 L33.28 74.02 L33.04 73.69 L32.82 73.36 L32.60 73.03 L32.40 72.69 L32.20 72.35 L32.01 72.01 L31.84 71.67 L31.67 71.32 L31.51 70.97 L31.36 70.62 L31.23 70.26 L31.10 69.91 L30.98 69.56 L30.87 69.21 L30.77 68.85 L30.68 68.50 L30.60 68.15 L30.53 67.81 L30.47 67.46 L30.42 67.13 L30.39 66.80 L30.36 66.46 L30.35 66.12 L30.34 65.77 L30.34 65.41 L30.35 65.04 L30.37 64.67 L30.39 64.30 L30.43 63.92 L30.48 63.54 L30.53 63.16 L30.59 62.78 L30.66 62.40 L30.74 62.02 L30.83 61.64 L30.92 61.26 L31.03 60.89 L31.14 60.53 L31.25 60.17 L31.38 59.81 L31.51 59.47 L31.65 59.13 L31.80 58.81 L31.95 58.49 L32.10 58.19 L32.26 57.90 L32.42 57.62 L32.59 57.37 L32.76 57.15 L32.94 56.95 L33.13 56.74 L33.34 56.52 L33.56 56.31 L33.79 56.09 L34.04 55.87 L34.30 55.65 L34.57 55.43 L34.85 55.20 L35.15 54.97 L35.46 54.74 L35.77 54.51 L36.10 54.28 L36.44 54.05 L36.79 53.82 L37.14 53.58 L37.51 53.35 L37.88 53.11 L38.25 52.87 L38.64 52.63 L39.02 52.39 L39.42 52.15 L39.82 51.90 L40.22 51.66 L40.62 51.41 L41.03 51.15 L41.42 50.91 L41.77 50.70 L42.10 50.52 L42.44 50.33 L42.78 50.15 L43.12 49.97 L43.47 49.79 L43.83 49.62 L44.19 49.45 L44.55 49.27 L44.92 49.10 L45.30 48.93 L45.69 48.75 L46.07 48.58 L46.47 48.40 L46.87 48.22 L47.28 48.04 L47.70 47.86 L48.12 47.67 L48.55 47.48 L48.99 47.28 L49.43 47.08 L49.88 46.88 L50.34 46.67 L50.80 46.45 L51.28 46.23 L51.75 46.00 L52.24 45.77 L52.72 45.53 L53.19 45.30 L53.67 45.06 L54.18 44.81 L54.69 44.55 L55.22 44.28 L55.77 44.00 L56.32 43.72 L56.88 43.43 L57.44 43.14 L58.01 42.85 L58.58 42.56 L59.15 42.27 L59.72 41.98 L60.28 41.69 L60.83 41.41 L61.38 41.14 L61.92 40.87 L62.44 40.61 L62.94 40.35 L63.43 40.11 L63.90 39.88 L64.35 39.67 L64.78 39.47 L65.18 39.28 L65.55 39.11 L65.90 38.96 L66.21 38.83 L66.49 38.72 Z';
const WM_VB=[8.98, 10.87, 84.05, 84.05];
const WM_BAND=[25.4, 80.01, 40.62, 4.89];
let currentImg = null;
// default avatar: the real Elgaml Store mark, not a monogram
// the real Elgaml Store marks: the app-icon camel head on its navy tile, and the gold ring mark
let LOGO_HEAD = new Image();
LOGO_HEAD.onload = ()=>{ try{ if(!S.profile.avatar) render(); }catch(e){} };
LOGO_HEAD.src = 'logo-avatar-head.png';
let LOGO_RING = null;
function avatarMark(){
  // the ring cut is only fetched when it is actually chosen
  if((S.avatarV||1)===2){
    if(!LOGO_RING){ LOGO_RING = new Image(); LOGO_RING.onload = ()=>{ try{ if(!S.profile.avatar) render(); }catch(e){} }; LOGO_RING.src = 'logo-avatar-ring.png'; }
    return LOGO_RING;
  }
  return LOGO_HEAD;
}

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
  // when the shrink takes the type below a readable size, say so quietly and point at the fix
  const fitNote = document.getElementById('fitNote');
  if(fitNote){
    const tiny = !!(lay && lay.qSize && lay.qSize < Math.min(s.w,s.h)*0.032);
    if(tiny){
      const hint = (s.id==='p1640' || s.id==='story') ? 'اقصر النص شوية' : 'جرّب الستوري أو البوست الكبير';
      fitNote.textContent = 'النص طويل على المقاس ده — ' + hint;
      fitNote.hidden = false;
    } else {
      fitNote.hidden = true;
    }
  }
  return lay;
}

function toBlob(W,H,type,q){
  // one full-size bitmap at a time: the canvas is freed as soon as the blob exists
  const c = document.createElement('canvas');
  renderTo(c, W, H, currentImg);
  return new Promise(res=>c.toBlob(bl=>{ c.width=0; c.height=0; res(bl); }, type||'image/png', q));
}
function exportType(){ return S.fmt==='jpeg' ? 'image/jpeg' : (S.fmt==='webp' ? 'image/webp' : 'image/png'); }
function exportExt(){ return S.fmt==='jpeg' ? 'jpg' : (S.fmt==='webp' ? 'webp' : 'png'); }
function exportDims(){
  const s=sizeDef(); const k=S.half?0.5:1;
  return {w:Math.round(s.w*k), h:Math.round(s.h*k), ar:s.ar};
}
function download(blob, name){
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 6000);
}
async function exportOne(){
  const d=exportDims();
  const type=exportType(), q=(type==='image/png'?undefined:Number(S.qual||0.92));
  const b=await toBlob(d.w,d.h,type,q);
  if(!b){ toast('التصدير فشل، جرب تاني'); return; }
  download(b, `medad-${d.w}x${d.h}.${exportExt()}`);
  toast('نزلت '+arNum(d.w)+' × '+arNum(d.h)+(S.half?' (نصف المقاس)':''));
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
  try{ const r=await fetch('bank.json?v='+BUILD); BANK=await r.json(); }catch(e){ try{ const r2=await fetch('bank.json'); BANK=await r2.json(); }catch(e2){ BANK=[]; } }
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
// occasions: only what an entry's own text makes unambiguous. Nothing is inferred, so an
// untagged entry is simply «عام» and stays in the normal library.
function occs(){
  const set=new Set();
  BANK.forEach(q=>{ if(q.oc) set.add(q.oc); });
  return Array.from(set);
}
let qOcc=null;
function refreshLib(){
  const catsEl=$('qcats'); if(!catsEl) return;
  catsEl.innerHTML='';
  cats().forEach(c=>{ catsEl.appendChild(chip(c, c===qCat, ()=>{ qCat=c; qFavOnly=false; refreshLib(); })); });
  const occEl=$('qocc');
  if(occEl){
    occEl.innerHTML='';
    const os=occs();
    occEl.hidden = os.length===0;
    if(os.length){
      occEl.appendChild(chip('الكل', !qOcc, ()=>{ qOcc=null; refreshLib(); }));
      os.forEach(o=>occEl.appendChild(chip(o, qOcc===o, ()=>{ qOcc=o; qFavOnly=false; refreshLib(); })));
    }
  }
  const list=$('qlist'); list.innerHTML='';
  const rows = BANK.filter(q=>{
    if(qOcc && q.oc!==qOcc) return false;
    if(qFavOnly && !FAVS.has(q.t)) return false;
    if(qCat!=='الكل' && (q.c||'عام')!==qCat) return false;
    if(qTerm){ const nt=normAr(qTerm); if(!nt) {} else if(normAr(q.t).indexOf(nt)===-1 && normAr(q.a||q.s||'').indexOf(nt)===-1) return false; }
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
  if(!isQ && AYAH_REF.test(S.attrib||'')){ S.attrib=it ? (it.a||it.s||'') : ''; changed=true; }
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
  // a verified author wins over the category label on the card and in the caption
  const known = findBankItem(t);
  if(known && known.a) src = known.a;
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
  // the day's quote is credited: only items with a verified author are eligible.
  // category-labelled items stay in the bank for the user to pick, never as the day's quote.
  const pool = BANK.filter(x=>x && x.a && String(x.a).trim());
  const src = pool.length ? pool : BANK;
  if(!src.length) return null;
  const d=new Date(); const seed=d.getFullYear()*372+d.getMonth()*31+d.getDate();
  return src[seed % src.length];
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
    b.onclick=()=>{ S.text=q.t; S.kind=q.k||'quote'; S.attrib=q.a||q.s||''; pushHistory(); activeTab='design'; syncUI(); render(); toast('اتحط في المحرر'); };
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
    apply.onclick=()=>{ S.text=it.t; S.kind=it.k||'quote'; S.attrib=it.a||it.s||''; if(it.tpl) S.tpl=it.tpl;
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
    S.text=q.t; S.kind=q.k||'quote'; S.attrib=q.a||q.s||'';
    const cap = buildCaption();
    S.text=keepText; S.kind=keepKind; S.attrib=keepAttr;
    CAL.push({t:q.t, k:q.k||'quote', s:q.a||q.s||'', tpl:S.tpl, date:d.toISOString().slice(0,10), cap});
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
    const type=exportType(), q=(type==='image/png'?undefined:Number(S.qual||0.92));
    const blob=await new Promise(res=>c.toBlob(res,type,q));
    c.width=0; c.height=0;
    if(!blob) continue;
    const ab=await blob.arrayBuffer();
    if(!ab || !ab.byteLength) continue;
    files.push({name:`medad-${String(i+1).padStart(2,'0')}.${exportExt()}`, data:new Uint8Array(ab)});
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
  if($('buildStamp')) $('buildStamp').textContent = (BUILD && BUILD.indexOf('__')!==0 ? 'إصدار ' + BUILD : '');
  if($('tplCount')) $('tplCount').textContent = arNum(TEMPLATES.length) + ' قالب';
  if($('presetCount')) $('presetCount').textContent = arNum(PRESETS.length) + ' بريست';
  document.querySelectorAll('#shapes .chip').forEach((b,i)=>b.setAttribute('aria-pressed', HL_SHAPES[i].id===S.hl.shape?'true':'false'));
  document.querySelectorAll('#align .chip').forEach((b,i)=>b.setAttribute('aria-pressed', ['center','right','left'][i]===S.align?'true':'false'));
  document.querySelectorAll('#scope .chip').forEach((b,i)=>b.setAttribute('aria-pressed', ['design','card'][i]===S.scope?'true':'false'));
  $('text').value=S.text;
  $('name').value=S.profile.name; $('handle').value=S.profile.handle;
  const vb=$('verified'); if(vb) vb.setAttribute('aria-pressed', S.profile.verified?'true':'false');
  document.querySelectorAll('#kinds .chip').forEach((b,i)=>b.setAttribute('aria-pressed', KINDS[i].id===S.kind?'true':'false'));
  $('attrib').value=S.attrib||'';
  if(typeof textCounter==='function') try{ textCounter(); }catch(e){}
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
  // the label and the drawn band must never disagree: one source of truth (S.hl.on), both read it
  $('hlOn').textContent = S.hl.on ? 'التظليل شغال' : 'التظليل مقفول';
  $('hlColor').value=hlColor();
  $('scale').value=S.scale; $('scaleNote').textContent=arNum(S.scale)+'٪ من الحجم';
  $('leading').value=Math.round(S.leading*100); $('leadingNote').textContent=arNum(Math.round(S.leading*100))+'٪';
  $('colCard').value=C('card')||'#0C2140';
  $('colText').value=C('text');
  $('colName').value=C('name');
  $('colAccent').value=C('accent');
  $('colBg1').value=C('bg1'); $('colBg2').value=C('bg2');
  $('sizeNote').textContent=sizeDef().ar;
  const av=$('avatarPrev');
  if(S.profile.avatar){ av.style.backgroundImage=`url(${S.profile.avatar})`; av.style.backgroundSize='cover'; av.textContent=''; }
  else { av.style.backgroundImage=`url(${(LOGO_HEAD&&LOGO_HEAD.src)||'logo-avatar-head.png'})`; av.style.backgroundSize='cover'; av.style.backgroundPosition='center'; av.style.backgroundRepeat='no-repeat'; av.textContent=''; }
  if($('nameOn')) $('nameOn').setAttribute('aria-pressed', S.showName?'true':'false');
  if($('handleOn')) $('handleOn').setAttribute('aria-pressed', S.showHandle?'true':'false');
  const mkBtn=$('avatarMark'), noBtn=$('avatarNone');
  if(mkBtn) mkBtn.setAttribute('aria-pressed', (S.showAvatar && !S.profile.avatar)?'true':'false');
  if(noBtn) noBtn.setAttribute('aria-pressed', S.showAvatar?'false':'true');
}

let activeTab='design';
function seedQuoteOfDay(){
  // a cold visitor lands on today's quote, credited where a credit is known
  if(!BANK.length) return false;
  const q=quoteOfDay(); if(!q) return false;
  const known=findBankItem(q.t);
  S.text=q.t; S.lines=[];
  S.attrib=(known&&known.a)||q.a||q.s||'';
  const k=kindForItem({t:q.t,c:q.c}); if(k) S.kind=k;
  if(S.kind!=='store') S.info={type:'none',a:'',b:''};
  return true;
}
function init(){
  let cold=true; try{ cold = !localStorage.getItem('medad.state'); }catch(e){}
  loadLocal();
  try{ if(localStorage.getItem('medad.simple')==='1') document.body.classList.add('simple'); }catch(e){}
  fetch('fonts.json').then(r=>r.json()).then(m=>{ FONT_MANIFEST=m; const need = [loadFont(S.font),loadFont('cairo')];
    if(S.kind==='ayah' || S.font==='hafs') need.push(loadFont('hafs'));
    return Promise.all(need); }).then(()=>{ if(BANK.length) normaliseState(); if(cold) seedQuoteOfDay(); render(); }).catch(()=>{ render(); });

  document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{ activeTab=b.dataset.tab; syncUI(); if(activeTab==='library') refreshLib(); });

  let saveT=null;
  const queueSave=()=>{ clearTimeout(saveT); saveT=setTimeout(()=>{
    if(S.kind==='ayah' && !isQuranText(S.text)){ S.kind='quote'; }
    if(S.kind!=='ayah' && AYAH_REF.test(S.attrib||'') && !isQuranText(S.text)) S.attrib='';
    if(S.kind!=='store' && S.info && S.info.type!=='none') S.info={type:'none',a:'',b:''};
    saveLocal();
  },450); };
  const textCounter=()=>{
    const el=$('textCount'), ta=$('text'); if(!el||!ta) return;
    const n=ta.value.length, lim=+ta.getAttribute('maxlength')||1200;
    if(n<300){ el.textContent='كل سطر بتحكم لوحده'; el.classList.remove('lim'); return; }
    el.textContent = n>=lim ? ('الحد الأقصى '+arNum(lim)+' حرف — الباقي مش هيتكتب') : (arNum(n)+' / '+arNum(lim)+' حرف');
    el.classList.toggle('lim', n>=lim);
  };
  $('text').addEventListener('input', e=>{ S.text=e.target.value; S.lines=[]; textCounter(); schedule(); buildLines(); queueSave(); });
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
  if($('verified')) $('verified').onclick=()=>toast('علامة التوثيق مش خيار — دي علامة الجمل ستور بس');
  $('hlOn').onclick=()=>{ S.hl.on=!S.hl.on; pushHistory(); syncUI(); render(); };
  $('hlColor').oninput=e=>{ S.hl.color=e.target.value; schedule(); saveLocal(); };
  $('scale').oninput=e=>{ S.scale=+e.target.value; $('scaleNote').textContent=arNum(S.scale)+'٪ من الحجم'; schedule(); };
  $('leading').oninput=e=>{ S.leading=+e.target.value/100; $('leadingNote').textContent=arNum(e.target.value)+'٪'; schedule(); };
  $('colCard').oninput=e=>{ S.col.card=e.target.value; schedule(); };
  $('colText').oninput=e=>{ S.col.text=e.target.value; schedule(); };
  $('colName').oninput=e=>{ S.col.name=e.target.value; schedule(); };
  $('colAccent').oninput=e=>{ S.col.accent=e.target.value; schedule(); };
  $('colBg1').oninput=e=>{ S.col.bg1=e.target.value; schedule(); };
  $('colBg2').oninput=e=>{ S.col.bg2=e.target.value; schedule(); };

  if($('avatarMark')) $('avatarMark').onclick=()=>{
    S.profile.avatar=''; S.showAvatar=true; currentImg=null; pushHistory(); syncUI(); render(); toast('علامة مِداد');
  };
  if($('avatarNone')) $('avatarNone').onclick=()=>{
    S.showAvatar=false; pushHistory(); syncUI(); render(); toast('اتشالت الصورة');
  };
  if($('nameOn')) $('nameOn').onclick=()=>{ S.showName=!S.showName; pushHistory(); syncUI(); render(); };
  if($('handleOn')) $('handleOn').onclick=()=>{ S.showHandle=!S.showHandle; pushHistory(); syncUI(); render(); };
  $('avatarFile').onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    const img=new Image();
    const fr=new FileReader();
    fr.onload=()=>{ img.onload=()=>{
      const c=document.createElement('canvas'); const s=Math.min(img.width,img.height);
      c.width=c.height=360;
      const cx=c.getContext('2d');
      cx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,360,360);
      S.profile.avatar=c.toDataURL('image/jpeg',0.9); S.showAvatar=true;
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
  const syncExp=()=>{
    if($('fmt')) $('fmt').value=S.fmt||'png';
    if($('qual')) $('qual').value=String(S.qual||0.95);
    if($('half')) $('half').setAttribute('aria-pressed', S.half?'true':'false');
  };
  const fitDock=()=>{ const d=document.querySelector('.dock'); if(d){ document.body.style.paddingBottom=(d.offsetHeight+20)+'px';
    document.documentElement.style.setProperty('--dockh', d.offsetHeight+'px'); } };
  fitDock(); setTimeout(fitDock,400); addEventListener('resize',fitDock);
  if($('fmt')) $('fmt').onchange=e=>{ S.fmt=e.target.value; saveLocal(); syncExp(); toast(e.target.options[e.target.selectedIndex].text); };
  if($('qual')) $('qual').onchange=e=>{ S.qual=Number(e.target.value); saveLocal(); syncExp(); };
  if($('half')) $('half').onclick=()=>{ S.half=!S.half; saveLocal(); syncExp(); };
  syncExp(); window.__syncExp=syncExp;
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
