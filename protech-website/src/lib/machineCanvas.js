export function drawScaledComparison(canvas, x, y, z, isDark) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);

  const bgColor = isDark ? '#020617' : '#f8fafc';
  const envelopeColor = '#3b82f6';
  const boundColor = isDark ? '#475569' : '#94a3b8';

  ctx.clearRect(0, 0, rect.width, rect.height);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, rect.width, rect.height);

  const centerX = rect.width / 2;
  const centerY = rect.height / 2 + 30;
  const scaleFactor = 0.12;

  function isoProject(isoX, isoY, isoZ) {
    const projX = centerX + (isoX - isoY) * Math.cos(Math.PI / 6) * scaleFactor;
    const projY = centerY + (isoX + isoY) * Math.sin(Math.PI / 6) * scaleFactor - isoZ * scaleFactor;
    return { x: projX, y: projY };
  }

  drawIsometricWireframe(ctx, isoProject, 1300, 700, 700, boundColor, true);
  drawIsometricSolidBlock(ctx, isoProject, x, y, z, envelopeColor);
}

function drawIsometricWireframe(ctx, isoProj, w, d, h, color, dashed = false) {
  const p000 = isoProj(0, 0, 0);
  const p100 = isoProj(w, 0, 0);
  const p010 = isoProj(0, d, 0);
  const p110 = isoProj(w, d, 0);
  const p001 = isoProj(0, 0, h);
  const p101 = isoProj(w, 0, h);
  const p011 = isoProj(0, d, h);
  const p111 = isoProj(w, d, h);

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  if (dashed) ctx.setLineDash([4, 4]);
  else ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(p000.x, p000.y);
  ctx.lineTo(p100.x, p100.y);
  ctx.lineTo(p110.x, p110.y);
  ctx.lineTo(p010.x, p010.y);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(p001.x, p001.y);
  ctx.lineTo(p101.x, p101.y);
  ctx.lineTo(p111.x, p111.y);
  ctx.lineTo(p011.x, p011.y);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(p000.x, p000.y);
  ctx.lineTo(p001.x, p001.y);
  ctx.moveTo(p100.x, p100.y);
  ctx.lineTo(p101.x, p101.y);
  ctx.moveTo(p110.x, p110.y);
  ctx.lineTo(p111.x, p111.y);
  ctx.moveTo(p010.x, p010.y);
  ctx.lineTo(p011.x, p011.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawIsometricSolidBlock(ctx, isoProj, w, d, h) {
  const p000 = isoProj(0, 0, 0);
  const p100 = isoProj(w, 0, 0);
  const p010 = isoProj(0, d, 0);
  const p110 = isoProj(w, d, 0);
  const p001 = isoProj(0, 0, h);
  const p101 = isoProj(w, 0, h);
  const p011 = isoProj(0, d, h);
  const p111 = isoProj(w, d, h);

  ctx.fillStyle = 'rgba(37, 99, 235, 0.45)';
  ctx.beginPath();
  ctx.moveTo(p001.x, p001.y);
  ctx.lineTo(p101.x, p101.y);
  ctx.lineTo(p111.x, p111.y);
  ctx.lineTo(p011.x, p011.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(30, 58, 138, 0.35)';
  ctx.beginPath();
  ctx.moveTo(p100.x, p100.y);
  ctx.lineTo(p110.x, p110.y);
  ctx.lineTo(p111.x, p111.y);
  ctx.lineTo(p101.x, p101.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
  ctx.beginPath();
  ctx.moveTo(p000.x, p000.y);
  ctx.lineTo(p010.x, p010.y);
  ctx.lineTo(p011.x, p011.y);
  ctx.lineTo(p001.x, p001.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}
