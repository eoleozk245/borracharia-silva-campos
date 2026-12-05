/* Borracharia Silva Campos — Fiado Digital (PWA) */
'use strict';

/* ---------- Ícones (SVG, estilo único) ---------- */
const I = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><path d="M17 4a4 4 0 010 8M22 21c0-3-2-5-4-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
  box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
  wa:'<path d="M3 21l1.6-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trend:'<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  wheel:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="2.4"/><path d="M12 9.6V4.4M14.3 11.2l4.9-1.6M13.4 14l3 4.1M10.6 14l-3 4.1M9.7 11.2L4.8 9.6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  pix:'<path d="M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4z"/><path d="M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
  cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.1M18 14.5v.1"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const icon = (n, c='') => `<svg class="icon ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------- Utilitários ---------- */
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = v => (v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const pad = n => String(n).padStart(2,'0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const addDays = (s, n) => { const d = new Date(s+'T12:00:00'); d.setDate(d.getDate()+n); return iso(d); };
const fdate = s => s ? s.split('-').reverse().join('/') : '';
const diffDays = (a, b) => Math.round((new Date(a+'T12:00:00') - new Date(b+'T12:00:00')) / 864e5);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random()*16|0; return (c==='x'?r:(r&3|8)).toString(16); }));
const PAY = {pix:['Pix','pix'], cartao:['Cartão','card'], dinheiro:['Dinheiro','cash']};
const MONTHS = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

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
let db = {clients:[], products:[], sales:[], settings:{goal:5000}, trash:{products:[]}, pending:false, uid:null};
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
function setStatus(k){ const el = $('#sync'); if (el) el.textContent = {syncing:'Salvando…', ok:'Salvo na nuvem', off:'Sem conexão · sincroniza depois'}[k] || 'Fiado digital'; }

let saveTimer = null, syncing = false, again = false;
function save(){ db.pending = true; cache(); clearTimeout(saveTimer); saveTimer = setTimeout(sync, 300); }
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
    const g = JSON.stringify(db.settings.goal);
    if (snap.goal !== g){ const {error} = await sb.from('settings').upsert({owner:db.uid, goal:db.settings.goal}); if (error) throw error; snap.goal = g; }
    db.pending = false; cache(); setStatus('ok');
  } catch(e){ console.warn('sync', e); setStatus('off'); }
  syncing = false;
  if (again){ again = false; sync(); }
}
async function loadRemote(){
  const [c,p,s,g] = await Promise.all([
    sb.from('clients').select('*'), sb.from('products').select('*').order('name'),
    sb.from('sales').select('*'), sb.from('settings').select('goal').maybeSingle()]);
  const err = c.error || p.error || s.error || g.error; if (err) throw err;
  db.clients = c.data.map(M.clients.from); db.products = p.data.map(M.products.from); db.sales = s.data.map(M.sales.from);
  db.settings.goal = g.data ? +g.data.goal : 5000;
  for (const t of ['clients','products','sales']){ snap[t] = {}; db[t].forEach(x => { const r = M[t].to(x); snap[t][r.id] = JSON.stringify(r); }); }
  snap.goal = g.data ? JSON.stringify(db.settings.goal) : null;
  if (!db.products.length && !db.clients.length){ db.products = SEED_PRODUCTS; save(); }
  db.trash.products = []; cache();
}
window.addEventListener('online', () => { if (db.pending) sync(); });

/* ---------- Regras de negócio ---------- */
const clientOf = id => db.clients.find(c => c.id === id);
const status = s => s.paid ? 'paid' : s.due < today() ? 'late' : s.due === today() ? 'today' : 'future';
const unpaid = () => db.sales.filter(s => !s.paid).sort((a,b) => a.due.localeCompare(b.due));
const sum = a => a.reduce((t,s) => t + s.total, 0);
const debtOf = id => sum(db.sales.filter(s => s.clientId === id && !s.paid));
const monthKey = d => d.slice(0,7);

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

/* ---------- Estado de UI ---------- */
let tab = 'home';
let filter = 'all';
let cat = 'Todos';
let draft = {clientId:'', items:[], due:addDays(today(),30), paidNow:false, payMethod:''};

/* ---------- Telas ---------- */
const pageHead = (t, sub) => `<div class="hello page"><div class="hi">${t}</div><div class="sum">${sub}</div></div>`;
const step = (n, t) => `<h2 class="stp"><i>${n}</i>${t}</h2>`;
const views = {home, clients, newsale, receivable, stock};

