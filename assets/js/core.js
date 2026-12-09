'use strict';
/* RAHKAR 1.0.0 — shared state, browser storage, dates and core helpers. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const APP_KEY='rahkar_local_state_v1', DB_NAME='RahkarLocalDB', DB_STORE='appState';
const todayISO=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const newId=()=>('r'+Date.now().toString(36)+Math.random().toString(36).slice(2,8));
const clone=o=>JSON.parse(JSON.stringify(o));
const defaults=()=>({schema:1,createdAt:new Date().toISOString(),settings:{theme:'light',accent:'#2878ff',notifications:false,workStart:'08:00',workEnd:'17:00',weekStart:6},tasks:[],projects:[],goals:[],habits:[],notes:[],transactions:[],purchases:[],events:[],checklists:[],timeEntries:[],timer:{mode:'pomodoro',remaining:1500,duration:1500,endsAt:null},stopwatch:{elapsed:0},searchHistory:[]});
let state=defaults(),activeView='dashboard',db=null,storageMode='memory',toastTimer=null,saveChain=Promise.resolve(),selectedJ={y:1405,m:1,d:1},calCursor={y:1405,m:1},calMode='month',timerTick=null,stopwatchTick=null,swStartedAt=0,timerEndAt=0;
const pages={dashboard:'داشبورد',tasks:'مدیریت وظایف',calendar:'تقویم شمسی',projects:'مدیریت پروژه‌ها',goals:'اهداف و عادت‌ها',notes:'یادداشت‌ها',finance:'مدیریت مالی',tools:'مرکز ابزارها',analytics:'آمار و گزارش‌ها',settings:'تنظیمات',about:'درباره راهکار',search:'نتایج جست‌وجو'};
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function iconSVG(name){
  const paths={
    '✓':'<path d="m5 12 4 4L19 6"/>',
    '◷':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    '↗':'<path d="M7 17 17 7M8 7h9v9"/>',
    '↘':'<path d="M7 7 17 17M8 17h9V8"/>',
    '◈':'<path d="m12 3 9 9-9 9-9-9z"/><path d="m12 8 4 4-4 4-4-4z"/>',
    '◎':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    '◌':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/>',
    '☀':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    '▦':'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4m8-4v4M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"/>',
    '▣':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>',
    '▤':'<path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M8 12h8M8 16h8"/>',
    '⌕':'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    '⏱':'<circle cx="12" cy="13" r="8"/><path d="M12 13V8m-3-6h6m-3 0v3m6 1 2-2"/>',
    '☑':'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="m7 10 2 2 4-4M7 16h10"/>',
    '⌛':'<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10m10-20c0 5-5 6-5 10s5 5 5 10"/>',
    '◫':'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    '▥':'<path d="M4 20V4m0 16h17"/><rect x="7" y="11" width="3" height="6" rx=".5"/><rect x="13" y="7" width="3" height="10" rx=".5"/><rect x="19" y="3" width="2" height="14" rx=".5"/>',
    '✦':'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
    'cart':'<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.5 11h11l2-8H6"/>'
  };
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name]||paths['✦']}</svg>`;
}
function faNum(v){return String(v).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d])}
function latinNum(v){return String(v??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
const jFmt=new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
function gregParts(date){const p=jFmt.formatToParts(date);return {y:+p.find(x=>x.type==='year').value,m:+p.find(x=>x.type==='month').value,d:+p.find(x=>x.type==='day').value}}
function jToDate(y,m,d){if(!Number.isInteger(y)||!Number.isInteger(m)||!Number.isInteger(d)||m<1||m>12||d<1||d>31)throw Error('تاریخ شمسی معتبر نیست');const monthOffset=m<=6?(m-1)*31:186+(m-7)*30;const base=Date.UTC(y+621,2,20)+((monthOffset+d-1)*86400000);for(let k=-2;k<=2;k++){const dt=new Date(base+k*86400000),p=gregParts(dt);if(p.y===y&&p.m===m&&p.d===d)return new Date(Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate()))}throw Error('روز واردشده در این ماه وجود ندارد')}
function dateToJ(date){return gregParts(date)}
function isoDate(date){return `${date.getUTCFullYear()}-${String(date.getUTCMonth()+1).padStart(2,'0')}-${String(date.getUTCDate()).padStart(2,'0')}`}
function isoToDate(iso){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(iso)))return null;const [y,m,d]=iso.split('-').map(Number);const dt=new Date(Date.UTC(y,m-1,d));return Number.isNaN(dt.getTime())?null:dt}
function isoToJ(iso){const dt=isoToDate(iso);return dt?dateToJ(dt):null}
function toJText(iso,withYear=true){const p=isoToJ(iso);return p?`${faNum(p.d)} ${['','فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'][p.m]}${withYear?' '+faNum(p.y):''}`:'—'}
function jTextInput(iso){const p=isoToJ(iso);return p?`${p.y}/${String(p.m).padStart(2,'0')}/${String(p.d).padStart(2,'0')}`:''}
function parseJInput(value){const s=latinNum(value).trim().replace(/[.-]/g,'/');const m=s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);if(!m)throw Error('تاریخ را به‌شکل ۱۴۰۵/۰۹/۰۳ وارد کن');return isoDate(jToDate(+m[1],+m[2],+m[3]))}
function jMonthName(m){return ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'][m-1]}
function daysInJMonth(y,m){let n=0;for(let d=1;d<=31;d++){try{jToDate(y,m,d);n++}catch{break}}return n}
function todayJ(){return isoToJ(todayISO())}
function addDaysISO(iso,amount){const d=isoToDate(iso);d.setUTCDate(d.getUTCDate()+amount);return isoDate(d)}
function fmtMoney(n){return faNum(Math.round(Number(n)||0).toLocaleString('en-US'))+' تومان'}
function parseMoney(v){const n=Number(latinNum(v).replace(/[٬,\s]/g,''));if(!Number.isFinite(n)||n<0)throw Error('مبلغ معتبر وارد کن');return Math.round(n)}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function openDB(){return new Promise((resolve,reject)=>{if(!('indexedDB'in window))return reject(Error('IndexedDB unavailable'));const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(DB_STORE))req.result.createObjectStore(DB_STORE)};req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error||Error('DB open failed'))})}
function idbGet(){return new Promise((resolve,reject)=>{try{const tx=db.transaction(DB_STORE,'readonly'),r=tx.objectStore(DB_STORE).get('state');r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)}catch(e){reject(e)}})}
function idbPut(value){return new Promise((resolve,reject)=>{try{const tx=db.transaction(DB_STORE,'readwrite');tx.objectStore(DB_STORE).put(value,'state');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||Error('write failed'));tx.onabort=()=>reject(tx.error||Error('write aborted'))}catch(e){reject(e)}})}
function validateState(s){if(!s||typeof s!=='object'||s.schema!==1)throw Error('ساختار فایل پشتیبان معتبر نیست یا با این نسخه سازگار نیست');const keys=['tasks','projects','goals','habits','notes','transactions','purchases','events','checklists','timeEntries'];for(const k of keys){if(!Array.isArray(s[k]))throw Error(`بخش ${k} در فایل پشتیبان معتبر نیست`);const ids=new Set();for(const item of s[k]){if(!item||typeof item!=='object'||typeof item.id!=='string'||!item.id)throw Error(`رکورد نامعتبر در بخش ${k}`);if(ids.has(item.id))throw Error(`شناسه تکراری در بخش ${k}`);ids.add(item.id)}}if(s.settings!==undefined&&(!s.settings||typeof s.settings!=='object'||Array.isArray(s.settings)))throw Error('تنظیمات فایل پشتیبان معتبر نیست');for(const c of s.checklists)if(!Array.isArray(c.items))throw Error('ساختار چک‌لیست معتبر نیست');return true}
function normalizeState(s){const d=defaults();const out={...d,...s,settings:{...d.settings,...(s.settings||{})},timer:{...d.timer,...(s.timer||{})},stopwatch:{...d.stopwatch,...(s.stopwatch||{})}};for(const k of ['tasks','projects','goals','habits','notes','transactions','purchases','events','checklists','timeEntries'])if(!Array.isArray(out[k]))out[k]=[];return out}
async function loadState(){try{await openDB();const v=await idbGet();if(v){validateState(v);state=normalizeState(v);storageMode='indexeddb';return}}catch(e){console.warn('IndexedDB unavailable:',e)}try{const raw=localStorage.getItem(APP_KEY);if(raw){const v=JSON.parse(raw);validateState(v);state=normalizeState(v)}storageMode='local'}catch(e){console.warn('localStorage unavailable:',e);storageMode='memory'} }
function persist(){const snapshot=clone(state);let localOK=false;try{localStorage.setItem(APP_KEY,JSON.stringify(snapshot));localOK=true}catch(e){console.warn('localStorage write:',e)}saveChain=saveChain.then(async()=>{try{if(!db)await openDB();await idbPut(snapshot);storageMode='indexeddb'}catch(e){storageMode=localOK?'local':'memory';console.warn('IndexedDB write:',e)}updateStorageBadge()}).catch(e=>console.warn(e));if(!localOK&&storageMode==='memory')toast('هشدار: فضای ذخیره‌سازی مرورگر در دسترس نیست؛ از اطلاعاتت پشتیبان بگیر.');updateStorageBadge();return saveChain}
function updateStorageBadge(){const label=$('#storageLabel'),dot=$('#storageDot');if(!label)return;label.textContent=storageMode==='indexeddb'?'ذخیره‌سازی پایدار فعال':storageMode==='local'?'ذخیره‌سازی محلی فعال':'ذخیره‌سازی موقت؛ پشتیبان بگیر';dot.style.background=storageMode==='memory'?'var(--warn)':'var(--good)'}
function applySettings(){document.body.classList.toggle('light',state.settings.theme==='light');document.documentElement.style.setProperty('--primary',state.settings.accent||'#398bff');const theme=$('meta[name="theme-color"]');if(theme)theme.content=state.settings.theme==='light'?'#f5f7fc':'#0b1428'}
function setView(v){if(!pages[v])return;activeView=v;$$('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===v));$('#pageTitle').textContent=pages[v];render();window.scrollTo({top:0,behavior:'smooth'})}
function taskStatusLabel(s){return s==='done'?'انجام‌شده':s==='doing'?'در حال انجام':s==='archived'?'بایگانی':'انجام‌نشده'}
function priorityLabel(p){return p==='high'?'زیاد':p==='low'?'کم':'متوسط'}
function taskDueBadge(t){if(!t.due||t.status==='done')return '';if(t.due<todayISO())return '<span class="badge bad">عقب‌افتاده</span>';if(t.due===todayISO())return '<span class="badge warn">امروز</span>';return `<span class="badge gray">${escapeHTML(toJText(t.due,false))}</span>`}
function taskRow(t,compact=false){const p=t.priority==='high'?'bad':t.priority==='medium'?'warn':'gray';const project=state.projects.find(x=>x.id===t.projectId);return `<div class="item"><input type="checkbox" class="check" data-action="toggle-task" data-id="${escapeHTML(t.id)}" ${t.status==='done'?'checked':''} aria-label="تکمیل وظیفه"><div class="item-main"><div class="item-title" style="${t.status==='done'?'text-decoration:line-through;color:var(--muted)':''}">${escapeHTML(t.title)}</div><div class="item-meta"><span class="badge ${p}">${priorityLabel(t.priority)}</span>${project?`<span>${iconSVG('▣')} ${escapeHTML(project.title)}</span>`:''}${t.due?`<span>${iconSVG('◷')} ${escapeHTML(toJText(t.due,false))}</span>`:''}${t.category?`<span>${escapeHTML(t.category)}</span>`:''}</div></div><div class="item-actions">${!compact?`<button class="icon-btn" data-action="edit-task" data-id="${escapeHTML(t.id)}" title="ویرایش">✎</button>`:''}<button class="icon-btn" data-action="task-menu" data-id="${escapeHTML(t.id)}" title="بیشتر">⋯</button></div>${taskDueBadge(t)}</div>`}
