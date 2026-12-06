/* Borracharia Silva Campos — Fiado Digital (PWA) */
'use strict';

/* ---------- Ícones (SVG, traço único) ---------- */
const I = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><path d="M17 4a4 4 0 010 8M22 21c0-3-2-5-4-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
  box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  wheel:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="2.4"/><path d="M12 9.6V4.4M14.3 11.2l4.9-1.6M13.4 14l3 4.1M10.6 14l-3 4.1M9.7 11.2L4.8 9.6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  pix:'<path d="M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4z"/><path d="M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
  cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.1M18 14.5v.1"/>',
  chev:'<path d="M15 5l-7 7 7 7"/>',
  chevR:'<path d="M9 5l7 7-7 7"/>',
  chevD:'<path d="M5 9l7 7 7-7"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10.7 10.7 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.2M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.8 9.8 0 005.4-1.6"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  logout:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
  mic:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3.5"/>'
};
const WA = '<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm-3.4 5.3c-.3-.6-.5-.6-.8-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.8 5.9 5.2 2.9 1.1 3.5.9 4.1.8.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.2-.7-.4-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2.1-.4 0-.6l-1.1-2.5z"/>';
const icon = (n, c='') => n === 'wa' ? `<svg class="icon waf ${c}" viewBox="0 0 24 24" aria-hidden="true">${WA}</svg>` : `<svg class="icon ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------- Utilitários ---------- */
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = v => (v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const brl0 = v => (v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:0,maximumFractionDigits:0});
const pad = n => String(n).padStart(2,'0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const addDays = (s, n) => { const d = new Date(s+'T12:00:00'); d.setDate(d.getDate()+n); return iso(d); };
const fdate = s => s ? s.split('-').reverse().join('/') : '';
const dm = s => fdate(s).slice(0,5);
const diffDays = (a, b) => Math.round((new Date(a+'T12:00:00') - new Date(b+'T12:00:00')) / 864e5);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random()*16|0; return (c==='x'?r:(r&3|8)).toString(16); }));
const plural = (n, um, varios) => n === 1 ? um : varios;
const ini = n => { const p = String(n || '?').trim().split(/\s+/).filter(Boolean); return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length-1][0] : '')).toUpperCase(); };
const PAY = {pix:['Pix','pix'], cartao:['Cartão','card'], dinheiro:['Dinheiro','cash']};
const PAY_TXT = {pix:'no Pix', cartao:'no cartão', dinheiro:'em dinheiro'};
const MONTHS = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MONTHS_FULL = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const WEEK = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
const reduceMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const shown = x => x && x.getBoundingClientRect().width > 0 && getComputedStyle(x).visibility !== 'hidden';

/* aparelho fraco, sem desfoque ou pedindo menos transparência: vidro vira cartão sólido.
   Dá pra forçar abrindo o link com ?lite=1 (ou ?lite=0 pra voltar ao normal). */
const LITE = (() => {
  try { const q = new URLSearchParams(location.search).get('lite'); if (q === '1' || q === '0') localStorage.setItem('bsc_lite', q);
        const o = localStorage.getItem('bsc_lite'); if (o === '1' || o === '0') return o === '1'; } catch(e){}
  const blur = window.CSS?.supports?.('backdrop-filter', 'blur(1px)') || window.CSS?.supports?.('-webkit-backdrop-filter', 'blur(1px)');
  const mem = navigator.deviceMemory, cpu = navigator.hardwareConcurrency;
  return !blur || matchMedia('(prefers-reduced-transparency: reduce)').matches || (mem && mem <= 2) || (cpu && cpu <= 2);
})();
document.body.classList.toggle('lite', !!LITE);

/* ---------- Dados: Supabase (nuvem) + cópia local pra funcionar offline ---------- */
const SUPABASE_URL = 'https://dfhobwfwxkdgnhmyirmh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_olV5hCgvJymu0z61wXGVvw_L02TCtpO';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const SEED_PRODUCTS = [
  ['Remendo de pneu (carro)','Serviços',25],['Remendo de pneu (moto)','Serviços',20],['Troca de pneu (carro)','Serviços',40],
  ['Troca de pneu (moto)','Serviços',30],['Calibragem','Serviços',5],['Balanceamento','Serviços',35],['Alinhamento','Serviços',80],
  ['Pneu aro 13','Pneus',320],['Pneu aro 14','Pneus',380],['Pneu aro 15','Pneus',450],['Pneu de moto 17','Pneus',280],
  ['Câmara de ar','Peças',35],['Válvula','Peças',8],['Óleo de motor carro 1L','Óleos',38],['Óleo de motor moto 1L','Óleos',32],
  ['Pastilha de freio carro','Freios',90],['Pastilha de freio moto','Freios',45],['Lâmpada','Elétrica',18],
  ['Cabo de freio','Peças',22],['Kit transmissão moto','Peças',160]
].map(([name,category,price]) => ({id:uid(),name,category,price,stock:null,min:0}));

const KEY = 'bsc_fiado_v2';
let db = {clients:[], products:[], sales:[], settings:{goal:5000}, trash:{products:[], clients:[]}, pending:false, uid:null};
const snap = {clients:{}, products:{}, sales:{}, goal:null};
const M = {
  clients:{ to:c => ({id:c.id,name:c.name,phone:c.phone||null,neighborhood:c.neighborhood||null,vehicle:c.vehicle||null,plate:c.plate||null}),
            from:r => ({id:r.id,name:r.name,phone:r.phone||'',neighborhood:r.neighborhood||'',vehicle:r.vehicle||'',plate:r.plate||''}) },
  products:{ to:p => ({id:p.id,name:p.name,category:p.category,price:p.price,stock:p.stock,min_stock:p.min||0}),
             from:r => ({id:r.id,name:r.name,category:r.category,price:+r.price,stock:r.stock,min:r.min_stock||0}) },
  sales:{ to:s => ({id:s.id,client_id:s.clientId,sale_date:s.date,due_date:s.due,total:s.total,paid:s.paid,paid_at:s.paidAt||null,pay_method:s.payMethod||null,items:s.items}),
          from:r => ({id:r.id,clientId:r.client_id,date:r.sale_date,due:r.due_date,total:+r.total,paid:r.paid,paidAt:r.paid_at,payMethod:r.pay_method||null,items:r.items}) }
};
function cache(){ try { localStorage.setItem(KEY, JSON.stringify(db)); } catch(e){} }
function readCache(){ try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
// linha de cima do cabeçalho: saudação, ou o estado da nuvem quando importa
let net = 'ok', netT = null, netFailed = false;
function setStatus(k){
  const prev = net; net = k; clearTimeout(netT);
  const put = t => document.querySelectorAll('.syncs').forEach(el => { el.textContent = t; el.classList.toggle('off', k === 'off'); });
  if (k === 'loading') put('Atualizando…');
  else if (k === 'syncing') put('Salvando…');
  else if (k === 'off') put('Sem internet, salva depois');
  else if (prev === 'syncing'){ put('Salvo na nuvem'); netT = setTimeout(() => put(greet()), 2600); }
  else put(greet());
  document.querySelectorAll('#root .logo').forEach(l => l.classList.toggle('busy', k === 'syncing' || k === 'loading'));
}

let saveTimer = null, syncing = false, again = false;
let editVer = 0;
function save(){ editVer++; db.pending = true; cache(); clearTimeout(saveTimer); saveTimer = setTimeout(sync, 300); }
async function sync(){
  if (!db.uid) return;
  if (syncing){ again = true; return; }
  syncing = true; setStatus('syncing');
  try {
    for (const t of ['clients','products','sales']){
      const rows = db[t].map(M[t].to).filter(r => snap[t][r.id] !== JSON.stringify(r));
      if (rows.length){ const {error} = await sb.from(t).upsert(rows); if (error) throw error; rows.forEach(r => snap[t][r.id] = JSON.stringify(r)); }
    }
    if (db.trash.products.length){ const {error} = await sb.from('products').delete().in('id', db.trash.products); if (error) throw error; db.trash.products = []; }
    // apagar o cliente no banco apaga junto os serviços dele
    if (db.trash.clients?.length){ const {error} = await sb.from('clients').delete().in('id', db.trash.clients); if (error) throw error; db.trash.clients = []; }
    const g = JSON.stringify(db.settings.goal);
    if (snap.goal !== g){ const {error} = await sb.from('settings').upsert({owner:db.uid, goal:db.settings.goal}); if (error) throw error; snap.goal = g; }
    db.pending = false; cache(); setStatus('ok');
  } catch(e){ console.warn('sync', e); setStatus('off'); }
  syncing = false;
  if (again){ again = false; sync(); }
}
async function fetchRemote(){
  const r = await Promise.all([
    sb.from('clients').select('*'), sb.from('products').select('*').order('name'),
    sb.from('sales').select('*'), sb.from('settings').select('goal').maybeSingle()]);
  const err = r.find(x => x.error); if (err) throw err.error;
  return r;
}
async function loadRemote(){ applyRemote(await fetchRemote()); }
function applyRemote([c,p,s,g]){
  db.clients = c.data.map(M.clients.from); db.products = p.data.map(M.products.from); db.sales = s.data.map(M.sales.from);
  db.settings.goal = g.data ? +g.data.goal : 5000;
  for (const t of ['clients','products','sales']){ snap[t] = {}; db[t].forEach(x => { const r = M[t].to(x); snap[t][r.id] = JSON.stringify(r); }); }
  snap.goal = g.data ? JSON.stringify(db.settings.goal) : null;
  if (!db.products.length && !db.clients.length){ db.products = SEED_PRODUCTS; save(); }
  db.trash = {products:[], clients:[]}; cache();
}
window.addEventListener('online', () => { if (db.pending) sync(); });

/* ---------- Regras de negócio ---------- */
const clientOf = id => db.clients.find(c => c.id === id);
const status = s => s.paid ? 'paid' : s.due < today() ? 'late' : s.due === today() ? 'today' : 'future';
const unpaid = () => db.sales.filter(s => !s.paid).sort((a,b) => a.due.localeCompare(b.due));
const sum = a => a.reduce((t,s) => t + s.total, 0);
const debtOf = id => sum(db.sales.filter(s => s.clientId === id && !s.paid));
const monthKey = d => d.slice(0,7);
// grava um serviço no caderno (usado pela tela de Novo serviço e pela Ana) e baixa o estoque
function commitSale(d){
  const items = d.items.map(({name, qty, price, pid}) => pid ? {name, qty, price, pid} : {name, qty, price});
  const s = {id:uid(), clientId:d.clientId, date:today(), due:d.due, items, total:items.reduce((t,i) => t + i.qty*i.price, 0),
             paid:!!d.paidNow, paidAt:d.paidNow ? today() : null, payMethod:d.paidNow ? d.payMethod : null};
  db.sales.push(s);
  items.forEach(i => { const p = i.pid && db.products.find(x => x.id === i.pid); if (p && p.stock !== null) p.stock = Math.max(0, p.stock - i.qty); });
  save();
  return s;
}

function waLink(s){
  const c = clientOf(s.clientId) || {};
  const lines = s.items.map(i => `• *${i.qty}x ${i.name}* — *${brl(i.qty*i.price)}*`).join('\n');
  const late = s.due < today();
  const msg = `Oi, ${c.name?.split(' ')[0] || ''}, tudo bem? Aqui é da Borracharia Silva Campos.\n\n` +
    `No dia *${fdate(s.date)}* você fez estes serviços com a gente:\n${lines}\n\n*Total: ${brl(s.total)}*\n\n` +
    (late ? `Combinamos o pagamento para *${fdate(s.due)}*, mas esse dia já passou. Você consegue acertar hoje?`
          : `Combinamos o pagamento para *${fdate(s.due)}*. Só pra te lembrar, tá?`) +
    `\n\nQualquer coisa é só me chamar. Obrigado!`;
  let ph = (c.phone || '').replace(/\D/g,'');
  if (ph && ph.length <= 11) ph = '55' + ph;
  return `https://wa.me/${ph}?text=${encodeURIComponent(msg)}`;
}

/* ---------- Fundo: o pneu iluminado muda de lugar em cada tela e rola até lá ---------- */
// [x, y, tamanho, brilho]: x relativo à largura do conteúdo, y à altura da tela, tamanho relativo à largura
const SCENE = {login:[.87,.25,1.44,1], home:[.95,.22,1.33,.95], receivable:[1.03,.6,1.44,.8], newsale:[-.08,.18,1.1,.75], clients:[1.1,.56,1.38,.8], stock:[-.1,.97,1.38,.8]};
const sc = {x:null, rot:0, name:'home'};
function scene(name, instant){
  const t = $('#scene .tire'); if (!t) return;
  sc.name = name;
  const [fx, fy, fs, k] = SCENE[name] || SCENE.home;
  const W = innerWidth, H = innerHeight, desk = W >= 1024;
  const box = name === 'login' ? $('#root .login') : desk ? $('#main') : $('#app');
  const r = box ? box.getBoundingClientRect() : {left:0, right:W};
  const L = Math.max(0, r.left), cw = Math.max(Math.min(r.right, W) - L, 280);
  const S = fs * Math.min(cw, desk ? 560 : 520), x = L + fx * cw, y = fy * H;
  if (sc.x !== null && !instant && !reduceMotion()) sc.rot += (x - sc.x) / (S / 2) * 57.2958;   // anda = gira
  sc.x = x;
  if (instant) t.style.transition = 'none';
  t.style.transform = `translate(${(x - 360).toFixed(1)}px,${(y - 360).toFixed(1)}px) rotate(${sc.rot.toFixed(1)}deg) scale(${(S / 480).toFixed(4)})`;
  t.style.setProperty('--k', k);
  if (instant){ void t.getBoundingClientRect(); t.style.transition = ''; }
}
let rsT = null;
addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => scene(sc.name, true), 120); });

/* ---------- Abertura: roda no centro → voa pro canto → encaixa → onda revela o sistema ---------- */
function bez(x1, y1, x2, y2){
  const cx = 3*x1, bx = 3*(x2-x1) - cx, ax = 1 - cx - bx, cy = 3*y1, by = 3*(y2-y1) - cy, ay = 1 - cy - by;
  const X = t => ((ax*t + bx)*t + cx)*t, Y = t => ((ay*t + by)*t + cy)*t, dX = t => (3*ax*t + 2*bx)*t + cx;
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++){ const e = X(t) - x, d = dX(t); if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break; t -= e / d; }
    if (t < 0 || t > 1 || Math.abs(X(t) - x) > 1e-4){ let lo = 0, hi = 1; t = x; for (let i = 0; i < 40; i++){ X(t) < x ? lo = t : hi = t; t = (lo + hi) / 2; } }
    return Y(t);
  };
}
const EASE_FLY = bez(.6, 0, .35, 1), EASE_WAVE = bez(.42, .04, .18, 1), EASE_BACK = bez(.55, 0, .8, .2);
let T0 = performance.now(), MIN_SPLASH = 850, introBusy = false, dataVer = 0, shownVer = -1;
const splashMarkup = () => `<div class="sp-tire" aria-hidden="true"><svg viewBox="0 0 150 150"><use href="#tHalo"/><use href="#tBody"/></svg></div><div class="sp-logo">${icon('wheel')}</div><div class="sp-foot"><div class="sp-name">Silva Campos</div><div class="sp-sub">Borracharia em Itapetininga</div><div class="sp-bar"><i></i></div></div>`;
const ringShadow = (s=1) => `inset 0 0 0 ${(3/s).toFixed(2)}px #0B0B0C, 0 0 0 ${(2/s).toFixed(2)}px #E5262D, 0 ${(6/s).toFixed(1)}px ${(22/s).toFixed(1)}px ${(-4/s).toFixed(1)}px rgba(229,38,45,.55)`;

