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

  // Bright, sunny winter wonderland sky gradient (Light Theme)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#bae6fd');   // Crisp winter sky blue
  skyGrad.addColorStop(0.5, '#e0f2fe'); // Soft frosty blue
  skyGrad.addColorStop(0.85, '#fffbeb'); // Warm golden horizon glow
  skyGrad.addColorStop(1, '#ffffff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Warm winter sun / halo in top right
  const sunGrad = ctx.createRadialGradient(740, 110, 12, 740, 110, 120);
  sunGrad.addColorStop(0, '#fef08a');
  sunGrad.addColorStop(0.4, 'rgba(253, 224, 71, 0.45)');
  sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(740, 110, 120, 0, Math.PI * 2);
  ctx.fill();

  // Fluffy white clouds in top left & right
  const drawCloud = (cx: number, cy: number, scale: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.arc(26, -8, 34, 0, Math.PI * 2);
    ctx.arc(58, 0, 26, 0, Math.PI * 2);
    ctx.arc(28, 10, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawCloud(130, 105, 1.15);
  drawCloud(690, 130, 0.95);

  // Soft falling snowflakes across the sky
  for (let i = 0; i < 45; i++) {
    const x = (i * 157 + 40) % w;
    const y = (i * 97 + 25) % (h - 160);
    ctx.fillStyle = i % 4 === 0 ? '#38bdf8' : '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, (i % 3) + 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rolling snowy hills in background
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(0, h - 155);
  ctx.quadraticCurveTo(w * 0.3, h - 210, w * 0.6, h - 150);
  ctx.quadraticCurveTo(w * 0.85, h - 110, w, h - 170);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Foreground snowbank
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, h - 105);
  ctx.quadraticCurveTo(w * 0.25, h - 140, w * 0.5, h - 110);
  ctx.quadraticCurveTo(w * 0.78, h - 85, w, h - 125);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Festive pine trees on left and right so corner tiles have clear visual landmarks
  drawPineTree(ctx, 95, h - 95, 1.45);
  drawPineTree(ctx, 185, h - 85, 1.15);
  drawPineTree(ctx, 735, h - 85, 1.2);
  drawPineTree(ctx, 815, h - 100, 1.5);

  // North Pole Candy-Cane Signpost on Left (x: 245, y: 340..495)
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3;
  ctx.fillRect(242, 355, 14, 140);
  ctx.strokeRect(242, 355, 14, 140);
  // Red stripes on pole
  ctx.fillStyle = '#dc2626';
  for (let py = 360; py < 490; py += 24) {
    ctx.fillRect(243, py, 12, 10);
  }
  // Top sign board
  roundRect(ctx, 175, 325, 150, 44, 10, '#fef3c7', '#d97706', 3);
  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 15px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎅 NORTH POLE', 250, 352);
  ctx.restore();

  // Colorful Wrapped Christmas Presents on Right (x: 610..700, y: 425..505)
  // Present 1 (Green & Gold)
  roundRect(ctx, 605, 425, 68, 68, 8, '#10b981', '#047857', 3);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(633, 425, 12, 68);
  ctx.fillRect(605, 453, 68, 12);
  // Present 2 (Blue & Red)
  roundRect(ctx, 662, 443, 56, 54, 8, '#38bdf8', '#0284c7', 3);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(685, 443, 10, 54);
  ctx.fillRect(662, 465, 56, 10);

  // =========================================================================
  // CENTERPIECE: BIG, CHEERFUL, CLASSIC SANTA CLAUS (x: ~320..580, y: 75..525)
  // =========================================================================
  const sx = w / 2; // 450

  // Shadow under Santa
  ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.beginPath();
  ctx.ellipse(sx, 522, 115, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Santa's Toy Sack slung behind his right shoulder
  ctx.fillStyle = '#b45309';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(sx + 95, 330, 72, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Left & Right Red Legs
  ctx.fillStyle = '#dc2626';
  ctx.strokeStyle = '#991b1b';
  ctx.lineWidth = 4;
  roundRect(ctx, sx - 68, 410, 52, 75, 14, '#dc2626', '#991b1b', 4);
  roundRect(ctx, sx + 16, 410, 52, 75, 14, '#dc2626', '#991b1b', 4);

  // White boot cuffs
  roundRect(ctx, sx - 74, 462, 64, 22, 10, '#ffffff', '#cbd5e1', 3);
  roundRect(ctx, sx + 10, 462, 64, 22, 10, '#ffffff', '#cbd5e1', 3);

  // Black Boots
  roundRect(ctx, sx - 82, 480, 72, 42, 16, '#1e293b', '#0f172a', 4);
  roundRect(ctx, sx + 10, 480, 72, 42, 16, '#1e293b', '#0f172a', 4);

  // Left Arm (Waving cheerfully!)
  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 44;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx - 92, 290);
  ctx.quadraticCurveTo(sx - 155, 250, sx - 165, 195);
  ctx.stroke();
  // White cuff on left arm
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx - 162, 204, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Green Mitten on left hand
  ctx.fillStyle = '#16a34a';
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx - 168, 176, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right Arm (Holding Toy Sack)
  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 44;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx + 92, 290);
  ctx.quadraticCurveTo(sx + 148, 285, sx + 140, 235);
  ctx.stroke();
  // White cuff on right arm
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx + 141, 244, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Green Mitten on right hand
  ctx.fillStyle = '#16a34a';
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx + 138, 218, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Big Jolly Red Coat / Belly
  ctx.fillStyle = '#dc2626';
  ctx.strokeStyle = '#991b1b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(sx, 335, 118, 112, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White plush fur trim down the center & bottom of coat
  roundRect(ctx, sx - 20, 230, 40, 205, 14, '#ffffff', '#cbd5e1', 3);
  roundRect(ctx, sx - 112, 415, 224, 28, 14, '#ffffff', '#cbd5e1', 3);

  // Classic Black Belt & Golden Buckle
  roundRect(ctx, sx - 116, 338, 232, 34, 8, '#1e293b', '#0f172a', 3);
  roundRect(ctx, sx - 32, 330, 64, 50, 10, '#facc15', '#ca8a04', 4);
  roundRect(ctx, sx - 18, 342, 36, 26, 5, '#1e293b', '#ca8a04', 2);

  // Santa's Head & Rosy Cheeks
  ctx.fillStyle = '#fed7aa';
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx, 178, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rosy Cheeks
  ctx.fillStyle = 'rgba(244, 63, 94, 0.45)';
  ctx.beginPath();
  ctx.arc(sx - 36, 188, 15, 0, Math.PI * 2);
  ctx.arc(sx + 36, 188, 15, 0, Math.PI * 2);
  ctx.fill();

  // Big Fluffy White Beard
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(sx - 62, 182);
  ctx.quadraticCurveTo(sx - 92, 240, sx - 52, 278);
  ctx.quadraticCurveTo(sx, 315, sx + 52, 278);
  ctx.quadraticCurveTo(sx + 92, 240, sx + 62, 182);
  ctx.quadraticCurveTo(sx, 205, sx - 62, 182);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cheerful Mustache & Smile
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.arc(sx, 206, 16, 0, Math.PI);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(sx - 20, 198, 26, 11, -0.2, 0, Math.PI * 2);
  ctx.ellipse(sx + 20, 198, 26, 11, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Twinkling Eyes & White Eyebrows
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(sx - 24, 166, 6.5, 0, Math.PI * 2);
  ctx.arc(sx + 24, 166, 6.5, 0, Math.PI * 2);
  ctx.fill();
  // Eye sparkle
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(sx - 26, 164, 2.2, 0, Math.PI * 2);
  ctx.arc(sx + 22, 164, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Golden Glasses rims
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sx - 24, 166, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx + 24, 166, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(sx - 9, 166);
  ctx.lineTo(sx + 9, 166);
  ctx.stroke();

  // White Eyebrows
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx - 38, 146);
  ctx.quadraticCurveTo(sx - 24, 140, sx - 12, 146);
  ctx.moveTo(sx + 12, 146);
  ctx.quadraticCurveTo(sx + 24, 140, sx + 38, 146);
  ctx.stroke();

  // Jolly Red Nose
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#b91c1c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sx, 182, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Classic Red Santa Hat & Fluffy White Brim + Pom-Pom
  ctx.fillStyle = '#dc2626';
  ctx.strokeStyle = '#991b1b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(sx - 66, 134);
  ctx.quadraticCurveTo(sx - 10, 42, sx + 105, 92);
  ctx.lineTo(sx + 64, 134);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Hat Brim
  roundRect(ctx, sx - 74, 118, 148, 30, 15, '#ffffff', '#cbd5e1', 3.5);

  // Hat Pom-Pom
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(sx + 112, 95, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Simple Festive Title Banner at Top
  roundRect(ctx, 255, 16, 390, 44, 22, '#ffffff', '#ef4444', 3);
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 21px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎅 HO HO HO! MERRY CHRISTMAS! 🎄', w / 2, 45);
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

function drawPineTree(ctx: CanvasRenderingContext2D, x: number, bottomY: number, scale = 1) {
  ctx.save();
  ctx.translate(x, bottomY);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#78350f';
  ctx.fillRect(-6, -16, 12, 16);
  const levels = [0, 18, 34];
  levels.forEach((offset, idx) => {
    const width = 34 - idx * 7;
    ctx.fillStyle = idx % 2 === 0 ? '#15803d' : '#166534';
    ctx.beginPath();
    ctx.moveTo(0, -68 - offset * 0.5);
    ctx.lineTo(-width, -16 - offset);
    ctx.lineTo(width, -16 - offset);
    ctx.closePath();
    ctx.fill();
  });
  // Ornaments
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-10, -28, 3.5, 0, Math.PI * 2);
  ctx.arc(8, -46, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Star on top
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, -88, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
