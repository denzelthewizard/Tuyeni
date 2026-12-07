// Tuyeni Lab demo: an owner view that opens on problems, not figures. Sample company, sample numbers.
{
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nad = (n) => 'N$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const ALERTS = [
  { id: 'a1', sev: 'high', kind: 'Fuel', title: 'Excavator EX-2 drew 186 L more than its hours explain', where: 'Site B · Brakwater', money: 4110, detail: 'Hour meter shows 31 h this week. At 9 L an hour that is 279 L, but 465 L was drawn from the bowser. Last week the same machine matched within 4%.', fix: 'Ask the operator, check the bowser log, compare with the tank dip.' },
  { id: 'a2', sev: 'high', kind: 'Orders', title: 'Cement invoice is N$12 400 more than what was delivered', where: 'Supplier · Order 4471', money: 12400, detail: 'Ordered 400 bags, delivery note says 320 bags signed at the gate, invoice charges 400.', fix: 'Hold payment of the difference and send the supplier the signed delivery note.' },
  { id: 'a3', sev: 'med', kind: 'Hours', title: '3 workers clocked in at Site A while their phones were at Site C', where: 'Site A · Tuesday', money: 1260, detail: 'Gate clock-ins at 07:02 at Site A; their location pings stayed at Site C until 11:40.', fix: 'Check with the site foreman before payroll closes.' },
  { id: 'a4', sev: 'med', kind: 'Budget', title: 'Site B has used 71% of its budget at 52% complete', where: 'Site B · Brakwater', money: 0, detail: 'Labour and plant hire are running ahead of plan. At this rate the project ends about N$310 000 over budget.', fix: 'Review the plant hire schedule and the remaining labour plan.' },
  { id: 'a5', sev: 'low', kind: 'Receipts', title: '7 spends this week have no receipt photo', where: 'Petty cash · all sites', money: 2945, detail: 'Small purchases from three foremen with no photo attached yet.', fix: 'A reminder has gone to each foreman on WhatsApp.' },
];
const SITES = [
  { n: 'Site A · Olympia townhouses', done: 78, spent: 74 },
  { n: 'Site B · Brakwater warehouse', done: 52, spent: 71 },
  { n: 'Site C · Otjomuise road', done: 34, spent: 30 },
];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEK = { drawn: [612, 588, 701, 655, 890, 420, 0], expected: [600, 575, 640, 610, 655, 410, 0] };
const MONTH = { drawn: [2950, 3120, 3410, 3866], expected: [2900, 3080, 3260, 3490] };
let period = 'week'; const resolved = new Set(); let open = 'a1';

function render() {
  const live = ALERTS.filter((a) => !resolved.has(a.id));
  const risk = live.reduce((s, a) => s + a.money, 0);
  $('oCount').textContent = live.length ? `${live.length} thing${live.length > 1 ? 's' : ''} need${live.length > 1 ? '' : 's'} your attention` : 'Nothing needs you right now';
  $('oRisk').textContent = nad(risk);
  const d = period === 'week' ? WEEK : MONTH;
  const drawn = d.drawn.reduce((a, b) => a + b, 0), exp = d.expected.reduce((a, b) => a + b, 0);
  $('oFuel').textContent = `${String(drawn).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} L`;
  $('oFuelD').textContent = `${Math.round((drawn / exp - 1) * 100)}% over what hours explain`;
  $('oHours').textContent = period === 'week' ? '1 842 h' : '7 610 h';
  $('oCash').textContent = period === 'week' ? nad(184300) : nad(796500);
  $('oAlerts').innerHTML = ALERTS.map((a) => {
    const done = resolved.has(a.id); const isOpen = open === a.id && !done;
    return `<li class="al ${a.sev}${done ? ' done' : ''}">
      <button class="al-h" data-a="${a.id}" aria-expanded="${isOpen}"><span class="sev">${a.sev === 'high' ? 'High' : a.sev === 'med' ? 'Medium' : 'Low'}</span><span class="al-t">${esc(a.title)}</span><span class="al-w">${esc(a.kind)} · ${esc(a.where)}${a.money ? ` · ${nad(a.money)} at risk` : ''}</span></button>
      ${isOpen ? `<div class="al-b"><p>${esc(a.detail)}</p><p class="al-fix"><b>Next step:</b> ${esc(a.fix)}</p><button class="mini" data-r="${a.id}">Mark resolved</button></div>` : ''}
      ${done ? '<span class="al-ok">Resolved</span>' : ''}</li>`;
  }).join('');
  $('oSites').innerHTML = SITES.map((s) => `<div class="site"><div class="site-h"><span>${esc(s.n)}</span><span class="${s.spent - s.done > 10 ? 'warn' : ''}">${s.done}% done · ${s.spent}% of budget</span></div><div class="track"><i class="bd" style="width:${s.spent}%"></i><i class="dn" style="width:${s.done}%"></i></div></div>`).join('');
  document.querySelectorAll('[data-per]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.per === period));
  chart();
}
function chart() {
  const svg = $('oChart'); const W = svg.clientWidth || 600, H = svg.clientHeight || 220;
  const d = period === 'week' ? WEEK : MONTH; const labels = period === 'week' ? DAYS : ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'];
  const n = labels.length, max = Math.max(...d.drawn, ...d.expected) * 1.15, pad = 28, bw = (W - pad) / n;
  const y = (v) => H - 24 - (v / max) * (H - 40);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = pad + i * bw + bw * 0.22, w = bw * 0.56, over = d.drawn[i] > d.expected[i] * 1.08;
    out += `<rect x="${x}" y="${y(d.drawn[i])}" width="${w}" height="${Math.max(0, H - 24 - y(d.drawn[i]))}" rx="4" fill="${over ? '#F5A623' : '#3DD4F5'}" opacity="${over ? 1 : .85}"/>`;
    out += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle" fill="#8B96A8" font-size="12">${labels[i]}</text>`;
  }
  const pts = d.expected.map((v, i) => `${pad + i * bw + bw / 2},${y(v)}`).join(' ');
  out += `<polyline points="${pts}" fill="none" stroke="#F4F7FB" stroke-width="2" stroke-dasharray="5 5"/>`;
  svg.innerHTML = out;
}
$('oAlerts').addEventListener('click', (e) => {
  const r = e.target.closest('[data-r]'); if (r) { resolved.add(r.dataset.r); const nx = ALERTS.find((a) => !resolved.has(a.id)); open = nx ? nx.id : null; render(); return; }
  const h = e.target.closest('[data-a]'); if (h) { open = open === h.dataset.a ? null : h.dataset.a; render(); }
});
document.querySelectorAll('[data-per]').forEach((b) => b.addEventListener('click', () => { period = b.dataset.per; render(); }));
$('oReset').addEventListener('click', () => { resolved.clear(); open = 'a1'; render(); });
new ResizeObserver(chart).observe($('oChart'));
render();
}