function home(){
  const open = unpaid();
  const late = open.filter(s => status(s)==='late'), tod = open.filter(s => status(s)==='today');
  const mk = monthKey(today());
  const rec = sum(db.sales.filter(s => s.paid && s.paidAt && monthKey(s.paidAt)===mk));
  const goal = db.settings.goal || 1, pct = Math.min(rec/goal,1), C = 2*Math.PI*44;
  const lowStock = db.products.filter(p => p.stock !== null && p.stock <= p.min);

  // gráfico: recebido nos últimos 6 meses
  const now = new Date(), ms = [];
  for (let k=5;k>=0;k--){ const d = new Date(now.getFullYear(), now.getMonth()-k, 1); ms.push({key:`${d.getFullYear()}-${pad(d.getMonth()+1)}`, label:MONTHS[d.getMonth()], v:0}); }
  db.sales.filter(s => s.paid && s.paidAt).forEach(s => { const m = ms.find(x => x.key===monthKey(s.paidAt)); if (m) m.v += s.total; });
  const max = Math.max(...ms.map(m => m.v), 1);
  const bars = ms.map((m,i) => { const h = Math.max(m.v/max*110, m.v?4:0), x = 14+i*52;
    return `<g><rect class="bar" style="animation-delay:${i*70}ms" x="${x}" y="${130-h}" width="36" height="${h}" rx="9" fill="url(#g)"/>
      <text x="${x+18}" y="${124-h}" text-anchor="middle" fill="#F5F5F7" font-size="10" font-weight="700">${m.v?Math.round(m.v):''}</text>
      <text x="${x+18}" y="148" text-anchor="middle" fill="#A8A8B3" font-size="11">${m.label}</text></g>`; }).join('');

  // mais vendidos
  const tally = {};
  db.sales.forEach(s => s.items.forEach(i => tally[i.name] = (tally[i.name]||0) + i.qty));
  const top = Object.entries(tally).sort((a,b) => b[1]-a[1]).slice(0,5), tmax = top[0]?.[1] || 1;

  const row = s => saleCard(s, false);
  const hr = new Date().getHours(), hello = hr<12 ? 'Bom dia' : hr<18 ? 'Boa tarde' : 'Boa noite';
  const future = open.filter(s => status(s)==='future');
  const say = !open.length ? 'Nenhum fiado em aberto. Tudo em dia.' :
    [late.length ? `${late.length} atrasado${late.length>1?'s':''}` : '', tod.length ? `${tod.length} pra hoje` : ''].filter(Boolean).join(' e ') || `${open.length} em aberto, nenhum vencendo hoje`;
  // rosca: situação do que está em aberto
  const parts = [['Atrasado', sum(late), '#FF5A4F'], ['Hoje', sum(tod), '#FFB020'], ['Próximos', sum(future), '#F2F0EB']].filter(x => x[1] > 0);
  const R = 42, CC = 2*Math.PI*R, tot = parts.reduce((t,x) => t+x[1], 0) || 1; let cum = 0;
  const segs = parts.map(([n,v,c]) => { const len = v/tot*CC, o = -cum; cum += len;
    return `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${c}" stroke-width="16" stroke-dasharray="${Math.max(len-2,0)} ${CC}" stroke-dashoffset="${o}" transform="rotate(-90 60 60)"/>`; }).join('');
  // próximos 7 dias
  const wk = []; for (let k=0;k<7;k++){ const d = addDays(today(), k), dt = new Date(d+'T12:00:00'); wk.push({d, n:dt.getDate(), w:['D','S','T','Q','Q','S','S'][dt.getDay()], v:sum(open.filter(s => s.due===d))}); }
  const wmax = Math.max(...wk.map(x => x.v), 1);
  const week = wk.map((x,i) => `<div class="day ${i===0?'now':''}"><div class="amt num">${x.v ? Math.round(x.v) : ''}</div><div class="col"><i style="height:${x.v ? Math.max(x.v/wmax*100,8) : 3}%;animation-delay:${i*60}ms"></i></div><div class="w">${x.w}</div><div class="n num">${x.n}</div></div>`).join('');
  return `<div class="view">
  <div class="hello"><div class="hi">${hello}!</div><div class="sum">${say}</div></div>
  <div class="grid2 wide stagger">
    <div class="glass card stat hero"><div class="label">${icon('wallet')}Total a receber</div><div class="value num" data-count="${sum(open)}" data-money>${brl(0)}</div></div>
    <div class="glass card stat red ${late.length?'late':''}"><div class="label">${icon('alert')}Atrasado (${late.length})</div><div class="value num" data-count="${sum(late)}" data-money>${brl(0)}</div></div>
    <div class="glass card stat"><div class="label">${icon('clock')}Paga hoje (${tod.length})</div><div class="value num" data-count="${sum(tod)}" data-money>${brl(0)}</div></div>
    <div class="glass card stat"><div class="label">${icon('check')}Recebido no mês</div><div class="value num" data-count="${rec}" data-money>${brl(0)}</div></div>
  </div>

  ${!db.sales.length ? `<div class="glass card empty" style="margin-top:16px">${icon('wheel')}<p>Ainda não tem nenhum serviço lançado.<br>Toque no botão vermelho lá embaixo pra começar.</p></div>` : ''}

  ${late.length ? `<h2>Atrasados</h2><div class="list stagger">${late.slice(0,3).map(row).join('')}</div>` : ''}
  ${tod.length ? `<h2>Pagam hoje</h2><div class="list stagger">${tod.map(row).join('')}</div>` : ''}

  ${open.length ? `<div class="grid2 split" style="margin-top:20px">
    <div class="glass card donut-card"><div class="sub" style="margin-bottom:8px">Situação dos fiados</div>
      <div class="donut-wrap"><svg viewBox="0 0 120 120" class="donut" role="img" aria-label="Fiados em aberto por situação"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#1E1E21" stroke-width="16"/>${segs}</svg>
      <div class="dc"><b class="num">${open.length}</b><span>em aberto</span></div></div>
      <div class="legend">${parts.map(([n,v,c]) => `<div><i style="background:${c}"></i><span>${n}</span><b class="num">${brl(v)}</b></div>`).join('')}</div></div>
    <div class="glass card monitor"><div class="sub" style="margin-bottom:6px">Vencimentos nos próximos 7 dias</div><div class="week" role="img" aria-label="Valores a vencer em cada um dos próximos 7 dias">${week}</div></div>
  </div>` : ''}

  <h2>Recebimentos por mês</h2>
  <div class="glass card chart" role="img" aria-label="Gráfico de barras com o valor recebido nos últimos 6 meses">
    <svg viewBox="0 0 330 156"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4D45"/><stop offset="1" stop-color="#7a0300"/></linearGradient></defs>${bars}</svg>
  </div>

  <h2>Meta do mês</h2>
  <div class="glass card ring">
    <svg width="110" height="110" viewBox="0 0 110 110" role="img" aria-label="${Math.round(pct*100)}% da meta">
      <circle cx="55" cy="55" r="44" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="10"/>
      <circle class="p" cx="55" cy="55" r="44" fill="none" stroke="#E10600" stroke-width="10" stroke-linecap="round" transform="rotate(-90 55 55)" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-offset="${C*(1-pct)}" style="filter:drop-shadow(0 0 6px #E10600)"/>
      <text x="55" y="61" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">${Math.round(pct*100)}%</text>
    </svg>
    <div class="grow"><div class="sub">Recebido de ${brl(goal)}</div><button class="btn sm ghost" data-act="goal" style="margin-top:8px">${icon('edit')}Mudar meta</button></div>
  </div>

  <h2>Mais vendidos</h2>
  <div class="glass card">${top.length ? top.map(([n,q],i) => `<div class="hbar"><div class="t"><span>${esc(n)}</span><b class="num">${q}</b></div><div class="track"><div class="fill" style="width:${q/tmax*100}%;animation-delay:${i*90}ms"></div></div></div>`).join('') : '<div class="sub">Os mais vendidos aparecem aqui depois dos primeiros serviços.</div>'}</div>

  ${lowStock.length ? `<h2>Estoque baixo</h2><div class="glass card">${lowStock.map(p => `<div class="row" style="padding:8px 0">${icon('alert')}<span class="grow">${esc(p.name)}</span><span class="badge low">${p.stock} un.</span></div>`).join('')}</div>` : ''}
  </div>`;
}

