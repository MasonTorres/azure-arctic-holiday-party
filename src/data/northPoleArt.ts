// High-resolution procedural canvas artwork for the 6x6 (36-piece) 9-player collaborative puzzle
// and procedural hand-drawn Santa generator for simulated bot teammates.
import { renderTeamCaricatureStageToCanvas } from './teamCaricatures';
import { PuzzleVariant } from '../types';

export function renderNorthPoleArchitectureToCanvas(
  canvas: HTMLCanvasElement,
  variant: PuzzleVariant = 'team'
) {
  if (variant === 'team') {
    renderTeamCaricatureStageToCanvas(canvas, 0, false);
    return;
  }
  const w = 900;
  const h = 600;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Sky / Northern Lights Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, w, h);
  if (variant === 'architecture') {
    skyGrad.addColorStop(0, '#041022');
    skyGrad.addColorStop(0.45, '#0b2545');
    skyGrad.addColorStop(0.8, '#133b5c');
    skyGrad.addColorStop(1, '#1d2d44');
  } else {
    skyGrad.addColorStop(0, '#1a0b2e');
    skyGrad.addColorStop(0.5, '#0f172a');
    skyGrad.addColorStop(1, '#064e3b');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Aurora Borealis ribbons
  ctx.save();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 90 + i * 35);
    ctx.bezierCurveTo(
      w * 0.3,
      30 + i * 25,
      w * 0.65,
      150 - i * 20,
      w,
      70 + i * 30
    );
    ctx.strokeStyle =
      i === 0
        ? 'rgba(16, 185, 129, 0.28)'
        : i === 1
        ? 'rgba(56, 189, 248, 0.25)'
        : 'rgba(168, 85, 247, 0.22)';
    ctx.lineWidth = 28;
    ctx.stroke();
  }
  ctx.restore();

  // Stars & Snowflakes in background
  for (let i = 0; i < 65; i++) {
    const x = ((i * 137) % w);
    const y = ((i * 89) % (h - 120));
    ctx.fillStyle = i % 3 === 0 ? '#fde047' : '#e0f2fe';
    ctx.beginPath();
    ctx.arc(x, y, (i % 3) + 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Snowy hills at bottom
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(0, h - 75);
  ctx.quadraticCurveTo(w * 0.25, h - 115, w * 0.55, h - 80);
  ctx.quadraticCurveTo(w * 0.8, h - 50, w, h - 95);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Holiday string lights across the top
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 22);
  ctx.quadraticCurveTo(w * 0.5, 48, w, 22);
  ctx.stroke();

  const bulbColors = ['#ef4444', '#22c55e', '#eab308', '#38bdf8', '#f472b6'];
  for (let x = 35; x < w; x += 48) {
    const t = x / w;
    const y = 22 + 26 * 4 * t * (1 - t);
    const c = bulbColors[Math.floor(x / 48) % bulbColors.length];
    ctx.fillStyle = c;
    ctx.shadowColor = c;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(x, y + 6, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  // Title Banner (Top Center)
  roundRect(ctx, 165, 42, 570, 86, 16, '#0b192c', '#38bdf8', 3);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 25px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    variant === 'architecture'
      ? '☁️ AZURE ARC NORTH POLE CONTROL PLANE 🎄'
      : '🚨 SANTA SOC: SEV-0 CHRISTMAS EVE DASHBOARD 🦌',
    w / 2,
    78
  );
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(
    'Subscription: Santa-Prod-01 | RG: rg-northpole-hybrid | azcmagent: v1.70 (Connected)',
    w / 2,
    108
  );

  // Azure Arc Gateway / ARM Mid-tier bar
  roundRect(ctx, 230, 168, 440, 62, 12, '#1e293b', '#f59e0b', 2.5);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 17px "Segoe UI", sans-serif';
  ctx.fillText('🛡️ AZURE ARC GATEWAY & HCRP (TCP 443 HTTPS)', w / 2, 195);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px monospace';
  ctx.fillText('Microsoft.HybridCompute • Microsoft.ConnectedKubernetes • HIMDS', w / 2, 217);

  // Connection Pipes from Top Cloud to Gateway and Down to 3 Edge Nodes
  const nodeCenters = [165, 450, 735];
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(w / 2, 128);
  ctx.lineTo(w / 2, 168);
  nodeCenters.forEach((nx) => {
    ctx.moveTo(w / 2, 230);
    ctx.lineTo(nx, 285);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // 3 Distinct Edge Infrastructure Cards (Left, Center, Right) so puzzle pieces have rich distinct colors
  // CARD 1 (Left): Sleigh Telemetry K8s Cluster (Red/Crimson theme)
  roundRect(ctx, 35, 285, 260, 225, 16, '#2a0f1d', '#f43f5e', 3);
  ctx.fillStyle = '#fda4af';
  ctx.font = 'bold 18px "Segoe UI", sans-serif';
  ctx.fillText('🛷 SLEIGH-EDGE-K8S-01', 165, 318);
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('● Status: Connected (OPA Ready)', 165, 342);

  // Draw Santa Sleigh icon in Card 1
  ctx.fillStyle = '#ef4444';
  roundRect(ctx, 65, 360, 200, 78, 10, '#450a0a', '#f87171', 2);
  ctx.fillStyle = '#fef08a';
  ctx.font = '14px monospace';
  ctx.fillText('ns: azure-arc (6/6 Running)', 165, 386);
  ctx.fillText('Flux GitOps: sleigh-nav-v2', 165, 408);
  ctx.fillText('GPS: 90.0000° N, 135.0000° W', 165, 428);
  ctx.fillStyle = '#f43f5e';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('🦌 9 Reindeer Nodes Ready', 165, 475);

  // CARD 2 (Center): Elf Toy Factory Bare-Metal Servers (Emerald/Green theme)
  roundRect(ctx, 320, 285, 260, 225, 16, '#082f27', '#10b981', 3);
  ctx.fillStyle = '#6ee7b7';
  ctx.font = 'bold 18px "Segoe UI", sans-serif';
  ctx.fillText('🎁 TOY-FACTORY-SRV-CLUSTER', 450, 318);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('● azcmagent v1.70 | HIMDS OK', 450, 342);

  roundRect(ctx, 350, 360, 200, 78, 10, '#042f2e', '#34d399', 2);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '14px monospace';
  ctx.fillText('OS: Ubuntu 24.04 & Win2025', 450, 386);
  ctx.fillText('Ext: AzureMonitorLinuxAgent', 450, 408);
  ctx.fillText('Toys/sec: 142,800 Ops/s', 450, 428);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('🧝 420 Elf Workers Active', 450, 475);

  // CARD 3 (Right): Custom Location Naughty-or-Nice SQL MI (Purple/Gold theme)
  roundRect(ctx, 605, 285, 260, 225, 16, '#23123b', '#a855f7', 3);
  ctx.fillStyle = '#d8b4fe';
  ctx.font = 'bold 18px "Segoe UI", sans-serif';
  ctx.fillText('📜 NAUGHTY-NICE-DATA-ARC', 735, 318);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('● Custom Location: lapland-01', 735, 342);

  roundRect(ctx, 635, 360, 200, 78, 10, '#3b0764', '#c084fc', 2);
  ctx.fillStyle = '#f3e8ff';
  ctx.font = '14px monospace';
  ctx.fillText('Arc SQL MI: NiceList-DB', 735, 386);
  ctx.fillText('Nice Ratio: 99.42% Pass', 735, 408);
  ctx.fillText('Coal Queue: 0 Dead-Letters', 735, 428);
  ctx.fillStyle = '#c084fc';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('🍪 Gingerbread DR Enabled', 735, 475);

  // Pine trees & festive decorations along the snowy bottom
  const treePositions = [30, 305, 590, 870];
  treePositions.forEach((tx) => {
    drawPineTree(ctx, tx, h - 30);
  });

  // Bottom Footer Stamp
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 17px "Segoe UI", sans-serif';
  ctx.fillText(
    '🎄 AZURE ARC PLATFORM TEAM HOLIDAY EDITION • ZERO-DOWNTIME CHRISTMAS DELIVERY 🎄',
    w / 2,
    h - 22
  );
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke: string,
  lineWidth: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function drawPineTree(ctx: CanvasRenderingContext2D, x: number, bottomY: number) {
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 6, bottomY - 16, 12, 16);
  const levels = [0, 18, 34];
  levels.forEach((offset, idx) => {
    const width = 34 - idx * 7;
    ctx.fillStyle = idx % 2 === 0 ? '#15803d' : '#166534';
    ctx.beginPath();
    ctx.moveTo(x, bottomY - 68 - offset * 0.5);
    ctx.lineTo(x - width, bottomY - 16 - offset);
    ctx.lineTo(x + width, bottomY - 16 - offset);
    ctx.closePath();
    ctx.fill();
  });
  // Star on top
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(x, bottomY - 88, 5, 0, Math.PI * 2);
  ctx.fill();
}

// Generates a charming hand-drawn looking Santa PNG dataURL for simulated bot players
export function generateBotSantaDataUrl(seedIndex: number, accentColor: string): string {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 440;
  const ctx = c.getContext('2d')!;

  // Zone 1: Head & Santa Hat (y: 20..140)
  // Hat
  ctx.fillStyle = seedIndex % 3 === 0 ? '#ef4444' : seedIndex % 3 === 1 ? '#0078d4' : '#10b981';
  ctx.beginPath();
  ctx.moveTo(125, 68);
  ctx.quadraticCurveTo(185, 8, 248, 52);
  ctx.lineTo(230, 74);
  ctx.closePath();
  ctx.fill();

  // Pom-pom
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(250, 52, 13, 0, Math.PI * 2);
  ctx.fill();

  // Face
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(180, 98, 34, 0, Math.PI * 2);
  ctx.fill();

  // Hat Brim
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(132, 58, 96, 18, 9);
  ctx.fill();

  // Eyes / Cool Glasses
  if (seedIndex % 2 === 0) {
    // Cool tech sunglasses
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(154, 84, 22, 12);
    ctx.fillRect(184, 84, 22, 12);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(154, 84, 22, 12);
    ctx.strokeRect(184, 84, 22, 12);
  } else {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(166, 90, 4.5, 0, Math.PI * 2);
    ctx.arc(194, 90, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosy nose
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(180, 102, 7, 0, Math.PI * 2);
  ctx.fill();

  // Fluffy Beard (bridges head into top of torso)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(144, 108);
  ctx.quadraticCurveTo(135, 165, 180, 172);
  ctx.quadraticCurveTo(225, 165, 216, 108);
  ctx.closePath();
  ctx.fill();

  // Zone 2: Torso & Arms (y: 145..310)
  ctx.fillStyle = accentColor || '#ef4444';
  ctx.beginPath();
  ctx.roundRect(118, 155, 124, 145, 38);
  ctx.fill();

  // Arms
  ctx.strokeStyle = accentColor || '#ef4444';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(122, 185);
  ctx.lineTo(72, seedIndex % 2 === 0 ? 150 : 215);
  ctx.moveTo(238, 185);
  ctx.lineTo(288, seedIndex % 2 === 0 ? 215 : 148);
  ctx.stroke();

  // White fur trim down center
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(170, 160, 20, 138);

  // Belt
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(118, 242, 124, 22);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.strokeRect(166, 239, 28, 28);

  // Arc Badge on chest
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ARC v1.70', 180, 215);

  // Zone 3: Legs & Boots (y: 315..420)
  ctx.fillStyle = accentColor || '#ef4444';
  ctx.fillRect(138, 300, 30, 68);
  ctx.fillRect(192, 300, 30, 68);

  // Sleigh Boots
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(122, 365, 48, 36, 10);
  ctx.roundRect(190, 365, 48, 36, 10);
  ctx.fill();

  return c.toDataURL('image/png');
}
