import * as THREE from "three";

export interface ProceduralTextureBundle {
  limestoneMap: THREE.CanvasTexture;
  limestoneBump: THREE.CanvasTexture;
  marbleMap: THREE.CanvasTexture;
  marbleRoughness: THREE.CanvasTexture;
  walnutMap: THREE.CanvasTexture;
  walnutBump: THREE.CanvasTexture;
  linenBump: THREE.CanvasTexture;
  mashrabiyaAlpha: THREE.CanvasTexture;
  prayerRugMap: THREE.CanvasTexture;
  areaRugMap: THREE.CanvasTexture;
  dispose: () => void;
}

function hash(x: number, y: number, p: number): number {
  const xi = ((x % p) + p) % p;
  const yi = ((y % p) + p) % p;
  let n = Math.imul(xi, 374761393) + Math.imul(yi, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function pNoise(u: number, v: number, period: number): number {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy, period);
  const b = hash(ix + 1, iy, period);
  const c = hash(ix, iy + 1, period);
  const d = hash(ix + 1, iy + 1, period);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(u: number, v: number, basePeriod = 4, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let p = basePeriod;
  for (let o = 0; o < octaves; o++) {
    sum += pNoise(u, v, p) * amp;
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  rx: number,
  ry: number,
  srgb: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

/**
 * Pure GPU-side procedural PBR texture generator — ZERO image files, ZERO network fetches.
 * Produces crisp seamless albedo, bump, roughness, and alpha masks instantaneously.
 */
export function buildProceduralTextures(): ProceduralTextureBundle {
  // 1. Honed Qatari Beige Limestone (Albedo + Bump)
  const limSize = 512;
  const [limC, limCtx] = createCanvas(limSize);
  const [limBC, limBCtx] = createCanvas(limSize);
  const limImg = limCtx.createImageData(limSize, limSize);
  const limBImg = limBCtx.createImageData(limSize, limSize);
  for (let y = 0; y < limSize; y++) {
    const v = y / limSize;
    const strataBand = Math.sin(v * Math.PI * 8) * 0.035;
    const ashlarY = Math.abs(((v * 4) % 1) - 0.5) > 0.493 ? -0.14 : 0;
    for (let x = 0; x < limSize; x++) {
      const u = x / limSize;
      const offsetU = u + Math.floor(v * 4) * 0.25;
      const ashlarX = Math.abs(((offsetU * 2) % 1) - 0.5) > 0.495 ? -0.14 : 0;
      const n = fbm(u, v * 2, 4, 4);
      const grain = fbm(u, v, 24, 3);
      const micro = pNoise(u, v, 128);
      const pore = micro > 0.88 ? (micro - 0.88) * 1.4 : 0;
      const shade = (n - 0.5) * 0.2 + (grain - 0.5) * 0.1 + strataBand - pore * 0.18 + ashlarX + ashlarY;
      const i = (y * limSize + x) * 4;
      limImg.data[i] = Math.max(0, Math.min(255, Math.round(224 + shade * 58)));
      limImg.data[i + 1] = Math.max(0, Math.min(255, Math.round(211 + shade * 54)));
      limImg.data[i + 2] = Math.max(0, Math.min(255, Math.round(190 + shade * 50)));
      limImg.data[i + 3] = 255;

      const bVal = Math.max(0, Math.min(255, Math.round(138 + (grain - 0.5) * 70 - pore * 120 + (ashlarX + ashlarY) * 260)));
      limBImg.data[i] = bVal;
      limBImg.data[i + 1] = bVal;
      limBImg.data[i + 2] = bVal;
      limBImg.data[i + 3] = 255;
    }
  }
  limCtx.putImageData(limImg, 0, 0);
  limBCtx.putImageData(limBImg, 0, 0);

  // 2. Bookmatched Crema Marfil / Calacatta Marble (Albedo + Specular Roughness variation)
  const marSize = 512;
  const [marC, marCtx] = createCanvas(marSize);
  const [marRC, marRCtx] = createCanvas(marSize);
  const marImg = marCtx.createImageData(marSize, marSize);
  const marRImg = marRCtx.createImageData(marSize, marSize);
  for (let y = 0; y < marSize; y++) {
    const v = y / marSize;
    const seamY = Math.abs(((v * 2) % 1) - 0.5) > 0.496 ? 1 : 0;
    for (let x = 0; x < marSize; x++) {
      const u = x / marSize;
      const seamX = Math.abs(((u * 2) % 1) - 0.5) > 0.496 ? 1 : 0;
      const seam = seamX || seamY;
      const n1 = fbm(u, v, 4, 4);
      const n2 = fbm(u + 0.31, v + 0.17, 8, 4);
      const vf1 = Math.pow(1 - Math.abs(Math.sin((u * 2 + v + n1 * 2.7) * Math.PI * 2)), 11);
      const vf2 = Math.pow(1 - Math.abs(Math.sin((u * 3 - v * 2 + n2 * 2.1) * Math.PI * 2)), 15) * 0.45;
      const vein = Math.min(1, vf1 * 0.72 + vf2);
      const cloud = n1 * 0.12;
      const i = (y * marSize + x) * 4;
      const groutDrop = seam ? 32 : 0;
      marImg.data[i] = Math.max(0, Math.min(255, Math.round(241 - cloud * 24 - vein * 72 - groutDrop)));
      marImg.data[i + 1] = Math.max(0, Math.min(255, Math.round(235 - cloud * 25 - vein * 74 - groutDrop)));
      marImg.data[i + 2] = Math.max(0, Math.min(255, Math.round(225 - cloud * 28 - vein * 78 - groutDrop)));
      marImg.data[i + 3] = 255;

      // Mirror-polished floor tiles (very low roughness) with subtly rougher natural veins & seams
      const rVal = seam ? 165 : Math.max(22, Math.min(255, Math.round(32 + vein * 65 + n2 * 16)));
      marRImg.data[i] = rVal;
      marRImg.data[i + 1] = rVal;
      marRImg.data[i + 2] = rVal;
      marRImg.data[i + 3] = 255;
    }
  }
  marCtx.putImageData(marImg, 0, 0);
  marRCtx.putImageData(marRImg, 0, 0);

  // 3. Rich Dark American Walnut Veneer (Albedo + Bump)
  const walSize = 512;
  const [walC, walCtx] = createCanvas(walSize);
  const [walBC, walBCtx] = createCanvas(walSize);
  const walImg = walCtx.createImageData(walSize, walSize);
  const walBImg = walBCtx.createImageData(walSize, walSize);
  for (let y = 0; y < walSize; y++) {
    const v = y / walSize;
    for (let x = 0; x < walSize; x++) {
      const u = x / walSize;
      const warp = fbm(u * 2, v, 4, 4) * 0.14;
      const fiber = fbm(u * 4, v, 16, 3);
      const rings = Math.sin((u * 12 + warp * 11) * Math.PI * 2) * 0.5 + 0.5;
      const plankSeam = Math.abs(((u * 4) % 1) - 0.5) > 0.494 ? 0.65 : 1.0;
      const tone = (0.28 + rings * 0.34 + fiber * 0.34) * plankSeam;
      const i = (y * walSize + x) * 4;
      walImg.data[i] = Math.max(0, Math.min(255, Math.round(38 + tone * 78)));
      walImg.data[i + 1] = Math.max(0, Math.min(255, Math.round(23 + tone * 48)));
      walImg.data[i + 2] = Math.max(0, Math.min(255, Math.round(14 + tone * 31)));
      walImg.data[i + 3] = 255;

      const bVal = Math.max(0, Math.min(255, Math.round(90 + fiber * 95 + rings * 40 - (1 - plankSeam) * 140)));
      walBImg.data[i] = bVal;
      walBImg.data[i + 1] = bVal;
      walBImg.data[i + 2] = bVal;
      walBImg.data[i + 3] = 255;
    }
  }
  walCtx.putImageData(walImg, 0, 0);
  walBCtx.putImageData(walBImg, 0, 0);

  // 4. Woven Belgian Linen Bump Map
  const linSize = 256;
  const [linC, linCtx] = createCanvas(linSize);
  const linImg = linCtx.createImageData(linSize, linSize);
  for (let y = 0; y < linSize; y++) {
    for (let x = 0; x < linSize; x++) {
      const warp = Math.sin(x * 0.85) * 0.5 + 0.5;
      const weft = Math.sin(y * 0.85) * 0.5 + 0.5;
      const checker = ((x >> 2) + (y >> 2)) & 1 ? warp : weft;
      const v = Math.round(105 + checker * 90 + (hash(x, y, 256) - 0.5) * 28);
      const i = (y * linSize + x) * 4;
      linImg.data[i] = v;
      linImg.data[i + 1] = v;
      linImg.data[i + 2] = v;
      linImg.data[i + 3] = 255;
    }
  }
  linCtx.putImageData(linImg, 0, 0);

  // 5. Crisp 8-Point Islamic Star Mashrabiya Lattice Alpha Mask (White=Solid, Black=Cutout)
  const mSize = 512;
  const [mC, mCtx] = createCanvas(mSize);
  mCtx.fillStyle = "#000000";
  mCtx.fillRect(0, 0, mSize, mSize);
  const cells = 2;
  const tile = mSize / cells;
  mCtx.strokeStyle = "#ffffff";
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const cx = c * tile + tile / 2;
      const cy = r * tile + tile / 2;
      const half = tile * 0.34;
      const diag = half * Math.SQRT2;
      mCtx.save();
      mCtx.translate(cx, cy);
      mCtx.lineWidth = 22;
      mCtx.strokeRect(-half, -half, half * 2, half * 2);
      mCtx.rotate(Math.PI / 4);
      mCtx.strokeRect(-half, -half, half * 2, half * 2);
      mCtx.rotate(-Math.PI / 4);
      mCtx.lineWidth = 14;
      mCtx.beginPath();
      mCtx.arc(0, 0, tile * 0.145, 0, Math.PI * 2);
      mCtx.stroke();
      mCtx.beginPath();
      mCtx.moveTo(0, -diag);
      mCtx.lineTo(diag * 0.32, -diag * 0.32);
      mCtx.lineTo(diag, 0);
      mCtx.lineTo(diag * 0.32, diag * 0.32);
      mCtx.lineTo(0, diag);
      mCtx.lineTo(-diag * 0.32, diag * 0.32);
      mCtx.lineTo(-diag, 0);
      mCtx.lineTo(-diag * 0.32, -diag * 0.32);
      mCtx.closePath();
      mCtx.stroke();
      mCtx.lineWidth = 16;
      mCtx.strokeRect(-tile / 2, -tile / 2, tile, tile);
      mCtx.restore();
    }
  }

  // 6. Woven Prayer Rug Pattern (arch pointing along local -X toward Doha Qibla 253.05°)
  const [prC, prCtx] = createCanvas(512);
  prCtx.fillStyle = "#526040"; // calm Royal sage-olive
  prCtx.fillRect(0, 0, 512, 512);
  prCtx.strokeStyle = "#c9a768"; // brushed gold woven border
  prCtx.lineWidth = 18;
  prCtx.strokeRect(24, 24, 464, 464);
  prCtx.lineWidth = 6;
  prCtx.strokeStyle = "#e8dfcf";
  prCtx.strokeRect(52, 52, 408, 408);
  // Subtle geometric mihrab arch facing -X (left edge of UV)
  prCtx.fillStyle = "#424f32";
  prCtx.beginPath();
  prCtx.moveTo(410, 120);
  prCtx.lineTo(190, 120);
  prCtx.quadraticCurveTo(96, 256, 190, 392);
  prCtx.lineTo(410, 392);
  prCtx.closePath();
  prCtx.fill();
  prCtx.strokeStyle = "#d4b472";
  prCtx.lineWidth = 8;
  prCtx.stroke();

  // 7. Hand-Loomed Neutral Area Rug with subtle border frame
  const [arC, arCtx] = createCanvas(512);
  arCtx.fillStyle = "#d6ccbb";
  arCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    arCtx.fillStyle = y % 6 === 0 ? "rgba(120,108,92,0.06)" : "rgba(255,252,245,0.06)";
    arCtx.fillRect(0, y, 512, 2);
  }
  arCtx.strokeStyle = "rgba(110,98,82,0.28)";
  arCtx.lineWidth = 14;
  arCtx.strokeRect(32, 32, 448, 448);
  arCtx.strokeStyle = "rgba(145,185,0,0.12)";
  arCtx.lineWidth = 4;
  arCtx.strokeRect(56, 56, 400, 400);

  const limestoneMap = finalizeTexture(limC, 2.5, 1.5, true);
  const limestoneBump = finalizeTexture(limBC, 2.5, 1.5, false);
  const marbleMap = finalizeTexture(marC, 3.0, 3.0, true);
  const marbleRoughness = finalizeTexture(marRC, 3.0, 3.0, false);
  const walnutMap = finalizeTexture(walC, 1.4, 1.2, true);
  const walnutBump = finalizeTexture(walBC, 1.4, 1.2, false);
  const linenBump = finalizeTexture(linC, 6, 6, false);
  const mashrabiyaAlpha = finalizeTexture(mC, 1.4, 2.0, false);
  const prayerRugMap = finalizeTexture(prC, 1, 1, true);
  const areaRugMap = finalizeTexture(arC, 1, 1, true);

  return {
    limestoneMap,
    limestoneBump,
    marbleMap,
    marbleRoughness,
    walnutMap,
    walnutBump,
    linenBump,
    mashrabiyaAlpha,
    prayerRugMap,
    areaRugMap,
    dispose: () => {
      limestoneMap.dispose();
      limestoneBump.dispose();
      marbleMap.dispose();
      marbleRoughness.dispose();
      walnutMap.dispose();
      walnutBump.dispose();
      linenBump.dispose();
      mashrabiyaAlpha.dispose();
      prayerRugMap.dispose();
      areaRugMap.dispose();
    },
  };
}