function saleCard(s, withClient=true){
  const c = clientOf(s.clientId) || {name:'(cliente removido)'}, st = status(s), d = diffDays(s.due, today());
  const badge = st==='paid' ? `<span class="badge ok">${icon('check')}Pago</span>` :
    st==='late' ? `<span class="badge late">${icon('alert')}${-d} ${-d===1?'dia':'dias'} de atraso</span>` :
    st==='today' ? `<span class="badge today">${icon('clock')}Paga hoje</span>` : `<span class="badge">${icon('clock')}em ${d} dias</span>`;
  const pm = s.paid && s.payMethod && PAY[s.payMethod] ? `<span class="badge ok">${icon(PAY[s.payMethod][1])}${PAY[s.payMethod][0]}</span>` : '';
  return `<div class="glass ${st==='future'?'':'is-'+st}"><div class="row sale">
    <div class="avatar">${esc(c.name[0]||'?')}</div>
    <div class="grow"><div class="title">${esc(c.name)}</div><div class="sub">${esc(s.items.map(i=>`${i.qty}x ${i.name}`).join(', '))}</div>
    <div class="sub">${s.paid ? 'Pago em '+fdate(s.paidAt||s.due) : 'Vence '+fdate(s.due)}</div></div>
    <div class="right"><div class="title num">${brl(s.total)}</div>${pm || badge}</div></div>
    ${s.paid ? '' : `<div class="actions"><button class="btn wa sm" data-act="wa" data-id="${s.id}">${icon('wa')}Cobrar</button><button class="btn primary sm" data-act="pay" data-id="${s.id}">${icon('check')}Marcar pago</button></div>`}
  </div>`;
}