function hideSplash(){
  const el = $('#splash'); if (!el || el.dataset.gone) return;
  el.dataset.gone = 1; introBusy = true;
  const wait = reduceMotion() ? 0 : Math.max(0, MIN_SPLASH - (performance.now() - T0));
  setTimeout(() => { try { intro(el); } catch(e){ console.warn('abertura', e); fadeSplash(el); } }, wait);
  setTimeout(() => { if (el.isConnected){ el.remove(); endIntro(); } }, wait + 5000);
}
{ const first = $('#splash'); setTimeout(() => { if (first && $('#splash') === first) hideSplash(); }, 6000); }
function fadeSplash(el){ el.classList.add('out'); setTimeout(() => { if (el.isConnected){ el.remove(); endIntro(); } }, 600); }
function endIntro(){
  introBusy = false; document.body.classList.remove('intro');
  if ($('#main') && shownVer !== dataVer) render('quiet');
  setTimeout(alarmCheck, 700);
}
// depois do login: a roda do cartão vai pro meio da tela e fica girando enquanto carrega
function showSplash(from){
  if ($('#splash')) return;
  const el = document.createElement('div'); el.id = 'splash'; el.className = 'again';
  el.setAttribute('role', 'status'); el.setAttribute('aria-label', 'Entrando');
  el.innerHTML = splashMarkup(); document.body.append(el);
  T0 = performance.now(); MIN_SPLASH = 900;
  const lg = el.querySelector('.sp-logo');
  if (from && lg.animate && !reduceMotion()){
    lg.style.animation = 'none';
    const a = from.getBoundingClientRect(), b = lg.getBoundingClientRect();
    lg.animate([{translate:`${a.left + a.width/2 - b.left - b.width/2}px ${a.top + a.height/2 - b.top - b.height/2}px`, scale:String(a.width / b.width)},
                {translate:'0px 0px', scale:'1'}], {duration:650, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'});
    from.style.visibility = 'hidden';
  }
  setTimeout(() => { if ($('#splash') === el) hideSplash(); }, 8000);
}
function intro(el){
  const target = [...document.querySelectorAll('#root .logo')].find(shown);
  const logo = el.querySelector('.sp-logo'), wheel = logo && logo.querySelector('.icon');
  if (reduceMotion() || !target || !wheel || !logo.animate || !window.CSS?.supports?.('translate', '1px 1px')) return fadeSplash(el);
  document.body.classList.add('intro');
  // monta o sistema por baixo da cortina agora (ela ainda tapa tudo), pra roda voar sem engasgar
  if ($('#main')) render();
  logo.getAnimations().forEach(x => x.cancel()); logo.style.animation = 'none';
  const a = logo.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dx = b.left + b.width/2 - (a.left + a.width/2), dy = b.top + b.height/2 - (a.top + a.height/2), s = b.width / a.width;
  const FLY = Math.round(Math.min(950, Math.max(640, Math.hypot(dx, dy) * 1.35))), LAND = Math.round(FLY * .95);
  const cx = b.left + b.width/2, cy = b.top + b.height/2, r0 = b.width/2 + 4, W = innerWidth, H = innerHeight;
  const R = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 170;
  const D = Math.round(Math.min(1500, Math.max(980, R * .85)));
  const t0 = performance.now();
  scheduleReveal(cx, cy, r0, R, D, LAND);
  // 1. o pneu grande, o nome e a barrinha saem
  el.classList.remove('again');
  const tire = el.querySelector('.sp-tire');
  if (tire) tire.animate([{opacity:1, scale:'1'}, {opacity:0, scale:'1.14'}], {duration:520, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards'});
  el.querySelectorAll('.sp-name,.sp-sub,.sp-bar').forEach((n, i) => n.animate([{opacity:1, transform:'none'}, {opacity:0, transform:'translateY(12px)'}], {duration:260, delay:i*45, easing:'cubic-bezier(.4,0,1,1)', fill:'forwards'}));
  // 2. a roda vai perdendo velocidade e para em pé, do jeito que fica no canto
  let cur = 0; const mt = getComputedStyle(wheel).transform.match(/matrix\(([^)]+)\)/);
  if (mt){ const [ma, mb] = mt[1].split(',').map(parseFloat); cur = (Math.atan2(mb, ma) * 180 / Math.PI + 360) % 360; }
  wheel.style.animation = 'none';
  wheel.animate([{transform:`rotate(${cur}deg)`}, {transform:`rotate(${Math.ceil((cur + 600) / 360) * 360}deg)`}], {duration:LAND, easing:'cubic-bezier(.15,.55,.25,1)', fill:'forwards'});
  // 3. voa em arco: sobe primeiro e desliza de lado pro lugar dela
  const k = [];
  for (let i = 0; i <= 32; i++){ const u = i / 32, p = EASE_FLY(u), q = 1 - p;
    k.push({translate:`${(2*q*p*dx*.08 + p*p*dx).toFixed(2)}px ${(2*q*p*dy + p*p*dy).toFixed(2)}px`, offset:u}); }
  logo.animate(k, {duration:FLY, easing:'linear', fill:'forwards'});
  logo.animate([{scale:'1', boxShadow:'inset 0 0 0 6px #0B0B0C, 0 0 0 4px #E5262D, 0 12px 40px -8px rgba(229,38,45,.6)'}, {scale:String(s), boxShadow:ringShadow(s)}],
               {duration:FLY, easing:'cubic-bezier(.55,0,.25,1)', fill:'forwards'});
  // 4. encaixou: a onda sai dela
  setTimeout(() => { try { land(el, target, {cx, cy, r0, R, D, at:t0 + LAND}); } catch(e){ console.warn('onda', e); el.remove(); endIntro(); } }, LAND);
}
function land(el, target, w){
  el.style.setProperty('--x', w.cx + 'px'); el.style.setProperty('--y', w.cy + 'px'); el.style.setProperty('--r', w.r0 + 'px');
  el.classList.add('waving');
  [...el.children].forEach(n => n.remove());
  target.animate([{transform:'scale(1)'}, {transform:'scale(.86)', offset:.3}, {transform:'scale(1.06)', offset:.65}, {transform:'scale(1)'}], {duration:440, easing:'ease-out'});
  buzz();
  const f = now => {
    const u = Math.min(Math.max((now - w.at) / w.D, 0), 1);
    el.style.setProperty('--r', (w.r0 + (w.R - w.r0) * EASE_WAVE(u)).toFixed(1) + 'px');
    if (u < 1) requestAnimationFrame(f); else if (el.isConnected){ el.remove(); endIntro(); }
  };
  requestAnimationFrame(f);
}
// cada bloco aparece no instante em que a onda passa por ele (tempos contados a partir de agora)
function scheduleReveal(cx, cy, r0, R, D, offset){
  const units = $('#main') ? viewUnits() : [...document.querySelectorAll('#root .lg-brand > :not(.logo), #root .lg-copy > *, #root .lg-card > *')];
  units.push(...document.querySelectorAll('#root .brand > :not(.logo), header.top .hbtns > *, nav.bottom .bar > button, nav.bottom .side-search, nav.bottom .side-ana, nav.bottom .side-foot > button, #collapse'));
  const arrive = d => { const p = Math.min(Math.max((d - r0) / (R - r0), 0), 1); let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++){ const mid = (lo + hi) / 2; EASE_WAVE(mid) < p ? lo = mid : hi = mid; } return Math.round(hi * D); };
  const side = innerWidth >= 1024;
  units.forEach(u => {
    if (u.classList.contains('logo')) return;
    const r = u.getBoundingClientRect(); if (!r.width || r.top > innerHeight || r.bottom < 0) return;
    const t = offset + arrive(Math.hypot(Math.max(r.left - cx, 0, cx - r.right), Math.max(r.top - cy, 0, cy - r.bottom)));
    u.style.setProperty('--wd', t + 'ms'); u.dataset.wd = t;
    const from = u.closest('.brand') || (side && u.closest('nav.bottom')) ? 'translateX(-14px)' : 'translateY(18px) scale(.97)';
    u.animate([{opacity:0, transform:from}, {opacity:1, transform:'none'}], {duration:700, delay:t, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'});
  });
}

/* ---------- Alerta de atraso: a roda sai do canto, vem pro meio e a tela fica vermelha ---------- */
let AL = null;
const ALARM_GAP = 5 * 60 * 1000;   // abriu ou voltou pro app e faz 5 min ou mais desde o último alerta: avisa de novo
const lateSales = () => unpaid().filter(s => status(s) === 'late');
function alarmCheck(){
  if (AL || introBusy || !$('#main') || document.hidden || $('#splash') || document.querySelector('.sheet,.pal')) return;
  if (!dataVer && !netFailed) return;   // espera os dados da nuvem (ou a falta de internet)
  const late = lateSales(); if (!late.length) return;
  let last = 0; try { last = +(JSON.parse(localStorage.getItem('bsc_alarm') || '{}') || {}).at || 0; } catch(e){}
  if (Date.now() - last < ALARM_GAP) return;
  alarm(late);
}
// Vibração: o Android vibra de verdade (o Chrome só deixa depois que a pessoa tocou na tela uma vez).
// O iPhone não deixa site vibrar; no iOS 18 ou mais novo dá um toquezinho usando a chave nativa do sistema.
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const canShake = () => !navigator.userActivation || navigator.userActivation.hasBeenActive;
function iosTap(){
  try { const l = document.createElement('label'); l.ariaHidden = 'true'; l.style.display = 'none';
        const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); l.append(i); document.head.append(l); l.click(); l.remove(); } catch(e){}
}
function shake(pattern){
  if (canShake()){ try { navigator.vibrate?.(pattern); } catch(e){} }
  if (IOS){ iosTap(); for (let k = 1; k < Math.ceil(pattern.length / 2); k++) setTimeout(iosTap, k * 150); }
}
function stopShake(){ if (canShake()){ try { navigator.vibrate?.(0); } catch(e){} } }

/* ---------- Sons: gerados na hora pelo navegador, sem arquivo de áudio ----------
   Saem pelo volume de mídia do celular. Antes do primeiro toque na tela o navegador não deixa tocar nada. */
let AC = null, OUT = null;
function audio(){
  if (AC) return AC.state === 'closed' ? null : AC;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C || !canShake()) return null;
  try {
    AC = new C();
    const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 5;
    OUT = AC.createGain(); OUT.connect(comp); comp.connect(AC.destination);
  } catch(e){ AC = null; }
  return AC;
}
// toca agora; se o áudio estava dormindo, acorda e só toca se acordar rápido (pra nunca sair som atrasado)
function play(fn){
  const a = audio(); if (!a) return;
  if (a.state === 'running'){ try { fn(a, a.currentTime + 0.01); } catch(e){} return; }
  const t0 = performance.now();
  a.resume().then(() => { if (performance.now() - t0 < 350) try { fn(a, a.currentTime + 0.01); } catch(e){} }).catch(() => {});
}
function unlockAudio(){
  const a = audio(); if (!a) return;
  if (a.state !== 'running') a.resume().catch(() => {});
  try { const b = a.createBuffer(1, 1, 22050), src = a.createBufferSource(); src.buffer = b; src.connect(a.destination); src.start(0); } catch(e){}   // destrava o som no iPhone
}
['click', 'touchend', 'keydown'].forEach(ev => addEventListener(ev, unlockAudio, {once:true, capture:true, passive:true}));
function tone(a, f, t, dur, vol, type, f2){
  const o = a.createOscillator(), g = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(OUT); o.start(t); o.stop(t + dur + 0.03);
}
const bell = (a, f, t, dur, vol) => { tone(a, f, t, dur, vol, 'triangle'); tone(a, f * 2, t, dur * .55, vol * .3); tone(a, f * 3.01, t, dur * .3, vol * .1); };
function whoosh(a, t, dur, vol){
  const n = Math.ceil(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
  src.buffer = b; bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(350, t); bp.frequency.exponentialRampToValueAtTime(2200, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp); bp.connect(g); g.connect(OUT); src.start(t); src.stop(t + dur + 0.02);
}
const SND = {
  // troca de aba: um toquezinho bem baixo, um pouco mais agudo indo pra frente e mais grave voltando
  tab: dir => play((a, t) => tone(a, dir < 0 ? 640 : 780, t, .07, .03, 'triangle', dir < 0 ? 540 : 920)),
  // alerta: vento enquanto a roda voa, pancada + "plim plim plom" quando ela bate no meio, e um lembrete no meio do alerta
  fly: ms => play((a, t) => whoosh(a, t, ms / 1000, .06)),
  hit: () => play((a, t) => { tone(a, 150, t, .34, .45, 'sine', 50); bell(a, 1046.5, t, .22, .2); bell(a, 1046.5, t + .22, .22, .2); bell(a, 784, t + .44, .8, .24); }),
  mid: () => play((a, t) => { bell(a, 987.8, t, .3, .18); bell(a, 784, t + .34, .3, .18); bell(a, 987.8, t + .68, .6, .2); }),
  // a Ana salvou um serviço ou um pagamento: dois toquinhos subindo, baixinho
  ok: () => play((a, t) => { bell(a, 784, t, .16, .07); bell(a, 1046.5, t + .11, .34, .08); })
};
function waveTo(el, from, to, dur, ease, done){
  const t0 = performance.now(); let stop = false;
  const f = now => { if (stop) return; const u = Math.min((now - t0) / dur, 1);
    el.style.setProperty('--r', (from + (to - from) * ease(u)).toFixed(1) + 'px'); if (u < 1) requestAnimationFrame(f); else if (done) done(); };
  requestAnimationFrame(f);
  return {cancel(){ stop = true; }};
}
function arc(sx, sy, tx, ty, bendX, bendY){
  const k = [];
  for (let i = 0; i <= 28; i++){ const u = i / 28, p = EASE_FLY(u), q = 1 - p;
    const x = q*q*sx + 2*q*p*(sx + (tx - sx)*bendX) + p*p*tx, y = q*q*sy + 2*q*p*(sy + (ty - sy)*bendY) + p*p*ty;
    k.push({translate:`${x.toFixed(1)}px ${y.toFixed(1)}px`, offset:u}); }
  return k;
}
function alarm(late){
  try { localStorage.setItem('bsc_alarm', JSON.stringify({at:Date.now()})); } catch(e){}
  const groups = {}; late.forEach(s => (groups[s.clientId] = groups[s.clientId] || []).push(s));
  const nClients = Object.keys(groups).length, total = sum(late), first = late[0];
  const c = clientOf(first.clientId) || {name:'Cliente'}, days = -diffDays(first.due, today());
  const body = nClients === 1
    ? `<p class="al-who">${esc(c.name)}</p><p class="al-what">${days} ${plural(days,'dia','dias')} de atraso, <b class="num">${brl(total)}</b> em aberto</p>`
    : `<p class="al-who">${nClients} clientes em atraso</p><p class="al-what"><b class="num">${brl(total)}</b> esperando pagamento</p>`;
  const main = nClients === 1 ? `<button class="btn white block" data-act="alwa" data-id="${first.id}">${icon('wa')}Cobrar no WhatsApp</button>`
                              : `<button class="btn white block" data-act="allate">${icon('wallet')}Ver quem está atrasado</button>`;
  const el = document.createElement('div'); el.id = 'alarm';
  el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'al-t'); el.setAttribute('aria-describedby', 'al-d');
  el.innerHTML = `<div class="al-in"><div class="al-spot"></div><h2 class="al-title" id="al-t">Pagamento<br>em atraso</h2><div id="al-d">${body}</div>
    <div class="al-btns">${main}<button class="btn block later" data-act="aloff">Ver depois</button></div><div class="al-time" aria-hidden="true"><i></i></div></div>`;
  document.body.append(el);
  const parts = [...el.querySelectorAll('.al-title,#al-d,.al-btns,.al-time')];
  const sp = el.querySelector('.al-spot').getBoundingClientRect(), tx = sp.left + sp.width/2, ty = sp.top + sp.height/2;
  const R = Math.max(Math.hypot(tx, ty), Math.hypot(innerWidth - tx, ty), Math.hypot(tx, innerHeight - ty), Math.hypot(innerWidth - tx, innerHeight - ty)) + 100;
  el.style.setProperty('--x', tx + 'px'); el.style.setProperty('--y', ty + 'px');
  const src = [...document.querySelectorAll('#root .logo')].find(shown);
  AL = {el, parts, tx, ty, R, src, fly:null, wave:null, timer:null, closing:false};
  pushOverlay();
  const calm = reduceMotion() || !el.animate || !src || !window.CSS?.supports?.('translate', '1px 1px');
  if (calm){ el.classList.add('flat'); const sp = el.querySelector('.al-spot'); sp.classList.add('badge'); sp.innerHTML = icon('wheel'); el.animate?.([{opacity:0}, {opacity:1}], {duration:250}); shake([140, 80, 140, 80, 320]); SND.hit(); alarmReady(9000); return; }
  parts.forEach(p => p.style.opacity = 0);
  const fly = document.createElement('div'); fly.className = 'al-fly'; fly.innerHTML = icon('wheel'); document.body.append(fly); AL.fly = fly;
  const a = src.getBoundingClientRect(), sx = a.left + a.width/2, sy = a.top + a.height/2, s0 = a.width / 104;
  src.style.visibility = 'hidden';
  const FLY = 720;
  SND.fly(FLY);
  fly.animate(arc(sx, sy, tx, ty, .92, .08), {duration:FLY, easing:'linear', fill:'forwards'});
  fly.animate([{scale:String(s0), boxShadow:ringShadow(s0)}, {scale:'1', boxShadow:'inset 0 0 0 6px #0B0B0C, 0 0 0 4px #E5262D, 0 14px 40px -8px rgba(229,38,45,.6)'}], {duration:FLY, easing:'cubic-bezier(.5,0,.2,1)'});
  fly.querySelector('.icon').animate([{transform:'rotate(0deg)'}, {transform:'rotate(720deg)'}], {duration:FLY + 320, easing:'cubic-bezier(.3,.1,.2,1)'});
  setTimeout(() => {
    if (!AL || AL.closing) return;
    // bateu no meio: treme, vibra e a onda vermelha sai dela
    fly.animate([{transform:'scale(1)'}, {transform:'scale(.86)', offset:.3}, {transform:'scale(1.1)', offset:.66}, {transform:'scale(1)'}], {duration:460, easing:'ease-out'});
    shake([140, 80, 140, 80, 320]); SND.hit();
    el.style.setProperty('--r', '52px'); el.classList.add('wave');
    setTimeout(() => fly.classList.add('white'), 120);
    AL.wave = waveTo(el, 52, R, 900, EASE_WAVE);
    setTimeout(() => { if (AL && !AL.closing) alarmReady(7000); }, 420);
  }, FLY);
}
function alarmReady(ms){
  if (!reduceMotion()) AL.parts.forEach((p, i) => p.animate([{opacity:0, transform:'translateY(16px)'}, {opacity:1, transform:'none'}], {duration:500, delay:i*80, easing:'cubic-bezier(.22,1,.36,1)', fill:'forwards'}));
  AL.el.querySelector('.al-time i')?.animate([{transform:'scaleX(1)'}, {transform:'scaleX(0)'}], {duration:ms, easing:'linear', fill:'forwards'});
  AL.timer = setTimeout(() => closeAlarm(), ms + 300);
  AL.buzzT = setTimeout(() => { if (AL && !AL.closing){ shake([220, 120, 220, 120, 220]); SND.mid(); } }, ms / 2);
  setTimeout(() => AL?.el.querySelector('.al-btns .btn')?.focus({preventScroll:true}), 200);
}
function closeAlarm(after, fromBack){
  const st = AL; if (!st || st.closing) return; st.closing = true; clearTimeout(st.timer); clearTimeout(st.buzzT); stopShake();
  const done = () => {
    st.el.remove(); st.fly?.remove();
    if (st.src){ st.src.style.visibility = ''; st.src.animate?.([{transform:'scale(1)'}, {transform:'scale(.86)', offset:.3}, {transform:'scale(1.06)', offset:.65}, {transform:'scale(1)'}], {duration:440, easing:'ease-out'}); }
    AL = null;
  };
  if (after) after();   // a troca de tela acontece por baixo do vermelho
  if (!fromBack) popOverlay();
  if (!st.fly){ const an = st.el.animate?.([{opacity:1}, {opacity:0}], {duration:220, fill:'forwards'}); an ? an.onfinish = done : done(); return; }
  st.parts.forEach(p => p.animate([{opacity:0}], {duration:180, fill:'forwards'}));
  st.wave?.cancel();
  st.el.style.pointerEvents = 'none';
  const r0 = parseFloat(st.el.style.getPropertyValue('--r')) || st.R;
  setTimeout(() => st.fly.classList.remove('white'), 160);
  waveTo(st.el, r0, -100, 620, EASE_BACK, () => {
    const a = st.src.getBoundingClientRect(), sx = a.left + a.width/2, sy = a.top + a.height/2, s1 = a.width / 104;
    st.fly.getAnimations().forEach(x => x.cancel());
    st.fly.animate(arc(st.tx, st.ty, sx, sy, .1, .9), {duration:620, easing:'linear', fill:'forwards'});
    st.fly.animate([{scale:'1', boxShadow:'inset 0 0 0 6px #0B0B0C, 0 0 0 4px #E5262D, 0 14px 40px -8px rgba(229,38,45,.6)'}, {scale:String(s1), boxShadow:ringShadow(s1)}], {duration:620, easing:'cubic-bezier(.5,0,.2,1)', fill:'forwards'});
    st.fly.querySelector('.icon').animate([{transform:'rotate(0deg)'}, {transform:'rotate(-540deg)'}], {duration:620, easing:'cubic-bezier(.3,.1,.2,1)'});
    setTimeout(done, 620);
  });
}

/* ---------- Estado de UI ---------- */
let tab = 'home';
let filter = 'all';
let cfilter = 'all';
let cat = 'Todos';
let draft = {clientId:'', items:[], due:addDays(today(),30), paidNow:false, payMethod:''};
const lastVals = {};

/* ---------- Telas ---------- */
const pageHead = (t, sub, right='') => `<div class="phead"><div class="grow"><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
const newBtn = act => `<button class="btn primary pill sm" data-act="${act}">${icon('plus')}Novo</button>`;
const step = (n, t) => `<h2 class="stp"><i>${n}</i>${t}</h2>`;
const counter = (cls, v, k) => `<span class="${cls} num" data-count="${v}" data-ck="${k}">${brl(k in lastVals ? lastVals[k] : 0)}</span>`;
const kfmt = v => v >= 1000 ? `${(v/1000).toFixed(v >= 10000 ? 0 : 1).replace('.', ',')} mil` : `R$ ${Math.round(v)}`;
const relDay = d => { const n = diffDays(d, today()); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : `em ${n} dias`; };
const views = {home, clients, newsale, receivable, stock};

function splitBar(L, T, F){
  const tot = L + T + F;
  if (!tot) return '<div class="split-bar empty" aria-hidden="true"></div>';
  return `<div class="split-bar" role="img" aria-label="Atrasado ${brl(L)}, vence hoje ${brl(T)}, próximos ${brl(F)}">${[[L,'var(--red-hi)'],[T,'var(--amber)'],[F,'var(--text)']]
    .filter(x => x[0] > 0).map(([v,c]) => `<i style="flex:${(v/tot).toFixed(4)};background:${c}"></i>`).join('')}</div>`;
}
const leg = (l, v, c) => `<div><span class="k"><i style="background:${c}"></i>${l}</span><b class="num">${brl(v)}</b></div>`;

function home(){
  const open = unpaid();
  const late = open.filter(s => status(s)==='late'), tod = open.filter(s => status(s)==='today'), fut = open.filter(s => status(s)==='future');
  const L = sum(late), T = sum(tod), F = sum(fut);
  const now = new Date(), mk = monthKey(today());
  const paidM = db.sales.filter(s => s.paid && s.paidAt && monthKey(s.paidAt)===mk), rec = sum(paidM);
  const goal = db.settings.goal || 1, pct = Math.min(rec/goal, 1), RC = 2*Math.PI*22;
  const lowStock = db.products.filter(p => p.stock !== null && p.stock <= p.min);

  // meta do mês (anel)
  const ring = `<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6"/>
    <circle class="p" cx="26" cy="26" r="22" fill="none" stroke="#E5262D" stroke-width="6" stroke-linecap="round" transform="rotate(-90 26 26)" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="${('ring' in lastVals ? lastVals.ring : RC).toFixed(2)}" data-offset="${(RC*(1-pct)).toFixed(2)}"/></svg>`;

  // cobrar hoje: atrasados + os que vencem hoje
  const due = [...late, ...tod];
  const cob = due.length
    ? `<h2>Cobrar hoje <span class="count num">${due.length}</span></h2><div class="list">${due.slice(0,4).map(s => saleCard(s)).join('')}</div>
       ${due.length > 4 ? `<button class="btn ghost block more" data-tab="receivable">Ver todos os ${due.length}</button>` : ''}`
    : open.length ? `<h2>Cobrar hoje</h2><div class="glass note"><span class="isq green">${icon('check')}</span><span class="grow"><b>Ninguém pra cobrar hoje</b><span class="sub">O próximo vence ${relDay(fut[0].due)}</span></span></div>` : '';

  // próximos 7 dias
  const wk = []; for (let k=0;k<7;k++){ const d = addDays(today(), k), dt = new Date(d+'T12:00:00'); wk.push({d, n:dt.getDate(), wd:dt.getDay(), w:['D','S','T','Q','Q','S','S'][dt.getDay()], v:sum(open.filter(s => s.due===d))}); }
  const wmax = Math.max(...wk.map(x => x.v), 1);
  const wlabel = wk.filter(x => x.v).map(x => `${x.d===today() ? 'hoje' : WEEK[x.wd]+' '+x.n}: ${brl(x.v)}`).join('; ') || 'nada vencendo';
  const week = wk.map((x,i) => `<div class="day ${i===0?'now':''}"><span class="amt num">${x.v ? kfmt(x.v) : ''}</span><span class="col"><i style="height:${x.v ? Math.max(x.v/wmax*100, 12) : 0}%;animation-delay:calc(var(--wd,0ms) + ${i*60}ms)"></i></span><span class="w">${x.w}</span><span class="n num">${x.n}</span></div>`).join('');

  // recebido nos últimos 6 meses
  const ms = [];
  for (let k=5;k>=0;k--){ const d = new Date(now.getFullYear(), now.getMonth()-k, 1); ms.push({key:`${d.getFullYear()}-${pad(d.getMonth()+1)}`, label:MONTHS[d.getMonth()], v:0}); }
  db.sales.filter(s => s.paid && s.paidAt).forEach(s => { const m = ms.find(x => x.key===monthKey(s.paidAt)); if (m) m.v += s.total; });
  const max = Math.max(...ms.map(m => m.v), 1);
  const bars = ms.map((m,i) => { const h = Math.max(m.v/max*104, m.v ? 6 : 0), x = 14+i*52, cur = i === 5;
    return `<rect class="bar" style="animation-delay:calc(var(--wd,0ms) + ${i*70}ms)" x="${x}" y="${128-h}" width="36" height="${h}" rx="10" fill="url(#cg)"${cur ? '' : ' fill-opacity=".5"'}/>
      ${m.v ? `<text class="tv" x="${x+18}" y="${120-h}" text-anchor="middle">${m.v >= 1000 ? kfmt(m.v) : Math.round(m.v)}</text>` : ''}
      <text class="tm${cur ? ' now' : ''}" x="${x+18}" y="150" text-anchor="middle">${m.label}</text>`; }).join('');

  // mais vendidos
  const tally = {};
  db.sales.forEach(s => s.items.forEach(i => tally[i.name] = (tally[i.name]||0) + i.qty));
  const top = Object.entries(tally).sort((a,b) => b[1]-a[1]).slice(0,5), tmax = top[0]?.[1] || 1;

  return `<div class="view">
  <section class="glass hero" aria-label="Para receber">
    <div class="hrow"><span class="stat-l">Para receber</span><span class="pillc">${open.length ? `${open.length} ${plural(open.length,'fiado em aberto','fiados em aberto')}` : 'Nada em aberto'}</span></div>
    ${counter('big', sum(open), 'open')}
    ${splitBar(L, T, F)}
    <div class="legend3">${leg('Atrasado', L, 'var(--red-hi)')}${leg('Vence hoje', T, 'var(--amber)')}${leg('Próximos', F, 'var(--text)')}</div>
  </section>
  <button class="glass anac" data-act="ana"><span class="ana-mini" aria-hidden="true">${icon('wheel')}</span>
    <span class="grow"><b>Falar com a Ana</b><span class="sub">Lance um serviço ou pergunte quem deve, só falando.</span></span><span class="go" aria-hidden="true">${icon('mic')}</span></button>
  <div class="duo">
    <div class="glass mini"><span class="lbl">Recebido em ${MONTHS_FULL[now.getMonth()]}</span>${counter('val', rec, 'rec')}<span class="lbl faint">${paidM.length} ${plural(paidM.length,'pagamento','pagamentos')}</span></div>
    <button class="glass mini meta" data-act="goal" aria-label="Meta do mês: ${Math.round(pct*100)}% de ${brl0(goal)}. Toque pra mudar">${ring}<span class="grow"><span class="lbl">Meta do mês</span><span class="val num">${Math.round(pct*100)}%</span><span class="lbl faint">de ${brl0(goal)}</span></span></button>
  </div>

  ${!db.sales.length ? `<h2>Primeiro fiado</h2><div class="glass note"><span class="isq red">${icon('plus')}</span><span class="grow"><b>Nenhum serviço lançado ainda</b><span class="sub">Toque no botão vermelho com + pra lançar o primeiro.</span></span></div>` : ''}
  ${cob}

  ${open.length ? `<h2>Próximos 7 dias</h2><div class="glass weekc"><div class="week" role="img" aria-label="Vencimentos dos próximos 7 dias: ${wlabel}">${week}</div></div>` : ''}

  ${db.sales.length ? `<div class="split">
    <h2 class="a1">Recebido por mês</h2>
    <div class="glass chart a2" role="img" aria-label="Valor recebido em cada um dos últimos 6 meses">
      <svg viewBox="0 0 330 156"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5A52"/><stop offset="1" stop-color="#A3111A"/></linearGradient></defs>${bars}</svg>
    </div>
    <h2 class="b1">Mais vendidos</h2>
    <div class="glass tops b2">${top.map(([n,q],i) => `<div class="hbar"><div class="t"><span>${esc(n)}</span><b class="num">${q}</b></div><div class="track"><div class="fill" style="width:${q/tmax*100}%;animation-delay:calc(var(--wd,0ms) + ${i*90}ms)"></div></div></div>`).join('')}</div>
  </div>` : ''}

  ${lowStock.length ? `<h2>Estoque</h2><button class="glass note amber" data-tab="stock"><span class="isq amber">${icon('alert')}</span><span class="grow"><b>${lowStock.length} ${plural(lowStock.length,'produto acabando','produtos acabando')}</b><span class="sub one">${esc(lowStock.map(p => p.name).join(', '))}</span></span>${icon('chevR')}</button>` : ''}
  </div>`;
}

// cartão de cobrança. Na janela do cliente (inSheet) o título vira os itens, porque o nome já está em cima.
function saleCard(s, inSheet){
  const c = clientOf(s.clientId) || {name:'Cliente removido'}, st = status(s), d = diffDays(s.due, today());
  const items = s.items.map(i => `${i.qty}x ${i.name}`).join(', ');
  const [ic, txt] = st==='paid' ? ['check', `Pago em ${dm(s.paidAt || s.due)}${s.payMethod && PAY_TXT[s.payMethod] ? ' ' + PAY_TXT[s.payMethod] : ''}`]
    : st==='late' ? ['alert', `${-d} ${plural(-d,'dia','dias')} de atraso`]
    : st==='today' ? ['clock', 'Vence hoje'] : ['clock', d === 1 ? 'Vence amanhã' : `Vence em ${d} dias`];
  const head = inSheet
    ? `<span class="avatar">${icon(st==='paid' ? 'check' : 'wheel')}</span><span class="grow"><span class="title one">${esc(items)}</span><span class="sub">Feito em ${dm(s.date)}</span></span>`
    : `<span class="avatar">${esc(ini(c.name))}</span><span class="grow"><span class="title one">${esc(c.name)}</span><span class="sub one">${esc(items)}</span></span>`;
  const elapsed = Math.min(Math.max(diffDays(today(), s.date) / Math.max(diffDays(s.due, s.date), 1), .04), 1);
  return `<article class="glass cob is-${st}">
    <div class="cob-top">${head}<span class="val num">${brl(s.total)}</span></div>
    <div class="cob-st">${icon(ic)}<span>${txt}</span><span class="when">Combinado ${dm(s.due)}</span></div>
    ${st==='paid' ? '' : `<div class="prog" aria-hidden="true"><i style="width:${Math.round(elapsed*100)}%"></i></div>
    <div class="acts"><button class="btn wa" data-act="wa" data-id="${s.id}">${icon('wa')}Cobrar</button><button class="btn primary" data-act="pay" data-id="${s.id}">${icon('check')}Recebi</button></div>`}
  </article>`;
}

function receivable(){
  const open = unpaid(), g = {late:[], today:[], future:[]};
  open.forEach(s => g[status(s)].push(s));
  const L = sum(g.late), T = sum(g.today), F = sum(g.future);
  const chip = (k, l, n) => `<button class="chip ${filter===k?'on':''}" data-act="filter" data-k="${k}" aria-pressed="${filter===k}">${l}<span class="n num">${n}</span></button>`;
  const groups = [['late','Atrasados','var(--red-hi)'], ['today','Vence hoje','var(--amber)'], ['future','Próximos','var(--text)']]
    .filter(([k]) => (filter==='all' || filter===k) && g[k].length)
    .map(([k,l,c]) => `<h2><i class="gdot" style="background:${c}"></i>${l}</h2><div class="list">${g[k].map(s => saleCard(s)).join('')}</div>`).join('');
  return `<div class="view">${pageHead('A receber', open.length ? `${open.length} ${plural(open.length,'fiado em aberto','fiados em aberto')}` : 'Nada em aberto')}
    <section class="glass tot" aria-label="Total em aberto"><span class="stat-l">Total em aberto</span>${counter('big', sum(open), 'open')}${splitBar(L, T, F)}</section>
    <div class="chips" style="margin-top:18px">${chip('all','Todos',open.length)}${chip('late','Atrasados',g.late.length)}${chip('today','Hoje',g.today.length)}${chip('future','Próximos',g.future.length)}</div>
    ${groups || `<div class="glass empty">${icon('check')}<p>${open.length ? 'Nada nesse filtro.' : 'Ninguém devendo. Tudo em dia!'}</p></div>`}</div>`;
}

function clients(){
  const owing = new Set(unpaid().map(s => s.clientId)), n = db.clients.length, nd = db.clients.filter(c => owing.has(c.id)).length, owed = sum(unpaid());
  const chip = (k, l, x) => `<button class="chip ${cfilter===k?'on':''}" data-act="cfilter" data-k="${k}" aria-pressed="${cfilter===k}">${l}<span class="n num">${x}</span></button>`;
  return `<div class="view">${pageHead('Clientes', n ? `${n} ${plural(n,'cadastrado','cadastrados')}${nd ? `, ${nd} devendo` : ', todo mundo em dia'}` : 'Cadastre o primeiro cliente', newBtn('newclient'))}
    <div class="search">${icon('search')}<input class="input" id="q" placeholder="Buscar nome, placa ou carro" aria-label="Buscar cliente" autocomplete="off"></div>
    <div class="chips">${chip('all','Todos',n)}${chip('owe','Devendo',nd)}${chip('ok','Em dia',n-nd)}</div>
    ${nd ? `<button class="glass sumc" data-tab="receivable"><span class="isq red">${icon('wallet')}</span><span class="grow"><span class="lbl">Em fiado com ${nd} ${plural(nd,'cliente','clientes')}</span><span class="val num">${brl(owed)}</span></span>${icon('chevR')}</button>` : ''}
    <div class="list" id="clist">${clientRows('')}</div></div>`;
}
function clientRows(q){
  q = (q || '').toLowerCase().trim();
  const owing = new Set(unpaid().map(s => s.clientId));
  const list = db.clients.filter(c => (cfilter==='all' || (cfilter==='owe') === owing.has(c.id)) && (!q || [c.name,c.plate,c.vehicle,c.neighborhood,c.phone].join(' ').toLowerCase().includes(q)))
    .sort((a,b) => a.name.localeCompare(b.name));
  if (!list.length) return `<div class="glass empty">${icon('users')}<p>${!db.clients.length ? 'Nenhum cliente ainda. Toque em Novo pra cadastrar o primeiro.' : q ? 'Ninguém com esse nome, placa ou carro.' : 'Ninguém nesse filtro.'}</p></div>`;
  return list.map(c => { const debt = debtOf(c.id), n = db.sales.filter(x => x.clientId===c.id && !x.paid).length;
    const sub = [c.vehicle, c.plate && `placa ${c.plate}`, c.neighborhood].filter(Boolean).join(', ') || 'Sem veículo cadastrado';
    return `<button class="glass crow" data-act="client" data-id="${c.id}"><span class="avatar">${esc(ini(c.name))}</span>
      <span class="grow"><span class="title one">${esc(c.name)}</span><span class="sub one">${esc(sub)}</span></span>
      ${debt ? `<span class="owe"><span class="val num">${brl(debt)}</span><span class="lbl faint">${n} ${plural(n,'fiado','fiados')}</span></span>` : '<span class="okp">Em dia</span>'}</button>`; }).join('');
}

function pickHTML(){
  const c = clientOf(draft.clientId);
  return c ? `<span class="avatar">${esc(ini(c.name))}</span><span class="grow"><span class="title one">${esc(c.name)}</span><span class="sub one">${esc([c.vehicle, c.plate && 'placa ' + c.plate].filter(Boolean).join(', ') || 'Toque pra trocar o cliente')}</span></span>`
           : `<span class="avatar">${icon('users')}</span><span class="grow"><span class="title">Escolha o cliente</span><span class="sub">Toque pra ver a lista</span></span>`;
}
function dueParts(d){
  const dt = new Date(d+'T12:00:00'), n = diffDays(d, today());
  return [`${dt.getDate()} de ${MONTHS_FULL[dt.getMonth()]}`, `${WEEK[dt.getDay()]}, ${n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 1 ? `daqui a ${n} dias` : `${-n} ${plural(-n,'dia','dias')} atrás`}`];
}
function newsale(){
  const total = draft.items.reduce((t,i) => t + i.qty*i.price, 0);
  const cats = ['Todos', ...new Set(db.products.map(p => p.category))];
  const [dd, ds] = dueParts(draft.due);
  return `<div class="view">
    <div class="phead"><button class="cbtn" data-act="back" aria-label="Voltar">${icon('chev')}</button><h1 class="grow">Novo serviço</h1><button class="btn pill sm ana-btn" data-act="ana" aria-label="Lançar falando com a Ana">${icon('mic')}Falar</button></div>
    ${step(1,'Cliente')}
    <label class="pick"><span id="pickIn" style="display:contents">${pickHTML()}</span>${icon('chevD')}
      <select id="ns-client" aria-label="Cliente"><option value="">Escolha o cliente</option>${[...db.clients].sort((a,b) => a.name.localeCompare(b.name)).map(c => `<option value="${c.id}" ${draft.clientId===c.id?'selected':''}>${esc(c.name)}${c.plate?', '+esc(c.plate):''}</option>`).join('')}</select></label>
    <button class="addcli" data-act="newclient">${icon('plus')}Cadastrar cliente novo</button>
    ${step(2,'Produtos e serviços')}
    <div class="chips">${cats.map(c => `<button class="chip ${cat===c?'on':''}" data-act="cat" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="search">${icon('search')}<input class="input" id="pq" placeholder="Buscar produto" aria-label="Buscar produto" autocomplete="off"></div>
    <div class="glass plist" id="plist">${productRows('')}</div>
    ${step(3,'Itens do serviço')}
    <div class="glass cart" id="cart">${cartHTML(total)}</div>
    ${step(4,'Pagamento')}
    <div class="glass paycard">
      <label class="switch"><input type="checkbox" id="ns-paid" data-act="paidnow" ${draft.paidNow?'checked':''}><span class="tr"></span>Já foi pago na hora</label>
      <div class="reveal ${draft.paidNow?'open':''}" id="payBox"><div><div class="hr"></div>
        <span class="lbl">Como o cliente pagou?</span>
        <div class="pay">${Object.entries(PAY).map(([k,[l,ic]]) => `<button data-act="setpay" data-k="${k}" class="${draft.payMethod===k?'on':''}" aria-pressed="${draft.payMethod===k}">${icon(ic)}${l}</button>`).join('')}</div>
      </div></div>
      <div class="reveal ${draft.paidNow?'':'open'}" id="dueBox"><div><div class="hr"></div>
        <span class="lbl">Dia combinado do pagamento</span>
        <label class="datebox">${icon('cal')}<span class="grow"><span class="dd" id="dueTxt">${dd}</span><span class="ds" id="dueSub">${ds}</span></span>${icon('edit','ed')}<input type="date" id="ns-due" value="${draft.due}" aria-label="Dia combinado do pagamento"></label>
        <p class="hint">Toque na data para mudar o dia do pagamento</p>
        <div class="quick">${[7,15,30,60].map(n => `<button class="chip ${addDays(today(), n)===draft.due?'on':''}" data-act="dueplus" data-n="${n}">+${n} dias</button>`).join('')}</div>
      </div></div>
    </div>
    <div class="savebar edge"><div class="grow"><span class="lbl">Total do serviço</span><span class="val num" id="sbTotal">${brl(total)}</span></div><button class="btn primary" data-act="savesale">${icon('check')}Salvar serviço</button></div></div>`;
}
function productRows(q){
  q = (q || '').toLowerCase().trim();
  const list = db.products.filter(p => (cat==='Todos'||p.category===cat) && (!q || p.name.toLowerCase().includes(q)));
  if (!list.length) return `<div class="empty">${db.products.length ? 'Nenhum produto com esse nome.' : 'Nenhum produto ainda. Cadastre na aba Estoque.'}</div>`;
  const more = list.length - 8;
  return list.slice(0,8).map(p => `<button class="prow" data-act="add" data-id="${p.id}" aria-label="Adicionar ${esc(p.name)}, ${brl(p.price)}"><span class="grow"><span class="title one">${esc(p.name)}</span><span class="lbl faint">${esc(p.category)}${p.stock!==null ? `, ${p.stock} em estoque` : ''}</span></span><b class="num">${brl(p.price)}</b><span class="plus">${icon('plus')}</span></button>`).join('')
    + (more > 0 ? `<span class="sub more">Mais ${more} ${plural(more,'produto','produtos')}. Use a busca ou escolha a categoria.</span>` : '');
}
function cartHTML(total){
  if (!draft.items.length) return `<div class="cart-empty">${icon('box')}<span>Toque num produto acima pra adicionar.</span></div>`;
  return draft.items.map((i,idx) => `<div class="item" data-row="${idx}"><div class="name">${esc(i.name)}</div>
    <div class="irow"><label class="money"><span>R$</span><input class="input num" type="number" inputmode="decimal" min="0" step="0.01" value="${i.price}" data-act="price" data-i="${idx}" aria-label="Preço de ${esc(i.name)}"></label>
    <div class="stepper"><button data-act="dec" data-i="${idx}" aria-label="Diminuir quantidade">${icon('minus')}</button><b class="num" aria-label="Quantidade">${i.qty}</b><button data-act="inc" data-i="${idx}" aria-label="Aumentar quantidade">${icon('plus')}</button></div>
    <button class="trash" data-act="del" data-i="${idx}" aria-label="Remover ${esc(i.name)}">${icon('trash')}</button></div></div>`).join('')
    + `<div class="total"><span>Total</span><span class="val num">${brl(total)}</span></div>`;
}

function stock(){
  const cats = ['Todos', ...new Set(db.products.map(p => p.category))];
  const list = db.products.filter(p => cat==='Todos' || p.category===cat);
  const low = db.products.filter(p => p.stock !== null && p.stock <= p.min);
  return `<div class="view">${pageHead('Estoque', `${db.products.length} ${plural(db.products.length,'produto','produtos')}${low.length ? `, ${low.length} acabando` : ''}`, newBtn('newprod'))}
    ${low.length ? `<div class="glass note amber" style="margin-bottom:16px"><span class="isq amber">${icon('alert')}</span><span class="grow"><b>${low.length} ${plural(low.length,'produto acabando','produtos acabando')}</b><span class="sub one">${esc(low.map(p => p.name).join(', '))}</span></span></div>` : ''}
    <div class="chips">${cats.map(c => `<button class="chip ${cat===c?'on':''}" data-act="cat" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="pgrid">${list.length ? list.map(pcard).join('') : `<div class="glass empty" style="grid-column:1/-1">${icon('box')}<p>Nenhum produto aqui ainda.</p></div>`}</div></div>`;
}
function pcard(p){
  const has = p.stock !== null, low = has && p.stock <= p.min, out = has && p.stock <= 0;
  const w = has ? Math.min(p.stock / Math.max(p.min * 4, 10), 1) * 100 : 0;
  const q = !has ? (p.category === 'Serviços' ? 'Serviço' : 'Sem controle de estoque') : out ? 'Acabou' : `${low ? 'Só ' : ''}${p.stock} ${plural(p.stock,'unidade','unidades')}`;
  return `<button class="glass pcard${low ? ' low' : ''}${out ? ' out' : ''}" data-act="editprod" data-id="${p.id}"><span class="lbl faint">${esc(p.category)}</span><span class="nm">${esc(p.name)}</span><span class="val num">${brl(p.price)}</span>${has ? `<span class="meter"><i style="width:${p.stock > 0 ? Math.max(w, 6) : 0}%"></i></span>` : ''}<span class="q">${q}</span></button>`;
}

/* ---------- Render, nav e animações ---------- */
// quiet: sem animação (dados chegaram) · soft: só a lista entra (filtro) · silent: monta sem contar os números
function render(mode){
  const m = $('#main'); if (!m) return;
  const late = unpaid().filter(s => status(s)==='late').length;
  m.innerHTML = views[tab](); shownVer = dataVer;
  document.querySelectorAll('nav.bottom [data-tab]').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  const dot = $('#dot'); if (dot){ dot.hidden = !late; dot.textContent = late; }
  document.querySelectorAll('#root .logo[data-act="alarm"]').forEach(l => { l.classList.toggle('alert', late > 0); l.setAttribute('aria-label', late ? `${late} ${plural(late,'pagamento atrasado','pagamentos atrasados')}. Toque pra ver` : 'Nenhum pagamento atrasado'); });
  if (mode === 'quiet' && m.getAnimations) m.getAnimations({subtree:true}).forEach(a => { try { a.finish(); } catch(e){} });
  if (mode === 'soft' && !reduceMotion()) m.querySelectorAll('.list>*,.pgrid>*').forEach((u,i) => u.animate?.([{opacity:0, transform:'translateY(10px)'}, {opacity:1, transform:'none'}], {duration:320, delay:Math.min(i, 8)*30, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'}));
  requestAnimationFrame(() => {
    m.querySelectorAll('[data-count]').forEach(el => {
      const to = +el.dataset.count, k = el.dataset.ck;
      if (mode === 'silent'){ el.textContent = brl(to); return; }
      const from = k in lastVals ? lastVals[k] : 0; lastVals[k] = to;
      mode === 'quiet' || mode === 'soft' ? el.textContent = brl(to) : countUp(el, from, to);
    });
    m.querySelectorAll('circle.p').forEach(c => { if (mode === 'quiet' || mode === 'silent') c.style.transition = 'none'; c.style.strokeDashoffset = c.dataset.offset; if (mode !== 'silent') lastVals.ring = +c.dataset.offset; });
  });
}
function countUp(el, from, to){
  if (reduceMotion() || from === to){ el.textContent = brl(to); return; }
  const t0 = performance.now() + +(el.closest('[data-wd]')?.dataset.wd || 0);
  (function f(t){ const p = Math.min(Math.max((t - t0) / 900, 0), 1), e = 1 - Math.pow(1 - p, 3); el.textContent = brl(from + (to - from)*e); if (p < 1) requestAnimationFrame(f); })(performance.now());
}
// cada bloco da tela é animado sozinho (nunca o pai inteiro), pro vidro continuar desfocando o fundo durante a animação
const EXPAND = '.list,.duo,.pgrid,.split';
function viewUnits(){ const v = $('#main .view'), out = []; if (v) [...v.children].forEach(ch => ch.matches(EXPAND) ? out.push(...ch.children) : out.push(ch)); return out; }
const onScreen = u => { const r = u.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight + 20 && r.bottom > -20; };
function enter(dir){
  if (reduceMotion()) return; let i = 0;
  viewUnits().forEach(u => { if (!onScreen(u)) return;
    u.animate([{opacity:0, transform:`translateX(${dir*26}px)`}, {opacity:1, transform:'none'}], {duration:460, delay:Math.min(i++, 10)*32, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'}); });
}
function leave(dir){
  viewUnits().forEach(u => { if (onScreen(u)) u.animate([{opacity:1, transform:'none'}, {opacity:0, transform:`translateX(${-dir*18}px)`}], {duration:150, easing:'cubic-bezier(.4,0,1,1)', fill:'forwards'}); });
}
const ORDER = ['home','clients','newsale','receivable','stock'];
let navDepth = 0, swapT = null;
function go(t, how='push'){
  const m = $('#main'); if (!m) return;
  if (t === tab && !swapT){ popOverlay(); render('soft'); scrollTo({top:0, behavior:reduceMotion() ? 'auto' : 'smooth'}); return; }
  const dir = ORDER.indexOf(t) < ORDER.indexOf(tab) ? -1 : 1;
  try {
    if (overlayEntry){ clearTimeout(popT); popT = null; overlayEntry = false; if (how !== 'none'){ history.replaceState({tab:t}, ''); if (how === 'push') navDepth++; } }
    else if (how === 'push'){ history.pushState({tab:t}, ''); navDepth++; }
    else if (how === 'replace') history.replaceState({tab:t}, '');
  } catch(e){}
  const swap = () => { swapT = null; tab = t; cat = 'Todos'; document.body.dataset.view = t; render(); scrollTo({top:0}); spinLogo(); scene(t); enter(dir); };
  clearTimeout(swapT);
  SND.tab(dir);
  if (reduceMotion()) return swap();
  leave(dir); swapT = setTimeout(swap, 150);
}
// botão voltar do Android/navegador: fecha a janela ou o alerta aberto; sem nada aberto, volta pra aba anterior
let overlayEntry = false, popT = null, ignorePop = 0;
function pushOverlay(){
  if (popT){ clearTimeout(popT); popT = null; }
  if (overlayEntry) return;
  try { history.pushState({tab, overlay:1}, ''); overlayEntry = true; } catch(e){}
}
function popOverlay(){
  if (!overlayEntry) return; clearTimeout(popT);
  popT = setTimeout(() => { popT = null; if (!overlayEntry) return; overlayEntry = false; ignorePop++; history.back(); }, 0);
}
addEventListener('popstate', e => {
  if (ignorePop){ ignorePop--; return; }
  if (!$('#main')) return;
  if (overlayEntry || AL || document.querySelector('.sheet:not(.bye),.pal:not(.bye)')){
    overlayEntry = false; clearTimeout(popT); popT = null;
    if (AL) closeAlarm(null, true); else closeSheet(true);
    return;
  }
  const t = e.state && e.state.tab; if (!t) return;
  navDepth = Math.max(0, navDepth - 1);
  go(t, 'none');
});
function spinLogo(){ document.querySelectorAll('#root .logo').forEach(l => { l.classList.remove('spin'); void l.offsetWidth; l.classList.add('spin'); }); }

function toast(m){ document.querySelectorAll('.toast').forEach(x => x.remove()); const t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2800); }
function buzz(){ try { if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; navigator.vibrate?.(30); } catch(e){} }
function confetti(){
  if (reduceMotion()) return;
  for (let i=0;i<36;i++){ const c = document.createElement('i'); c.className='confetti';
    c.style.left = Math.random()*100+'vw'; c.style.background = i%2 ? '#E5262D' : '#F7F5F2';
    c.style.animationDelay = Math.random()*.3+'s'; document.body.append(c); setTimeout(() => c.remove(), 2200); }
}

/* ---------- Sheets (janelas que sobem) ---------- */
function sheet(html){
  hardClose();
  const bg = document.createElement('div'); bg.className='sheet-bg'; bg.dataset.act='close';
  const sh = document.createElement('div'); sh.className='sheet'; sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true');
  sh.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="cbtn x" data-act="close" aria-label="Fechar">${icon('x')}</button>${html}<button class="btn block ghost" data-act="close" style="margin-top:8px">Fechar</button>`;
  document.body.append(bg, sh);
  const h = sh.querySelector('.sh-t'); if (h){ h.id = 'sh-t'; sh.setAttribute('aria-labelledby', 'sh-t'); }
  pushOverlay();
}
function closeSheet(fromBack){
  if (ANA) anaStop();   // fechar a janela da Ana desliga a conversa (não gasta minuto à toa)
  if (!fromBack) popOverlay();
  const els = document.querySelectorAll('.sheet:not(.bye),.sheet-bg:not(.bye),.pal:not(.bye)'); if (!els.length) return;
  els.forEach(e => { e.classList.add('bye'); e.removeAttribute('data-act'); setTimeout(() => e.remove(), 230); });
}
function hardClose(){ if (ANA) anaStop(); document.querySelectorAll('.sheet,.sheet-bg,.pal').forEach(e => e.remove()); }

function clientForm(c={}){
  sheet(`<h2 class="sh-t">${c.id?'Editar cliente':'Novo cliente'}</h2>
  ${[['name','Nome','text','words'],['phone','WhatsApp com DDD','tel','off'],['neighborhood','Bairro ou ponto de referência','text','words'],['vehicle','Carro ou moto','text','words'],['plate','Placa','text','characters']]
    .map(([k,l,t,cap]) => `<div class="field"><label for="f-${k}">${l}</label><input class="input" id="f-${k}" type="${t}" value="${esc(c[k]||'')}" autocapitalize="${cap}" ${k==='plate'?'style="text-transform:uppercase"':''}${k==='phone'?' inputmode="tel" placeholder="(15) 99999-0000"':''} autocomplete="off"></div>`).join('')}
  <button class="btn primary block" data-act="saveclient" data-id="${c.id||''}">${icon('check')}Salvar cliente</button>
  ${c.id ? `<button class="btn block ghost danger" data-act="delclient" data-id="${c.id}" style="margin-top:8px">${icon('trash')}Excluir cliente</button>` : ''}`);
}
function productForm(p={}){
  sheet(`<h2 class="sh-t">${p.id?'Editar produto':'Novo produto'}</h2>
  <div class="field"><label for="p-name">Nome</label><input class="input" id="p-name" value="${esc(p.name||'')}" autocapitalize="sentences"></div>
  <div class="field"><label for="p-cat">Categoria</label><input class="input" id="p-cat" list="cats" value="${esc(p.category||'')}" placeholder="Pneus, Serviços, Peças…"><datalist id="cats">${[...new Set(db.products.map(x=>x.category))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
  <div class="field"><label for="p-price">Preço (R$)</label><input class="input num" id="p-price" type="number" inputmode="decimal" step="0.01" value="${p.price??''}"></div>
  <div class="field"><label for="p-stock">Quantidade em estoque (deixe vazio se não controla)</label><input class="input num" id="p-stock" type="number" inputmode="numeric" value="${p.stock??''}"></div>
  <div class="field"><label for="p-min">Avisar quando tiver só</label><input class="input num" id="p-min" type="number" inputmode="numeric" value="${p.min??0}"></div>
  <button class="btn primary block" data-act="saveprod" data-id="${p.id||''}">${icon('check')}Salvar produto</button>
  ${p.id ? `<button class="btn block ghost danger" data-act="delprod" data-id="${p.id}" style="margin-top:8px">${icon('trash')}Excluir produto</button>`:''}`);
}
function clientSheet(id){
  const c = clientOf(id); if (!c) return;
  const sales = db.sales.filter(s => s.clientId===id).sort((a,b) => b.date.localeCompare(a.date)), debt = debtOf(id);
  const next = unpaid().find(s => s.clientId===id);
  const info = [c.vehicle, c.plate && 'placa ' + c.plate, c.neighborhood].filter(Boolean).join(', ');
  sheet(`<div class="cs-head"><span class="avatar lg">${esc(ini(c.name))}</span><div class="grow"><h2 class="sh-t">${esc(c.name)}</h2>${info ? `<span class="sh-s">${esc(info)}</span>` : ''}<span class="sh-s">${esc(c.phone || 'Sem telefone')}</span></div></div>
    <div class="glass cs-debt ${debt?'owing':''}"><span class="lbl">${debt ? 'Deve no total' : 'Não deve nada'}</span><span class="big num">${brl(debt)}</span></div>
    <div class="cs-acts">
      <button class="btn primary" data-act="salefor" data-id="${id}">${icon('plus')}Novo serviço</button>
      ${next ? `<button class="btn wa" data-act="wa" data-id="${next.id}">${icon('wa')}Cobrar</button>`:''}
      <button class="btn" data-act="editclient" data-id="${id}">${icon('edit')}Editar</button></div>
    <h2>Histórico</h2><div class="list">${sales.length ? sales.map(s => saleCard(s, true)).join('') : '<p class="sub">Nenhum serviço ainda.</p>'}</div>
    <div class="hr" style="margin:22px 0 8px"></div>
    <button class="btn block ghost danger" data-act="delclient" data-id="${id}">${icon('trash')}Excluir cliente</button>`);
}

/* ---------- Busca rápida (Ctrl+K) ---------- */
function palette(){
  hardClose();
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.dataset.act = 'close';
  const box = document.createElement('div'); box.className = 'pal'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','Busca rápida');
  box.innerHTML = `<div class="search">${icon('search')}<input class="input" id="pal-q" placeholder="Ir para uma tela ou buscar cliente" aria-label="Busca rápida" autocomplete="off"></div><div class="pal-list" id="pal-list" role="listbox"></div><p class="hint pal-hint">Setas escolhem, Enter abre, Esc fecha</p>`;
  document.body.append(bg, box);
  const all = [
    {t:'Início', s:'Resumo do dia', ic:'home', run:() => go('home')},
    {t:'Novo serviço', s:'Lançar um fiado', ic:'plus', run:() => go('newsale')},
    {t:'Falar com a Ana', s:'Lançar ou perguntar falando', ic:'mic', run:() => anaOpen()},
    {t:'Clientes', s:'Lista de clientes', ic:'users', run:() => go('clients')},
    {t:'A receber', s:'Quem deve e quando paga', ic:'wallet', run:() => go('receivable')},
    {t:'Estoque', s:'Produtos e serviços', ic:'box', run:() => go('stock')},
    {t:'Novo cliente', s:'Cadastrar', ic:'plus', run:() => clientForm()},
    ...db.clients.map(c => ({t:c.name, s:[c.vehicle, c.plate].filter(Boolean).join(', ') || 'Cliente', ic:'users', run:() => clientSheet(c.id)}))
  ];
  let sel = 0, list = [];
  const draw = () => {
    const q = $('#pal-q').value.toLowerCase().trim();
    list = all.filter(x => !q || (x.t+' '+x.s).toLowerCase().includes(q)).slice(0, 8);
    sel = Math.min(sel, Math.max(list.length-1, 0));
    $('#pal-list').innerHTML = list.length ? list.map((x,i) => `<button class="pal-i ${i===sel?'on':''}" data-pi="${i}" role="option" aria-selected="${i===sel}">${icon(x.ic)}<span class="grow"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></button>`).join('') : '<p class="sub" style="padding:18px 8px">Nada encontrado.</p>';
  };
  const run = i => { const x = list[i]; if (!x) return; hardClose(); x.run(); if (!document.querySelector('.sheet')) popOverlay(); };
  $('#pal-q').addEventListener('input', () => { sel = 0; draw(); });
  box.addEventListener('keydown', e => {
    if (e.key==='ArrowDown'){ e.preventDefault(); sel = Math.min(sel+1, list.length-1); draw(); }
    else if (e.key==='ArrowUp'){ e.preventDefault(); sel = Math.max(sel-1, 0); draw(); }
    else if (e.key==='Enter'){ e.preventDefault(); run(sel); }
  });
  $('#pal-list').addEventListener('click', e => { const b = e.target.closest('[data-pi]'); if (b) run(+b.dataset.pi); });
  draw(); $('#pal-q').focus(); pushOverlay();
}

/* ---------- Ações (delegação de eventos) ---------- */
function setDue(d){
  draft.due = d; const [a, b] = dueParts(d);
  const x = $('#dueTxt'), y = $('#dueSub'), i = $('#ns-due');
  if (x) x.textContent = a; if (y) y.textContent = b; if (i && i.value !== d) i.value = d;
  document.querySelectorAll('[data-act="dueplus"]').forEach(c => c.classList.toggle('on', addDays(today(), +c.dataset.n) === d));
}
const A = {
  close: () => closeSheet(),
  palette: () => palette(),
  collapse: () => toggleSide(),
  back: () => { if (navDepth > 0) history.back(); else go('home', 'replace'); },
  logout: () => sheet(`<h2 class="sh-t">Sair da conta?</h2><p class="sh-s">Pra entrar de novo vai precisar do e-mail e da senha.</p><button class="btn primary block" data-act="logoutok" style="margin-top:20px">${icon('logout')}Sair da conta</button>`),
  logoutok: async () => { if (db.pending) await sync(); await sb.auth.signOut(); try { localStorage.removeItem(KEY); } catch(e){} location.reload(); },
  filter: e => { filter = e.k; render('soft'); },
  cfilter: e => { cfilter = e.k; document.querySelectorAll('[data-act="cfilter"]').forEach(b => { const on = b.dataset.k === e.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('#clist').innerHTML = clientRows($('#q')?.value || ''); if (!reduceMotion()) document.querySelectorAll('#clist>*').forEach((u,i) => u.animate?.([{opacity:0, transform:'translateY(10px)'}, {opacity:1, transform:'none'}], {duration:300, delay:Math.min(i,8)*28, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'})); },
  cat: e => { cat = e.k; if (tab === 'newsale'){ document.querySelectorAll('[data-act="cat"]').forEach(b => b.classList.toggle('on', b.dataset.k === e.k)); $('#plist').innerHTML = productRows($('#pq')?.value || ''); } else render('soft'); },
  newclient: () => clientForm(),
  client: e => clientSheet(e.id),
  editclient: e => clientForm(clientOf(e.id)),
  saveclient: e => {
    const v = k => $('#f-'+k).value.trim();
    if (!v('name')) return toast('Coloque o nome do cliente');
    const data = {name:v('name'), phone:v('phone'), neighborhood:v('neighborhood'), vehicle:v('vehicle'), plate:v('plate').toUpperCase()};
    if (e.id) Object.assign(clientOf(e.id), data); else { const c = {id:uid(), ...data}; db.clients.push(c); draft.clientId = c.id; }
    save(); closeSheet(); render('quiet'); toast('Cliente salvo');
  },
  salefor: e => { draft.clientId = e.id; closeSheet(); go('newsale'); },
  add: e => {
    const p = db.products.find(x => x.id===e.id), it = draft.items.find(i => i.pid===p.id);
    if (it) it.qty++; else draft.items.push({pid:p.id, name:p.name, qty:1, price:p.price});
    keepCart(); buzz();
    const b = document.querySelector(`.prow[data-id="${e.id}"]`); if (b){ b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 260); }
    $('#sbTotal')?.animate?.([{transform:'scale(1.12)'}, {transform:'none'}], {duration:320, easing:'cubic-bezier(.34,1.56,.64,1)'});
  },
  inc: e => { draft.items[e.i].qty++; keepCart(); },
  dec: e => { if (--draft.items[e.i].qty <= 0) draft.items.splice(e.i,1); keepCart(); },
  del: e => { const el = document.querySelector(`.item[data-row="${e.i}"]`); const rm = () => { draft.items.splice(e.i,1); keepCart(); }; if (el){ el.classList.add('gone'); setTimeout(rm, 240); } else rm(); buzz(); },
  paidnow: () => { draft.paidNow = $('#ns-paid').checked; $('#payBox').classList.toggle('open', draft.paidNow); $('#dueBox').classList.toggle('open', !draft.paidNow); },
  setpay: e => { draft.payMethod = e.k; document.querySelectorAll('.paycard .pay button').forEach(b => { const on = b.dataset.k===e.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); buzz(); },
  dueplus: e => { setDue(addDays(today(), +e.n)); buzz(); },
  savesale: () => {
    draft.clientId = $('#ns-client').value; draft.due = $('#ns-due').value; draft.paidNow = $('#ns-paid').checked;
    if (!draft.clientId) return toast('Escolha o cliente');
    if (!draft.items.length) return toast('Adicione pelo menos um item');
    if (draft.paidNow && !draft.payMethod) return toast('Escolha como foi pago: Pix, cartão ou dinheiro');
    if (!draft.paidNow && !draft.due) return toast('Escolha o dia do pagamento');
    const wasPaid = draft.paidNow;
    commitSale(draft);
    draft = {clientId:'', items:[], due:addDays(today(),30), paidNow:false, payMethod:''};
    go('receivable', 'replace'); if (wasPaid) confetti(); toast('Serviço salvo'); buzz();
  },
  pay: e => { const s = db.sales.find(x => x.id===e.id); if (!s) return; const c = clientOf(s.clientId) || {name:''};
    sheet(`<h2 class="sh-t">Como o cliente pagou?</h2><p class="sh-s">${esc(c.name)}, ${brl(s.total)}</p><div class="pay" style="margin-top:18px">${Object.entries(PAY).map(([k,[l,ic]]) => `<button data-act="paysale" data-id="${e.id}" data-k="${k}">${icon(ic)}${l}</button>`).join('')}</div>`); },
  paysale: e => { const s = db.sales.find(x => x.id===e.id); s.paid = true; s.paidAt = today(); s.payMethod = e.k; save(); closeSheet(); render(); confetti(); buzz(); toast('Pagamento recebido'); },
  wa: e => { const s = db.sales.find(x => x.id===e.id); if (!(clientOf(s.clientId)||{}).phone) return toast('Esse cliente está sem telefone. Edite o cadastro.'); window.open(waLink(s), '_blank', 'noopener'); },
  newprod: () => productForm(),
  editprod: e => productForm(db.products.find(p => p.id===e.id)),
  saveprod: e => {
    const g = k => $('#p-'+k).value.trim();
    if (!g('name')) return toast('Coloque o nome do produto');
    const data = {name:g('name'), category:g('cat')||'Outros', price:+g('price')||0, stock:g('stock')===''?null:+g('stock'), min:+g('min')||0};
    if (e.id) Object.assign(db.products.find(p => p.id===e.id), data); else db.products.push({id:uid(), ...data});
    save(); closeSheet(); render('quiet'); toast('Produto salvo');
  },
  delprod: e => { db.trash.products.push(e.id); db.products = db.products.filter(p => p.id!==e.id); save(); closeSheet(); render('quiet'); toast('Produto excluído'); },
  goal: () => sheet(`<h2 class="sh-t">Meta do mês</h2><p class="sh-s">Quanto você quer receber dos fiados neste mês.</p><div class="field"><label for="g">Meta em reais</label><input class="input num" id="g" type="number" inputmode="decimal" value="${db.settings.goal}"></div><button class="btn primary block" data-act="savegoal">${icon('check')}Salvar meta</button>`),
  savegoal: () => { db.settings.goal = +$('#g').value || 5000; save(); closeSheet(); render(); toast('Meta salva'); },
  // alerta de atraso
  alwa: e => { const s = db.sales.find(x => x.id===e.id); if (s && (clientOf(s.clientId)||{}).phone) window.open(waLink(s), '_blank', 'noopener'); else toast('Esse cliente está sem telefone. Edite o cadastro.'); closeAlarm(); },
  allate: () => closeAlarm(() => { filter = 'late'; go('receivable'); }),
  aloff: () => closeAlarm(),
  // tocar na roda do canto abre o alerta de novo
  alarm: () => {
    if (AL || introBusy || !$('#main')) return;
    const late = lateSales();
    if (!late.length){ spinLogo(); return toast('Nenhum pagamento atrasado. Tudo em dia!'); }
    alarm(late);
  },
  delclient: e => {
    const c = clientOf(e.id); if (!c) return;
    const ss = db.sales.filter(s => s.clientId === e.id), debt = sum(ss.filter(s => !s.paid));
    sheet(`<h2 class="sh-t">Excluir ${esc(c.name)}?</h2>
      <p class="sh-s">${ss.length ? `O cadastro e ${ss.length === 1 ? 'o serviço' : `os ${ss.length} serviços`} dele vão ser apagados, inclusive os que já foram pagos.` : 'O cadastro dele vai ser apagado.'} Não dá pra desfazer.</p>
      ${debt ? `<div class="glass note" style="margin-top:16px"><span class="isq red">${icon('alert')}</span><span class="grow"><b>Ainda deve ${brl(debt)}</b><span class="sub">Esse valor sai do A receber.</span></span></div>` : ''}
      <button class="btn primary block" data-act="delclientok" data-id="${e.id}" style="margin-top:20px">${icon('trash')}Excluir cliente</button>`);
  },
  delclientok: e => {
    const c = clientOf(e.id); if (!c) return;
    (db.trash.clients = db.trash.clients || []).push(e.id);
    db.clients = db.clients.filter(x => x.id !== e.id);
    db.sales = db.sales.filter(s => s.clientId !== e.id);
    if (draft.clientId === e.id) draft.clientId = '';
    save(); closeSheet(); render('quiet'); buzz(); toast('Cliente excluído');
  },
  // Ana
  ana: () => anaOpen(),
  anastop: () => { if (ANA && anaPending(ANA.d)) anaHangUp(); else closeSheet(); },   // com serviço pela metade, a janela fica aberta pra salvar ou terminar na tela
  anatalk: () => anaTalk(),
  anasave: () => {
    const a = ANA; if (!a) return;
    const r = anaCommit(a);
    if (!r.ok) return toast(`Falta ${r.falta.join(', ')}`);
    anaHangUp(); toast('Serviço salvo');
  },
  anaform: () => {
    const a = ANA; if (!a) return; const d = a.d;
    if (d.clientId) draft.clientId = d.clientId;
    if (d.items.length) draft.items = d.items.map(i => ({...i}));
    if (d.paidNow !== null){ draft.paidNow = d.paidNow; draft.payMethod = d.payMethod || ''; if (!d.paidNow && d.due) draft.due = d.due; }
    closeSheet(); go('newsale');
  }
};
function updTotal(){ const t = brl(draft.items.reduce((s,i)=>s+i.qty*i.price,0)); const e = $('#sbTotal'); if (e) e.textContent = t; return t; }
function keepCart(){ $('#cart').innerHTML = cartHTML(draft.items.reduce((t,i)=>t+i.qty*i.price,0)); updTotal(); }

document.addEventListener('click', ev => {
  if (ev.target.id === 'ns-due' && ev.target.showPicker && matchMedia('(hover:hover) and (pointer:fine)').matches){ try { ev.target.showPicker(); } catch(e){} }
  const t = ev.target.closest('[data-act],[data-tab]'); if (!t) return;
  if (t.dataset.tab) return go(t.dataset.tab);
  if (t.tagName==='INPUT' && t.type!=='checkbox') return;
  A[t.dataset.act]?.(t.dataset);
});
function pickClient(id){ draft.clientId = id; const p = $('#pickIn'); if (p) p.innerHTML = pickHTML(); }
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id==='q') $('#clist').innerHTML = clientRows(t.value);
  if (t.id==='pq') $('#plist').innerHTML = productRows(t.value);
  if (t.id==='ns-due' && t.value) setDue(t.value);
  if (t.id==='ns-client') pickClient(t.value);
  if (t.dataset?.act==='price'){ draft.items[t.dataset.i].price = +t.value || 0; const v = updTotal(), tot = $('#cart .total .val'); if (tot) tot.textContent = v; }
});
document.addEventListener('change', ev => { if (ev.target.id === 'ns-client') pickClient(ev.target.value); });
document.addEventListener('keydown', ev => {
  if (ev.key==='Escape'){ if (AL) closeAlarm(); else closeSheet(); }
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase()==='k' && $('#app')){ ev.preventDefault(); palette(); }
  else if (!typing && ev.key==='[' && $('#app')) toggleSide();
  else if (!typing && ev.key==='/' && $('#app')){ ev.preventDefault(); palette(); }
});
document.addEventListener('pointermove', ev => {
  const g = ev.target.closest && ev.target.closest('.glass'); if (!g) return;
  const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); g.style.setProperty('--my', (ev.clientY - r.top) + 'px');
}, {passive:true});
let hiddenAt = 0;
document.addEventListener('visibilitychange', async () => {
  if (document.hidden){ hiddenAt = Date.now(); if (ANA && ANA.s) anaHangUp(); return; }   // saiu do app: a Ana desliga
  if (!$('#main')) return;
  if (hiddenAt && Date.now() - hiddenAt > 60000 && navigator.onLine && db.uid && !db.pending && !syncing){
    // busca o que mudou na nuvem; se a pessoa mexeu em algo enquanto isso, não sobrescreve
    const v = editVer;
    const refresh = fetchRemote().then(r => {
      if (editVer !== v || db.pending || syncing) return;
      applyRemote(r); dataVer++; netFailed = false;
      if (!AL && !document.querySelector('.sheet,.pal') && tab !== 'newsale') render('quiet');
    }).catch(e => console.warn('atualizar', e));
    await Promise.race([refresh, new Promise(r => setTimeout(r, 3000))]);
  }
  alarmCheck();
});

/* ---------- Ana: assistente de voz (ElevenLabs) ----------
   A voz, o ouvido e a cabeça da Ana ficam na ElevenLabs. As mãos dela são as ferramentas daqui de baixo:
   rodam no próprio celular, mexem no caderno e devolvem o resultado pra ela falar.
   Não tem chave secreta no site: o agente só aceita conversa que vem do endereço do app e tem limite por dia. */
const ANA_AGENT = 'agent_1501m94nv711etsvwzgn1fyhkzjj';
const ANA_SDK = 'vendor/elevenlabs-client-1.37.1.js';
const ANA_VOICE_BACKUP = 'cgSgspJ2msm6clMCkdW9';   // voz pronta da ElevenLabs: reserva, se a voz brasileira não tocar no plano grátis
const WEEK_FULL = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
let ANA = null, anaSdk = null;

// números e dinheiro por extenso, pra Ana falar certinho ("novecentos e trinta e cinco reais")
const UNI = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
const DEZ = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
const CEN = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
function ate999(n){
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100), r = n % 100, p = [];
  if (c) p.push(CEN[c]);
  if (r) p.push(r < 20 ? UNI[r] : DEZ[Math.floor(r / 10)] + (r % 10 ? ' e ' + UNI[r % 10] : ''));
  return p.join(' e ');
}
function numExt(n){
  n = Math.floor(Math.abs(+n || 0));
  if (n < 20) return UNI[n];
  const mi = Math.floor(n / 1e6), mil = Math.floor(n % 1e6 / 1000), r = n % 1000, p = [];
  if (mi) p.push(mi === 1 ? 'um milhão' : ate999(mi) + ' milhões');
  if (mil) p.push(mil === 1 ? 'mil' : ate999(mil) + ' mil');
  if (r) p.push(ate999(r));
  const last = p.pop();
  return p.length ? p.join(' ') + (r && (r < 100 || r % 100 === 0) ? ' e ' : ' ') + last : last;   // "mil e cem", "mil duzentos e cinquenta"
}
function reais(v){
  const t = Math.round((+v || 0) * 100), r = Math.floor(t / 100), c = t % 100;
  const rs = r ? `${numExt(r)}${r >= 1e6 && r % 1e6 === 0 ? ' de' : ''} ${r === 1 ? 'real' : 'reais'}` : '';
  const cs = c ? `${numExt(c)} ${c === 1 ? 'centavo' : 'centavos'}` : '';
  return rs && cs ? `${rs} e ${cs}` : rs || cs || 'zero reais';
}
const spell = p => String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, '').split('').join(' ');   // placa letra por letra: "A B C 1 D 2 3"
function dataFalada(d){
  const dt = new Date(d + 'T12:00:00'), n = diffDays(d, today());
  return {falado:`${WEEK[dt.getDay()]}, dia ${dt.getDate()} de ${MONTHS_FULL[dt.getMonth()]}`,
          quando:n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 1 ? `daqui a ${numExt(n)} dias` : `${numExt(-n)} ${n === -1 ? 'dia' : 'dias'} atrás`};
}
const situacao = s => { const n = diffDays(s.due, today()); return n < 0 ? `atrasado há ${numExt(-n)} ${n === -1 ? 'dia' : 'dias'}` : n === 0 ? 'vence hoje' : n === 1 ? 'vence amanhã' : `vence daqui a ${numExt(n)} dias`; };
const situacaoTela = s => { const n = diffDays(s.due, today()); return n < 0 ? `${-n} ${plural(-n,'dia','dias')} de atraso` : n === 0 ? 'Vence hoje' : n === 1 ? 'Vence amanhã' : `Vence em ${n} dias`; };
const cap1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const capName = s => String(s || '').trim().split(/\s+/).filter(Boolean).map((w, i) => i && /^(da|de|do|das|dos|e)$/i.test(w) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');

// achar cliente e produto pelo que foi falado (sem acento, plural, erro pequeno de transcrição)
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set('o a os as do da dos das de e seu sua dona dono sr sra senhor senhora cliente um uma uns umas pro pra para no na com que foi'.split(' '));
const words = s => norm(s).split(' ').filter(w => w && !STOP.has(w));
const SYN = {trocar:'troca', troquei:'troca', remendar:'remendo', remendei:'remendo', consertar:'remendo', conserto:'remendo', consertei:'remendo', calibrar:'calibragem', calibrei:'calibragem',
             balancear:'balanceamento', balanceei:'balanceamento', alinhar:'alinhamento', alinhei:'alinhamento', camera:'camara', quatorze:'14'};
UNI.forEach((w, i) => { if (i) SYN[norm(w)] = String(i); });
const stem = w => /^\d+$/.test(w) || w.length < 4 ? w : w.replace(/(oes|aes)$/, 'ao').replace(/s$/, '');
const pwords = s => words(s).map(w => SYN[w] || stem(w));
function lev(a, b){
  if (a === b) return 0; if (!a.length || !b.length) return a.length || b.length;
  let prev = Array.from({length:b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++){ const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1)); prev = cur; }
  return prev[b.length];
}
function wsim(q, w){
  if (q === w) return 1;
  if (/^\d+$/.test(q) || /^\d+$/.test(w)) return 0;   // número tem que bater (aro 14 não é aro 15)
  if (q.length >= 3 && w.length >= 3 && (w.startsWith(q) || q.startsWith(w))) return .85;
  const s = 1 - lev(q, w) / Math.max(q.length, w.length);
  return s >= .7 ? s * .9 : 0;
}
const best = (q, list) => list.reduce((m, w) => Math.max(m, wsim(q, w)), 0);
function findClients(q){
  const qw = words(q), qp = norm(q).replace(/ /g, '');
  if (!qw.length) return [];
  return db.clients.map(c => {
    const pl = norm(c.plate).replace(/ /g, '');
    if (pl && qp.length >= 4 && pl.includes(qp)) return {c, s:1};
    const nw = words(c.name), vw = words(c.vehicle);
    let tot = 0, hit = false;
    qw.forEach(w => { const sn = best(w, nw), sv = best(w, vw) * .9; if (sn >= .8) hit = true; tot += Math.max(sn, sv); });
    return {c, s:tot / qw.length * (hit ? 1 : .8)};
  }).filter(x => x.s >= .55).sort((a, b) => b.s - a.s || a.c.name.localeCompare(b.c.name));
}
function pickFrom(list){
  const [a, b] = list;
  if (a && a.s >= .8 && (!b || a.s - b.s >= .15)) return {one:a.c, many:[]};
  return {one:null, many:list.slice(0, 4).map(x => x.c)};
}
const cInfo = c => { const d = debtOf(c.id); return {cliente_id:c.id, nome:c.name, veiculo:c.vehicle || '', placa:c.plate ? spell(c.plate) : '', deve_extenso:d ? reais(d) : 'nada'}; };
function matchProduct(q){
  const qw = pwords(q); if (!qw.length) return {};
  const l = db.products.map(p => {
    const pw = pwords(p.name), used = new Set(); let hit = 0;
    qw.forEach(w => { let bs = 0, bi = -1; pw.forEach((x, i) => { const s = wsim(w, x); if (s > bs){ bs = s; bi = i; } }); hit += bs; if (bi >= 0) used.add(bi); });
    const qc = hit / qw.length, pc = pw.length ? used.size / pw.length : 0;
    return {p, qc, pc, s:qc * .8 + pc * .2};
  }).filter(x => x.qc >= .6).sort((a, b) => b.s - a.s);
  if (!l.length) return {};
  const full = l.filter(x => x.qc >= .95);
  if (full.length === 1) return {p:full[0].p};
  if (full.length > 1){ const exact = full.filter(x => x.pc === 1); return exact.length === 1 ? {p:exact[0].p} : {opcoes:full.slice(0, 4).map(x => x.p)}; }
  if (l[0].qc >= .75 && (!l[1] || l[0].s - l[1].s >= .12)) return {p:l[0].p};
  return {opcoes:l.slice(0, 4).map(x => x.p)};
}

// o serviço que a Ana está montando (separado do formulário de Novo serviço)
const newAD = () => ({clientId:'', items:[], paidNow:null, payMethod:'', due:''});
const adTotal = d => d.items.reduce((t, i) => t + i.qty * i.price, 0);
const anaPending = d => !!(clientOf(d.clientId) || d.items.length);
const anaReady = d => !!clientOf(d.clientId) && d.items.length > 0 && (d.paidNow === true ? !!PAY[d.payMethod] : d.paidNow === false && !!d.due);
const cartOut = d => ({no_servico:d.items.map(i => `${i.qty} ${i.name}`), total:adTotal(d), total_extenso:reais(adTotal(d))});
function addItem(d, it, q){
  const same = d.items.find(i => (it.pid ? i.pid === it.pid : !i.pid && norm(i.name) === norm(it.name)) && i.price === it.price);
  if (same) same.qty += q; else d.items.push({...it, qty:q});
}
// "dia 20" vira o próximo dia 20; "daqui a 15 dias", a data certa. Quem calcula é o app, nunca a IA.
function dueFrom({dia_do_mes, daqui_a_dias, data}){
  const t = today(), now = new Date(t + 'T12:00:00');
  if (typeof data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data)){
    const dt = new Date(data + 'T12:00:00');
    if (!isNaN(dt)){ let s = iso(dt); if (s < t){ dt.setFullYear(now.getFullYear()); s = iso(dt); if (s < t){ dt.setFullYear(now.getFullYear() + 1); s = iso(dt); } } return s; }
  }
  if (daqui_a_dias !== undefined && daqui_a_dias !== null && daqui_a_dias !== '' && +daqui_a_dias >= 0) return addDays(t, Math.round(+daqui_a_dias));
  const n = Math.round(+dia_do_mes);
  if (n >= 1 && n <= 31){
    const y = now.getFullYear(), m = now.getMonth() + (n <= now.getDate() ? 1 : 0);
    return iso(new Date(y, m, Math.min(n, new Date(y, m + 1, 0).getDate()), 12));
  }
  return '';
}
const yes = v => v === true || v === 'true';

// as ferramentas que a Ana chama. Cada uma devolve um objeto que vira o texto que ela lê.
const ANA_TOOLS = {
  buscar_cliente(a, {nome}){
    const {one, many} = pickFrom(findClients(nome));
    if (one){ a.d.clientId = one.id; a.info = null; return {achou:1, escolhido:cInfo(one)}; }
    if (many.length){ a.info = {type:'pick', list:many.map(c => c.id)};
      return {achou:many.length, opcoes:many.map(cInfo), mensagem:many.length === 1 ? 'Não tenho certeza se é esse. Confirme com o dono e chame escolher_cliente.' : 'Pergunte qual deles e depois chame escolher_cliente.'}; }
    return {achou:0, mensagem:'Não tem cliente com esse nome. Pergunte se quer cadastrar.'};
  },
  escolher_cliente(a, {cliente_id}){
    const c = clientOf(cliente_id); if (!c) return {ok:false, mensagem:'Esse cliente não existe. Use um cliente_id que veio de buscar_cliente.'};
    a.d.clientId = c.id; if (a.info?.type === 'pick') a.info = null;
    return {ok:true, escolhido:cInfo(c)};
  },
  cadastrar_cliente(a, {nome, veiculo, placa, telefone}){
    const name = capName(nome); if (!name) return {ok:false, mensagem:'Falta o nome do cliente.'};
    const twin = db.clients.find(c => norm(c.name) === norm(name));
    if (twin){ a.d.clientId = twin.id; a.info = null; return {ok:true, ja_existia:true, escolhido:cInfo(twin), mensagem:'Esse cliente já estava cadastrado e foi escolhido.'}; }
    const c = {id:uid(), name, phone:String(telefone || '').replace(/\D/g, ''), neighborhood:'', vehicle:cap1(String(veiculo || '').trim()), plate:String(placa || '').toUpperCase().replace(/[^A-Z0-9]/g, '')};
    db.clients.push(c); save(); a.d.clientId = c.id; a.info = null; anaAfter();
    return {ok:true, escolhido:cInfo(c)};
  },
  adicionar_itens(a, {itens}){
    const out = {adicionados:[], duvidas:[], sem_preco:[]};
    (Array.isArray(itens) ? itens : []).forEach(it => {
      const nome = String(it?.nome || '').trim(); if (!nome) return;
      const q = Math.max(1, Math.round(+it.quantidade || 1)), pr = it.preco === undefined || it.preco === null || it.preco === '' || !(+it.preco >= 0) ? null : +it.preco;
      const m = matchProduct(nome);
      if (m.p){ const price = pr ?? m.p.price; addItem(a.d, {pid:m.p.id, name:m.p.name, price}, q); out.adicionados.push({nome:m.p.name, quantidade:q, preco_extenso:reais(price), subtotal_extenso:reais(price * q)}); }
      else if (m.opcoes) out.duvidas.push({falado:nome, opcoes:m.opcoes.map(p => `${p.name} (${reais(p.price)})`)});
      else if (pr !== null){ const nm = cap1(nome); addItem(a.d, {pid:null, name:nm, price:pr}, q); out.adicionados.push({nome:nm, quantidade:q, preco_extenso:reais(pr), subtotal_extenso:reais(pr * q)}); }
      else out.sem_preco.push({falado:nome});
    });
    if (out.sem_preco.length) out.mensagem = 'Os itens em sem_preco não estão cadastrados: pergunte o preço de cada um.';
    return {...out, ...cartOut(a.d)};
  },
  alterar_item(a, {nome, quantidade, preco}){
    const d = a.d; if (!d.items.length) return {ok:false, mensagem:'Ainda não tem item no serviço.'};
    const qw = pwords(nome);
    const sc = d.items.map((i, k) => ({k, s:qw.length ? qw.reduce((t, w) => t + best(w, pwords(i.name)), 0) / qw.length : 0})).sort((x, y) => y.s - x.s);
    if (sc[0].s < .5) return {ok:false, mensagem:'Não achei esse item no serviço.', ...cartOut(d)};
    const it = d.items[sc[0].k], hasQ = quantidade !== undefined && quantidade !== null && quantidade !== '';
    if (hasQ && Math.round(+quantidade) <= 0){ d.items.splice(sc[0].k, 1); return {ok:true, removido:it.name, ...cartOut(d)}; }
    if (hasQ) it.qty = Math.round(+quantidade);
    if (preco !== undefined && preco !== null && preco !== '' && +preco >= 0) it.price = +preco;
    return {ok:true, item:{nome:it.name, quantidade:it.qty, preco_extenso:reais(it.price)}, ...cartOut(d)};
  },
  definir_pagamento(a, p){
    const d = a.d;
    if (yes(p.pago_agora)){
      d.paidNow = true; d.due = '';
      if (!PAY[p.forma]){ d.payMethod = ''; return {ok:false, falta:'forma', mensagem:'Pergunte se foi no Pix, em dinheiro ou no cartão.'}; }
      d.payMethod = p.forma; return {ok:true, pago_agora:true, forma_falada:PAY_TXT[p.forma]};
    }
    const due = dueFrom(p);
    if (!due) return {ok:false, falta:'data', mensagem:'Pergunte o dia combinado para pagar.'};
    d.paidNow = false; d.payMethod = ''; d.due = due;
    const f = dataFalada(due); return {ok:true, pago_agora:false, vence:due, vence_falado:f.falado, quando:f.quando};
  },
  salvar_servico(a, {confirmado}){
    if (!yes(confirmado)) return {ok:false, mensagem:'Antes de salvar, pergunte ao dono se pode salvar.'};
    const r = anaCommit(a);
    if (!r.ok) return {ok:false, falta:r.falta, mensagem:`Ainda falta ${r.falta.join(', ')}.`};
    return {ok:true, mensagem:'Serviço salvo no caderno.', cliente:r.c.name, total_extenso:reais(r.s.total)};
  },
  consultar_atrasados(a){
    const late = lateSales(), g = {};
    late.forEach(s => { const x = g[s.clientId] = g[s.clientId] || {total:0, dias:0}; x.total += s.total; x.dias = Math.max(x.dias, -diffDays(s.due, today())); });
    const rows = Object.entries(g).map(([id, v]) => ({c:clientOf(id), ...v})).filter(x => x.c).sort((x, y) => y.total - x.total);
    a.info = {type:'late', rows:rows.map(x => ({id:x.c.id, total:x.total, dias:x.dias}))};
    if (!rows.length) return {quantidade_clientes:0, mensagem:'Ninguém está atrasado. Tudo em dia!'};
    return {quantidade_clientes:rows.length, total_extenso:reais(sum(late)),
      clientes:rows.slice(0, 5).map(x => ({nome:x.c.name, deve_extenso:reais(x.total), dias_de_atraso:x.dias})), outros_na_tela:Math.max(0, rows.length - 5)};
  },
  consultar_cliente(a, {nome}){
    const {one, many} = pickFrom(findClients(nome));
    if (!one){
      if (many.length){ a.info = {type:'pick', list:many.map(c => c.id)}; return {achou:many.length, opcoes:many.map(cInfo), mensagem:'Pergunte qual deles e chame consultar_cliente de novo com o nome completo.'}; }
      return {achou:0, mensagem:'Não achei esse cliente.'};
    }
    const open = unpaid().filter(s => s.clientId === one.id), last = db.sales.filter(s => s.clientId === one.id).sort((x, y) => y.date.localeCompare(x.date))[0];
    a.info = {type:'client', id:one.id};
    return {...cInfo(one),
      em_aberto:open.map(s => ({venda_id:s.id, itens:s.items.map(i => `${i.qty} ${i.name}`).join(', '), valor_extenso:reais(s.total), combinado:dataFalada(s.due).falado, situacao:situacao(s)})),
      ultimo_servico:last ? {quando:dataFalada(last.date).falado, itens:last.items.map(i => `${i.qty} ${i.name}`).join(', '), valor_extenso:reais(last.total), pago:last.paid} : null};
  },
  registrar_pagamento(a, {cliente_id, forma, venda_ids, confirmado}){
    if (!yes(confirmado)) return {ok:false, mensagem:'Confirme com o dono antes de registrar.'};
    const c = clientOf(cliente_id); if (!c) return {ok:false, mensagem:'Cliente não encontrado. Use o cliente_id que veio de consultar_cliente.'};
    if (!PAY[forma]) return {ok:false, mensagem:'Pergunte se foi no Pix, em dinheiro ou no cartão.'};
    let open = unpaid().filter(s => s.clientId === c.id);
    if (Array.isArray(venda_ids) && venda_ids.length) open = open.filter(s => venda_ids.includes(s.id));
    if (!open.length) return {ok:false, mensagem:'Esse cliente não tem nada em aberto.'};
    open.forEach(s => { s.paid = true; s.paidAt = today(); s.payMethod = forma; });
    save(); anaAfter(); confetti(); buzz(); SND.ok();
    a.info = {type:'paid', id:c.id, total:sum(open), forma};
    const rest = debtOf(c.id);
    return {ok:true, pagos:open.length, valor_extenso:reais(sum(open)), forma_falada:PAY_TXT[forma], ainda_deve_extenso:rest ? reais(rest) : 'nada'};
  }
};
function anaCommit(a){
  const d = a.d, c = clientOf(d.clientId), falta = [];
  if (!c) falta.push('o cliente');
  if (!d.items.length) falta.push('os itens');
  if (!(d.paidNow === true ? PAY[d.payMethod] : d.paidNow === false && d.due)) falta.push('o pagamento');
  if (falta.length) return {ok:false, falta};
  const s = commitSale({clientId:c.id, items:d.items, paidNow:d.paidNow, payMethod:d.payMethod, due:d.paidNow ? today() : d.due});
  a.saved = {name:c.name, total:s.total, paid:s.paid, method:s.payMethod, due:s.due};
  a.d = newAD(); a.info = null;
  anaAfter(); if (s.paid) confetti(); buzz(); SND.ok();
  return {ok:true, s, c};
}
// atualiza a tela que está por baixo (sem mexer no formulário de Novo serviço, se ele estiver aberto)
function anaAfter(){
  if (!$('#main')) return;
  if (tab !== 'newsale') return render('quiet');
  const late = lateSales().length, dot = $('#dot'); if (dot){ dot.hidden = !late; dot.textContent = late; }
}

// contexto que vai pra Ana no começo de cada conversa
function anaDraftText(d){
  const c = clientOf(d.clientId), p = [];
  if (c) p.push(`cliente ${c.name}${c.vehicle ? ` (${c.vehicle})` : ''}`);
  if (d.items.length) p.push(`itens: ${d.items.map(i => `${i.qty} ${i.name}`).join(', ')}; total ${reais(adTotal(d))}`);
  if (d.paidNow === true) p.push(d.payMethod ? `pago ${PAY_TXT[d.payMethod]}` : 'pago agora, falta dizer como');
  else if (d.paidNow === false && d.due) p.push(`fica pra ${dataFalada(d.due).falado}`);
  return p.join('; ');
}
function anaVars(d){
  const n = new Date();
  return {saudacao:greet(), hoje:`${WEEK_FULL[n.getDay()]}, ${n.getDate()} de ${MONTHS_FULL[n.getMonth()]} de ${n.getFullYear()}`,
    produtos:db.products.slice(0, 80).map(p => `${p.name}: ${reais(p.price)}`).join('\n') || 'Nenhum produto cadastrado ainda.',
    rascunho:anaDraftText(d) || 'nenhum'};
}
// conversa de novo com serviço pela metade: a Ana já começa de onde parou
function anaFirst(d){
  if (!anaPending(d)) return '';
  const c = clientOf(d.clientId), n = d.items.length;
  const got = [c && c.name.split(' ')[0], n && (n === 1 ? 'um item' : `${numExt(n)} itens`)].filter(Boolean).join(' e ');
  if (anaReady(d)) return `Vamos continuar: ${c.name.split(' ')[0]}, ${reais(adTotal(d))}, ${d.paidNow ? 'pago ' + PAY_TXT[d.payMethod] : 'pra ' + dataFalada(d.due).falado}. Posso salvar?`;
  const q = !c ? 'Qual é o cliente?' : !n ? 'O que foi feito?' : 'Pagou agora ou fica pra quando?';
  return `Vamos continuar: já anotei ${got}. ${q}`;
}
// nomes dos clientes e dos produtos ajudam o ouvido da Ana a entender certo
function anaKeywords(){
  const out = new Set(['Pix', 'fiado', 'aro', 'balanceamento', 'alinhamento', 'calibragem', 'remendo', 'câmara de ar']);
  db.clients.forEach(c => String(c.name || '').split(/\s+/).forEach(w => { w = w.replace(/[^\p{L}\p{N}-]/gu, ''); if (w.length >= 3 && !/^(das|dos)$/i.test(w)) out.add(w); }));
  db.products.forEach(p => { const n = String(p.name || '').replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N} -]/gu, '').replace(/\s+/g, ' ').trim(); if (n.length >= 3) out.add(n.slice(0, 40)); });
  return [...out].slice(0, 50);
}
function anaVoice(){ try { const v = JSON.parse(localStorage.getItem('bsc_ana_voice') || 'null'); return v && Date.now() - v.at < 3 * 864e5 ? v.v : ''; } catch(e){ return ''; } }
function anaVoiceKeep(v){ try { localStorage.setItem('bsc_ana_voice', JSON.stringify({v, at:Date.now()})); } catch(e){} }

