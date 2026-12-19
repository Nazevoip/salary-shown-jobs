// Pay tool on the home page. The server renders the first state; this redraws it as the visitor moves the slider.
// JOBS rows: title, company, company page, pay text, low and high in thousands of USD a year, team, place, age, link.
{
const $ = s => document.querySelector(s), LO = 40, HI = 400, FIRST = 12;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const x = v => Math.max(0, Math.min(100, (v - LO) / (HI - LO) * 100)), pct = v => x(v).toFixed(2) + '%';
const num = n => n.toLocaleString('en-US');
let team = '', shown = FIRST;
function draw() {
  const min = +$('#min').value, pool = JOBS.filter(j => !team || j[6] === team), hit = pool.filter(j => j[5] >= min);
  document.documentElement.style.setProperty('--t', pct(min));
  $('#val').textContent = '$' + min + ',000';
  $('#min').setAttribute('aria-valuetext', '$' + min + ',000 a year');
  $('#count').textContent = num(hit.length) + (hit.length === 1 ? ' remote job goes' : ' remote jobs go') + ' that high';
  const n = Array(36).fill(0);
  for (const j of pool) n[Math.max(0, Math.min(35, Math.floor((j[5] - LO) / 10)))]++;
  const top = Math.max(...n, 1);
  $('#hist').innerHTML = n.map((c, i) => {
    const a = LO + i * 10;
    return `<i class="${a < min ? 'off' : ''}" style="height:${c / top * 96}%" title="$${a}k${i === 35 ? ' and up' : '–$' + (a + 10) + 'k'}: ${c} job${c === 1 ? '' : 's'}"></i>`;
  }).join('');
  if ($('#sort').value === 'pay') hit.sort((a, b) => b[5] - a[5]);
  $('#list').innerHTML = hit.slice(0, shown).map(j =>
    `<div class="job row"><div><b><a href="${esc(j[9])}" target="_blank" rel="noopener nofollow">${esc(j[0])}</a></b>` +
    `<small><a href="companies/${esc(j[2])}.html">${esc(j[1])}</a>${j[7] ? ', ' + esc(j[7]) : ''}${j[8] ? ', ' + esc(j[8]) : ''}</small></div>` +
    `<div class="track" style="--l:${pct(j[4])};--r:${pct(j[5])}"><em${x(j[4]) > 55 ? ' class="r"' : ''}>${esc(j[3])}</em><i></i></div></div>`).join('')
    || '<p class="none">No jobs in this team go that high today. Lower the amount or pick another team.</p>';
  $('#more').hidden = hit.length <= shown;
}
$('#min').addEventListener('input', () => { shown = FIRST; draw(); });
$('#sort').addEventListener('change', draw);
$('#more').addEventListener('click', () => { shown += 20; draw(); });
$('#teams').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  team = b.dataset.t;
  shown = FIRST;
  for (const k of document.querySelectorAll('#teams button')) k.setAttribute('aria-pressed', k === b);
  draw();
});
draw();
}