function receivable(){
  const open = unpaid();
  const f = {all:()=>true, late:s=>status(s)==='late', today:s=>status(s)==='today', future:s=>status(s)==='future'}[filter];
  const list = open.filter(f);
  const chip = (k,l,n) => `<button class="chip ${filter===k?'on':''}" data-act="filter" data-k="${k}">${l} (${n})</button>`;
  const L = sum(open.filter(s=>status(s)==='late')), T = sum(open.filter(s=>status(s)==='today')), F = sum(open.filter(s=>status(s)==='future')), all = (L+T+F) || 1;
  return `<div class="view">${pageHead('A receber', open.length ? `${open.length} fiado${open.length>1?'s':''} em aberto` : 'Nada em aberto')}
    <div class="glass card monitor tot"><div class="sub">Total em aberto</div><div class="big num">${brl(sum(open))}</div>
      <div class="split-bar" role="img" aria-label="Atrasado ${brl(L)}, hoje ${brl(T)}, próximos ${brl(F)}"><i style="flex:${L/all};background:#FF5A4F"></i><i style="flex:${T/all};background:#FFB020"></i><i style="flex:${F/all};background:#F2F0EB"></i></div>
      <div class="legend row3"><div><i style="background:#FF5A4F"></i><span>Atrasado</span><b class="num">${brl(L)}</b></div><div><i style="background:#FFB020"></i><span>Hoje</span><b class="num">${brl(T)}</b></div><div><i style="background:#F2F0EB"></i><span>Próximos</span><b class="num">${brl(F)}</b></div></div></div>
    <div class="chips" style="margin-top:14px">${chip('all','Todos',open.length)}${chip('late','Atrasados',open.filter(s=>status(s)==='late').length)}${chip('today','Hoje',open.filter(s=>status(s)==='today').length)}${chip('future','Próximos',open.filter(s=>status(s)==='future').length)}</div>
    <div class="list stagger">${list.length ? list.map(s => saleCard(s)).join('') : `<div class="glass card empty">${icon('check')}<p>Nada por aqui. Tudo em dia!</p></div>`}</div></div>`;
}

function clients(){
  const owed = sum(unpaid()), n = new Set(unpaid().map(x => x.clientId)).size;
  return `<div class="view">${pageHead('Clientes', db.clients.length ? `${db.clients.length} cadastrado${db.clients.length>1?'s':''}${owed ? ` · ${n} devendo, ${brl(owed)} em fiado` : ' · todo mundo em dia'}` : 'Cadastre o primeiro cliente pra começar')}<div class="search">${icon('search')}<input class="input" id="q" placeholder="Buscar nome, placa ou carro" aria-label="Buscar cliente" autocomplete="off"></div>
    <button class="btn primary block" data-act="newclient" style="margin:12px 0">${icon('plus')}Novo cliente</button>
    <div class="list stagger" id="clist">${clientRows('')}</div></div>`;
}
function clientRows(q){
  q = q.toLowerCase();
  const list = db.clients.filter(c => !q || [c.name,c.plate,c.vehicle,c.neighborhood].join(' ').toLowerCase().includes(q))
    .sort((a,b) => a.name.localeCompare(b.name));
  if (!list.length) return `<div class="glass card empty">${icon('users')}<p>${db.clients.length ? 'Ninguém encontrado.' : 'Nenhum cliente ainda. Cadastre o primeiro!'}</p></div>`;
  return list.map(c => { const debt = debtOf(c.id);
    return `<div class="glass"><button class="row" data-act="client" data-id="${c.id}">
      <div class="avatar">${esc(c.name[0])}</div><div class="grow"><div class="title">${esc(c.name)}</div>
      <div class="sub">${esc([c.vehicle,c.plate].filter(Boolean).join(' · ')||'Sem veículo')}${c.neighborhood ? ' · '+esc(c.neighborhood) : ''}</div></div>
      ${debt ? `<div class="owe"><div class="debt num">${brl(debt)}</div><div class="sub">${db.sales.filter(x => x.clientId===c.id && !x.paid).length} em aberto</div></div>` : '<span class="badge ok">em dia</span>'}</button></div>`; }).join('');
}

