// Procedural & articulated holiday caricature engine for the Azure Arc-tic Team!
// Renders both the still high-res puzzle portrait AND the live articulated dancing characters
// that spring to life and dance around the screen when the puzzle is solved.

export interface TeamMemberCaricature {
  id: 'mason' | 'aline' | 'jalen' | 'meagan' | 'poormina' | 'satya' | 'steven' | 'yunis' | 'ebony' | 'christine';
  name: string;
  title: string;
  badge: string;
  quote: string;
  accentColor: string;
  details: string[];
  isReady: boolean;
}

export const TEAM_CARICATURES: TeamMemberCaricature[] = [
  {
    id: 'mason',
    name: 'Mason',
    title: 'MC & North Pole Control Plane Lead',
    badge: '🎤 KEYNOTE MC',
    quote: '“Can everyone in the back hear the azcmagent heartbeat?!”',
    accentColor: '#f59e0b',
    details: [
      'Warm camel crew-neck sweater with white undershirt collar peeking out',
      'Right hand holding black wireless stage mic with silver sphere grille',
      'Left hand open-palm wave with black ring on ring finger & dark wrist band',
      'High forehead, short dark-brown hair sweep, mustache & light jaw stubble',
    ],
    isReady: true,
  },
  {
    id: 'aline',
    name: 'Aline',
    title: 'Aloha Handshake & Fleet Specialist',
    badge: '🌺 ALOHA ARCH',
    quote: '“Welcome aboard the North Pole cluster—great to meet you!”',
    accentColor: '#10b981',
    details: [
      'Forest-green short-sleeve button-up shirt with gold/orange/cream floral & shell pattern',
      'Blue conference lanyard with "Hello" badge & powder-blue smartwatch on right wrist',
      'Center-parted wavy black curtain hair, warm squint-eye grin & friendly handshake pose',
      'Dark navy trousers & dark ring on left hand',
    ],
    isReady: true,
  },
  {
    id: 'jalen',
    name: 'Jalen',
    title: 'Transit Link & Cloud Edge Engineer',
    badge: '🚆 SOUND TRANSIT',
    quote: '“Next stop: 100% Connected Arc Agents!”',
    accentColor: '#38bdf8',
    details: [
      'Charcoal zip fleece jacket with 4-color Microsoft chest logo over black tee',
      'Grey backpack straps with red accents + light-blue cloud lanyard badge',
      'Rounded-rectangle dark glasses, short curly black afro & full beard with big grin',
      'Left arm extended holding the commuter rail grab bar',
    ],
    isReady: true,
  },
  {
    id: 'meagan',
    name: 'Meagan',
    title: 'Program & Release Orchestrator',
    badge: '💙 SUMMIT LEAD',
    quote: '“All 36 cluster tiles are tracking green on the release board!”',
    accentColor: '#ec4899',
    details: [
      'Cozy oatmeal/taupe ribbed knit V-neck sweater with cuffed sleeves',
      'Light-blue conference lanyard with white & navy summit badge',
      'Shoulder-length straight chestnut-brown hair & bright warm toothy smile',
      'Classic medium-wash blue denim jeans',
    ],
    isReady: true,
  },
  {
    id: 'poormina',
    name: 'Poormina',
    title: 'Hybrid Cloud & Security Architect',
    badge: '✨ ARC GUARDIAN',
    quote: '“Zero-trust verified and holiday sleigh telemetry is online!”',
    accentColor: '#a855f7',
    details: [
      'Sleek black zip-up jacket with light-blue conference lanyard & summit badge',
      'Wavy dark-black shoulder-length hair & bright expressive eyes with radiant smile',
      'Hands clasped holding purple/lilac smartphone, white wrist band & gold ring',
      'Dark indigo/black fitted jeans',
    ],
    isReady: true,
  },
  {
    id: 'satya',
    name: 'Satya',
    title: 'Principal Systems & Platform Lead',
    badge: '🚀 SCALE BOSS',
    quote: '“Hands in pockets, clusters scaling—smooth sailing!”',
    accentColor: '#60a5fa',
    details: [
      'Dark navy button-down long-sleeve shirt with white buttons over black crew tee',
      'Light-blue conference lanyard with summit badge',
      'Tall forehead with close-cropped dark side hair & broad beaming smile',
      'Signature relaxed right hand tucked into dark jeans pocket',
    ],
    isReady: true,
  },
  {
    id: 'steven',
    name: 'Steven',
    title: 'DevOps Days & Pipeline Wizard',
    badge: '⚡ DEVOPS DAYS',
    quote: '“Automated the sleigh pipeline in 3 yellow flowchart boxes!”',
    accentColor: '#eab308',
    details: [
      'Navy "DEVOPS DAYS" graphic tee with blue grid & yellow flowchart boxes on chest',
      'Thin rectangular glasses, short silver/grey hair & trimmed silver-grey beard',
      'Friendly closed-lip smile with both hands casually in dark jeans pockets',
      'Dark watch/fitness strap on left wrist',
    ],
    isReady: true,
  },
  {
    id: 'yunis',
    name: 'Yunis',
    title: 'Co-MC & Infrastructure Anchor',
    badge: '🎙️ MIC DROP',
    quote: '“Mic two is live—let’s bring this North Pole cluster home!”',
    accentColor: '#f43f5e',
    details: [
      'Black/white/grey plaid flannel overshirt with tan corduroy collar tips over black tee',
      'Right hand holding a wireless microphone with silver mesh head at hip',
      'Short curly black hair, full dark beard & mustache with cool composed expression',
      'Black pants & black/white panda-style low-top sneakers',
    ],
    isReady: true,
  },
  {
    id: 'ebony',
    name: 'Ebony',
    title: 'Cloud Strategy & Governance Lead',
    badge: '💎 BLAZER BOSS',
    quote: '“Governance is green and the North Pole fleet is dressed for success!”',
    accentColor: '#d946ef',
    details: [
      'Tailored dusty-mauve / lavender-taupe notched-lapel blazer over sleek black top',
      'Sleek side-parted chin-length black bob framing face & pearl stud earring',
      'Warm brown complexion, arched brows & composed confident closed-lip smile',
      'Dark tailored trousers & festive holiday poise',
    ],
    isReady: true,
  },
  {
    id: 'christine',
    name: 'Christine',
    title: 'Cloud Native & Arc Fleet Engineer',
    badge: '🌿 GROVE ARCHITECT',
    quote: '“All clusters are synced and shining bright in the holiday canopy!”',
    accentColor: '#14b8a6',
    details: [
      'Crisp snow-white crew-neck sweater with festive emerald & teal conference lanyard',
      'Center-parted dark-black shoulder-length hair cascading softly over right shoulder',
      'Warm radiant smile, soft arched brows & bright expressive dark almond eyes',
      'Classic dark indigo denim & holiday sparkle',
    ],
    isReady: true,
  },
];

export type CaricaturePose = MasonPose;

export interface MasonPose {
  t: number; // animation clock (0 for static puzzle portrait)
  isDancing: boolean;
  danceMove?: 'groove' | 'micDrop' | 'discoWave' | 'jumpSpin';
}

/**
 * Draws Mason's articulated holiday caricature centered at (cx, cy) with scale `s`.
 * Captures features from reference photos:
 * - Tall forehead, short dark-brown hair parted/swept at top, receding temple contour
 * - Expressive eyebrows, warm dark eyes, distinct mustache + light jaw stubble, open speaking/smiling mouth
 * - Camel / warm tan crew-neck long-sleeve sweater with white undershirt collar peeking out
 * - Right hand holding a wireless stage microphone with silver grille + blue Arc LED ring
 * - Left hand raised in signature open-palm wave/gesture with dark ring on ring finger & dark smartwatch/band on wrist
 * - Optional festive touches (holly lapel pin & subtle floating holiday notes when dancing)
 */
