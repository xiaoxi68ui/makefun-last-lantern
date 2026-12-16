// Shot 4 proof: the street ledger. Big numbers first (stars, charms,
// scenes won, tool uses), then the 12 tool usage bars.
import { TOOLS } from '../tools/12-tools-all-real.js';
import { totalStars } from '../state/stars-and-unlocks.js';

export function drawLedger(ctx, save) {
  ctx.fillStyle = '#171233'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 58px system-ui, sans-serif';
  ctx.fillText('LEDGER', 40, 56);
  ctx.fillStyle = '#cfe0ff';
  ctx.font = '800 23px system-ui, sans-serif';
  ctx.fillText('Every lantern kept, every clue banked, counted.', 40, 104);
  const toolTotal = Object.values(save.toolUses).reduce((a, b) => a + b, 0);
  const cards = [
    [`${totalStars(save)}/120`, 'STARS', '#ffd166'],
    [`${save.charms.length}/60`, 'CHARMS', '#ff8fa3'],
    [`${save.scenesWon}/40`, 'SCENES WON', '#7fe0c3'],
    [`${toolTotal}`, 'TOOL USES', '#8be9fd'],
    [`${save.banked}`, 'CLUES BANKED', '#c3a6ff'],
  ];
  cards.forEach(([num, label, color], i) => {
    const x = 40 + i * 244;
    ctx.fillStyle = '#221a4d';
    ctx.beginPath(); ctx.roundRect(x, 140, 228, 150, 16); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = '900 58px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(num, x + 114, 202);
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 21px system-ui, sans-serif';
    ctx.fillText(label, x + 114, 256);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.fillText('12 TOOLS', 40, 336);
  const maxUse = Math.max(4, ...TOOLS.map((t) => save.toolUses[t.id] || 0));
  TOOLS.forEach((tool, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 40 + col * 620, y = 372 + row * 52;
    const uses = save.toolUses[tool.id] || 0;
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(tool.name, x, y);
    ctx.fillStyle = '#2e2560';
    ctx.beginPath(); ctx.roundRect(x + 190, y - 13, 330, 26, 8); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.roundRect(x + 190, y - 13, Math.max(10, (uses / maxUse) * 330), 26, 8); ctx.fill();
    ctx.fillStyle = '#cfe0ff';
    ctx.font = '900 22px system-ui, sans-serif';
    ctx.fillText(String(uses), x + 536, y);
  });
  ctx.fillStyle = '#b8aee0';
  ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText(`Best scene score ${save.bestScore} · wrong taps put out lanterns, banked clues buy dawn`, 40, 700);
}