function newsale(){
  const total = draft.items.reduce((t,i) => t + i.qty*i.price, 0);
  const cats = ['Todos', ...new Set(db.products.map(p => p.category))];
  return `<div class="view">${pageHead('Novo serviço', 'Cliente, itens e quando vai ser pago')}
    ${step(1,'Cliente')}<div class="glass card">
      <div class="field"><label for="ns-client">Cliente</label>
        <select class="input" id="ns-client"><option value="">Escolha o cliente</option>${db.clients.map(c => `<option value="${c.id}" ${draft.clientId===c.id?'selected':''}>${esc(c.name)}${c.plate?' · '+esc(c.plate):''}</option>`).join('')}</select></div>
      <button class="btn sm ghost" data-act="newclient">${icon('plus')}Cadastrar cliente novo</button>
    </div>
    ${step(2,'Produtos e serviços')}
    <div class="chips">${cats.map(c => `<button class="chip ${cat===c?'on':''}" data-act="cat" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="search">${icon('search')}<input class="input" id="pq" placeholder="Buscar produto" aria-label="Buscar produto" autocomplete="off"></div>
    <div class="glass" id="plist" style="margin-top:10px">${productRows('')}</div>
    ${step(3,'Itens do serviço')}
    <div class="glass card" id="cart">${cartHTML(total)}</div>
    ${step(4,'Pagamento')}<div class="glass card">
      <label class="switch"><input type="checkbox" id="ns-paid" data-act="paidnow" ${draft.paidNow?'checked':''}><span class="tr"></span>Já foi pago na hora</label>
      <div class="reveal ${draft.paidNow?'open':''}" id="payBox"><div>
        <div class="sub" style="margin-top:4px">Como o cliente pagou?</div>
        <div class="pay">${Object.entries(PAY).map(([k,[l,ic]]) => `<button data-act="setpay" data-k="${k}" class="${draft.payMethod===k?'on':''}">${icon(ic)}${l}</button>`).join('')}</div>
      </div></div>
      <div class="reveal ${draft.paidNow?'':'open'}" id="dueBox"><div>
        <div class="sub" style="margin:10px 0 6px">Dia combinado do pagamento</div>
        <label class="datebox">${icon('cal')}<span class="big num" id="dueTxt">${dueLabel(draft.due)}</span><input type="date" id="ns-due" value="${draft.due}" aria-label="Dia combinado do pagamento"></label>
        <div class="hint">Toque na data para alterar o dia do pagamento</div>
        <div class="quick">${[7,15,30,60].map(n => `<button class="chip" data-act="dueplus" data-n="${n}">+${n} dias</button>`).join('')}</div>
      </div></div>
    </div>
    <div class="savebar"><div><div class="sub">Total do serviço</div><div class="big num" id="sbTotal">${brl(total)}</div></div><button class="btn primary" data-act="savesale">${icon('check')}Salvar</button></div></div>`;
}
function dueLabel(d){ const n = diffDays(d, today()); return `${fdate(d).slice(0,5)} · ${n<=0?'hoje':n===1?'amanhã':'em '+n+' dias'}`; }
function productRows(q){
  q = q.toLowerCase();
  const list = db.products.filter(p => (cat==='Todos'||p.category===cat) && (!q || p.name.toLowerCase().includes(q)));
  const more = list.length - 8;
  return list.length ? list.slice(0,8).map(p => `<button class="row" data-act="add" data-id="${p.id}" style="border-bottom:1px solid var(--border)"><div class="grow"><div class="title">${esc(p.name)}</div><div class="sub">${esc(p.category)}${p.stock!==null?` · ${p.stock} em estoque`:''}</div></div><b class="num">${brl(p.price)}</b>${icon('plus')}</button>`).join('') + (more>0 ? `<div class="sub" style="padding:12px 16px">+${more} produtos. Use a busca ou a categoria.</div>` : '') : '<div class="empty">Nenhum produto. Cadastre na aba Estoque.</div>';
}
function cartHTML(total){
  if (!draft.items.length) return '<div class="sub">Toque num produto acima pra adicionar.</div>';
  return draft.items.map((i,idx) => `<div class="item" data-row="${idx}"><div class="name">${esc(i.name)}</div>
    <input class="input num" type="number" inputmode="decimal" min="0" step="0.01" value="${i.price}" data-act="price" data-i="${idx}" aria-label="Preço de ${esc(i.name)}">
    <div class="ctl"><div class="stepper"><button data-act="dec" data-i="${idx}" aria-label="Diminuir">−</button><b class="num">${i.qty}</b><button data-act="inc" data-i="${idx}" aria-label="Aumentar">+</button></div>
    <button class="trash" data-act="del" data-i="${idx}" aria-label="Remover ${esc(i.name)}">${icon('trash')}</button></div></div>`).join('') +
    `<div class="total"><span>Total</span><span class="num">${brl(total)}</span></div>`;
}

function stock(){
  const cats = ['Todos', ...new Set(db.products.map(p => p.category))];
  const list = db.products.filter(p => cat==='Todos' || p.category===cat);
  const lowN = db.products.filter(p => p.stock !== null && p.stock <= p.min).length;
  return `<div class="view">${pageHead('Estoque', `${db.products.length} produtos${lowN ? ` · ${lowN} com estoque baixo` : ''}`)}
    <button class="btn primary block" data-act="newprod" style="margin-bottom:12px">${icon('plus')}Novo produto</button>
    <div class="chips">${cats.map(c => `<button class="chip ${cat===c?'on':''}" data-act="cat" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="list stagger">${list.map(p => `<div class="glass"><button class="row" data-act="editprod" data-id="${p.id}"><div class="grow"><div class="title">${esc(p.name)}</div><div class="sub">${esc(p.category)}</div></div>
      ${p.stock!==null ? `<span class="badge ${p.stock<=p.min?'low':'ok'} num">${p.stock} un.</span>` : ''}<b class="price num">${brl(p.price)}</b></button></div>`).join('')}</div></div>`;
}

/* ---------- Render, nav e animações ---------- */
function render(){
  const late = unpaid().filter(s => status(s)==='late').length;
  $('#main').innerHTML = views[tab]();
  document.querySelectorAll('nav.bottom [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab===tab));
  const dot = $('#dot'); dot.hidden = !late; dot.textContent = late;
  requestAnimationFrame(() => {
    document.querySelectorAll('[data-count]').forEach(el => countUp(el, +el.dataset.count));
    document.querySelectorAll('circle.p').forEach(c => c.style.strokeDashoffset = c.dataset.offset);
  });
}
function countUp(el, to){
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !to){ el.textContent = brl(to); return; }
  const t0 = performance.now();
  (function f(t){ const p = Math.min((t-t0)/800,1), e = 1-Math.pow(1-p,3); el.textContent = brl(to*e); if (p<1) requestAnimationFrame(f); })(t0);
}
const ORDER = ['home','clients','newsale','receivable','stock'];
function go(t){
  const m = $('#main'), reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const left = ORDER.indexOf(t) < ORDER.indexOf(tab);
  const swap = () => { tab = t; cat = 'Todos'; m.className = left ? 'dir-l' : ''; render(); scrollTo({top:0}); spinLogo(); };
  if (!m || reduce || t === tab) return swap();
  m.className = 'out' + (left ? ' dir-l' : '');
  setTimeout(swap, 150);
}
function spinLogo(){ const l = $('.logo'); if (!l) return; l.classList.remove('spin'); void l.offsetWidth; l.classList.add('spin'); }

function toast(m){ const t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2800); }
function buzz(){ try{ navigator.vibrate?.(30); }catch(e){} }
function confetti(){
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i=0;i<36;i++){ const c = document.createElement('i'); c.className='confetti';
    c.style.left = Math.random()*100+'vw'; c.style.background = i%2 ? '#E10600' : '#fff';
    c.style.animationDelay = Math.random()*.3+'s'; document.body.append(c); setTimeout(() => c.remove(), 2200); }
}

