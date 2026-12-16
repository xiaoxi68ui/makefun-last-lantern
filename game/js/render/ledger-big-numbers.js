// Shot 4 proof: the lie ledger. Big numbers first (stars, charms,
// scenes won, tool uses), the 12 tool usage bars, then the eight-lies
// tag ledger: every find counted by what the lie did.
import { TOOLS } from '../tools/12-tools-all-real.js';
import { totalStars } from '../state/stars-and-unlocks.js';
import { lieLedger } from '../scenes/eight-lies-7-tags-18-kinds.js';

export function drawLedger(ctx, save) {
  ctx.fillStyle = '#171233'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 58px system-ui, sans-serif';
  ctx.fillText('LIE LEDGER', 40, 52);
  ctx.fillStyle = '#cfe0ff';
  ctx.font = '800 23px system-ui, sans-serif';
  ctx.fillText('Every lantern kept, every clue banked, every lie tagged.', 40, 98);
  const toolTotal = Object.values(save.toolUses).reduce((a, b) => a + b, 0);
  const cards = [
    [`${totalStars(save)}/360`, 'STARS', '#ffd166'],
    [`${save.charms.length}/140`, 'CHARMS', '#ff8fa3'],
    [`${save.scenesWon}/120`, 'SCENES WON', '#7fe0c3'],
    [`${toolTotal}`, 'TOOL USES', '#8be9fd'],
    [`${save.banked}`, 'CLUES BANKED', '#c3a6ff'],
  ];
  cards.forEach(([num, label, color], i) => {
    const x = 40 + i * 244;
    ctx.fillStyle = '#221a4d';
    ctx.beginPath(); ctx.roundRect(x, 122, 228, 126, 16); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = '900 54px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(num, x + 114, 176);
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(label, x + 114, 224);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 28px system-ui, sans-serif';
  ctx.fillText('12 TOOLS', 40, 282);
  const maxUse = Math.max(4, ...TOOLS.map((t) => save.toolUses[t.id] || 0));
  TOOLS.forEach((tool, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 40 + col * 620, y = 318 + row * 42;
    const uses = save.toolUses[tool.id] || 0;
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 19px system-ui, sans-serif';
    ctx.fillText(tool.name, x, y);
    ctx.fillStyle = '#2e2560';
    ctx.beginPath(); ctx.roundRect(x + 190, y - 12, 330, 24, 8); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.roundRect(x + 190, y - 12, Math.max(10, (uses / maxUse) * 330), 24, 8); ctx.fill();
    ctx.fillStyle = '#cfe0ff';
    ctx.font = '900 21px system-ui, sans-serif';
    ctx.fillText(String(uses), x + 536, y);
  });
  // eight-lies tag ledger: real per-kind find counts, grouped by tag
  const { rows, total } = lieLedger(save);
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 28px system-ui, sans-serif';
  ctx.fillText(`8 LIES, TAGGED — ${total} FOUND`, 40, 592);
  const chipColors = ['#ffd166', '#8be9fd', '#ff8fa3', '#7fe0c3', '#c3a6ff', '#ffb703', '#ff6b6b'];
  let cx = 40;
  rows.forEach(({ tag, count }, i) => {
    const label = `${tag} ${count}`;
    ctx.font = '900 19px system-ui, sans-serif';
    const w = ctx.measureText(label).width + 24;
    ctx.fillStyle = '#221a4d';
    ctx.beginPath(); ctx.roundRect(cx, 620, w, 42, 12); ctx.fill();
    ctx.strokeStyle = chipColors[i % chipColors.length]; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#fff8e7';
    ctx.textAlign = 'center';
    ctx.fillText(label, cx + w / 2, 642);
    ctx.textAlign = 'left';
    cx += w + 10;
  });
  ctx.fillStyle = '#b8aee0';
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText(`Best scene score ${save.bestScore} · wrong taps put out lanterns, banked clues buy dawn`, 40, 694);
}
