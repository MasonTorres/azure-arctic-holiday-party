import React, { useEffect, useRef } from 'react';
import { DanceStyle } from '../types';

interface AnimatedSantaSpriteProps {
  imageDataUrl: string;
  danceStyle: DanceStyle;
  playerColor: string;
  width?: number;
  height?: number;
  phaseOffset?: number;
}

export const AnimatedSantaSprite: React.FC<AnimatedSantaSpriteProps> = ({
  imageDataUrl,
  danceStyle,
  playerColor,
  width = 210,
  height = 250,
  phaseOffset = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    let animId = 0;
    let loaded = false;

    // Snow/sparkle particles per sprite
    const particles = Array.from({ length: 14 }, (_, i) => ({
      x: (i * 23) % width,
      y: (i * 31) % height,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -0.6 - Math.random() * 1.2,
      size: 2 + (i % 3),
      alpha: 0.4 + Math.random() * 0.6,
    }));

    img.onload = () => {
      loaded = true;
    };
    img.src = imageDataUrl;

    const render = (now: number) => {
      const t = now * 0.0045 + phaseOffset;
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing stage shadow under Santa
      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.beginPath();
      const shadowScale =
        danceStyle === 'bounce' ? Math.max(0.45, 1 - Math.abs(Math.sin(t * 1.4)) * 0.4) : 1;
      ctx.ellipse(
        width / 2,
        height - 18,
        54 * shadowScale,
        11 * shadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();

      if (loaded && img.width > 0 && img.height > 0) {
        const srcW = img.width;
        const srcH = img.height;

        // 5-part articulated rig of the 360x440 source canvas:
        // 1. Head & Hat (y: 0% - 33%, full width)
        // 2. Left Arm (x: 0% - 26%, y: 31% - 72%)
        // 3. Center Torso & Beard (x: 24% - 76%, y: 31% - 72%)
        // 4. Right Arm (x: 74% - 100%, y: 31% - 72%)
        // 5. Left & Right Boots (y: 71% - 100%, split left/right for alternating stepping!)
        const headSrcH = srcH * 0.33;
        const torsoSrcY = srcH * 0.31;
        const torsoSrcH = srcH * 0.41;
        const legsSrcY = srcH * 0.71;
        const legsSrcH = srcH * 0.29;

        const drawW = width * 0.78;
        const drawH = height * 0.82;
        const baseX = (width - drawW) / 2;
        const baseY = (height - drawH) / 2 - 4;

        // Calculate procedural rig transforms per dance style
        let bodyJumpY = 0;
        let fullRotation = 0;
        let headTilt = Math.sin(t * 2) * 0.15;
        let headBobY = Math.abs(Math.sin(t * 2)) * 4;
        let torsoSwayX = Math.sin(t * 2) * 6;
        let torsoTilt = Math.sin(t * 2) * 0.07;
        let torsoScaleX = 1 + Math.sin(t * 4) * 0.04;
        let torsoScaleY = 1 - Math.sin(t * 4) * 0.04;
        let leftArmRot = Math.sin(t * 3.2) * 0.34 - 0.12;
        let rightArmRot = -Math.sin(t * 3.2) * 0.34 + 0.12;
        let leftLegY = Math.max(0, Math.sin(t * 3.2)) * -14;
        let rightLegY = Math.max(0, -Math.sin(t * 3.2)) * -14;
        let leftLegRot = Math.sin(t * 3.2) * 0.18;
        let rightLegRot = -Math.sin(t * 3.2) * 0.18;

        if (danceStyle === 'sprint') {
          headTilt = 0.15 + Math.sin(t * 5) * 0.1;
          torsoSwayX = Math.sin(t * 5) * 4;
          torsoTilt = 0.12;
          bodyJumpY = -Math.abs(Math.sin(t * 5)) * 10;
          leftArmRot = Math.sin(t * 6) * 0.52;
          rightArmRot = -Math.sin(t * 6) * 0.52;
          leftLegY = Math.sin(t * 6) * 14;
          rightLegY = -Math.sin(t * 6) * 14;
          leftLegRot = Math.sin(t * 6) * 0.38;
          rightLegRot = -Math.sin(t * 6) * 0.38;
        } else if (danceStyle === 'bounce') {
          const cycle = (t * 0.85) % (Math.PI * 2);
          const jumpPhase = Math.max(0, Math.sin(cycle));
          bodyJumpY = -jumpPhase * 34;
          if (jumpPhase > 0.55) {
            fullRotation = ((jumpPhase - 0.55) / 0.45) * Math.PI * 2;
          }
          leftArmRot = -jumpPhase * 0.65;
          rightArmRot = jumpPhase * 0.65;
          torsoScaleX = 1 - jumpPhase * 0.08 + (jumpPhase === 0 ? 0.1 : 0);
          torsoScaleY = 1 + jumpPhase * 0.1;
        } else if (danceStyle === 'sleigh') {
          bodyJumpY = Math.sin(t * 2.6) * 6 - 10;
          torsoSwayX = Math.cos(t * 1.8) * 5;
          headTilt = Math.sin(t * 3) * 0.18;
          leftArmRot = Math.sin(t * 4) * 0.25 - 0.15;
          rightArmRot = Math.cos(t * 4) * 0.3 + 0.15;
          leftLegY = 0;
          rightLegY = 0;
          leftLegRot = 0.05;
          rightLegRot = -0.05;
        }

        ctx.save();
        // Global jump / flip transform around sprite center
        ctx.translate(width / 2, height / 2 + bodyJumpY);
        if (fullRotation !== 0) {
          ctx.rotate(fullRotation);
        }
        ctx.translate(-width / 2, -height / 2);

        const headDestH = drawH * 0.33;
        const torsoDestY = baseY + drawH * 0.31;
        const torsoDestH = drawH * 0.41;
        const legsDestY = baseY + drawH * 0.70;
        const legsDestH = drawH * 0.30;

        // 1. Draw Left Leg & Right Leg independently for stepping/running motion
        // Left Leg (left half of bottom zone)
        ctx.save();
        ctx.translate(baseX + drawW * 0.32, legsDestY + leftLegY);
        ctx.rotate(leftLegRot);
        ctx.drawImage(
          img,
          0,
          legsSrcY,
          srcW * 0.5,
          legsSrcH,
          -drawW * 0.32,
          0,
          drawW * 0.5,
          legsDestH
        );
        ctx.restore();

        // Right Leg (right half of bottom zone)
        ctx.save();
        ctx.translate(baseX + drawW * 0.68, legsDestY + rightLegY);
        ctx.rotate(rightLegRot);
        ctx.drawImage(
          img,
          srcW * 0.5,
          legsSrcY,
          srcW * 0.5,
          legsSrcH,
          -drawW * 0.18,
          0,
          drawW * 0.5,
          legsDestH
        );
        ctx.restore();

        // 2. Draw Left Arm, Center Torso & Right Arm with independent shoulder pivots!
        // Left Arm slice (x: 0%..28%) pivoted at left shoulder (26%, torsoDestY + 24%)
        ctx.save();
        ctx.translate(baseX + drawW * 0.27 + torsoSwayX, torsoDestY + torsoDestH * 0.24);
        ctx.rotate(leftArmRot);
        ctx.drawImage(
          img,
          0,
          torsoSrcY,
          srcW * 0.28,
          torsoSrcH,
          -drawW * 0.27,
          -torsoDestH * 0.24,
          drawW * 0.28,
          torsoDestH
        );
        ctx.restore();

        // Right Arm slice (x: 72%..100%) pivoted at right shoulder (73%, torsoDestY + 24%)
        ctx.save();
        ctx.translate(baseX + drawW * 0.73 + torsoSwayX, torsoDestY + torsoDestH * 0.24);
        ctx.rotate(rightArmRot);
        ctx.drawImage(
          img,
          srcW * 0.72,
          torsoSrcY,
          srcW * 0.28,
          torsoSrcH,
          -drawW * 0.01,
          -torsoDestH * 0.24,
          drawW * 0.28,
          torsoDestH
        );
        ctx.restore();

        // Center Torso & Beard slice (x: 22%..78%) with squash-and-stretch + sway
        ctx.save();
        ctx.translate(width / 2 + torsoSwayX, torsoDestY + torsoDestH / 2);
        ctx.rotate(torsoTilt);
        ctx.scale(torsoScaleX, torsoScaleY);
        ctx.drawImage(
          img,
          srcW * 0.22,
          torsoSrcY,
          srcW * 0.56,
          torsoSrcH,
          -drawW * 0.28,
          -torsoDestH / 2,
          drawW * 0.56,
          torsoDestH
        );
        ctx.restore();

        // 3. Draw Head & Hat with bob + tilt
        ctx.save();
        ctx.translate(width / 2 + torsoSwayX * 1.15, baseY + headDestH * 0.85 + headBobY);
        ctx.rotate(headTilt);
        ctx.drawImage(
          img,
          0,
          0,
          srcW,
          headSrcH,
          -drawW / 2,
          -headDestH * 0.85,
          drawW,
          headDestH
        );
        ctx.restore();

        // Optional Azure Arc Sleigh overlay when in 'sleigh' mode
        if (danceStyle === 'sleigh') {
          ctx.save();
          const sleighY = height - 48;
          // Gold runners
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(28, sleighY + 26);
          ctx.lineTo(width - 24, sleighY + 26);
          ctx.quadraticCurveTo(width - 8, sleighY + 26, width - 12, sleighY + 12);
          ctx.stroke();

          // Sleigh hull
          ctx.fillStyle = '#dc2626';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(38, sleighY, width - 76, 22, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('⚡ ARC-SLEIGH v1.70 ⚡', width / 2, sleighY + 15);
          ctx.restore();
        }

        ctx.restore();
      }

      // Draw festive snow / energy particles around the dancing Santa
      particles.forEach((p, idx) => {
        p.y += p.vy;
        p.x += Math.sin(t + idx) * 0.4;
        if (p.y < 10) {
          p.y = height - 18;
          p.x = 25 + ((idx * 37) % (width - 50));
        }
        ctx.fillStyle = idx % 3 === 0 ? playerColor : '#e0f2fe';
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [imageDataUrl, danceStyle, playerColor, width, height, phaseOffset]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="mx-auto pointer-events-none select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
    />
  );
};