/* ---------- Sheets (janelas que sobem) ---------- */
function sheet(html){
  hardClose();
  const bg = document.createElement('div'); bg.className='sheet-bg'; bg.dataset.act='close';
  const sh = document.createElement('div'); sh.className='sheet'; sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true');
  sh.innerHTML = `<div class="grab"></div>${html}<button class="btn block ghost" data-act="close" style="margin-top:8px">Fechar</button>`;
  document.body.append(bg, sh);
}
function closeSheet(){
  const els = document.querySelectorAll('.sheet:not(.bye),.sheet-bg:not(.bye)'); if (!els.length) return;
  els.forEach(e => { e.classList.add('bye'); e.removeAttribute('data-act'); setTimeout(() => e.remove(), 230); });
}
function hardClose(){ document.querySelectorAll('.sheet,.sheet-bg').forEach(e => e.remove()); }

function clientForm(c={}){
  sheet(`<h2 style="margin-top:0">${c.id?'Editar':'Novo'} cliente</h2>
  ${[['name','Nome','text'],['phone','WhatsApp (com DDD)','tel'],['neighborhood','Bairro ou vizinho de onde','text'],['vehicle','Carro ou moto','text'],['plate','Placa','text']]
    .map(([k,l,t]) => `<div class="field"><label for="f-${k}">${l}</label><input class="input" id="f-${k}" type="${t}" value="${esc(c[k]||'')}" ${k==='plate'?'style="text-transform:uppercase"':''} autocomplete="off"></div>`).join('')}
  <button class="btn primary block" data-act="saveclient" data-id="${c.id||''}">${icon('check')}Salvar</button>`);
}
function productForm(p={}){
  sheet(`<h2 style="margin-top:0">${p.id?'Editar':'Novo'} produto</h2>
  <div class="field"><label for="p-name">Nome</label><input class="input" id="p-name" value="${esc(p.name||'')}"></div>
  <div class="field"><label for="p-cat">Categoria</label><input class="input" id="p-cat" list="cats" value="${esc(p.category||'')}"><datalist id="cats">${[...new Set(db.products.map(x=>x.category))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
  <div class="field"><label for="p-price">Preço (R$)</label><input class="input" id="p-price" type="number" inputmode="decimal" step="0.01" value="${p.price??''}"></div>
  <div class="field"><label for="p-stock">Estoque (deixe vazio se não controla)</label><input class="input" id="p-stock" type="number" inputmode="numeric" value="${p.stock??''}"></div>
  <div class="field"><label for="p-min">Avisar quando tiver até</label><input class="input" id="p-min" type="number" inputmode="numeric" value="${p.min??0}"></div>
  <button class="btn primary block" data-act="saveprod" data-id="${p.id||''}">${icon('check')}Salvar</button>
  ${p.id ? `<button class="btn block ghost" data-act="delprod" data-id="${p.id}" style="margin-top:8px;color:#ff7a73">Excluir produto</button>`:''}`);
}
function clientSheet(id){
  const c = clientOf(id), sales = db.sales.filter(s => s.clientId===id).sort((a,b) => b.date.localeCompare(a.date)), debt = debtOf(id);
  const next = unpaid().find(s => s.clientId===id);
  sheet(`<div class="row" style="padding:0 0 12px"><div class="avatar">${esc(c.name[0])}</div><div class="grow"><div class="title" style="font-size:20px">${esc(c.name)}</div>
    <div class="sub">${esc([c.vehicle,c.plate,c.neighborhood].filter(Boolean).join(' · '))}</div><div class="sub">${esc(c.phone||'Sem telefone')}</div></div></div>
    <div class="glass card stat ${debt?'hero':''}"><div class="label">Deve no total</div><div class="value num">${brl(debt)}</div></div>
    <div class="actions" style="padding:12px 0">
      <button class="btn primary sm" data-act="salefor" data-id="${id}">${icon('plus')}Novo serviço</button>
      ${next ? `<button class="btn wa sm" data-act="wa" data-id="${next.id}">${icon('wa')}Cobrar</button>`:''}
      <button class="btn sm" data-act="editclient" data-id="${id}">${icon('edit')}Editar</button></div>
    <h2>Histórico</h2><div class="list">${sales.length ? sales.map(s => saleCard(s)).join('') : '<div class="sub">Sem serviços ainda.</div>'}</div>`);
}

