// Tool overlays on the panels: pulsing hint ring, compass arrow to the
// nearest unfound lie, and the truth-bell zone wash.
export function drawToolOverlays(ctx, panels, state, time) {
  const unfound = state.diffs.filter((d) => !state.found.includes(d.slot));
  for (const panel of panels) {
    if (state.hintUntil > state.now) {
      const d = state.diffs.find((v) => v.slot === state.hintSlot);
      if (d) {
        const pulse = 1 + Math.sin(time * 6) * 0.14;
        ctx.save();
        ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.arc(panel.x + d.x, panel.y + d.y, d.r * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    if (state.compassUntil > state.now && unfound.length) {
      const d = unfound[0];
      const cx = panel.x + 306, cy = panel.y + 60;
      const a = Math.atan2(panel.y + d.y - cy, panel.x + d.x - cx);
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(a);
      ctx.fillStyle = '#8be9fd';
      ctx.beginPath();
      ctx.moveTo(44, 0); ctx.lineTo(10, -16); ctx.lineTo(16, 0); ctx.lineTo(10, 16);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    if (state.bellZone) {
      const zone = state.bellZone;
      const rect = {
        sky: [0, 0, 612, 170], hero: [170, 150, 272, 330],
        left: [0, 150, 200, 362], right: [412, 150, 200, 362],
        street: [0, 360, 612, 152],
      }[zone];
      if (rect) {
        ctx.save();
        ctx.fillStyle = 'rgba(255,209,102,.14)';
        ctx.strokeStyle = 'rgba(255,209,102,.65)';
        ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.roundRect(panel.x + rect[0] + 6, panel.y + rect[1] + 6, rect[2] - 12, rect[3] - 12, 14);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
  }
}