function loadAnaSdk(){
  if (window.ElevenLabsClient) return Promise.resolve(window.ElevenLabsClient);
  return anaSdk = anaSdk || new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = ANA_SDK; sc.async = true;
    sc.onload = () => { if (window.ElevenLabsClient) res(window.ElevenLabsClient); else { anaSdk = null; rej(new Error('sdk')); } };
    sc.onerror = () => { anaSdk = null; sc.remove(); rej(new Error('sdk')); };
    document.head.append(sc);
  });
}
const live = s => !!ANA && ANA.s === s && !s.closing;
function anaTools(s){
  const out = {};
  Object.entries(ANA_TOOLS).forEach(([k, fn]) => out[k] = async p => {
    if (!live(s)) return {ok:false, mensagem:'A conversa foi encerrada.'};
    let r; try { r = fn(ANA, p || {}); } catch(e){ console.warn('ana', k, e); r = {ok:false, mensagem:'Deu um erro no app. Sugira terminar pela tela.'}; }
    anaRender(); return r;
  });
  return out;
}

function anaOpen(){
  if (ANA) return;
  hardClose();
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.dataset.act = 'close';
  const el = document.createElement('div'); el.className = 'sheet ana'; el.id = 'ana';
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'ana-t');
  el.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="cbtn x" data-act="close" aria-label="Fechar">${icon('x')}</button>
    <div class="ana-top"><div class="ana-orb" aria-hidden="true"><i class="glow"></i><i class="lis"></i><span class="disc">${icon('wheel')}</span></div>
      <h2 class="ana-name" id="ana-t">Ana</h2><p class="ana-st" id="ana-st" role="status"></p></div>
    <div class="ana-talk"><p class="ana-say" id="ana-say"></p><p class="ana-you" id="ana-you"></p></div>
    <div class="ana-panel" id="ana-panel"></div>
    <div class="ana-foot" id="ana-foot"></div>`;
  document.body.append(bg, el);
  ANA = {el, d:newAD(), info:null, saved:null, s:null, st:'connecting', say:'', you:'', err:'', raf:0};
  pushOverlay();
  anaTalk();
}
async function anaTalk(opt = {}){
  const a = ANA; if (!a || a.s) return;
  const s = a.s = {conv:null, heard:false, connected:0, err:'', closing:false, voice:opt.voice || anaVoice(), lite:!!opt.lite};
  a.st = 'connecting'; a.err = ''; a.say = ''; a.you = ''; anaRender();
  if (!navigator.onLine) return anaFail(s, 'offline');
  let SDK; try { SDK = await loadAnaSdk(); } catch(e){ return anaFail(s, 'net'); }
  if (!live(s)) return;
  // pede o microfone antes: o aviso do navegador aparece na hora e, se for negado, dá pra explicar o que fazer
  if (!navigator.mediaDevices?.getUserMedia) return anaFail(s, 'nomic');
  try { const m = await navigator.mediaDevices.getUserMedia({audio:true}); m.getTracks().forEach(t => t.stop()); }
  catch(e){ return anaFail(s, /NotAllowed|Security|Permission/i.test(e?.name || '') ? 'mic' : 'nomic'); }
  if (!live(s)) return;
  const ov = {}, first = anaFirst(a.d);
  if (!s.lite) ov.asr = {keywords:anaKeywords()};
  if (s.voice) ov.tts = {voiceId:s.voice};
  if (first) ov.agent = {firstMessage:first};
  try {
    const conv = await SDK.Conversation.startSession({
      agentId:ANA_AGENT, connectionType:'websocket', dynamicVariables:anaVars(a.d), overrides:ov, clientTools:anaTools(s),
      onConnect: () => { if (!live(s)) return; s.connected = Date.now(); a.st = 'listening'; anaRender(); anaLoop(); },
      onModeChange: ({mode}) => { if (!live(s)) return; if (mode === 'speaking') anaHeard(s); a.st = mode === 'speaking' ? 'speaking' : 'listening'; anaRender(); },
      onMessage: m => { if (!live(s) || !m?.message) return; if (m.role === 'user' || m.source === 'user') a.you = m.message; else { a.say = m.message; anaHeard(s); } anaRender(); },
      onError: msg => { s.err = String(msg || s.err || ''); },
      onDisconnect: det => anaGone(s, det)
    });
    s.conv = conv;
    if (s.closing) try { conv.endSession(); } catch(e){}
  } catch(e){
    s.err = String(e?.message || e || '');
    // a conversa nem começou: se foi por causa dos nomes pro ouvido, tenta de novo sem eles
    if (live(s) && !s.lite && /keyword|override|asr|invalid|validation|422/i.test(s.err)){ a.s = null; return anaTalk({voice:s.voice, lite:true}); }
    anaFail(s, /quota|limit|exceed|credit|concurren|too many/i.test(s.err) ? 'limit' : 'start');
  }
}
function anaHeard(s){ if (s.heard) return; s.heard = true; if (s.voice === ANA_VOICE_BACKUP && !anaVoice()) anaVoiceKeep(s.voice); }
function anaGone(s, det){
  const a = ANA; if (!a || a.s !== s) return;
  a.s = null; cancelAnimationFrame(a.raf); a.el.querySelector('.ana-orb')?.style.setProperty('--lv', 0);
  if (det?.reason === 'error') s.err = s.err || det.message || '';
  // caiu logo depois de conectar e a Ana nem falou: pode ser a voz brasileira não liberada no plano grátis. Tenta uma vez com a voz reserva.
  if (!s.heard && s.connected && s.voice !== ANA_VOICE_BACKUP && Date.now() - s.connected < 20000 && !/quota|limit|exceed|credit|concurren/i.test(s.err)) return anaTalk({voice:ANA_VOICE_BACKUP});
  if (!s.heard) return anaFail(s, /quota|limit|exceed|credit|concurren|too many/i.test(s.err) ? 'limit' : 'start');
  a.st = 'ended'; anaRender();
}
const ANA_ERR = {
  offline:'Sem internet. A Ana precisa de internet pra conversar.',
  net:'Não consegui carregar a Ana. Confira a internet e tente de novo.',
  mic:'O microfone está bloqueado. No Chrome, abra Configurações, Configurações do site, Microfone, e libere este app.',
  nomic:'Não consegui usar o microfone do celular.',
  limit:'A Ana chegou no limite de uso por agora. Dá pra lançar pela tela normalmente.',
  start:'Não consegui falar com a Ana agora. Tente de novo daqui a pouco.'
};
function anaFail(s, kind){
  const a = ANA; if (!a || (a.s && a.s !== s)) return;
  a.s = null; s.closing = true; try { s.conv?.endSession(); } catch(e){}
  cancelAnimationFrame(a.raf);
  a.st = 'error'; a.err = ANA_ERR[kind] || ANA_ERR.start; anaRender();
  if (s.err) console.warn('ana', kind, s.err);
}
// desliga a conversa e deixa a janela aberta (pra salvar, terminar na tela ou falar de novo)
function anaHangUp(){
  const a = ANA; if (!a) return;
  const s = a.s; a.s = null;
  if (s){ s.closing = true; try { s.conv?.endSession(); } catch(e){} }
  cancelAnimationFrame(a.raf); a.el.querySelector('.ana-orb')?.style.setProperty('--lv', 0);
  if (a.st !== 'error') a.st = 'ended';
  anaRender();
}
// fecha tudo: chamado quando a janela some (Fechar, voltar do Android, Esc)
function anaStop(){
  const a = ANA; if (!a) return; ANA = null;
  const s = a.s; a.s = null;
  if (s){ s.closing = true; try { s.conv?.endSession(); } catch(e){} }
  cancelAnimationFrame(a.raf);
}
// a roda da Ana pulsa com a voz dela; o anel branco mexe com a voz de quem fala
function anaLoop(){
  const a = ANA; if (!a) return; cancelAnimationFrame(a.raf);
  if (reduceMotion()) return;
  const orb = a.el.querySelector('.ana-orb'); let lv = 0;
  const f = () => {
    if (ANA !== a || !a.s) return;
    let v = 0; const c = a.s.conv;
    if (c){ try { v = a.st === 'speaking' ? c.getOutputVolume() : a.st === 'listening' ? c.getInputVolume() : 0; } catch(e){} }
    lv += (Math.min(1, (+v || 0) * 2.4) - lv) * .25;
    orb.style.setProperty('--lv', lv.toFixed(3));
    a.raf = requestAnimationFrame(f);
  };
  a.raf = requestAnimationFrame(f);
}

const ANA_ST = {connecting:'Conectando…', listening:'Pode falar', speaking:'Ana está falando', ended:'Conversa encerrada', error:'Não deu certo'};
const setTxt = (n, t) => { if (n && n.textContent !== t) n.textContent = t; };
const setHTML = (n, h) => { if (n && n._h !== h){ n._h = h; n.innerHTML = h; } };
function anaRender(){
  const a = ANA; if (!a) return; const el = a.el;
  el.dataset.st = a.st;
  setTxt(el.querySelector('#ana-st'), ANA_ST[a.st]);
  setTxt(el.querySelector('#ana-say'), a.st === 'error' ? a.err : a.say);
  setTxt(el.querySelector('#ana-you'), a.you ? `Você: “${a.you}”` : a.st === 'error' || a.say ? '' : 'Pode falar tudo de uma vez, tipo: “Marcos, dois pneus aro 15 e um balanceamento, fica pro dia 20”.');
  const panel = anaPanel(a); el.classList.toggle('full', !!panel);
  setHTML(el.querySelector('#ana-panel'), panel);
  setHTML(el.querySelector('#ana-foot'), a.st === 'ended' || a.st === 'error'
    ? `<button class="btn primary block" data-act="anatalk">${icon('mic')}${a.st === 'error' ? 'Tentar de novo' : 'Falar de novo'}</button><button class="btn block ghost" data-act="close">Fechar</button>`
    : `<button class="btn block" data-act="anastop">Encerrar conversa</button>`);
}
const cliLine = c => esc([c.vehicle, c.plate && 'placa ' + c.plate].filter(Boolean).join(', ') || 'Sem veículo cadastrado');
function anaPanel(a){
  const d = a.d, c = clientOf(d.clientId), out = [];
  if (c || d.items.length || d.paidNow !== null){
    const tot = adTotal(d);
    const head = c ? `<div class="ac-cli"><span class="avatar">${esc(ini(c.name))}</span><span class="grow"><span class="title one">${esc(c.name)}</span><span class="sub one">${cliLine(c)}</span></span></div>`
                   : `<div class="ac-cli wait"><span class="avatar">${icon('users')}</span><span class="grow"><span class="title">Cliente</span><span class="sub">Fale o nome do cliente</span></span></div>`;
    const items = d.items.length
      ? `<div class="ac-items">${d.items.map(i => `<div class="ac-it"><span class="q num">${i.qty}x</span><span class="grow one">${esc(i.name)}</span><b class="num">${brl(i.qty * i.price)}</b></div>`).join('')}<div class="ac-tot"><span>Total</span><b class="num">${brl(tot)}</b></div></div>`
      : `<p class="ac-wait">Fale o que foi feito</p>`;
    let pay;
    if (d.paidNow === true) pay = `<div class="ac-pay ok">${icon(PAY[d.payMethod]?.[1] || 'check')}<span>${d.payMethod ? 'Pago ' + PAY_TXT[d.payMethod] : 'Pago agora, falta dizer como'}</span></div>`;
    else if (d.paidNow === false && d.due){ const [x, y] = dueParts(d.due); pay = `<div class="ac-pay">${icon('cal')}<span>Fica pra ${x}, ${y}</span></div>`; }
    else pay = `<div class="ac-pay wait">${icon('clock')}<span>Falta o pagamento</span></div>`;
    out.push(`<div class="glass ana-card">${head}${items}${pay}<div class="ac-acts"><button class="btn primary block" data-act="anasave"${anaReady(d) ? '' : ' disabled'}>${icon('check')}Salvar serviço</button><button class="btn ghost block" data-act="anaform">${icon('edit')}Terminar na tela</button></div></div>`);
  } else if (a.saved){
    const v = a.saved;
    out.push(`<div class="glass ana-card done"><span class="isq green">${icon('check')}</span><span class="grow"><span class="title">Serviço salvo</span><span class="sub">${esc(v.name)}, ${brl(v.total)}, ${v.paid ? 'pago ' + PAY_TXT[v.method] : 'fica pra ' + dm(v.due)}</span></span></div>`);
  }
  const i = a.info;
  if (i?.type === 'late') out.push(i.rows.length
    ? `<div class="glass ana-card"><h3>Atrasados <span class="count num">${i.rows.length}</span></h3>${i.rows.map(r => { const k = clientOf(r.id); return k ? `<div class="ac-row"><span class="avatar">${esc(ini(k.name))}</span><span class="grow"><span class="title one">${esc(k.name)}</span><span class="sub">${r.dias} ${plural(r.dias,'dia','dias')} de atraso</span></span><b class="num late">${brl(r.total)}</b></div>` : ''; }).join('')}</div>`
    : `<div class="glass ana-card done"><span class="isq green">${icon('check')}</span><span class="grow"><span class="title">Ninguém atrasado</span><span class="sub">Tudo em dia!</span></span></div>`);
  if (i?.type === 'pick') out.push(`<div class="glass ana-card"><h3>Qual deles?</h3>${i.list.map(id => { const k = clientOf(id); return k ? `<div class="ac-row"><span class="avatar">${esc(ini(k.name))}</span><span class="grow"><span class="title one">${esc(k.name)}</span><span class="sub one">${cliLine(k)}</span></span></div>` : ''; }).join('')}</div>`);
  if (i?.type === 'client'){ const k = clientOf(i.id); if (k){ const open = unpaid().filter(s => s.clientId === k.id), debt = sum(open);
    out.push(`<div class="glass ana-card"><div class="ac-cli"><span class="avatar">${esc(ini(k.name))}</span><span class="grow"><span class="title one">${esc(k.name)}</span><span class="sub one">${debt ? `Deve ${brl(debt)}` : 'Não deve nada'}</span></span></div>${open.map(s => `<div class="ac-row"><span class="grow"><span class="title one">${esc(s.items.map(x => `${x.qty}x ${x.name}`).join(', '))}</span><span class="sub">${situacaoTela(s)}</span></span><b class="num${status(s) === 'late' ? ' late' : ''}">${brl(s.total)}</b></div>`).join('')}</div>`); } }
  if (i?.type === 'paid'){ const k = clientOf(i.id); out.push(`<div class="glass ana-card done"><span class="isq green">${icon('check')}</span><span class="grow"><span class="title">Pagamento registrado</span><span class="sub">${esc(k ? k.name : '')}, ${brl(i.total)} ${PAY_TXT[i.forma]}</span></span></div>`); }
  return out.join('');
}

/* ---------- Login (Supabase Auth) ---------- */
function lockScreen(mode='in', msg=''){
  const up = mode==='up', ok = msg.startsWith('✓');
  $('#root').innerHTML = `<div class="login">
    <div class="lg-brand"><div class="logo">${icon('wheel')}</div><div><span class="wordmark">Silva Campos</span><small>Borracharia em Itapetininga</small></div></div>
    <div class="lg-copy"><h1>${up ? 'Crie o acesso da borracharia.' : 'Seu caderno de fiado, agora no celular.'}</h1>
      <p>${up ? 'Use o e-mail do dono. A senha precisa ter pelo menos 6 caracteres.' : 'Veja quem paga hoje, quem atrasou e cobre pelo WhatsApp em um toque.'}</p></div>
    <div class="glass lg-card">
      <div class="field"><label for="em">E-mail</label><div class="ifield">${icon('mail')}<input class="input" id="em" type="email" autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="seu@email.com"></div></div>
      <div class="field"><label for="pw">Senha${up ? ' (mínimo 6 caracteres)' : ''}</label><div class="ifield pw">${icon('lock')}<input class="input" id="pw" type="password" autocomplete="${up?'new-password':'current-password'}"><button type="button" class="eye" id="eye" aria-label="Mostrar senha" aria-pressed="false">${icon('eye')}</button></div></div>
      <p id="err" class="${ok?'ok':''}" role="alert">${esc(msg.replace(/^✓\s*/, ''))}</p>
      <button class="btn primary block" id="go">${up?'Criar acesso':'Entrar'}</button>
      <button class="btn ghost block" id="sw">${up?'Já tenho acesso':'Primeira vez? Criar acesso'}</button></div></div>`;
  scene('login', true);
  const say = m => { const e = $('#err'); e.classList.remove('ok'); e.textContent = m; };
  const submit = async () => {
    const email = $('#em').value.trim(), password = $('#pw').value;
    if (!email || password.length < 6) return say('Coloque o e-mail e uma senha de pelo menos 6 caracteres.');
    $('#go').disabled = true;
    const r = up ? await sb.auth.signUp({email, password}) : await sb.auth.signInWithPassword({email, password});
    $('#go').disabled = false;
    if (r.error){
      const m = r.error.message || '';
      return say(/invalid login/i.test(m) ? 'E-mail ou senha errados.' : /already registered/i.test(m) ? 'Esse e-mail já tem acesso. Toque em "Já tenho acesso".' : /rate limit/i.test(m) ? 'Muitas tentativas. Espera um pouco e tenta de novo.' : /not confirmed/i.test(m) ? 'Falta confirmar o e-mail. Abre o e-mail que enviamos e toca no link.' : 'Não deu certo: ' + m);
    }
    if (r.data.session){ showSplash($('#root .login .logo')); return setTimeout(start, 420); }
    lockScreen('in', '✓ Enviamos um e-mail de confirmação. Confirma e depois entra aqui.');
  };
  $('#go').onclick = submit; $('#sw').onclick = () => lockScreen(up ? 'in' : 'up');
  $('#eye').onclick = () => { const p = $('#pw'), e = $('#eye'), show = p.type === 'password'; p.type = show ? 'text' : 'password';
    e.setAttribute('aria-pressed', show); e.setAttribute('aria-label', show ? 'Esconder senha' : 'Mostrar senha'); e.innerHTML = icon(show ? 'eyeOff' : 'eye'); p.focus(); };
  $('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  $('#em').addEventListener('keydown', e => { if (e.key === 'Enter') $('#pw').focus(); });
  hideSplash();
}

function applySide(){ let m = '0'; try { m = localStorage.getItem('bsc_side') || '0'; } catch(e){} document.body.classList.toggle('side-min', m==='1'); const c = $('#collapse'); if (c) c.setAttribute('aria-expanded', m==='1' ? 'false' : 'true'); }
function toggleSide(){ const min = !document.body.classList.contains('side-min'); try { localStorage.setItem('bsc_side', min ? '1' : '0'); } catch(e){} applySide(); setTimeout(() => scene(sc.name), 470); }
function boot(){
  $('#root').innerHTML = `<div id="app"><header class="top"><div class="brand"><button class="logo" data-act="alarm" aria-label="Ver pagamentos atrasados">${icon('wheel')}</button><div class="bt"><small class="syncs">${greet()}</small><h1>Silva Campos</h1></div></div>
    <div class="hbtns"><button class="cbtn" data-act="palette" aria-label="Buscar">${icon('search')}</button><button class="cbtn" data-act="logout" aria-label="Sair da conta">${icon('logout')}</button></div></header><main id="main"></main></div>
    <nav class="bottom" aria-label="Navegação">
      <div class="side-head"><div class="brand"><button class="logo" data-act="alarm" aria-label="Ver pagamentos atrasados">${icon('wheel')}</button><div class="bn"><h1>Silva Campos</h1><small class="syncs">${greet()}</small></div></div>
        <button id="collapse" class="cbtn" data-act="collapse" aria-label="Recolher ou abrir o menu" aria-expanded="true" data-tip="Recolher menu">${icon('chev')}</button></div>
      <button class="side-search" data-act="palette" data-tip="Buscar">${icon('search')}<span class="lb">Buscar</span><kbd>Ctrl K</kbd></button>
      <button class="side-ana" data-act="ana" data-tip="Falar com a Ana">${icon('mic')}<span class="lb">Falar com a Ana</span></button>
      <div class="bar edge">
        <button data-tab="home" data-tip="Início">${icon('home')}<span class="lb">Início</span></button>
        <button data-tab="clients" data-tip="Clientes">${icon('users')}<span class="lb">Clientes</span></button>
        <button data-tab="newsale" class="fab" aria-label="Novo serviço" data-tip="Novo serviço">${icon('plus')}<span class="lb">Novo serviço</span></button>
        <button data-tab="receivable" data-tip="A receber">${icon('wallet')}<span class="lb">A receber</span><span class="dot num" id="dot" hidden></span></button>
        <button data-tab="stock" data-tip="Estoque">${icon('box')}<span class="lb">Estoque</span></button></div>
      <div class="side-foot"><button data-act="logout" data-tip="Sair">${icon('logout')}<span class="lb">Sair da conta</span></button></div>
    </nav>`;
  document.body.dataset.view = tab; applySide(); render('silent'); scene(tab, true);
  try { history.replaceState({tab}, ''); } catch(e){}
}

async function start(){
  const {data:{session}} = await sb.auth.getSession();
  if (!session) return lockScreen();
  const c = readCache(), cached = !!(c && c.uid === session.user.id);
  db.uid = session.user.id;
  if (cached) db = Object.assign(db, c, {uid:db.uid});
  boot(); setStatus('loading');
  if (cached) hideSplash();
  try {
    if (db.pending) await sync();
    await loadRemote(); dataVer++; setStatus('ok');
    if (!introBusy){ render('quiet'); alarmCheck(); }
    if (db.pending) sync();
  } catch(e){ console.warn(e); netFailed = true; setStatus('off'); if (!introBusy) alarmCheck(); }
  hideSplash();
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