/* ---------- Ações (delegação de eventos) ---------- */
const A = {
  close: closeSheet,
  filter: e => { filter = e.k; render(); },
  cat: e => { cat = e.k; render(); },
  newclient: () => clientForm(),
  client: e => clientSheet(e.id),
  editclient: e => clientForm(clientOf(e.id)),
  saveclient: e => {
    const v = k => $('#f-'+k).value.trim();
    if (!v('name')) return toast('Coloque o nome do cliente');
    const data = {name:v('name'), phone:v('phone'), neighborhood:v('neighborhood'), vehicle:v('vehicle'), plate:v('plate').toUpperCase()};
    if (e.id) Object.assign(clientOf(e.id), data); else { const c = {id:uid(), ...data}; db.clients.push(c); draft.clientId = c.id; }
    save(); closeSheet(); render(); toast('Cliente salvo');
  },
  salefor: e => { draft.clientId = e.id; closeSheet(); go('newsale'); },
  add: e => {
    const p = db.products.find(x => x.id===e.id), it = draft.items.find(i => i.pid===p.id);
    if (it) it.qty++; else draft.items.push({pid:p.id, name:p.name, qty:1, price:p.price});
    keepCart(); buzz();
  },
  inc: e => { draft.items[e.i].qty++; keepCart(); },
  del: e => { const el = document.querySelector(`.item[data-row="${e.i}"]`); const rm = () => { draft.items.splice(e.i,1); keepCart(); }; if (el){ el.classList.add('gone'); setTimeout(rm, 240); } else rm(); buzz(); },
  paidnow: () => { draft.paidNow = $('#ns-paid').checked; $('#payBox').classList.toggle('open', draft.paidNow); $('#dueBox').classList.toggle('open', !draft.paidNow); },
  setpay: e => { draft.payMethod = e.k; document.querySelectorAll('.pay button').forEach(b => b.classList.toggle('on', b.dataset.k===e.k)); buzz(); },
  dueplus: e => { draft.due = addDays(today(), +e.n); $('#ns-due').value = draft.due; $('#dueTxt').textContent = dueLabel(draft.due); buzz(); },
  paysale: e => { const s = db.sales.find(x => x.id===e.id); s.paid = true; s.paidAt = today(); s.payMethod = e.k; save(); closeSheet(); render(); confetti(); buzz(); toast('Pagamento registrado'); },
  dec: e => { if (--draft.items[e.i].qty <= 0) draft.items.splice(e.i,1); keepCart(); },
  savesale: () => {
    draft.clientId = $('#ns-client').value; draft.due = $('#ns-due').value; draft.paidNow = $('#ns-paid').checked;
    if (!draft.clientId) return toast('Escolha o cliente');
    if (!draft.items.length) return toast('Adicione pelo menos um item');
    if (draft.paidNow && !draft.payMethod) return toast('Escolha como foi pago: Pix, cartão ou dinheiro');
    if (!draft.paidNow && !draft.due) return toast('Escolha o dia do pagamento');
    const total = draft.items.reduce((t,i) => t + i.qty*i.price, 0);
    db.sales.push({id:uid(), clientId:draft.clientId, date:today(), due:draft.due, items:draft.items.map(({name,qty,price,pid}) => ({name,qty,price,pid})), total, paid:draft.paidNow, paidAt:draft.paidNow?today():null, payMethod:draft.paidNow?draft.payMethod:null});
    draft.items.forEach(i => { const p = db.products.find(x => x.id===i.pid); if (p && p.stock!==null) p.stock = Math.max(0, p.stock - i.qty); });
    const wasPaid = draft.paidNow;
    draft = {clientId:'', items:[], due:addDays(today(),30), paidNow:false, payMethod:''};
    save(); go('receivable'); if (wasPaid) confetti(); toast('Serviço salvo'); buzz();
  },
  pay: e => sheet(`<h2>Como o cliente pagou?</h2><div class="pay">${Object.entries(PAY).map(([k,[l,ic]]) => `<button data-act="paysale" data-id="${e.id}" data-k="${k}">${icon(ic)}${l}</button>`).join('')}</div>`),
  wa: e => { const s = db.sales.find(x => x.id===e.id); if (!(clientOf(s.clientId)||{}).phone) return toast('Esse cliente está sem telefone. Edite o cadastro.'); window.open(waLink(s), '_blank', 'noopener'); },
  newprod: () => productForm(),
  editprod: e => productForm(db.products.find(p => p.id===e.id)),
  saveprod: e => {
    const g = k => $('#p-'+k).value.trim();
    if (!g('name')) return toast('Coloque o nome');
    const data = {name:g('name'), category:g('cat')||'Outros', price:+g('price')||0, stock:g('stock')===''?null:+g('stock'), min:+g('min')||0};
    if (e.id) Object.assign(db.products.find(p => p.id===e.id), data); else db.products.push({id:uid(), ...data});
    save(); closeSheet(); render(); toast('Produto salvo');
  },
  delprod: e => { db.trash.products.push(e.id); db.products = db.products.filter(p => p.id!==e.id); save(); closeSheet(); render(); },
  goal: () => sheet(`<h2 style="margin-top:0">Meta do mês</h2><div class="field"><label for="g">Quanto quer receber (R$)</label><input class="input" id="g" type="number" inputmode="decimal" value="${db.settings.goal}"></div><button class="btn primary block" data-act="savegoal">Salvar</button>`),
  savegoal: () => { db.settings.goal = +$('#g').value || 5000; save(); closeSheet(); render(); }
};
function updTotal(){ const t = brl(draft.items.reduce((s,i)=>s+i.qty*i.price,0)); const e = $('#sbTotal'); if (e) e.textContent = t; return t; }
function keepCart(){ $('#cart').innerHTML = cartHTML(draft.items.reduce((t,i)=>t+i.qty*i.price,0)); updTotal(); }