export function drawMasonCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: MasonPose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing, danceMove = 'groove' } = pose;

  // Articulation angles & offsets (0 when static for puzzle, lively when dancing!)
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.5)) * 18 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.25) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.25) * 0.09 : -0.02;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.5 + 0.5)) * 5 * s : 0;
  const headTilt = isDancing
    ? Math.sin(t * 2.25 + 0.4) * 0.14 + (danceMove === 'discoWave' ? 0.08 : 0)
    : -0.04;

  // Left arm (the raised waving hand with ring & wrist band)
  const leftWaveAngle = isDancing
    ? Math.sin(t * 5.2) * 0.28 + (danceMove === 'discoWave' ? 0.18 : 0)
    : 0;

  // Right arm (holding the microphone up near chest/chin)
  const rightMicAngle = isDancing
    ? Math.sin(t * 4.5 + Math.PI) * 0.18 + (danceMove === 'micDrop' ? 0.25 : 0)
    : 0;

  // Legs stepping when dancing
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.5)) * 18 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.5)) * 18 * s : 0;
  const leftLegKick = isDancing ? Math.sin(t * 4.5) * 0.22 : 0;
  const rightLegKick = isDancing ? -Math.sin(t * 4.5) * 0.22 : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // 1. STAGE SHADOW UNDER FEET
  ctx.save();
  const shadowScale = isDancing ? Math.max(0.65, 1 - Math.abs(Math.sin(t * 4.5)) * 0.28) : 1;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 72 * shadowScale, 15 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. LEGS & BOOTS (Dark Slate Chinos + Festive Winter Sneakers)
  // Left Leg (viewer's left)
  ctx.save();
  ctx.translate(-26, 98 - leftLegLift / s);
  ctx.rotate(leftLegKick);
  // Pant leg
  drawRoundedLimb(ctx, 0, 0, 4, 72, 22, '#1e293b', '#0f172a', 2.5);
  // Shoe
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(-4, 80, 20, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right Leg (viewer's right)
  ctx.save();
  ctx.translate(26, 98 - rightLegLift / s);
  ctx.rotate(rightLegKick);
  drawRoundedLimb(ctx, 0, 0, -4, 72, 22, '#1e293b', '#0f172a', 2.5);
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(4, 80, 20, 10, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 3. TORSO & ARMS GROUP
  ctx.save();
  ctx.rotate(torsoTilt);

  // --- VIEWER'S RIGHT ARM (Character's Left Arm — Raised Waving Hand with Black Ring & Wristband!) ---
  ctx.save();
  ctx.translate(58, -18); // Left shoulder joint
  ctx.rotate(leftWaveAngle);

  // Upper arm in camel sweater
  drawRoundedLimb(ctx, 0, 0, 46, -12, 26, '#bfa07a', '#8c6d46', 2.5);
  // Ribbed sweater cuff pushed up slightly on forearm
  drawRoundedLimb(ctx, 46, -12, 62, -62, 23, '#b5946d', '#8c6d46', 2.5);
  // Sweater cuff band
  ctx.save();
  ctx.translate(62, -62);
  ctx.rotate(-0.22);
  ctx.fillStyle = '#a6855e';
  ctx.strokeStyle = '#7c5e3b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-13, -6, 26, 12, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Forearm skin above cuff to wrist
  drawRoundedLimb(ctx, 63, -68, 70, -96, 17, '#f4c7ab', '#c68b68', 2);

  // Dark Smartwatch / Fitness Band on Left Wrist (prominent in both photos!)
  ctx.save();
  ctx.translate(69, -90);
  ctx.rotate(-0.18);
  ctx.fillStyle = '#171d29';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-12, -6, 24, 12, 4);
  ctx.fill();
  ctx.stroke();
  // Subtle watch clasp highlight
  ctx.fillStyle = '#334155';
  ctx.fillRect(-5, -3, 10, 6);
  ctx.restore();

  // Open Waving Left Hand (Palm facing viewer, 4 fingers + thumb + dark ring on ring finger!)
  ctx.save();
  ctx.translate(72, -118);
  ctx.rotate(isDancing ? Math.sin(t * 7) * 0.22 : -0.1);

  // Palm
  ctx.fillStyle = '#f5cab0';
  ctx.strokeStyle = '#c58b6b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-16, -12, 33, 32, 11);
  ctx.fill();
  ctx.stroke();

  // Palm life-line crease
  ctx.strokeStyle = 'rgba(180, 115, 85, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 6, 10, Math.PI * 1.1, Math.PI * 1.85);
  ctx.stroke();

  // Thumb (extending leftwards toward head)
  ctx.save();
  ctx.translate(-15, 2);
  ctx.rotate(-0.68);
  ctx.fillStyle = '#f5cab0';
  ctx.strokeStyle = '#c58b6b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-5, -22, 10, 24, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4 Spread Fingers (Index, Middle, Ring, Pinky)
  const fingers = [
    { x: -11, y: -10, angle: -0.16, len: 28, w: 8.5, hasRing: false }, // Index
    { x: -3, y: -12, angle: -0.04, len: 31, w: 8.5, hasRing: false },  // Middle
    { x: 5.5, y: -11, angle: 0.08, len: 29, w: 8.5, hasRing: true },   // Ring finger (with dark band!)
    { x: 13.5, y: -8, angle: 0.24, len: 23, w: 7.8, hasRing: false },  // Pinky
  ];

  fingers.forEach((f) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    ctx.fillStyle = '#f5cab0';
    ctx.strokeStyle = '#c58b6b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-f.w / 2, -f.len, f.w, f.len + 4, f.w / 2);
    ctx.fill();
    ctx.stroke();

    // Dark wedding/statement band on the ring finger (clearly visible in Photo 1!)
    if (f.hasRing) {
      ctx.fillStyle = '#1e2430';
      ctx.strokeStyle = '#090b10';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-f.w / 2 - 0.8, -11, f.w + 1.6, 5.5, 2);
      ctx.fill();
      ctx.stroke();
      // Ring metallic glint
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-1.5, -10, 3, 2);
    }
    ctx.restore();
  });
  ctx.restore(); // end hand
  ctx.restore(); // end left arm

  // --- CAMEL / TAN CREW-NECK SWEATER TORSO ---
  // Main sweater body
  const sweaterGrad = ctx.createLinearGradient(-65, -45, 65, 105);
  sweaterGrad.addColorStop(0, '#cbb08c');
  sweaterGrad.addColorStop(0.5, '#bfa07a');
  sweaterGrad.addColorStop(1, '#9f7f58');

  ctx.fillStyle = sweaterGrad;
  ctx.strokeStyle = '#7c5e3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -32);
  ctx.quadraticCurveTo(0, -44, 58, -32);
  ctx.quadraticCurveTo(70, 30, 52, 104);
  ctx.quadraticCurveTo(0, 112, -52, 104);
  ctx.quadraticCurveTo(-70, 30, -58, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle sweater knit folds & chest contours
  ctx.strokeStyle = 'rgba(124, 94, 59, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-36, 18);
  ctx.quadraticCurveTo(-12, 26, -4, 16);
  ctx.moveTo(36, 16);
  ctx.quadraticCurveTo(15, 25, 6, 15);
  ctx.moveTo(-42, 68);
  ctx.quadraticCurveTo(0, 78, 42, 68);
  ctx.stroke();

  // Ribbed bottom hem of camel sweater
  ctx.fillStyle = '#ab8b64';
  ctx.strokeStyle = '#7c5e3b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-52, 92, 104, 16, 6);
  ctx.fill();
  ctx.stroke();

  // Festive Holly Berry Pin & "MC" VIP Lanyard Badge on Sweater Chest
  ctx.save();
  ctx.translate(28, 2);
  // Two holly leaves
  ctx.fillStyle = '#15803d';
  ctx.strokeStyle = '#052e16';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(-6, -2, 8, 4.5, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(6, -2, 8, 4.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Three red berries
  ctx.fillStyle = '#ef4444';
  [[-2, 0], [2, 0], [0, -3]].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // --- NECK & WHITE CREW-NECK UNDERSHIRT COLLAR (Visible in both reference photos!) ---
  // Neck base
  ctx.fillStyle = '#ecc0a5';
  ctx.strokeStyle = '#c58b6b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-20, -64, 40, 36, 10);
  ctx.fill();
  ctx.stroke();

  // White T-shirt crew collar peeking above the camel sweater neckline
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -38, 25, 0.12 * Math.PI, 0.88 * Math.PI);
  ctx.lineTo(-22, -35);
  ctx.quadraticCurveTo(0, -24, 22, -35);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Camel sweater ribbed crew-neck collar ring
  ctx.strokeStyle = '#a6855e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -39, 27, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = '#7c5e3b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -39, 30.5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // --- HEAD & CARICATURE FACIAL FEATURES (Slightly oversized expressive caricature scale) ---
  ctx.save();
  ctx.translate(0, -118 + headBobY / s);
  ctx.rotate(headTilt);

  // Ears (Left & Right)
  [ -52, 52 ].forEach((ex, i) => {
    ctx.save();
    ctx.translate(ex, 6);
    ctx.rotate(i === 0 ? -0.12 : 0.12);
    ctx.fillStyle = '#f2c4a8';
    ctx.strokeStyle = '#c58b6b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Inner ear curve
    ctx.strokeStyle = '#cf9474';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(i === 0 ? 2 : -2, 0, 6, 0.4, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
  });

  // Back/Side Hair Layer (Short dark brown cropped sides)
  ctx.fillStyle = '#2d2018';
  ctx.strokeStyle = '#1a110b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, -16, 54, 52, 0, Math.PI * 0.88, Math.PI * 2.12);
  ctx.fill();
  ctx.stroke();

  // Head / Face Shape (Tall forehead crown, defined cheekbones, tapered jaw/chin)
  const faceGrad = ctx.createRadialGradient(-10, -28, 10, 0, 0, 75);
  faceGrad.addColorStop(0, '#fbe0ce');
  faceGrad.addColorStop(0.55, '#f5cab0');
  faceGrad.addColorStop(1, '#e5b293');

  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = '#c58b6b';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-49, -22);
  // High forehead arch (characteristic of reference photos)
  ctx.bezierCurveTo(-50, -76, 50, -76, 49, -22);
  // Cheekbones down to jawline
  ctx.bezierCurveTo(52, 16, 38, 48, 16, 60);
  // Chin
  ctx.quadraticCurveTo(0, 66, -16, 60);
  ctx.bezierCurveTo(-38, 48, -52, 16, -49, -22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle warm forehead highlight & rosy cheeks
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.ellipse(-8, -44, 24, 12, -0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
  ctx.beginPath();
  ctx.ellipse(-28, 12, 11, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(28, 12, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Short Dark Brown Hair Top Sweep & Temple Contour (Matches hairline in photos)
  ctx.fillStyle = '#2d2018';
  ctx.strokeStyle = '#1a110b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  // Left temple sideburn up to high receding temple arch, across top sweep, down right temple
  ctx.moveTo(-49, -4);
  ctx.quadraticCurveTo(-53, -34, -42, -52);
  ctx.quadraticCurveTo(-34, -38, -28, -56);
  ctx.bezierCurveTo(-12, -68, 16, -68, 34, -52);
  ctx.quadraticCurveTo(44, -38, 49, -4);
  ctx.quadraticCurveTo(54, -34, 45, -56);
  ctx.bezierCurveTo(26, -78, -24, -79, -44, -56);
  ctx.quadraticCurveTo(-53, -36, -49, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fine hair strand texture at crown
  ctx.strokeStyle = '#3f2e22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, -66);
  ctx.quadraticCurveTo(4, -73, 24, -60);
  ctx.moveTo(-6, -69);
  ctx.quadraticCurveTo(14, -72, 32, -55);
  ctx.stroke();

  // Light Stubble Beard Shading along Jawline & Chin
  ctx.fillStyle = 'rgba(75, 58, 46, 0.16)';
  ctx.beginPath();
  ctx.moveTo(-44, 10);
  ctx.quadraticCurveTo(-38, 48, -15, 59);
  ctx.quadraticCurveTo(0, 65, 15, 59);
  ctx.quadraticCurveTo(38, 48, 44, 10);
  ctx.quadraticCurveTo(32, 34, 20, 42);
  ctx.quadraticCurveTo(0, 48, -20, 42);
  ctx.quadraticCurveTo(-32, 34, -44, 10);
  ctx.closePath();
  ctx.fill();

  // Stippled stubble dots on chin/jaw
  ctx.fillStyle = 'rgba(65, 48, 38, 0.35)';
  const stubblePts = [
    [-28, 34], [-22, 42], [-14, 50], [-6, 55], [0, 56], [6, 55], [14, 50], [22, 42], [28, 34],
    [-33, 25], [33, 25], [-18, 47], [18, 47], [-9, 52], [9, 52], [0, 49],
  ];
  stubblePts.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 1.1, 0, Math.PI * 2);
    ctx.fill();
  });

  // Eyebrows (Expressive, slightly raised as he addresses the crowd)
  ctx.strokeStyle = '#3a281d';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  // Left brow
  ctx.beginPath();
  ctx.moveTo(-33, -15);
  ctx.quadraticCurveTo(-21, -22, -10, -16);
  ctx.stroke();
  // Right brow
  ctx.beginPath();
  ctx.moveTo(10, -16);
  ctx.quadraticCurveTo(21, -22, 33, -15);
  ctx.stroke();

  // Eyes (Warm dark brown eyes with bright catchlights)
  [ -21, 21 ].forEach((eyeX) => {
    // Eye white (natural almond shape matching reference photo)
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(eyeX, -5, 8.8, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dark brown iris & pupil
    ctx.fillStyle = '#291a11';
    ctx.beginPath();
    ctx.arc(eyeX + (isDancing ? Math.sin(t * 2) * 1.4 : 0), -5, 4.4, 0, Math.PI * 2);
    ctx.fill();

    // White sparkle catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(eyeX - 1.8, -6.8, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid crease
    ctx.strokeStyle = '#8c583a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(eyeX, -4, 10, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  });

  // Nose (Defined bridge and rounded tip)
  ctx.strokeStyle = '#bf805e';
  ctx.fillStyle = '#eab696';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-2, -12);
  ctx.lineTo(-4, 10);
  ctx.quadraticCurveTo(0, 15, 7, 10);
  ctx.stroke();

  // Signature Mustache (Brown/dark-blonde mustache arching over upper lip)
  ctx.fillStyle = '#4a3525';
  ctx.strokeStyle = '#2d1e14';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 17);
  ctx.quadraticCurveTo(-14, 15, -22, 24);
  ctx.quadraticCurveTo(-14, 27, 0, 22);
  ctx.quadraticCurveTo(14, 27, 22, 24);
  ctx.quadraticCurveTo(14, 15, 0, 17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Open Speaking / Singing Mouth (Mid-speech into the mic, showing upper teeth & tongue)
  const mouthOpen = isDancing ? 1 + Math.abs(Math.sin(t * 6)) * 0.35 : 1;
  ctx.fillStyle = '#581c1c';
  ctx.strokeStyle = '#9f583c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 31, 14, 8.5 * mouthOpen, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Upper row of white teeth
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-10, 24, 20, 5, 2);
  ctx.fill();

  // Tongue hint
  ctx.fillStyle = '#f87171';
  ctx.beginPath();
  ctx.ellipse(0, 36, 8, 3.5 * mouthOpen, 0, 0, Math.PI);
  ctx.fill();

  // Soul patch / chin stubble accent under lower lip
  ctx.fillStyle = 'rgba(74, 53, 37, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 44, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // end head

  // --- VIEWER'S LEFT ARM (Character's Right Arm — Bent across chest holding the Stage Microphone!) ---
  ctx.save();
  ctx.translate(-56, -18); // Right shoulder joint
  ctx.rotate(rightMicAngle);

  // Upper arm going down & out in camel sweater
  drawRoundedLimb(ctx, 0, 0, -24, 48, 26, '#bfa07a', '#7c5e3b', 2.5);
  // Forearm bending up toward center chest / microphone
  drawRoundedLimb(ctx, -24, 48, 26, 6, 23, '#cbb08c', '#7c5e3b', 2.5);

  // Sweater cuff at right wrist
  ctx.save();
  ctx.translate(22, 9);
  ctx.rotate(-0.7);
  ctx.fillStyle = '#a6855e';
  ctx.strokeStyle = '#7c5e3b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-12, -6, 24, 11, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Wireless Stage Microphone & Right Hand gripping it (Matches both photos!)
  ctx.save();
  ctx.translate(38, -8);
  ctx.rotate(0.18); // Slight natural tilt toward mouth

  // Black tapered microphone body (extending down through hand)
  ctx.fillStyle = '#111827';
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -32);
  ctx.lineTo(8, -32);
  ctx.lineTo(6, 46);
  ctx.lineTo(-6, 46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Base transmitter cap on bottom of mic
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.roundRect(-5.5, 42, 11, 10, 3);
  ctx.fill();

  // Bright cyan/silver band under the mic grille
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(-8.5, -35, 17, 4.5);

  // Silver mesh spherical microphone head/grille
  const grilleGrad = ctx.createRadialGradient(-4, -50, 2, 0, -46, 16);
  grilleGrad.addColorStop(0, '#f8fafc');
  grilleGrad.addColorStop(0.6, '#94a3b8');
  grilleGrad.addColorStop(1, '#475569');
  ctx.fillStyle = grilleGrad;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -47, 13.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Mesh crosshatch lines on mic head
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-12, -47);
  ctx.lineTo(12, -47);
  ctx.moveTo(-9, -53);
  ctx.lineTo(9, -53);
  ctx.moveTo(-9, -41);
  ctx.lineTo(9, -41);
  ctx.stroke();

  // Right Hand fingers wrapped around the microphone handle
  ctx.fillStyle = '#f5cab0';
  ctx.strokeStyle = '#c58b6b';
  ctx.lineWidth = 2;
  // 4 curled knuckles stacked on mic shaft
  [-14, -5, 4, 13].forEach((ky, idx) => {
    ctx.beginPath();
    ctx.roundRect(-11, ky, 21 - idx * 0.5, 8.5, 4);
    ctx.fill();
    ctx.stroke();
  });
  // Thumb locking around left side of mic
  ctx.beginPath();
  ctx.roundRect(-14, -10, 10, 14, 5);
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // end mic + hand
  ctx.restore(); // end right arm

  ctx.restore(); // end torso group
  ctx.restore(); // end character root
}

function drawRoundedLimb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  thickness: number,
  fill: string,
  stroke: string,
  strokeWidth: number
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(angle);

  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = strokeWidth;
  ctx.beginPath();
  ctx.roundRect(-thickness / 2, -thickness / 2, len + thickness, thickness, thickness / 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawConferenceLanyard(
  ctx: CanvasRenderingContext2D,
  strapColor: string = '#7dd3fc',
  badgeTitle: string = 'SUMMIT',
  nameText: string = 'ARC',
  yBadge: number = 30
) {
  ctx.save();
  // Left & right lanyard ribbons from neck down to badge clip
  ctx.strokeStyle = strapColor;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, -36);
  ctx.lineTo(-4, yBadge - 12);
  ctx.moveTo(20, -36);
  ctx.lineTo(4, yBadge - 12);
  ctx.stroke();

  // Metal clip
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-3.5, yBadge - 13, 7, 6);

  // Badge holder plastic pouch
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, yBadge - 7, 36, 44, 4);
  ctx.fill();
  ctx.stroke();

  // Blue bottom banner on badge (matching Summit badges in photos)
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(-16, yBadge + 24, 32, 10);

  // Mini mountain/summit triangle logo
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.moveTo(0, yBadge - 2);
  ctx.lineTo(-7, yBadge + 8);
  ctx.lineTo(7, yBadge + 8);
  ctx.closePath();
  ctx.fill();

  // Badge text lines
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 5.5px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(badgeTitle, 0, yBadge + 15);
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 5px sans-serif';
  ctx.fillText(nameText, 0, yBadge + 21);
  ctx.restore();
}

/**
 * 2. ALINE:
 * - Forest-green short-sleeve button-up shirt with orange/gold/cream floral & shell pattern
 * - Blue lanyard with "Hello" badge
 * - Right arm reaching across chest for a friendly handshake with light-blue round smartwatch on wrist
 * - Left arm down with dark ring on finger
 * - Center-parted wavy black curtain hair, warm tan skin, joyful squinting smile
 */
export function drawAlineCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 0.8;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 17 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 13 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : 0.03;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.5) * 0.14 : 0.08;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 4 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 15 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 15 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 68, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Navy pants & shoes
  [
    { x: -25, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 25, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 3 : -3, 72, 23, '#0f172a', '#020617', 2.5);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 19, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Viewer's right arm (Aline's left arm relaxed down at side, with dark ring on finger)
  ctx.save();
  ctx.translate(56, -20);
  ctx.rotate(isDancing ? Math.sin(t * 4.6) * 0.35 - 0.15 : 0.05);
  // Short green floral sleeve
  drawRoundedLimb(ctx, 0, 0, 18, 28, 26, '#1f5e4b', '#0f392b', 2.5);
  // Bare forearm
  drawRoundedLimb(ctx, 18, 28, 22, 86, 17, '#d59b76', '#9e6847', 2);
  // Left hand with dark ring
  ctx.fillStyle = '#d59b76';
  ctx.strokeStyle = '#9e6847';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(12, 84, 18, 22, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#111827';
  ctx.fillRect(22, 96, 6, 3.5);
  ctx.restore();

  // Forest-Green Aloha Floral Shirt Torso
  ctx.fillStyle = '#1f5e4b';
  ctx.strokeStyle = '#0f392b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -32);
  ctx.quadraticCurveTo(0, -44, 58, -32);
  ctx.quadraticCurveTo(68, 34, 54, 104);
  ctx.quadraticCurveTo(0, 118, -54, 104);
  ctx.quadraticCurveTo(-68, 34, -58, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center button placket
  ctx.strokeStyle = '#134233';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, 108);
  ctx.stroke();

  // Floral & shell pattern motifs across shirt (orange/gold sunbursts + cream shells)
  const floralSpots = [
    [-34, -10], [28, -8], [-18, 12], [22, 16], [-38, 36], [34, 42],
    [-16, 56], [18, 64], [-34, 80], [28, 86], [0, 38],
  ];
  floralSpots.forEach(([fx, fy], idx) => {
    // Gold/orange flower center
    ctx.fillStyle = idx % 2 === 0 ? '#f59e0b' : '#ea580c';
    ctx.beginPath();
    ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Cream shell/petals around it
    ctx.fillStyle = '#fef3c7';
    for (let p = 0; p < 5; p++) {
      const ang = (p * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.ellipse(fx + Math.cos(ang) * 7, fy + Math.sin(ang) * 7, 3.2, 2, ang, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Neck & Green Aloha Shirt Collar
  ctx.fillStyle = '#d59b76';
  ctx.strokeStyle = '#9e6847';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-18, -60, 36, 32, 9);
  ctx.fill();
  ctx.stroke();

  // Green collar flaps
  ctx.fillStyle = '#236b55';
  ctx.strokeStyle = '#0f392b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-22, -40);
  ctx.lineTo(-34, -22);
  ctx.lineTo(-8, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, -40);
  ctx.lineTo(34, -22);
  ctx.lineTo(8, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Royal-blue lanyard & "Hello" name badge
  drawConferenceLanyard(ctx, '#2563eb', 'Hello', 'ALINE', 24);

  // Viewer's left arm (Aline's right arm reaching across chest with light-blue smartwatch & friendly wave/handshake!)
  ctx.save();
  ctx.translate(-56, -18);
  ctx.rotate(isDancing ? Math.sin(t * 5.2 + phase) * 0.24 : 0);
  // Short green sleeve
  drawRoundedLimb(ctx, 0, 0, -18, 26, 26, '#1f5e4b', '#0f392b', 2.5);
  // Forearm reaching across to center
  drawRoundedLimb(ctx, -18, 26, 38, 32, 18, '#d59b76', '#9e6847', 2);

  // Light-blue strap smartwatch with dark round face on right wrist!
  ctx.save();
  ctx.translate(22, 30);
  ctx.rotate(0.1);
  ctx.fillStyle = '#7dd3fc';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-5, -12, 10, 24, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(-3, -2, 6, 3);
  ctx.restore();

  // Friendly handshake / thumbs-up hand
  ctx.fillStyle = '#d59b76';
  ctx.strokeStyle = '#9e6847';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(34, 21, 26, 20, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // HEAD: Warm tan face, joyful squinting smile, center-parted wavy black curtain hair
  ctx.save();
  ctx.translate(0, -114 + headBobY / s);
  ctx.rotate(headTilt);

  // Ears
  [-48, 48].forEach((ex) => {
    ctx.fillStyle = '#d59b76';
    ctx.strokeStyle = '#9e6847';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(ex, 6, 9, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Back hair volume
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.ellipse(0, -16, 56, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face shape (warm round cheeks)
  ctx.fillStyle = '#dca37e';
  ctx.strokeStyle = '#9e6847';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-46, -18);
  ctx.bezierCurveTo(-48, -66, 48, -66, 46, -18);
  ctx.bezierCurveTo(50, 22, 36, 50, 14, 58);
  ctx.quadraticCurveTo(0, 63, -14, 58);
  ctx.bezierCurveTo(-36, 50, -50, 22, -46, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm cheek blush
  ctx.fillStyle = 'rgba(225, 29, 72, 0.16)';
  ctx.beginPath();
  ctx.ellipse(-26, 14, 11, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(26, 14, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-31, -14);
  ctx.quadraticCurveTo(-20, -19, -10, -14);
  ctx.moveTo(10, -14);
  ctx.quadraticCurveTo(20, -19, 31, -14);
  ctx.stroke();

  // Happy squinting eyes with dark pupils
  [-20, 20].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 8, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(ex, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.2, -5.2, 1.3, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose
  ctx.strokeStyle = '#9e6847';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-2, -9);
  ctx.lineTo(-3, 8);
  ctx.quadraticCurveTo(0, 13, 6, 8);
  ctx.stroke();

  // Broad toothy smile
  ctx.fillStyle = '#450a0a';
  ctx.strokeStyle = '#881337';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, 22);
  ctx.quadraticCurveTo(0, 39, 20, 22);
  ctx.quadraticCurveTo(0, 25, -20, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-14, 23, 28, 6.5, 2);
  ctx.fill();

  // Wavy Black Curtain Hair (parted in center/off-center sweeping over forehead & temples)
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-4, -56);
  ctx.bezierCurveTo(-28, -62, -54, -40, -50, -4);
  ctx.quadraticCurveTo(-38, -22, -26, -28);
  ctx.quadraticCurveTo(-12, -36, -4, -56);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-4, -56);
  ctx.bezierCurveTo(26, -64, 56, -42, 52, -2);
  ctx.quadraticCurveTo(40, -20, 24, -28);
  ctx.quadraticCurveTo(8, -36, -4, -56);
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 3. JALEN:
 * - Charcoal zip fleece jacket with 4-color Microsoft chest logo over black crew tee
 * - Grey backpack straps on both shoulders with red accent tabs + light-blue lanyard badge
 * - Rounded-rectangle dark glasses, short curly black afro & full curly beard, big joyful smile
 * - Left arm extended holding the Sound Transit rail grab bar (or waving it when dancing!)
 */
export function drawJalenCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 1.6;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 18 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : 0;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : -0.02;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 5 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 16 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 16 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 68, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark pants & shoes
  [
    { x: -24, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 24, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 3 : -3, 72, 22, '#1e293b', '#0f172a', 2.5);
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 19, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Viewer's right arm (Jalen's left arm extended outward like holding the train pole in the photo!)
  ctx.save();
  ctx.translate(56, -20);
  ctx.rotate(isDancing ? Math.sin(t * 4.8 + phase) * 0.35 - 0.35 : -0.28);
  drawRoundedLimb(ctx, 0, 0, 48, 18, 25, '#3f4756', '#1e293b', 2.5);
  drawRoundedLimb(ctx, 48, 18, 76, 30, 22, '#3f4756', '#1e293b', 2.5);
  // Hand
  ctx.fillStyle = '#8d5534';
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(82, 33, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Viewer's left arm (Jalen's right arm down along jacket side)
  ctx.save();
  ctx.translate(-56, -20);
  ctx.rotate(isDancing ? -Math.sin(t * 4.8 + phase) * 0.3 + 0.15 : 0.04);
  drawRoundedLimb(ctx, 0, 0, -14, 78, 24, '#3f4756', '#1e293b', 2.5);
  ctx.fillStyle = '#8d5534';
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-15, 88, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Charcoal Grey Microsoft Zip Fleece Jacket Torso
  ctx.fillStyle = '#3f4756';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-56, -34);
  ctx.quadraticCurveTo(0, -44, 56, -34);
  ctx.quadraticCurveTo(66, 34, 52, 104);
  ctx.quadraticCurveTo(0, 112, -52, 104);
  ctx.quadraticCurveTo(-66, 34, -56, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Black inner crew-neck T-shirt V-triangle at neck
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.moveTo(-22, -38);
  ctx.lineTo(22, -38);
  ctx.lineTo(0, 4);
  ctx.closePath();
  ctx.fill();

  // Center zipper line
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.lineTo(0, 106);
  ctx.stroke();

  // 4-Square Microsoft Logo on left chest (viewer's right: x=16..38, y=-8)
  ctx.save();
  ctx.translate(14, -10);
  const sq = 4.2;
  ctx.fillStyle = '#f25022'; ctx.fillRect(0, 0, sq, sq);
  ctx.fillStyle = '#7fba00'; ctx.fillRect(sq + 1.2, 0, sq, sq);
  ctx.fillStyle = '#00a4ef'; ctx.fillRect(0, sq + 1.2, sq, sq);
  ctx.fillStyle = '#ffb900'; ctx.fillRect(sq + 1.2, sq + 1.2, sq, sq);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 6.5px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Microsoft', sq * 2 + 4, sq * 1.7);
  ctx.restore();

  // Grey Padded Backpack Straps over both shoulders with red accent tabs!
  [-38, 38].forEach((bx, idx) => {
    ctx.fillStyle = '#525b6c';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - 9, -38, 18, 86, 6);
    ctx.fill();
    ctx.stroke();
    // Red webbing tab at lower strap
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(bx - 7, 36, 14, 8);
    if (idx === 0) {
      // Small patch on right shoulder strap
      ctx.fillStyle = '#111827';
      ctx.fillRect(bx - 6, -4, 12, 8);
    }
  });

  // Light-blue cloud lanyard + white badge pouch
  drawConferenceLanyard(ctx, '#93c5fd', 'TRANSIT', 'JALEN', 36);

  // Neck
  ctx.fillStyle = '#8d5534';
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-18, -62, 36, 30, 8);
  ctx.fill();
  ctx.stroke();

  // HEAD: Short curly black afro, full beard, glasses, big warm smile
  ctx.save();
  ctx.translate(0, -118 + headBobY / s);
  ctx.rotate(headTilt);

  // Curly Afro Hair Halo (textured scalloped puffs around crown & sides)
  ctx.fillStyle = '#141418';
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -22, 58, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  const curlAngles = Array.from({ length: 14 }, (_, i) => Math.PI * 0.85 + (i * Math.PI * 1.3) / 13);
  curlAngles.forEach((ang) => {
    ctx.beginPath();
    ctx.arc(Math.cos(ang) * 51, -18 + Math.sin(ang) * 46, 12, 0, Math.PI * 2);
    ctx.fill();
  });

  // Ears
  [-49, 49].forEach((ex) => {
    ctx.fillStyle = '#8d5534';
    ctx.strokeStyle = '#5c341d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(ex, 4, 8.5, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Face shape
  const faceGrad = ctx.createRadialGradient(-8, -20, 8, 0, 0, 68);
  faceGrad.addColorStop(0, '#a66a46');
  faceGrad.addColorStop(0.6, '#8d5534');
  faceGrad.addColorStop(1, '#734226');
  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-46, -16);
  ctx.bezierCurveTo(-46, -60, 46, -60, 46, -16);
  ctx.bezierCurveTo(48, 22, 38, 52, 16, 60);
  ctx.quadraticCurveTo(0, 65, -16, 60);
  ctx.bezierCurveTo(-38, 52, -48, 22, -46, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Full textured curly dark beard & mustache framing jaw and big smile
  ctx.fillStyle = '#18181b';
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-46, 0);
  ctx.quadraticCurveTo(-48, 44, -20, 60);
  ctx.quadraticCurveTo(0, 68, 20, 60);
  ctx.quadraticCurveTo(48, 44, 46, 0);
  ctx.lineTo(38, 12);
  ctx.quadraticCurveTo(28, 36, 0, 38);
  ctx.quadraticCurveTo(-28, 36, -38, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mustache arch
  ctx.beginPath();
  ctx.moveTo(-24, 20);
  ctx.quadraticCurveTo(0, 12, 24, 20);
  ctx.quadraticCurveTo(0, 19, -24, 20);
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Big beaming toothy grin
  ctx.fillStyle = '#450a0a';
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, 21);
  ctx.quadraticCurveTo(0, 40, 22, 21);
  ctx.quadraticCurveTo(0, 24, -22, 21);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-17, 21, 34, 8.5, 3);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-32, -17);
  ctx.quadraticCurveTo(-20, -22, -9, -17);
  ctx.moveTo(9, -17);
  ctx.quadraticCurveTo(20, -22, 32, -17);
  ctx.stroke();

  // Eyes behind glasses
  [-20, 20].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, -5, 8.2, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e130c';
    ctx.beginPath();
    ctx.arc(ex, -5, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.5, -6.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Rounded-Rectangle Dark Tortoiseshell/Black Eyeglasses (signature feature!)
  ctx.strokeStyle = '#1e1b18';
  ctx.lineWidth = 3.2;
  ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.beginPath();
  ctx.roundRect(-36, -15, 29, 20, 6);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(7, -15, 29, 20, 6);
  ctx.fill();
  ctx.stroke();
  // Glasses bridge & temples
  ctx.beginPath();
  ctx.moveTo(-7, -7);
  ctx.quadraticCurveTo(0, -10, 7, -7);
  ctx.moveTo(-36, -8);
  ctx.lineTo(-46, -5);
  ctx.moveTo(36, -8);
  ctx.lineTo(46, -5);
  ctx.stroke();

  // Nose
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-2, -6);
  ctx.lineTo(-5, 9);
  ctx.quadraticCurveTo(0, 14, 7, 9);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 4. MEAGAN:
 * - Cozy oatmeal/taupe ribbed knit V-neck sweater with wide ribbed cuffs & hem
 * - Light-blue conference lanyard with white & navy summit badge
 * - Shoulder-length straight chestnut-brown hair parted slightly off-center
 * - Fair rosy complexion & bright warm smile + medium-wash blue denim jeans
 */
export function drawMeaganCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 2.4;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 17 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : -0.02;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : 0.04;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 4 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 15 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 15 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 64, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Medium-wash blue denim jeans & winter boots
  [
    { x: -22, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 22, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 2 : -2, 72, 21, '#254c78', '#173252', 2.5);
    ctx.fillStyle = '#3b2618';
    ctx.strokeStyle = '#1e130c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Arms in oatmeal sweater (dancing cheer wave when animated!)
  [-52, 52].forEach((ax, idx) => {
    ctx.save();
    ctx.translate(ax, -20);
    const wave = isDancing
      ? (idx === 0 ? -0.45 : 0.45) + Math.sin(t * 5 + idx) * 0.35
      : idx === 0
      ? 0.08
      : -0.08;
    ctx.rotate(wave);
    drawRoundedLimb(
      ctx,
      0,
      0,
      idx === 0 ? -14 : 14,
      74,
      22,
      '#b8a38e',
      '#85725e',
      2.5
    );
    ctx.fillStyle = '#fbd8c4';
    ctx.strokeStyle = '#cb9579';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(idx === 0 ? -15 : 15, 84, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Back layer of shoulder-length straight chestnut-brown hair resting on shoulders
  ctx.fillStyle = '#5c3c24';
  ctx.strokeStyle = '#3a2312';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-52, -135, 104, 122, 36);
  ctx.fill();
  ctx.stroke();

  // Oatmeal / Taupe Ribbed V-Neck Sweater Torso
  const swGrad = ctx.createLinearGradient(-55, -35, 55, 105);
  swGrad.addColorStop(0, '#c8b5a2');
  swGrad.addColorStop(0.6, '#b59f89');
  swGrad.addColorStop(1, '#9c8670');
  ctx.fillStyle = swGrad;
  ctx.strokeStyle = '#786552';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-52, -32);
  ctx.quadraticCurveTo(0, -42, 52, -32);
  ctx.quadraticCurveTo(60, 32, 48, 102);
  ctx.quadraticCurveTo(0, 110, -48, 102);
  ctx.quadraticCurveTo(-60, 32, -52, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Wide ribbed hem at bottom of sweater
  ctx.fillStyle = '#a6907a';
  ctx.strokeStyle = '#786552';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-48, 86, 96, 18, 5);
  ctx.fill();
  ctx.stroke();
  for (let rx = -40; rx <= 40; rx += 8) {
    ctx.beginPath();
    ctx.moveTo(rx, 86);
    ctx.lineTo(rx, 104);
    ctx.stroke();
  }

  // Neck & V-Neck Collar opening
  ctx.fillStyle = '#fbd8c4';
  ctx.strokeStyle = '#cb9579';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-18, -62);
  ctx.lineTo(18, -62);
  ctx.lineTo(20, -32);
  ctx.lineTo(0, -14);
  ctx.lineTo(-20, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // V-neck ribbed trim
  ctx.strokeStyle = '#96806b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-22, -34);
  ctx.lineTo(0, -12);
  ctx.lineTo(22, -34);
  ctx.stroke();

  // Light-blue lanyard & summit badge
  drawConferenceLanyard(ctx, '#7dd3fc', 'SUMMIT', 'MEAGAN', 34);

  // HEAD: Fair rosy skin, warm hazel/brown eyes, big bright smile, shoulder-length brown hair
  ctx.save();
  ctx.translate(0, -116 + headBobY / s);
  ctx.rotate(headTilt);

  // Face shape
  ctx.fillStyle = '#fce0cf';
  ctx.strokeStyle = '#cb9579';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-43, -18);
  ctx.bezierCurveTo(-44, -62, 44, -62, 43, -18);
  ctx.bezierCurveTo(45, 20, 34, 48, 14, 57);
  ctx.quadraticCurveTo(0, 62, -14, 57);
  ctx.bezierCurveTo(-34, 48, -45, 20, -43, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rosy cheeks
  ctx.fillStyle = 'rgba(244, 63, 94, 0.16)';
  ctx.beginPath();
  ctx.ellipse(-25, 13, 10, 6.5, 0, 0, Math.PI * 2);
  ctx.ellipse(25, 13, 10, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#5c3c24';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-29, -15);
  ctx.quadraticCurveTo(-19, -20, -9, -15);
  ctx.moveTo(9, -15);
  ctx.quadraticCurveTo(19, -20, 29, -15);
  ctx.stroke();

  // Eyes
  [-19, 19].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ex, -5, 8, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a321f';
    ctx.beginPath();
    ctx.arc(ex, -5, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.4, -6.4, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose
  ctx.strokeStyle = '#c2886b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-1.5, -10);
  ctx.lineTo(-3, 8);
  ctx.quadraticCurveTo(0, 12, 5.5, 8);
  ctx.stroke();

  // Bright warm toothy smile with smile lines
  ctx.fillStyle = '#581c1c';
  ctx.strokeStyle = '#b96b55';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, 21);
  ctx.quadraticCurveTo(0, 38, 20, 21);
  ctx.quadraticCurveTo(0, 24, -20, 21);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-15, 22, 30, 6.5, 2);
  ctx.fill();

  // Full chestnut-brown hair crown & side curtains framing face down past shoulders
  ctx.fillStyle = '#68452b';
  ctx.strokeStyle = '#3a2312';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  // Top hair dome & off-center part (-10) sweeping down both sides of the face
  ctx.moveTo(-10, -36);
  ctx.quadraticCurveTo(-30, -34, -36, -12);
  ctx.quadraticCurveTo(-40, 12, -37, 50);
  ctx.lineTo(-49, 44);
  ctx.bezierCurveTo(-53, -15, -46, -65, 0, -65);
  ctx.bezierCurveTo(46, -65, 53, -15, 49, 44);
  ctx.lineTo(37, 50);
  ctx.quadraticCurveTo(40, 12, 35, -12);
  ctx.quadraticCurveTo(25, -34, -10, -36);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle hair part line & sheen
  ctx.strokeStyle = '#855a3a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-10, -61);
  ctx.lineTo(-10, -36);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 5. POORMINA:
 * - Sleek black zip-up athletic/fleece jacket + dark indigo/black fitted jeans
 * - Light-blue conference lanyard with summit badge
 * - Hands clasped at waist holding a purple/lilac smartphone, white wrist band & gold ring
 * - Wavy dark-black shoulder-length hair, rich warm brown skin, bright expressive eyes & radiant smile
 */
export function drawPoorminaCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 3.2;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 17 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : 0.02;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : -0.03;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 4 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 15 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 15 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 64, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark indigo/black jeans & shoes
  [
    { x: -22, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 22, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 2 : -2, 72, 21, '#0f172a', '#020617', 2.5);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Back wavy black hair resting on shoulders
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-50, -135, 100, 118, 38);
  ctx.fill();
  ctx.stroke();

  // Sleek Black Zip Jacket Torso
  ctx.fillStyle = '#141a26';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-50, -32);
  ctx.quadraticCurveTo(0, -44, 50, -32);
  ctx.quadraticCurveTo(58, 32, 48, 102);
  ctx.quadraticCurveTo(0, 110, -48, 102);
  ctx.quadraticCurveTo(-58, 32, -50, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center zipper line
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, 102);
  ctx.stroke();

  // Neck
  ctx.fillStyle = '#8b573c';
  ctx.strokeStyle = '#59331e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-16, -60, 32, 30, 8);
  ctx.fill();
  ctx.stroke();

  // Light-blue lanyard & summit badge
  drawConferenceLanyard(ctx, '#7dd3fc', 'SUMMIT', 'POORMINA', 30);

  // Arms curved inward to clasp hands at waist with Purple Smartphone, White Wristband & Gold Ring!
  const armDanceSwing = isDancing ? Math.sin(t * 4.6 + phase) * 10 : 0;
  // Left & right black sleeves curving to center waist
  drawRoundedLimb(ctx, -48, -20, -32, 48, 21, '#141a26', '#020617', 2.4);
  drawRoundedLimb(ctx, -32, 48, -8 + armDanceSwing, 88, 18, '#141a26', '#020617', 2.4);
  drawRoundedLimb(ctx, 48, -20, 32, 48, 21, '#141a26', '#020617', 2.4);
  drawRoundedLimb(ctx, 32, 48, 12 + armDanceSwing, 88, 18, '#141a26', '#020617', 2.4);

  // White hair-tie / bracelet on right wrist (visible in photo!)
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-14 + armDanceSwing, 80);
  ctx.lineTo(-4 + armDanceSwing, 92);
  ctx.stroke();

  // Lilac / Purple Smartphone peeking from hands!
  ctx.save();
  ctx.translate(10 + armDanceSwing, 102);
  ctx.rotate(0.52);
  ctx.fillStyle = '#818cf8';
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-12, -8, 26, 16, 4);
  ctx.fill();
  ctx.stroke();
  // Camera lens cutout
  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(4, -5, 6, 4);
  ctx.restore();

  // Clasped warm brown hands with gold ring
  ctx.fillStyle = '#8b573c';
  ctx.strokeStyle = '#59331e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(2 + armDanceSwing, 92, 16, 10, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Gold ring glint
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0 + armDanceSwing, 96, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // HEAD: Rich warm brown skin, wavy black hair, bright dark eyes, radiant smile
  ctx.save();
  ctx.translate(0, -115 + headBobY / s);
  ctx.rotate(headTilt);

  // Face shape
  ctx.fillStyle = '#965f43';
  ctx.strokeStyle = '#59331e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-42, -16);
  ctx.bezierCurveTo(-43, -58, 43, -58, 42, -16);
  ctx.bezierCurveTo(44, 20, 33, 48, 13, 56);
  ctx.quadraticCurveTo(0, 61, -13, 56);
  ctx.bezierCurveTo(-33, 48, -44, 20, -42, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Arched dark eyebrows
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-29, -14);
  ctx.quadraticCurveTo(-18, -20, -8, -14);
  ctx.moveTo(8, -14);
  ctx.quadraticCurveTo(18, -20, 29, -14);
  ctx.stroke();

  // Large expressive dark eyes
  [-18, 18].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 8.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1c1008';
    ctx.beginPath();
    ctx.arc(ex, -4, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.5, -5.5, 1.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose
  ctx.strokeStyle = '#59331e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-1.5, -9);
  ctx.lineTo(-3, 8);
  ctx.quadraticCurveTo(0, 12, 6, 8);
  ctx.stroke();

  // Radiant white toothy smile
  ctx.fillStyle = '#450a0a';
  ctx.strokeStyle = '#59331e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, 20);
  ctx.quadraticCurveTo(0, 37, 20, 20);
  ctx.quadraticCurveTo(0, 23, -20, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-15, 21, 30, 6.5, 2);
  ctx.fill();

  // Wavy dark-black hair crown & curls framing temples
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.quadraticCurveTo(-30, -32, -37, -6);
  ctx.quadraticCurveTo(-40, 14, -36, 44);
  ctx.lineTo(-47, 40);
  ctx.bezierCurveTo(-52, -16, -44, -64, 0, -64);
  ctx.bezierCurveTo(44, -64, 52, -16, 47, 40);
  ctx.lineTo(36, 44);
  ctx.quadraticCurveTo(40, 14, 37, -6);
  ctx.quadraticCurveTo(30, -32, 0, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 6. SATYA:
 * - Dark navy long-sleeve button-down shirt with white buttons over black crew-neck undershirt
 * - Light-blue conference lanyard with summit badge
 * - Right hand casually tucked into dark jeans pocket (thumb peeking out)
 * - Tall forehead with close-cropped dark hair on sides/crown & big warm beaming smile
 */
export function drawSatyaCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 4.0;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 18 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : -0.02;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : 0.03;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 5 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 16 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 16 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 68, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Black jeans & shoes
  [
    { x: -24, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 24, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 3 : -3, 72, 22, '#0f172a', '#020617', 2.5);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 19, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Viewer's right arm (Satya's left arm relaxed down or grooving)
  ctx.save();
  ctx.translate(56, -20);
  ctx.rotate(isDancing ? Math.sin(t * 4.6 + phase) * 0.35 - 0.2 : 0.06);
  drawRoundedLimb(ctx, 0, 0, 16, 78, 24, '#172033', '#090d16', 2.5);
  ctx.fillStyle = '#b57c56';
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(17, 88, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Dark Navy Button-Down Shirt Torso
  ctx.fillStyle = '#172033';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -34);
  ctx.quadraticCurveTo(0, -44, 58, -34);
  ctx.quadraticCurveTo(68, 34, 54, 104);
  ctx.quadraticCurveTo(0, 112, -54, 104);
  ctx.quadraticCurveTo(-68, 34, -58, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Black undershirt crew triangle at collar
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.moveTo(-18, -38);
  ctx.lineTo(18, -38);
  ctx.lineTo(0, -14);
  ctx.closePath();
  ctx.fill();

  // Button placket & contrasting white buttons (clearly visible in photo!)
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 106);
  ctx.stroke();
  [-4, 24, 54, 82].forEach((by) => {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, by, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Viewer's left arm (Satya's right arm bent with hand tucked in pocket & thumb out!)
  ctx.save();
  ctx.translate(-56, -20);
  ctx.rotate(isDancing ? Math.sin(t * 4.6 + phase) * 0.18 : 0);
  drawRoundedLimb(ctx, 0, 0, -24, 48, 25, '#172033', '#090d16', 2.5);
  drawRoundedLimb(ctx, -24, 48, 14, 98, 22, '#172033', '#090d16', 2.5);
  // Hand at pocket with thumb extended inward
  ctx.fillStyle = '#b57c56';
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(8, 92, 22, 12, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Neck
  ctx.fillStyle = '#b57c56';
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-18, -62, 36, 30, 8);
  ctx.fill();
  ctx.stroke();

  // Light-blue lanyard & summit badge
  drawConferenceLanyard(ctx, '#93c5fd', 'SUMMIT', 'SATYA', 28);

  // HEAD: Tall forehead with warm shine, close-cropped side hair, broad joyful smile
  ctx.save();
  ctx.translate(0, -118 + headBobY / s);
  ctx.rotate(headTilt);

  // Ears
  [-48, 48].forEach((ex) => {
    ctx.fillStyle = '#b57c56';
    ctx.strokeStyle = '#7c4d30';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(ex, 4, 8.5, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Close-cropped dark hair around sides & high crown edge
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.ellipse(0, -18, 50, 48, 0, Math.PI * 0.85, Math.PI * 2.15);
  ctx.fill();

  // Face shape (tall forehead)
  const faceGrad = ctx.createRadialGradient(-8, -32, 8, 0, 0, 72);
  faceGrad.addColorStop(0, '#d29973');
  faceGrad.addColorStop(0.55, '#b57c56');
  faceGrad.addColorStop(1, '#96613e');
  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-45, -20);
  ctx.bezierCurveTo(-46, -72, 46, -72, 45, -20);
  ctx.bezierCurveTo(48, 18, 36, 48, 15, 58);
  ctx.quadraticCurveTo(0, 64, -15, 58);
  ctx.bezierCurveTo(-36, 48, -48, 18, -45, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Forehead shine highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.beginPath();
  ctx.ellipse(-6, -42, 20, 10, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Subtle 5-o'clock jaw shading
  ctx.fillStyle = 'rgba(30, 41, 59, 0.14)';
  ctx.beginPath();
  ctx.moveTo(-40, 12);
  ctx.quadraticCurveTo(0, 66, 40, 12);
  ctx.quadraticCurveTo(0, 46, -40, 12);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, -14);
  ctx.quadraticCurveTo(-19, -20, -8, -14);
  ctx.moveTo(8, -14);
  ctx.quadraticCurveTo(19, -20, 30, -14);
  ctx.stroke();

  // Eyes
  [-19, 19].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 8, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1c1008';
    ctx.beginPath();
    ctx.arc(ex, -4, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.4, -5.4, 1.4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-2, -10);
  ctx.lineTo(-4, 9);
  ctx.quadraticCurveTo(0, 14, 7, 9);
  ctx.stroke();

  // Broad beaming white toothy grin
  ctx.fillStyle = '#450a0a';
  ctx.strokeStyle = '#7c4d30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, 20);
  ctx.quadraticCurveTo(0, 39, 22, 20);
  ctx.quadraticCurveTo(0, 23, -22, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-16, 21, 32, 7, 2);
  ctx.fill();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 7. STEVEN:
 * - Navy short-sleeve "DEVOPS DAYS" T-shirt with blue grid & yellow flowchart boxes on chest
 * - Thin rectangular glasses, short silver/grey hair & trimmed silver-grey beard
 * - Warm friendly closed-lip smile
 * - Both hands casually tucked into dark jeans pockets + dark watch/band on left wrist
 */
export function drawStevenCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 4.8;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 18 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : 0.03;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : -0.08;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 5 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 16 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 16 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 70, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark jeans & shoes
  [
    { x: -25, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 25, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 3 : -3, 72, 23, '#0f172a', '#020617', 2.5);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 19, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Short-sleeve arms curved into front jeans pockets (with black watch strap on left wrist!)
  // Viewer's left arm (Steven's right arm)
  drawRoundedLimb(ctx, -56, -20, -68, 12, 26, '#111c33', '#090f1d', 2.5);
  drawRoundedLimb(ctx, -68, 12, -46, 94, 19, '#f6cab5', '#c88c70', 2);
  // Viewer's right arm (Steven's left arm with dark watch band)
  drawRoundedLimb(ctx, 56, -20, 70, 12, 26, '#111c33', '#090f1d', 2.5);
  drawRoundedLimb(ctx, 70, 12, 44, 94, 19, '#f6cab5', '#c88c70', 2);
  // Black watch strap on left wrist
  ctx.save();
  ctx.translate(52, 74);
  ctx.rotate(0.32);
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-11, -5, 22, 9, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Navy "DEVOPS DAYS" Graphic T-Shirt Torso
  ctx.fillStyle = '#111c33';
  ctx.strokeStyle = '#090f1d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -32);
  ctx.quadraticCurveTo(0, -44, 58, -32);
  ctx.quadraticCurveTo(72, 34, 56, 104);
  ctx.quadraticCurveTo(0, 112, -56, 104);
  ctx.quadraticCurveTo(-72, 34, -58, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // "DEVOPS DAYS" Blue Grid & Yellow Flowchart Graphic on Chest!
  ctx.save();
  ctx.translate(0, 14);
  // Blue perspective grid box
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-30, -28, 60, 62);
  for (let gx = -20; gx <= 20; gx += 10) {
    ctx.beginPath();
    ctx.moveTo(gx, -28);
    ctx.lineTo(gx, 34);
    ctx.stroke();
  }
  for (let gy = -18; gy <= 24; gy += 10) {
    ctx.beginPath();
    ctx.moveTo(-30, gy);
    ctx.lineTo(30, gy);
    ctx.stroke();
  }
  // Top banner "DEVOPS DAYS"
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 1.5;
  ctx.fillRect(-26, -24, 52, 12);
  ctx.strokeRect(-26, -24, 52, 12);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 6.5px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('DEVOPS DAYS', 0, -15.5);

  // Yellow flowchart boxes cascading down the grid (just like his shirt!)
  const flowNodes = [
    [-8, -6], [8, -6], [0, 3], [-4, 12], [6, 21],
  ];
  flowNodes.forEach(([nx, ny]) => {
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.roundRect(nx - 7, ny - 3, 14, 6, 2);
    ctx.fill();
  });
  ctx.restore();

  // Neck
  ctx.fillStyle = '#f6cab5';
  ctx.strokeStyle = '#c88c70';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-19, -62, 38, 32, 9);
  ctx.fill();
  ctx.stroke();

  // HEAD: Fair rosy complexion, short silver/grey hair, silver-grey beard, rectangular glasses, warm closed-lip smile
  ctx.save();
  ctx.translate(0, -116 + headBobY / s);
  ctx.rotate(headTilt);

  // Ears
  [-48, 48].forEach((ex) => {
    ctx.fillStyle = '#f6cab5';
    ctx.strokeStyle = '#c88c70';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(ex, 4, 8.5, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Short silver/grey hair cap
  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -22, 48, 44, 0, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  ctx.stroke();

  // Face shape
  ctx.fillStyle = '#fbd4c0';
  ctx.strokeStyle = '#c88c70';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-45, -18);
  ctx.bezierCurveTo(-45, -66, 45, -66, 45, -18);
  ctx.bezierCurveTo(47, 20, 36, 48, 15, 58);
  ctx.quadraticCurveTo(0, 64, -15, 58);
  ctx.bezierCurveTo(-36, 48, -47, 20, -45, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Short silver/grey hairline fringe at top of forehead
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -16, 44, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Trimmed silver/grey & salt-and-pepper beard along jaw and chin
  ctx.fillStyle = 'rgba(203, 213, 225, 0.78)';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-43, 8);
  ctx.quadraticCurveTo(-38, 48, -15, 58);
  ctx.quadraticCurveTo(0, 64, 15, 58);
  ctx.quadraticCurveTo(38, 48, 43, 8);
  ctx.quadraticCurveTo(28, 34, 18, 38);
  ctx.quadraticCurveTo(0, 42, -18, 38);
  ctx.quadraticCurveTo(-28, 34, -43, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Silver mustache + warm friendly closed-lip smile
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(-22, 20);
  ctx.quadraticCurveTo(0, 13, 22, 20);
  ctx.quadraticCurveTo(0, 22, -22, 20);
  ctx.fill();

  ctx.strokeStyle = '#9f583c';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-19, 23);
  ctx.quadraticCurveTo(0, 32, 19, 23);
  ctx.stroke();

  // Eyebrows
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-30, -16);
  ctx.quadraticCurveTo(-19, -21, -8, -16);
  ctx.moveTo(8, -16);
  ctx.quadraticCurveTo(19, -21, 30, -16);
  ctx.stroke();

  // Eyes
  [-19, 19].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, -5, 7.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(ex, -5, 3.4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Thin rectangular wireframe/dark glasses
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.4;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.roundRect(-34, -13, 27, 16, 4);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(7, -13, 27, 16, 4);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-7, -6);
  ctx.lineTo(7, -6);
  ctx.moveTo(-34, -7);
  ctx.lineTo(-45, -4);
  ctx.moveTo(34, -7);
  ctx.lineTo(45, -4);
  ctx.stroke();

  // Nose
  ctx.strokeStyle = '#c88c70';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(-1, -7);
  ctx.lineTo(-3, 9);
  ctx.quadraticCurveTo(0, 13, 6, 9);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 8. YUNIS:
 * - Open black/white/grey plaid flannel overshirt with tan corduroy collar tips over solid black crew-neck tee
 * - Right hand holding a wireless stage microphone horizontally at hip (raises it when dancing!)
 * - Short curly black hair, full dark beard & mustache, cool composed expression
 * - Black pants & black/white panda-style low-top sneakers
 */
export function drawYunisCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 5.6;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 18 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.08 : 0;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.13 : 0.02;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 5 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 16 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 16 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 76, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Black pants & Black/White Panda-style Low-Top Sneakers (clearly visible in photo!)
  [
    { x: -28, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 28, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 3 : -3, 72, 26, '#090d16', '#020617', 2.5);
    // Panda Sneaker (white midsole + white toebox + black overlays)
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 21, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Black swoosh/overlay
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(i === 0 ? -8 : 8, 79, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Broad Torso: Inner solid black tee + Open Black/White/Grey Plaid Flannel Overshirt
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-66, -34);
  ctx.quadraticCurveTo(0, -44, 66, -34);
  ctx.quadraticCurveTo(78, 34, 64, 106);
  ctx.quadraticCurveTo(0, 114, -64, 106);
  ctx.quadraticCurveTo(-78, 34, -66, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left & Right Open Plaid Flannel Panels (leaving center black tee visible!)
  [
    { x1: -64, x2: -18 },
    { x1: 18, x2: 64 },
  ].forEach((panel) => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(panel.x1, -34, panel.x2 - panel.x1, 138, 10);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.clip();

    // Horizontal & vertical black/grey plaid stripes
    ctx.fillStyle = '#1e293b';
    for (let py = -30; py < 110; py += 22) {
      ctx.fillRect(panel.x1, py, panel.x2 - panel.x1, 9);
    }
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    for (let px = panel.x1 + 6; px < panel.x2; px += 18) {
      ctx.fillRect(px, -34, 7, 140);
    }
    ctx.restore();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(panel.x1, -34, panel.x2 - panel.x1, 138, 10);
    ctx.stroke();
  });

  // Tan / Camel Corduroy Collar Tips at top of flannel (distinct detail in Yunis's photo!)
  ctx.fillStyle = '#b48352';
  ctx.strokeStyle = '#78502b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -40);
  ctx.lineTo(-38, -22);
  ctx.lineTo(-18, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, -40);
  ctx.lineTo(38, -22);
  ctx.lineTo(18, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Plaid Arms + Wireless Stage Microphone held at right hip!
  // Viewer's right arm (Yunis's left arm relaxed into pocket)
  drawRoundedLimb(ctx, 64, -18, 74, 42, 26, '#cbd5e1', '#1e293b', 2.5);
  drawRoundedLimb(ctx, 74, 42, 56, 86, 23, '#334155', '#0f172a', 2.5);

  // Viewer's left arm (Yunis's right arm holding the wireless microphone with silver head!)
  ctx.save();
  ctx.translate(-64, -18);
  ctx.rotate(isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 0.45 : 0);
  drawRoundedLimb(ctx, 0, 0, -14, 44, 26, '#cbd5e1', '#1e293b', 2.5);
  drawRoundedLimb(ctx, -14, 44, 8, 86, 23, '#334155', '#0f172a', 2.5);
  // Hand & horizontal wireless mic with silver mesh head (matching photo!)
  ctx.fillStyle = '#c68b63';
  ctx.strokeStyle = '#845436';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(10, 92, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Black mic handle + silver mesh sphere head pointing right
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(-8, 88, 30, 8, 3);
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(26, 92, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Neck
  ctx.fillStyle = '#c68b63';
  ctx.strokeStyle = '#845436';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-20, -60, 40, 28, 8);
  ctx.fill();
  ctx.stroke();

  // HEAD: Short curly black hair, full dark beard & mustache, cool composed expression
  ctx.save();
  ctx.translate(0, -114 + headBobY / s);
  ctx.rotate(headTilt);

  // Curly black hair top & sides
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.ellipse(0, -24, 54, 48, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face shape
  ctx.fillStyle = '#d19972';
  ctx.strokeStyle = '#845436';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-46, -16);
  ctx.bezierCurveTo(-46, -56, 46, -56, 46, -16);
  ctx.bezierCurveTo(50, 22, 38, 52, 16, 60);
  ctx.quadraticCurveTo(0, 65, -16, 60);
  ctx.bezierCurveTo(-38, 52, -50, 22, -46, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Curly black hair crown & textured curls along top hairline (drawn OVER top forehead!)
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.moveTo(-47, -10);
  ctx.bezierCurveTo(-50, -68, 50, -68, 47, -10);
  ctx.quadraticCurveTo(28, -34, 0, -34);
  ctx.quadraticCurveTo(-28, -34, -47, -10);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 9; i++) {
    const cxCurl = -38 + i * 9.5;
    const cyCurl = -33 - Math.sin((i / 8) * Math.PI) * 8;
    ctx.beginPath();
    ctx.arc(cxCurl, cyCurl, 9.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Full dark beard & mustache framing jaw & chin
  ctx.fillStyle = '#111827';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-46, 2);
  ctx.quadraticCurveTo(-48, 46, -18, 60);
  ctx.quadraticCurveTo(0, 67, 18, 60);
  ctx.quadraticCurveTo(48, 46, 46, 2);
  ctx.lineTo(36, 16);
  ctx.quadraticCurveTo(24, 38, 0, 40);
  ctx.quadraticCurveTo(-24, 38, -36, 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mustache & cool confident smile
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-18, 20);
  ctx.quadraticCurveTo(0, 14, 18, 20);
  ctx.stroke();

  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-12, 26);
  ctx.quadraticCurveTo(0, 31, 12, 26);
  ctx.stroke();

  // Eyebrows & cool relaxed eyes
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-29, -14);
  ctx.quadraticCurveTo(-18, -18, -8, -14);
  ctx.moveTo(8, -14);
  ctx.quadraticCurveTo(18, -18, 29, -14);
  ctx.stroke();

  [-18, 18].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 7.8, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(ex, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose
  ctx.strokeStyle = '#845436';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-1.5, -8);
  ctx.lineTo(-3, 8);
  ctx.quadraticCurveTo(0, 13, 6, 8);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 9. EBONY:
 * - Tailored dusty-mauve / heather-lavender notched-lapel blazer over sleek black scoop/v-neck top
 * - Sleek side-parted chin-length straight black bob hair curving inward at jawline
 * - Warm medium-deep brown skin tone, expressive arched eyebrows, warm dark eyes & composed confident closed-lip smile
 * - Subtle pearl/silver stud earring peeking on right side
 */
export function drawEbonyCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 6.2;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 17 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : 0.02;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : -0.03;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 4 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 15 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 15 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 64, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark tailored trousers & ankle boots
  [
    { x: -22, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 22, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 2 : -2, 72, 21, '#0f172a', '#020617', 2.5);
    ctx.fillStyle = '#1e1b2e';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Back layer of sleek chin-length black bob hair
  ctx.fillStyle = '#09090f';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-50, -142, 100, 96, 38);
  ctx.fill();
  ctx.stroke();

  // Blazer sleeves (animated wave when dancing, poised when still)
  [-52, 52].forEach((ax, idx) => {
    ctx.save();
    ctx.translate(ax, -20);
    const wave = isDancing
      ? (idx === 0 ? -0.42 : 0.42) + Math.sin(t * 5 + idx) * 0.32
      : idx === 0
      ? 0.08
      : -0.08;
    ctx.rotate(wave);
    drawRoundedLimb(
      ctx,
      0,
      0,
      idx === 0 ? -12 : 12,
      74,
      22,
      '#9e8994',
      '#6b5862',
      2.5
    );
    ctx.fillStyle = '#9c6244';
    ctx.strokeStyle = '#693c24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(idx === 0 ? -13 : 13, 84, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Tailored Dusty-Mauve / Heather-Lavender Blazer Torso (matching her photo!)
  const blazerGrad = ctx.createLinearGradient(-55, -35, 55, 105);
  blazerGrad.addColorStop(0, '#b39ea9');
  blazerGrad.addColorStop(0.55, '#9d8792');
  blazerGrad.addColorStop(1, '#846f7a');
  ctx.fillStyle = blazerGrad;
  ctx.strokeStyle = '#5c4b54';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-52, -32);
  ctx.quadraticCurveTo(0, -44, 52, -32);
  ctx.quadraticCurveTo(60, 32, 48, 102);
  ctx.quadraticCurveTo(0, 110, -48, 102);
  ctx.quadraticCurveTo(-60, 32, -52, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner sleek black top triangle visible between blazer lapels
  ctx.fillStyle = '#09090f';
  ctx.beginPath();
  ctx.moveTo(-18, -28);
  ctx.lineTo(18, -28);
  ctx.lineTo(8, 104);
  ctx.lineTo(-8, 104);
  ctx.closePath();
  ctx.fill();

  // Neck & upper chest skin opening above black top
  ctx.fillStyle = '#9c6244';
  ctx.strokeStyle = '#693c24';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-16, -62);
  ctx.lineTo(16, -62);
  ctx.lineTo(18, -14);
  ctx.quadraticCurveTo(0, -6, -18, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Notched Blazer Lapels (distinct tailored collar notches from photo!)
  ctx.fillStyle = '#bca7b2';
  ctx.strokeStyle = '#5c4b54';
  ctx.lineWidth = 2.2;
  // Left lapel
  ctx.beginPath();
  ctx.moveTo(-17, -38);
  ctx.lineTo(-34, -24);
  ctx.lineTo(-25, -15);
  ctx.lineTo(-32, -8);
  ctx.lineTo(-10, 44);
  ctx.lineTo(-16, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Right lapel
  ctx.beginPath();
  ctx.moveTo(17, -38);
  ctx.lineTo(34, -24);
  ctx.lineTo(25, -15);
  ctx.lineTo(32, -8);
  ctx.lineTo(10, 44);
  ctx.lineTo(16, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Light-blue conference lanyard with summit badge
  drawConferenceLanyard(ctx, '#e879f9', 'SUMMIT', 'EBONY', 34);

  // HEAD: Warm brown complexion, side-parted chin-length black bob, composed warm closed-lip smile
  ctx.save();
  ctx.translate(0, -116 + headBobY / s);
  ctx.rotate(headTilt);

  // Face shape (soft oval with warm cheeks & chin)
  const faceGrad = ctx.createRadialGradient(-6, -18, 8, 0, 4, 64);
  faceGrad.addColorStop(0, '#b57857');
  faceGrad.addColorStop(0.55, '#9c6244');
  faceGrad.addColorStop(1, '#7c492f');
  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = '#633822';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-43, -18);
  ctx.bezierCurveTo(-44, -60, 44, -60, 43, -18);
  ctx.bezierCurveTo(45, 20, 35, 48, 14, 57);
  ctx.quadraticCurveTo(0, 62, -14, 57);
  ctx.bezierCurveTo(-35, 48, -45, 20, -43, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle pearl/silver stud earring peeking on viewer's right side (just like in her photo!)
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(41, 16, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm cheek highlights
  ctx.fillStyle = 'rgba(244, 114, 182, 0.16)';
  ctx.beginPath();
  ctx.ellipse(-24, 12, 10, 6.5, 0, 0, Math.PI * 2);
  ctx.ellipse(24, 12, 10, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive arched dark eyebrows
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-29, -14);
  ctx.quadraticCurveTo(-19, -21, -8, -14);
  ctx.moveTo(8, -14);
  ctx.quadraticCurveTo(19, -21, 29, -14);
  ctx.stroke();

  // Warm dark-brown almond eyes
  [-18, 18].forEach((ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 8, 4.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1c1008';
    ctx.beginPath();
    ctx.arc(ex, -4, 3.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.3, -5.3, 1.4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nose with soft rounded bridge & nostrils
  ctx.strokeStyle = '#693c24';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-2, -9);
  ctx.lineTo(-4, 7);
  ctx.quadraticCurveTo(0, 12, 7, 7);
  ctx.stroke();

  // Smile lines / dimple creases flanking mouth
  ctx.strokeStyle = 'rgba(99, 56, 34, 0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-22, 14);
  ctx.quadraticCurveTo(-26, 22, -21, 29);
  ctx.moveTo(22, 14);
  ctx.quadraticCurveTo(26, 22, 21, 29);
  ctx.stroke();

  // Full warm rose-brown closed-lip smile (matching her photo!)
  ctx.fillStyle = '#a35c5c';
  ctx.strokeStyle = '#632c2c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-18, 24);
  ctx.quadraticCurveTo(-7, 19, 0, 21);
  ctx.quadraticCurveTo(7, 19, 18, 24);
  ctx.quadraticCurveTo(0, 34, -18, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Center lip line
  ctx.strokeStyle = '#522121';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, 24);
  ctx.quadraticCurveTo(0, 27, 18, 24);
  ctx.stroke();

  // Sleek Side-Parted Chin-Length Black Bob Hair (deep side sweep from viewer's right to left, curving inward around jaw!)
  ctx.fillStyle = '#09090f';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  // Side part at x = 14 sweeping across forehead to left side curtain and down to jaw
  ctx.moveTo(14, -38);
  ctx.quadraticCurveTo(-16, -34, -35, -14);
  ctx.quadraticCurveTo(-40, 14, -33, 46);
  ctx.lineTo(-47, 42);
  ctx.bezierCurveTo(-55, -10, -48, -66, 0, -66);
  ctx.bezierCurveTo(48, -66, 54, -10, 46, 40);
  ctx.lineTo(35, 44);
  ctx.quadraticCurveTo(41, 14, 36, -14);
  ctx.quadraticCurveTo(28, -32, 14, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glossy hair highlight arc
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-6, -24, 34, Math.PI * 1.12, Math.PI * 1.55);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * 10. CHRISTINE:
 * - Crisp snow-white / ivory crew-neck sweater/top (matching her outdoor sunlit portrait!)
 * - Center-parted dark-black shoulder-length hair cascading softly forward over her right shoulder (viewer's left)
 * - Fair warm peach-ivory complexion, soft natural arched eyebrows, warm dark almond eyes & gentle toothy smile
 * - Festive teal/emerald Arc lanyard & dark indigo jeans
 */
export function drawChristineCaricature(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  const { t, isDancing } = pose;
  const phase = 6.8;
  const bounceY = isDancing ? -Math.abs(Math.sin(t * 4.6 + phase)) * 17 * s : 0;
  const hipSwayX = isDancing ? Math.sin(t * 2.3 + phase) * 14 * s : 0;
  const torsoTilt = isDancing ? Math.sin(t * 2.3 + phase) * 0.09 : -0.02;
  const headTilt = isDancing ? Math.sin(t * 2.3 + phase + 0.4) * 0.14 : -0.04;
  const headBobY = isDancing ? Math.abs(Math.sin(t * 4.6 + phase)) * 4 * s : 0;
  const leftLegLift = isDancing ? Math.max(0, Math.sin(t * 4.6 + phase)) * 15 * s : 0;
  const rightLegLift = isDancing ? Math.max(0, -Math.sin(t * 4.6 + phase)) * 15 * s : 0;

  ctx.save();
  ctx.translate(cx + hipSwayX, cy + bounceY);
  ctx.scale(s, s);

  // Stage shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 198 - bounceY / s, 64, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark indigo jeans & winter sneakers
  [
    { x: -22, lift: leftLegLift, kick: isDancing ? Math.sin(t * 4.6 + phase) * 0.2 : 0 },
    { x: 22, lift: rightLegLift, kick: isDancing ? -Math.sin(t * 4.6 + phase) * 0.2 : 0 },
  ].forEach((leg, i) => {
    ctx.save();
    ctx.translate(leg.x, 98 - leg.lift / s);
    ctx.rotate(leg.kick);
    drawRoundedLimb(ctx, 0, 0, i === 0 ? 2 : -2, 72, 21, '#1e3a5f', '#0f172a', 2.5);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(i === 0 ? -3 : 3, 80, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.rotate(torsoTilt);

  // Back layer of dark-black shoulder-length hair
  ctx.fillStyle = '#141218';
  ctx.strokeStyle = '#09090d';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-50, -142, 98, 120, 38);
  ctx.fill();
  ctx.stroke();

  // White crew-neck sweater arms
  [-50, 50].forEach((ax, idx) => {
    ctx.save();
    ctx.translate(ax, -20);
    const wave = isDancing
      ? (idx === 0 ? -0.44 : 0.44) + Math.sin(t * 5 + idx) * 0.34
      : idx === 0
      ? 0.08
      : -0.08;
    ctx.rotate(wave);
    drawRoundedLimb(
      ctx,
      0,
      0,
      idx === 0 ? -13 : 13,
      74,
      21,
      '#f8fafc',
      '#cbd5e1',
      2.5
    );
    ctx.fillStyle = '#fce3d2';
    ctx.strokeStyle = '#c89276';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(idx === 0 ? -14 : 14, 84, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Crisp Snow-White Crew-Neck Top / Sweater Torso (matching her portrait!)
  const topGrad = ctx.createLinearGradient(-52, -35, 52, 105);
  topGrad.addColorStop(0, '#ffffff');
  topGrad.addColorStop(0.6, '#f8fafc');
  topGrad.addColorStop(1, '#e2e8f0');
  ctx.fillStyle = topGrad;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-50, -32);
  ctx.quadraticCurveTo(0, -42, 50, -32);
  ctx.quadraticCurveTo(58, 32, 46, 102);
  ctx.quadraticCurveTo(0, 110, -46, 102);
  ctx.quadraticCurveTo(-58, 32, -50, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  //Neck & Crew-Neck Ribbed White Collar
  ctx.fillStyle = '#fce3d2';
  ctx.strokeStyle = '#c89276';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-16, -60, 32, 28, 8);
  ctx.fill();
  ctx.stroke();

  // White crew collar band
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, -38, 20, Math.PI * 0.12, Math.PI * 0.88);
  ctx.stroke();

  // Teal/Emerald conference lanyard
  drawConferenceLanyard(ctx, '#2dd4bf', 'SUMMIT', 'CHRISTINE', 32);

  // Front hair cascade draped over viewer's left shoulder (just like in her photo!)
  ctx.fillStyle = '#141218';
  ctx.strokeStyle = '#09090d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-42, -82);
  ctx.bezierCurveTo(-52, -48, -50, -14, -36, -6);
  ctx.bezierCurveTo(-24, -4, -18, -22, -26, -54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // HEAD: Warm fair peach-ivory skin, soft arched eyebrows, warm almond eyes & cheerful toothy smile
  ctx.save();
  ctx.translate(0, -116 + headBobY / s);
  ctx.rotate(headTilt);

  // Face shape (soft oval tapering gently to chin)
  const faceGrad = ctx.createRadialGradient(-6, -18, 8, 0, 4, 62);
  faceGrad.addColorStop(0, '#fff0e5');
  faceGrad.addColorStop(0.6, '#fce3d2');
  faceGrad.addColorStop(1, '#eebfa2');
  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = '#c89276';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-42, -18);
  ctx.bezierCurveTo(-43, -60, 43, -60, 42, -18);
  ctx.bezierCurveTo(44, 18, 33, 46, 13, 56);
  ctx.quadraticCurveTo(0, 61, -13, 56);
  ctx.bezierCurveTo(-33, 46, -44, 18, -42, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft rosy cheek glow
  ctx.fillStyle = 'rgba(244, 114, 182, 0.18)';
  ctx.beginPath();
  ctx.ellipse(-23, 11, 9.5, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(23, 11, 9.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft natural arched dark-brown eyebrows
  ctx.strokeStyle = '#272024';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -14);
  ctx.quadraticCurveTo(-18, -19, -8, -14);
  ctx.moveTo(8, -14);
  ctx.quadraticCurveTo(18, -19, 28, -14);
  ctx.stroke();

  // Warm dark almond eyes with gentle upward smile curve
  [-18, 18].forEach((ex, i) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e1b24';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(ex, -4, 7.6, 4.1, i === 0 ? -0.06 : 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1c120c';
    ctx.beginPath();
    ctx.arc(ex, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1.2, -5.2, 1.3, 0, Math.PI * 2);
    ctx.fill();
  });

  // Delicate nose bridge & tip
  ctx.strokeStyle = '#c2886b';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(-1.5, -8);
  ctx.lineTo(-3, 7);
  ctx.quadraticCurveTo(0, 11, 5.5, 7);
  ctx.stroke();

  // Cheerful warm toothy smile with soft rose lips
  ctx.fillStyle = '#7f2d2d';
  ctx.strokeStyle = '#b8655e';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-16, 21);
  ctx.quadraticCurveTo(0, 34, 16, 21);
  ctx.quadraticCurveTo(0, 23, -16, 21);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-12, 21.5, 24, 5.5, 2);
  ctx.fill();

  // Center/slightly-off-center parted dark-black hair framing forehead & cheeks and sweeping onto viewer's left shoulder
  ctx.fillStyle = '#141218';
  ctx.strokeStyle = '#09090d';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-4, -38);
  ctx.quadraticCurveTo(-28, -34, -36, -10);
  ctx.quadraticCurveTo(-40, 18, -32, 54);
  ctx.lineTo(-47, 50);
  ctx.bezierCurveTo(-53, -10, -46, -65, 0, -65);
  ctx.bezierCurveTo(46, -65, 52, -10, 45, 42);
  ctx.lineTo(35, 44);
  ctx.quadraticCurveTo(40, 14, 35, -10);
  ctx.quadraticCurveTo(26, -34, -4, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm golden-green sunlight sheen on top hair (from the sunny trees in her portrait!)
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.25)';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(10, -26, 32, Math.PI * 1.35, Math.PI * 1.78);
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end root
}

/**
 * Universal dispatcher to draw any of the 10 team members by ID!
 */
export function drawTeamMemberCaricature(
  ctx: CanvasRenderingContext2D,
  id: TeamMemberCaricature['id'],
  cx: number,
  cy: number,
  s: number = 1,
  pose: CaricaturePose = { t: 0, isDancing: false, danceMove: 'groove' }
) {
  switch (id) {
    case 'mason':
      return drawMasonCaricature(ctx, cx, cy, s, pose);
    case 'aline':
      return drawAlineCaricature(ctx, cx, cy, s, pose);
    case 'jalen':
      return drawJalenCaricature(ctx, cx, cy, s, pose);
    case 'meagan':
      return drawMeaganCaricature(ctx, cx, cy, s, pose);
    case 'poormina':
      return drawPoorminaCaricature(ctx, cx, cy, s, pose);
    case 'satya':
      return drawSatyaCaricature(ctx, cx, cy, s, pose);
    case 'steven':
      return drawStevenCaricature(ctx, cx, cy, s, pose);
    case 'yunis':
      return drawYunisCaricature(ctx, cx, cy, s, pose);
    case 'ebony':
      return drawEbonyCaricature(ctx, cx, cy, s, pose);
    case 'christine':
      return drawChristineCaricature(ctx, cx, cy, s, pose);
  }
}
export function renderTeamCaricatureStageToCanvas(
  canvas: HTMLCanvasElement,
  animTime: number = 0,
  isDancing: boolean = false,
  hideCharacters: boolean = false
) {
  const w = 900;
  const h = 600;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Festive North Pole Keynote Concert Stage Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#071326');
  bgGrad.addColorStop(0.45, '#102542');
  bgGrad.addColorStop(0.78, '#1e1b4b');
  bgGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Northern Lights / Aurora Ribbons
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const waveOffset = isDancing ? Math.sin(animTime * 2 + i) * 18 : 0;
    ctx.beginPath();
    ctx.moveTo(0, 85 + i * 32);
    ctx.bezierCurveTo(
      w * 0.3,
      30 + i * 25 + waveOffset,
      w * 0.7,
      140 - i * 20 - waveOffset,
      w,
      75 + i * 28
    );
    ctx.strokeStyle =
      i === 0
        ? 'rgba(16, 185, 129, 0.26)'
        : i === 1
        ? 'rgba(56, 189, 248, 0.24)'
        : 'rgba(244, 63, 94, 0.20)';
    ctx.lineWidth = 30;
    ctx.stroke();
  }
  ctx.restore();

  // Golden Spotlight Beam on Mason Center Stage
  ctx.save();
  const spotSway = isDancing ? Math.sin(animTime * 3) * 35 : 0;
  const spotGrad = ctx.createLinearGradient(w / 2, 40, w / 2 + spotSway, h - 60);
  spotGrad.addColorStop(0, 'rgba(250, 204, 21, 0.32)');
  spotGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.14)');
  spotGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
  ctx.fillStyle = spotGrad;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 70, 50);
  ctx.lineTo(w / 2 + 70, 50);
  ctx.lineTo(w / 2 + 230 + spotSway, h - 55);
  ctx.lineTo(w / 2 - 230 + spotSway, h - 55);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Twinkling String Lights across the top stage rig
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(w * 0.5, 44, w, 20);
  ctx.stroke();

  const bulbColors = ['#ef4444', '#22c55e', '#eab308', '#38bdf8', '#f472b6'];
  for (let x = 32; x < w; x += 44) {
    const t = x / w;
    const y = 20 + 24 * 4 * t * (1 - t);
    const c = bulbColors[Math.floor(x / 44) % bulbColors.length];
    ctx.fillStyle = c;
    ctx.shadowColor = c;
    ctx.shadowBlur = isDancing ? 16 : 9;
    ctx.beginPath();
    ctx.arc(x, y + 6, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  // Top Header Banner (compact so back-row & front-row have plenty of breathing room!)
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(165, 22, 570, 52, 12);
  ctx.fillStyle = 'rgba(11, 25, 44, 0.92)';
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 19px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎄 AZURE ARC-TIC TEAM HOLIDAY TOWN HALL STAGE 🎤', w / 2, 45);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 11.5px monospace';
  ctx.fillText(
    hideCharacters
      ? '🚀 THE TEAM LEAPT OFF THE STAGE TO DANCE ACROSS YOUR SCREEN! 🕺💃'
      : isDancing
      ? '🎉 SURPRISE UNLOCKED: TEAM CARICATURE DANCE PARTY ACTIVE! 🎉'
      : '🧩 STITCH ALL 36 PIECES TO BRING THE TEAM TO LIFE!',
    w / 2,
    64
  );
  ctx.restore();

  // Wooden / Snowy Holiday Stage Floor with Two-Tier Concert Risers!
  // Upper Riser (for the Back Row Crew: Satya, Steven, Jalen, Yunis)
  const riserGrad = ctx.createLinearGradient(0, 270, 0, 340);
  riserGrad.addColorStop(0, '#1e293b');
  riserGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = riserGrad;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(65, 272, w - 130, 56, 12);
  ctx.fill();
  ctx.stroke();

  // Main Front Stage Floor
  const stageGrad = ctx.createLinearGradient(0, h - 185, 0, h);
  stageGrad.addColorStop(0, '#1e293b');
  stageGrad.addColorStop(0.35, '#0f172a');
  stageGrad.addColorStop(1, '#060a12');
  ctx.fillStyle = stageGrad;
  ctx.beginPath();
  ctx.moveTo(0, h - 165);
  ctx.quadraticCurveTo(w / 2, h - 185, w, h - 165);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Stage edge neon trim
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, h - 165);
  ctx.quadraticCurveTo(w / 2, h - 185, w, h - 165);
  ctx.stroke();

  // Festive Christmas Trees flanking the outer stage wings
  drawFestiveStageTree(ctx, 42, 360, 0.9, animTime);
  drawFestiveStageTree(ctx, w - 42, 360, 0.9, animTime);

  // ============================================================================
  // BACK ROW ON UPPER STAGE RISER (5 Teammates: Satya, Steven, Ebony, Jalen, Yunis)
  // Staggered X positions so back-row nameplates sit cleanly between front-row heads!
  // ============================================================================
  const backRow: Array<{
    id: TeamMemberCaricature['id'];
    label: string;
    role: string;
    x: number;
    y: number;
    scale: number;
    color: string;
  }> = [
    { id: 'satya', label: 'SATYA', role: 'Navy Shirt • Pocket Pose', x: 135, y: 176, scale: 0.48, color: '#60a5fa' },
    { id: 'steven', label: 'STEVEN', role: 'DevOps Days Tee', x: 292, y: 176, scale: 0.48, color: '#eab308' },
    { id: 'ebony', label: 'EBONY', role: 'Mauve Blazer • Governance', x: 450, y: 176, scale: 0.49, color: '#d946ef' },
    { id: 'jalen', label: 'JALEN', role: 'MSFT Fleece • Backpack', x: 608, y: 176, scale: 0.48, color: '#38bdf8' },
    { id: 'yunis', label: 'YUNIS', role: 'Plaid Flannel • Mic #2', x: 765, y: 176, scale: 0.48, color: '#f43f5e' },
  ];

  if (!hideCharacters) {
    backRow.forEach((m) => {
      drawTeamMemberCaricature(ctx, m.id, m.x, m.y, m.scale, {
        t: animTime,
        isDancing,
        danceMove: 'groove',
      });
      drawStageNameTag(ctx, m.x, m.y + 104, m.label, m.role, m.color);
    });
  } else {
    // Glowing launch rings on the upper riser where the back-row crew just jumped out!
    backRow.forEach((m) => {
      ctx.save();
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(m.x, m.y + 92, 36, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      drawStageNameTag(ctx, m.x, m.y + 104, `🚀 ${m.label}`, 'Dancing on screen!', m.color);
    });
  }

  // ============================================================================
  // FRONT ROW ON MAIN STAGE FLOOR (5 Teammates: Aline, Meagan, Mason MC, Christine, Poormina)
  // ============================================================================
  const frontRow: Array<{
    id: TeamMemberCaricature['id'];
    label: string;
    role: string;
    x: number;
    y: number;
    scale: number;
    color: string;
  }> = [
    { id: 'aline', label: 'ALINE', role: 'Aloha Shirt • Blue Watch', x: 118, y: 444, scale: 0.58, color: '#10b981' },
    { id: 'meagan', label: 'MEAGAN', role: 'Oatmeal Knit • Summit', x: 284, y: 444, scale: 0.58, color: '#ec4899' },
    { id: 'mason', label: '🎤 MASON (MC)', role: 'Camel Sweater • Ring & Mic', x: 450, y: 444, scale: 0.61, color: '#f59e0b' },
    { id: 'christine', label: 'CHRISTINE', role: 'White Sweater • Grove Arch', x: 616, y: 444, scale: 0.58, color: '#14b8a6' },
    { id: 'poormina', label: 'POORMINA', role: 'Black Jacket • Lilac Phone', x: 782, y: 444, scale: 0.58, color: '#a855f7' },
  ];

  if (!hideCharacters) {
    frontRow.forEach((m) => {
      drawTeamMemberCaricature(ctx, m.id, m.x, m.y, m.scale, {
        t: animTime,
        isDancing,
        danceMove: 'groove',
      });
      drawStageNameTag(ctx, m.x, m.y + 132, m.label, m.role, m.color);
    });
  } else {
    // Glowing launch rings on the main stage floor where the front-row crew just jumped out!
    frontRow.forEach((m) => {
      ctx.save();
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(m.x, m.y + 114, 44, 12, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      drawStageNameTag(ctx, m.x, m.y + 132, `🚀 ${m.label}`, 'Dancing on screen!', m.color);
    });
  }

  if (hideCharacters) {
    // Festive center-stage celebration sign while the 10 characters are out roaming the screen
    ctx.save();
    const pulse = Math.sin(animTime * 4) * 4;
    ctx.beginPath();
    ctx.roundRect(w / 2 - 245, 345 + pulse, 490, 52, 14);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎉 PUZZLE COMPLETE! ALL 10 TEAMMATES JUMPED OFF THE CANVAS! 🎉', w / 2, 368 + pulse);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11.5px monospace';
    ctx.fillText('Watch the crew dance & parade across your screen below! 🕺💃✨', w / 2, 386 + pulse);
    ctx.restore();
  } else if (isDancing) {
    // Festive Dance Banner Pill at top of riser when puzzle completes!
    ctx.save();
    const bubbleY = 300 + Math.sin(animTime * 4) * 3;
    ctx.beginPath();
    ctx.roundRect(450 - 150, bubbleY, 300, 22, 8);
    ctx.fillStyle = 'rgba(254, 252, 232, 0.95)';
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎶 "ALL 10 OF US DANCING ON AZCMAGENT v1.70!" 🎶', 450, bubbleY + 14.5);
    ctx.restore();
  }
}

function drawStageNameTag(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  name: string,
  subtitle: string,
  borderColor: string
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x - 74, y - 15, 148, 30, 8);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 11px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name, x, y - 2);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '9px monospace';
  ctx.fillText(subtitle, x, y + 10);
  ctx.restore();
}

function drawFestiveStageTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  scale: number = 1,
  animTime: number = 0
) {
  ctx.save();
  ctx.translate(x, bottomY);
  ctx.scale(scale, scale);

  // Trunk
  ctx.fillStyle = '#78350f';
  ctx.fillRect(-8, -22, 16, 22);

  // 3 Pine layers
  const tiers = [
    { y: -20, w: 46, h: 48, color: '#14532d' },
    { y: -50, w: 38, h: 44, color: '#166534' },
    { y: -78, w: 28, h: 38, color: '#15803d' },
  ];
  tiers.forEach((t) => {
    ctx.fillStyle = t.color;
    ctx.strokeStyle = '#052e16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, t.y - t.h);
    ctx.lineTo(-t.w, t.y);
    ctx.lineTo(t.w, t.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Ornaments
  const ornaments = [
    { ox: -16, oy: -34, c: '#ef4444' },
    { ox: 14, oy: -40, c: '#eab308' },
    { ox: -10, oy: -64, c: '#38bdf8' },
    { ox: 12, oy: -70, c: '#f472b6' },
    { ox: 0, oy: -90, c: '#22c55e' },
  ];
  ornaments.forEach((o, i) => {
    const pulse = animTime > 0 ? 1 + Math.sin(animTime * 6 + i) * 0.2 : 1;
    ctx.fillStyle = o.c;
    ctx.beginPath();
    ctx.arc(o.ox, o.oy, 4.5 * pulse, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top Star
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, -120, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
