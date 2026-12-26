import * as THREE from "three";

export interface ProceduralArtBundle {
  artMajlis: THREE.CanvasTexture;
  artLiving: THREE.CanvasTexture;
  artMaster: THREE.CanvasTexture;
  floorMedallion: THREE.CanvasTexture;
  quranCover: THREE.CanvasTexture;
  bookCream: THREE.CanvasTexture;
  bookNavy: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!];
}

function toTex(canvas: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/**
 * Pure GPU-side gallery artworks, waterjet marble floor medallion & decor graphics.
 * ZERO external images, ZERO human/animal figures, ZERO garbled text.
 */
export function buildProceduralArt(): ProceduralArtBundle {
  // 1. Majlis Statement Abstract Arches & Gold-Leaf Canvas (512×640)
  const [mC, mCtx] = makeCanvas(512, 640);
  const mg = mCtx.createLinearGradient(0, 0, 0, 640);
  mg.addColorStop(0, "#ede4d3");
  mg.addColorStop(0.58, "#dfd2bc");
  mg.addColorStop(1, "#c8b494");
  mCtx.fillStyle = mg;
  mCtx.fillRect(0, 0, 512, 640);
  // Subtle plaster linen strokes
  for (let i = 0; i < 400; i++) {
    mCtx.fillStyle = i % 2 === 0 ? "rgba(255,252,246,0.08)" : "rgba(90,72,50,0.04)";
    mCtx.fillRect(0, (i * 1.6) % 640, 512, 2);
  }
  // Royal navy arch silhouette
  mCtx.fillStyle = "#123454";
  mCtx.beginPath();
  mCtx.moveTo(96, 600);
  mCtx.lineTo(96, 285);
  mCtx.arc(256, 285, 160, Math.PI, 0, false);
  mCtx.lineTo(416, 600);
  mCtx.closePath();
  mCtx.fill();
  // Inner warm sand arch
  mCtx.fillStyle = "#e6d8c0";
  mCtx.beginPath();
  mCtx.moveTo(148, 600);
  mCtx.lineTo(148, 315);
  mCtx.arc(256, 315, 108, Math.PI, 0, false);
  mCtx.lineTo(364, 600);
  mCtx.closePath();
  mCtx.fill();
  // Gold leaf sun/crescent orb + crisp geometric linework
  mCtx.fillStyle = "#cfa961";
  mCtx.beginPath();
  mCtx.arc(256, 290, 54, 0, Math.PI * 2);
  mCtx.fill();
  mCtx.fillStyle = "#5f6e3d";
  mCtx.beginPath();
  mCtx.moveTo(148, 600);
  mCtx.quadraticCurveTo(256, 465, 364, 600);
  mCtx.closePath();
  mCtx.fill();
  mCtx.strokeStyle = "#cfa961";
  mCtx.lineWidth = 4;
  mCtx.strokeRect(26, 26, 460, 588);

  // 2. Family Living Textured Desert & Olive Horizon Artwork (640×420)
  const [lC, lCtx] = makeCanvas(640, 420);
  const lg = lCtx.createLinearGradient(0, 0, 0, 420);
  lg.addColorStop(0, "#f2ece2");
  lg.addColorStop(0.5, "#dfd5c3");
  lg.addColorStop(1, "#bfa98d");
  lCtx.fillStyle = lg;
  lCtx.fillRect(0, 0, 640, 420);
  lCtx.fillStyle = "#5f6e3d";
  lCtx.beginPath();
  lCtx.moveTo(0, 320);
  lCtx.bezierCurveTo(180, 220, 440, 330, 640, 260);
  lCtx.lineTo(640, 420);
  lCtx.lineTo(0, 420);
  lCtx.closePath();
  lCtx.fill();
  lCtx.fillStyle = "#123454";
  lCtx.beginPath();
  lCtx.moveTo(0, 370);
  lCtx.bezierCurveTo(220, 300, 420, 390, 640, 325);
  lCtx.lineTo(640, 420);
  lCtx.lineTo(0, 420);
  lCtx.closePath();
  lCtx.fill();
  lCtx.strokeStyle = "#d4b068";
  lCtx.lineWidth = 5;
  lCtx.beginPath();
  lCtx.arc(465, 130, 46, 0, Math.PI * 2);
  lCtx.stroke();
  lCtx.fillStyle = "rgba(212,176,104,0.85)";
  lCtx.beginPath();
  lCtx.arc(465, 130, 22, 0, Math.PI * 2);
  lCtx.fill();

  // 3. Master Suite Serene Dune & Cream Relief Painting (640×380)
  const [bC, bCtx] = makeCanvas(640, 380);
  const bg = bCtx.createLinearGradient(0, 0, 640, 380);
  bg.addColorStop(0, "#f5efe6");
  bg.addColorStop(1, "#ddd1be");
  bCtx.fillStyle = bg;
  bCtx.fillRect(0, 0, 640, 380);
  for (let i = 0; i < 6; i++) {
    bCtx.fillStyle = `rgba(95, 110, 61, ${0.14 + i * 0.08})`;
    bCtx.beginPath();
    bCtx.moveTo(0, 140 + i * 38);
    bCtx.quadraticCurveTo(200 + i * 30, 95 + i * 34, 640, 170 + i * 32);
    bCtx.lineTo(640, 380);
    bCtx.lineTo(0, 380);
    bCtx.closePath();
    bCtx.fill();
  }
  bCtx.strokeStyle = "#cfa961";
  bCtx.lineWidth = 3;
  bCtx.strokeRect(24, 24, 592, 332);

  // 4. Entrance Waterjet Marble & Brass 8-Point Star Floor Medallion (512×512)
  const [fC, fCtx] = makeCanvas(512, 512);
  fCtx.fillStyle = "#efe8dc";
  fCtx.fillRect(0, 0, 512, 512);
  fCtx.save();
  fCtx.translate(256, 256);
  // Outer brass ring
  fCtx.strokeStyle = "#c8a35f";
  fCtx.lineWidth = 10;
  fCtx.beginPath();
  fCtx.arc(0, 0, 232, 0, Math.PI * 2);
  fCtx.stroke();
  // Dark marble ring
  fCtx.fillStyle = "#123454";
  fCtx.beginPath();
  fCtx.arc(0, 0, 212, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.fillStyle = "#efe8dc";
  fCtx.beginPath();
  fCtx.arc(0, 0, 184, 0, Math.PI * 2);
  fCtx.fill();
  // Classic 8-point khatam compass star in dark marble & walnut
  for (let s = 0; s < 2; s++) {
    fCtx.save();
    fCtx.rotate((s * Math.PI) / 4);
    fCtx.fillStyle = s === 0 ? "#8d7960" : "#5e4632";
    fCtx.strokeStyle = "#cfa961";
    fCtx.lineWidth = 5;
    fCtx.fillRect(-105, -105, 210, 210);
    fCtx.strokeRect(-105, -105, 210, 210);
    fCtx.restore();
  }
  // Inner ivory star + gold center
  fCtx.fillStyle = "#f4efe6";
  fCtx.beginPath();
  fCtx.arc(0, 0, 62, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.strokeStyle = "#c8a35f";
  fCtx.lineWidth = 6;
  fCtx.stroke();
  fCtx.fillStyle = "#123454";
  fCtx.beginPath();
  fCtx.arc(0, 0, 24, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.restore();

  // 5. Geometric Emerald & Gold Quran Cover (clean abstract rosette — no fake script)
  const [qC, qCtx] = makeCanvas(256, 320);
  qCtx.fillStyle = "#1c4a35";
  qCtx.fillRect(0, 0, 256, 320);
  qCtx.strokeStyle = "#d4b068";
  qCtx.lineWidth = 8;
  qCtx.strokeRect(18, 18, 220, 284);
  qCtx.lineWidth = 3;
  qCtx.strokeRect(32, 32, 192, 256);
  qCtx.save();
  qCtx.translate(128, 160);
  qCtx.strokeStyle = "#d4b068";
  qCtx.lineWidth = 4;
  qCtx.strokeRect(-36, -36, 72, 72);
  qCtx.rotate(Math.PI / 4);
  qCtx.strokeRect(-36, -36, 72, 72);
  qCtx.restore();

  // 6. Luxury Linen Coffee-Table Books
  const [bcC, bcCtx] = makeCanvas(256, 256);
  bcCtx.fillStyle = "#e8e0d2";
  bcCtx.fillRect(0, 0, 256, 256);
  bcCtx.strokeStyle = "#bfa065";
  bcCtx.lineWidth = 4;
  bcCtx.strokeRect(24, 24, 208, 208);

  const [bnC, bnCtx] = makeCanvas(256, 256);
  bnCtx.fillStyle = "#123454";
  bnCtx.fillRect(0, 0, 256, 256);
  bnCtx.strokeStyle = "#d4b068";
  bnCtx.lineWidth = 4;
  bnCtx.strokeRect(24, 24, 208, 208);

  const artMajlis = toTex(mC);
  const artLiving = toTex(lC);
  const artMaster = toTex(bC);
  const floorMedallion = toTex(fC);
  const quranCover = toTex(qC);
  const bookCream = toTex(bcC);
  const bookNavy = toTex(bnC);

  return {
    artMajlis,
    artLiving,
    artMaster,
    floorMedallion,
    quranCover,
    bookCream,
    bookNavy,
    dispose: () => {
      artMajlis.dispose();
      artLiving.dispose();
      artMaster.dispose();
      floorMedallion.dispose();
      quranCover.dispose();
      bookCream.dispose();
      bookNavy.dispose();
    },
  };
}