document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-act],[data-tab]'); if (!t) return;
  if (t.dataset.tab) return go(t.dataset.tab);
  if (t.tagName==='INPUT' && t.type!=='checkbox') return;
  A[t.dataset.act]?.(t.dataset);
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id==='q') $('#clist').innerHTML = clientRows(t.value);
  if (t.id==='pq') $('#plist').innerHTML = productRows(t.value);
  if (t.id==='ns-due' && t.value){ draft.due = t.value; $('#dueTxt').textContent = dueLabel(t.value); }
  if (t.dataset?.act==='price'){ draft.items[t.dataset.i].price = +t.value || 0; const tot = $('.total .num'); const v = updTotal(); if (tot) tot.textContent = v; }
});
document.addEventListener('keydown', ev => { if (ev.key==='Escape') closeSheet(); });

/* ---------- Login (Supabase Auth) ---------- */
function lockScreen(mode='in', msg=''){
  const up = mode==='up';
  document.body.innerHTML = `<div class="login"><div class="glass"><div class="logo" style="margin:0 auto 16px;width:64px;height:64px">${icon('wheel')}</div>
    <h1 style="text-align:center;margin:0 0 6px;font-style:italic">Borracharia Silva Campos</h1>
    <p class="sub" style="text-align:center">${up?'Crie o acesso do dono da borracharia.':'Entre com seu e-mail e senha.'}</p>
    <div class="field"><label for="em">E-mail</label><input class="input" id="em" type="email" autocomplete="username" inputmode="email"></div>
    <div class="field"><label for="pw">Senha ${up?'(mínimo 6 caracteres)':''}</label><input class="input" id="pw" type="password" autocomplete="${up?'new-password':'current-password'}"></div>
    <p id="err" class="sub" style="min-height:44px;color:${msg.startsWith('✓')?'#3DDC97':'#ff7a73'}" role="alert">${esc(msg)}</p>
    <button class="btn primary block" id="go">${icon('lock')}${up?'Criar acesso':'Entrar'}</button>
    <button class="btn ghost block" id="sw" style="margin-top:8px">${up?'Já tenho acesso':'Primeira vez? Criar acesso'}</button></div></div>`;
  const say = m => $('#err').textContent = m;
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
    if (r.data.session) return start();
    lockScreen('in', '✓ Enviamos um e-mail de confirmação. Confirma e depois entra aqui.');
  };
  $('#go').onclick = submit; $('#sw').onclick = () => lockScreen(up ? 'in' : 'up');
  $('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  $('#em').addEventListener('keydown', e => { if (e.key === 'Enter') $('#pw').focus(); });
}

function boot(){
  document.body.innerHTML = `<div id="app"><header class="top"><div class="brand"><div class="logo">${icon('wheel')}</div><div><h1>Borracharia Silva Campos</h1><small id="sync">Fiado digital</small></div></div>
    <button class="btn sm ghost" id="lockbtn" aria-label="Sair">${icon('lock')}</button></header><main id="main"></main></div>
    <nav class="bottom" aria-label="Navegação"><div class="bar">
      <button data-tab="home">${icon('home')}Início</button>
      <button data-tab="clients">${icon('users')}Clientes</button>
      <button data-tab="newsale" class="fab" aria-label="Novo serviço">${icon('plus')}</button>
      <button data-tab="receivable">${icon('wallet')}A receber<span class="dot" id="dot" hidden></span></button>
      <button data-tab="stock">${icon('box')}Estoque</button></div></nav>`;
  $('#lockbtn').onclick = async () => { if (db.pending) await sync(); await sb.auth.signOut(); try { localStorage.removeItem(KEY); } catch(e){} location.reload(); };
  render();
}

async function start(){
  const {data:{session}} = await sb.auth.getSession();
  if (!session) return lockScreen();
  const c = readCache();
  db.uid = session.user.id;
  if (c && c.uid === db.uid) db = Object.assign(db, c, {uid:db.uid});
  boot(); setStatus('syncing');
  try {
    if (db.pending) await sync();
    await loadRemote(); setStatus('ok'); render();
    if (db.pending) sync();
  } catch(e){ console.warn(e); setStatus('off'); }
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
