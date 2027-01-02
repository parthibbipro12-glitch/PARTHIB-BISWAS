import {
  ACHIEVEMENT_TALLY,
  BOARD_CREST_DETAILS,
  CERTIFICATE_NICKNAME_NOTE,
  CERTIFICATES,
  CONTACT_INFO,
  EDUCATION,
  MEDAL_BREAKDOWN,
  SKILLS,
  SOCIAL_LINKS,
  TIMELINE,
  TRAVEL_STOPS,
  WRG_CERTIFICATES,
} from '../data/portfolioData';
import {
  CV_EDUCATION_OVERRIDES,
  CV_LANGUAGES,
  CV_LEADERSHIP_ROLES,
  CV_META,
} from '../data/cvData';

type RGB = readonly [number, number, number];

interface PdfThemePalette {
  pageBg: RGB;
  sidebarBg: RGB;
  sidebarCard: RGB;
  sidebarLine: RGB;
  sidebarText: RGB;
  sidebarMuted: RGB;
  sidebarDim: RGB;
  accent: RGB;
  accentBright: RGB;
  accentSoft: RGB;
  accentBorder: RGB;
  ink: RGB;
  body: RGB;
  muted: RGB;
  rule: RGB;
  softCard: RGB;
  track: RGB;
  white: RGB;
}

const DARK_PALETTE: PdfThemePalette = {
  pageBg: [0.078, 0.071, 0.063],
  sidebarBg: [0.055, 0.047, 0.039],
  sidebarCard: [0.102, 0.082, 0.071],
  sidebarLine: [0.200, 0.153, 0.122],
  sidebarText: [0.957, 0.945, 0.925],
  sidebarMuted: [0.725, 0.678, 0.635],
  sidebarDim: [0.557, 0.506, 0.463],
  accent: [0.976, 0.451, 0.086],
  accentBright: [0.984, 0.573, 0.235],
  accentSoft: [0.129, 0.090, 0.063],
  accentBorder: [0.310, 0.204, 0.125],
  ink: [0.969, 0.953, 0.929],
  body: [0.812, 0.776, 0.737],
  muted: [0.620, 0.576, 0.537],
  rule: [0.169, 0.137, 0.114],
  softCard: [0.102, 0.086, 0.075],
  track: [0.180, 0.141, 0.114],
  white: [1.0, 1.0, 1.0],
};

const LIGHT_PALETTE: PdfThemePalette = {
  pageBg: [1.0, 1.0, 1.0],
  sidebarBg: [0.953, 0.925, 0.886],
  sidebarCard: [1.0, 1.0, 1.0],
  sidebarLine: [0.867, 0.816, 0.749],
  sidebarText: [0.169, 0.137, 0.114],
  sidebarMuted: [0.388, 0.337, 0.294],
  sidebarDim: [0.486, 0.427, 0.376],
  accent: [0.761, 0.255, 0.047],
  accentBright: [0.918, 0.345, 0.047],
  accentSoft: [0.980, 0.941, 0.902],
  accentBorder: [0.902, 0.776, 0.667],
  ink: [0.110, 0.090, 0.075],
  body: [0.227, 0.192, 0.165],
  muted: [0.420, 0.365, 0.318],
  rule: [0.898, 0.851, 0.788],
  softCard: [0.980, 0.969, 0.949],
  track: [0.890, 0.843, 0.784],
  white: [1.0, 1.0, 1.0],
};

const PW = 595.28;
const PH = 841.89;
const SB_W = 190.0;
const MAIN_X = SB_W + 24.0;
const MAIN_R = PW - 24.0;
const MAIN_W = MAIN_R - MAIN_X;

const HELV_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
  '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556,
  'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556,
  'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722,
  'x': 500, 'y': 500, 'z': 500, '{': 334, '|': 260, '}': 334, '~': 584,
  '\u00b7': 278, '\u2013': 556, '\u2014': 1000, '\u00d7': 584, '\u2019': 222,
  '\u2018': 222, '\u201c': 333, '\u201d': 333, '\u2022': 350, '\u2026': 1000,
};

const WINANSI_MAP: Record<number, number> = {
  0x2013: 0x96,
  0x2014: 0x97,
  0x2018: 0x91,
  0x2019: 0x92,
  0x201c: 0x93,
  0x201d: 0x94,
  0x2022: 0x95,
  0x2026: 0x85,
  0x00b7: 0xb7,
  0x00d7: 0xd7,
};

function sanitizePdfText(input: string): string {
  let out = '';
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    if ((code >= 32 && code <= 126) || WINANSI_MAP[code] !== undefined || (code >= 0xa0 && code <= 0xff)) {
      out += ch;
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function pdfStr(input: string): string {
  const clean = sanitizePdfText(input);
  let escaped = '';
  for (const ch of clean) {
    const code = ch.charCodeAt(0);
    const byte = code >= 32 && code <= 126 ? code : WINANSI_MAP[code] ?? (code <= 0xff ? code : 63);
    if (byte === 40 || byte === 41 || byte === 92) {
      escaped += `\\${String.fromCharCode(byte)}`;
    } else if (byte >= 32 && byte <= 126) {
      escaped += String.fromCharCode(byte);
    } else {
      escaped += `\\${byte.toString(8).padStart(3, '0')}`;
    }
  }
  return `(${escaped})`;
}

type FontKey = 'F1' | 'F2' | 'F3';

function measureText(text: string, font: FontKey, size: number, charSpacing = 0): number {
  const clean = sanitizePdfText(text);
  const boldFactor = font === 'F2' ? 1.07 : 1.0;
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    total += (HELV_WIDTHS[clean[i]] ?? 520) * boldFactor;
  }
  let w = (total / 1000) * size;
  if (clean.length > 1 && charSpacing) {
    w += charSpacing * (clean.length - 1);
  }
  return w;
}

function wrapText(text: string, font: FontKey, size: number, maxWidth: number, charSpacing = 0): string[] {
  const clean = sanitizePdfText(text);
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || measureText(candidate, font, size, charSpacing) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function truncateText(text: string, font: FontKey, size: number, maxWidth: number): string {
  const clean = sanitizePdfText(text);
  if (measureText(clean, font, size) <= maxWidth) return clean;
  let out = clean;
  while (out.length > 4 && measureText(`${out}...`, font, size) > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out.trimEnd()}...`;
}

interface PdfAnnot {
  rect: [number, number, number, number];
  url: string;
}

class PdfPage {
  ops: string[] = [];
  annots: PdfAnnot[] = [];

  private y(topY: number): number {
    return PH - topY;
  }

  private rgb(c: RGB): string {
    return `${c[0].toFixed(3)} ${c[1].toFixed(3)} ${c[2].toFixed(3)}`;
  }

  rect(x: number, topY: number, w: number, h: number, fill?: RGB, stroke?: RGB, lw = 0.6) {
    this.ops.push('q');
    if (stroke) this.ops.push(`${lw.toFixed(2)} w ${this.rgb(stroke)} RG`);
    if (fill) this.ops.push(`${this.rgb(fill)} rg`);
    this.ops.push(`${x.toFixed(2)} ${this.y(topY + h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
    this.ops.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
    this.ops.push('Q');
  }

  private roundedPath(x: number, topY: number, w: number, h: number, r: number): string {
    const y0 = this.y(topY + h);
    const y1 = this.y(topY);
    const rad = Math.min(r, w / 2, h / 2);
    const k = rad * 0.5522847498;
    return [
      `${(x + rad).toFixed(2)} ${y0.toFixed(2)} m`,
      `${(x + w - rad).toFixed(2)} ${y0.toFixed(2)} l`,
      `${(x + w - rad + k).toFixed(2)} ${y0.toFixed(2)} ${(x + w).toFixed(2)} ${(y0 + rad - k).toFixed(2)} ${(x + w).toFixed(2)} ${(y0 + rad).toFixed(2)} c`,
      `${(x + w).toFixed(2)} ${(y1 - rad).toFixed(2)} l`,
      `${(x + w).toFixed(2)} ${(y1 - rad + k).toFixed(2)} ${(x + w - rad + k).toFixed(2)} ${y1.toFixed(2)} ${(x + w - rad).toFixed(2)} ${y1.toFixed(2)} c`,
      `${(x + rad).toFixed(2)} ${y1.toFixed(2)} l`,
      `${(x + rad - k).toFixed(2)} ${y1.toFixed(2)} ${x.toFixed(2)} ${(y1 - rad + k).toFixed(2)} ${x.toFixed(2)} ${(y1 - rad).toFixed(2)} c`,
      `${x.toFixed(2)} ${(y0 + rad).toFixed(2)} l`,
      `${x.toFixed(2)} ${(y0 + rad - k).toFixed(2)} ${(x + rad - k).toFixed(2)} ${y0.toFixed(2)} ${(x + rad).toFixed(2)} ${y0.toFixed(2)} c`,
      'h',
    ].join('\n');
  }

  rrect(x: number, topY: number, w: number, h: number, r = 4, fill?: RGB, stroke?: RGB, lw = 0.6) {
    this.ops.push('q');
    if (stroke) this.ops.push(`${lw.toFixed(2)} w ${this.rgb(stroke)} RG`);
    if (fill) this.ops.push(`${this.rgb(fill)} rg`);
    this.ops.push(this.roundedPath(x, topY, w, h, r));
    this.ops.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
    this.ops.push('Q');
  }

  line(x1: number, topY1: number, x2: number, topY2: number, color: RGB, lw = 0.6) {
    this.ops.push(
      `q ${lw.toFixed(2)} w ${this.rgb(color)} RG ${x1.toFixed(2)} ${this.y(topY1).toFixed(2)} m ${x2.toFixed(2)} ${this.y(topY2).toFixed(2)} l S Q`
    );
  }

  circle(cx: number, topCy: number, r: number, fill?: RGB, stroke?: RGB, lw = 0.8) {
    const cy = this.y(topCy);
    const k = r * 0.5522847498;
    this.ops.push('q');
    if (stroke) this.ops.push(`${lw.toFixed(2)} w ${this.rgb(stroke)} RG`);
    if (fill) this.ops.push(`${this.rgb(fill)} rg`);
    this.ops.push(
      `${(cx + r).toFixed(2)} ${cy.toFixed(2)} m ` +
        `${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c ` +
        `${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c ` +
        `${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c ` +
        `${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c h`
    );
    this.ops.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
    this.ops.push('Q');
  }

  imageRounded(name: string, x: number, topY: number, w: number, h: number, r = 7) {
    this.ops.push('q');
    this.ops.push(this.roundedPath(x, topY, w, h, r));
    this.ops.push('W n');
    this.ops.push(`${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${this.y(topY + h).toFixed(2)} cm`);
    this.ops.push(`/${name} Do`);
    this.ops.push('Q');
  }

  text(
    x: number,
    baselineTopY: number,
    value: string,
    font: FontKey,
    size: number,
    color: RGB,
    opts?: { align?: 'left' | 'center' | 'right'; charSpacing?: number }
  ): number {
    const clean = sanitizePdfText(value);
    const cs = opts?.charSpacing ?? 0;
    const align = opts?.align ?? 'left';
    const w = measureText(clean, font, size, cs);
    const dx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    this.ops.push('q');
    this.ops.push(`${this.rgb(color)} rg BT`);
    if (cs) this.ops.push(`${cs.toFixed(3)} Tc`);
    this.ops.push(`/${font} ${size.toFixed(2)} Tf`);
    this.ops.push(`1 0 0 1 ${dx.toFixed(2)} ${this.y(baselineTopY).toFixed(2)} Tm`);
    this.ops.push(`${pdfStr(clean)} Tj ET Q`);
    return w;
  }

  paragraph(
    x: number,
    topY: number,
    value: string,
    font: FontKey,
    size: number,
    maxWidth: number,
    leading: number,
    color: RGB
  ): number {
    const lines = wrapText(value, font, size, maxWidth);
    let y = topY;
    for (const line of lines) {
      this.text(x, y, line, font, size, color);
      y += leading;
    }
    return y;
  }

  link(x: number, topY: number, w: number, h: number, url: string) {
    this.annots.push({
      rect: [x, this.y(topY + h), x + w, this.y(topY)],
      url,
    });
  }
}

async function loadImageAsJpegBytes(
  src: string,
  sizePx = 420
): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = sizePx;
        canvas.height = sizePx;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, sizePx, sizePx);
        const natRatio = img.naturalWidth / img.naturalHeight;
        let dw = sizePx;
        let dh = sizePx;
        let ox = 0;
        let oy = 0;
        if (natRatio > 1) {
          dw = sizePx * natRatio;
          ox = -(dw - sizePx) / 2;
        } else if (natRatio < 1) {
          dh = sizePx / natRatio;
          oy = 0;
        }
        ctx.drawImage(img, ox, oy, dw, dh);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        const base64 = dataUrl.split(',')[1];
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        resolve({ bytes, width: sizePx, height: sizePx });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function concatBytes(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

function encodeLatin1(str: string): Uint8Array {
  const arr = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i) & 0xff;
  return arr;
}

function serializePdf(
  pages: PdfPage[],
  jpeg: { bytes: Uint8Array; width: number; height: number } | null,
  theme: 'dark' | 'light'
): Blob {
  const objs: Uint8Array[] = [];
  const addObj = (b: Uint8Array | string) => {
    objs.push(typeof b === 'string' ? encodeLatin1(b) : b);
    return objs.length;
  };

  const catalogId = addObj('');
  const pagesId = addObj('');
  const infoId = addObj(
    `<< /Title ${pdfStr(`Parthib Biswas - Curriculum Vitae (${theme})`)} /Author ${pdfStr(CV_META.fullName)} /Subject ${pdfStr('Curriculum Vitae')} >>`
  );

  const f1Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const f3Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');

  let imgId: number | null = null;
  if (jpeg) {
    const header = encodeLatin1(
      `<< /Type /XObject /Subtype /Image /Width ${jpeg.width} /Height ${jpeg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.bytes.length} >>\nstream\n`
    );
    imgId = addObj(concatBytes([header, jpeg.bytes, encodeLatin1('\nendstream')]));
  }

  const pageIds: number[] = [];
  const xObjRes = imgId ? `/XObject << /Im0 ${imgId} 0 R >>` : '';

  for (const p of pages) {
    const contentBytes = encodeLatin1(p.ops.join('\n'));
    const contId = addObj(
      concatBytes([
        encodeLatin1(`<< /Length ${contentBytes.length} >>\nstream\n`),
        contentBytes,
        encodeLatin1('\nendstream'),
      ])
    );

    const annotIds: number[] = [];
    for (const a of p.annots) {
      const rect = a.rect.map((v) => v.toFixed(2)).join(' ');
      annotIds.push(
        addObj(
          `<< /Type /Annot /Subtype /Link /Rect [${rect}] /Border [0 0 0] /A << /S /URI /URI ${pdfStr(a.url)} >> >>`
        )
      );
    }
    const annotPart = annotIds.length ? `/Annots [${annotIds.map((id) => `${id} 0 R`).join(' ')}]` : '';

    pageIds.push(
      addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PW.toFixed(2)} ${PH.toFixed(2)}] ` +
          `/Resources << /Font << /F1 ${f1Id} 0 R /F2 ${f2Id} 0 R /F3 ${f3Id} 0 R >> ${xObjRes} >> ` +
          `/Contents ${contId} 0 R ${annotPart} >>`
      )
    );
  }

  objs[pagesId - 1] = encodeLatin1(
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`
  );
  objs[catalogId - 1] = encodeLatin1(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  const chunks: Uint8Array[] = [encodeLatin1('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')];
  const offsets: number[] = [0];
  let bytePos = chunks[0].length;

  for (let i = 0; i < objs.length; i++) {
    offsets.push(bytePos);
    const head = encodeLatin1(`${i + 1} 0 obj\n`);
    const tail = encodeLatin1('\nendobj\n');
    chunks.push(head, objs[i], tail);
    bytePos += head.length + objs[i].length + tail.length;
  }

  const xrefPos = bytePos;
  let xref = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  chunks.push(encodeLatin1(xref));

  const pdfBytes = concatBytes(chunks);
  const copy = new Uint8Array(pdfBytes.length);
  copy.set(pdfBytes);
  return new Blob([copy.buffer], { type: 'application/pdf' });
}

function drawChrome(page: PdfPage, t: PdfThemePalette, pageNum: number) {
  page.rect(0, 0, PW, PH, t.pageBg);
  page.rect(0, 0, SB_W, PH, t.sidebarBg);
  page.rect(SB_W - 2.2, 0, 2.2, PH, t.accent);
  page.rect(0, 0, SB_W - 2.2, 4.5, t.accentBright);

  page.line(18, PH - 30, SB_W - 20, PH - 30, t.sidebarLine, 0.55);
  page.text(18, PH - 18, 'PARTHIB BISWAS  ·  CV', 'F2', 5.8, t.sidebarDim, { charSpacing: 0.5 });
  page.text(SB_W - 20, PH - 18, `0${pageNum}`, 'F2', 6.0, t.accentBright, { align: 'right', charSpacing: 0.5 });

  page.line(MAIN_X, PH - 30, MAIN_R, PH - 30, t.rule, 0.5);
  page.text(MAIN_X, PH - 18, `${CV_META.location}  ·  ${CV_META.websiteDisplay}`, 'F1', 6.2, t.muted);
  page.link(MAIN_X, PH - 26, 175, 13, CV_META.websiteUrl);
  page.text(MAIN_R, PH - 18, `Page ${pageNum}`, 'F1', 6.2, t.muted, { align: 'right' });
}

function sbHeading(page: PdfPage, y: number, title: string, t: PdfThemePalette): number {
  page.rect(18, y - 4.8, 9, 1.8, t.accentBright);
  page.text(31, y, title.toUpperCase(), 'F2', 6.6, t.accentBright, { charSpacing: 1.0 });
  page.line(18, y + 5.5, SB_W - 20, y + 5.5, t.sidebarLine, 0.55);
  return y + 17;
}

function mainHeading(page: PdfPage, y: number, title: string, t: PdfThemePalette, rightTag?: string): number {
  page.rect(MAIN_X, y - 6.8, 3.0, 9.2, t.accent);
  page.text(MAIN_X + 9, y, title.toUpperCase(), 'F2', 8.3, t.ink, { charSpacing: 0.9 });
  if (rightTag) {
    page.text(MAIN_R, y - 0.3, rightTag.toUpperCase(), 'F2', 5.8, t.accent, {
      align: 'right',
      charSpacing: 0.7,
    });
  }
  page.line(MAIN_X, y + 5.5, MAIN_R, y + 5.5, t.rule, 0.65);
  return y + 16;
}

export async function downloadLiveCvPdf(theme: 'dark' | 'light'): Promise<void> {
  const t = theme === 'light' ? LIGHT_PALETTE : DARK_PALETTE;
  const uploadedCertCount = CERTIFICATES.length + WRG_CERTIFICATES.length;
  const jpeg = await loadImageAsJpegBytes(CV_META.passportPhoto, 420);

  const pages: PdfPage[] = [];
  const p1 = new PdfPage();
  pages.push(p1);
  drawChrome(p1, t, 1);

  // ==================== PAGE 1 SIDEBAR ====================
  const photoSize = 104;
  const px = (SB_W - 2.2 - photoSize) / 2;
  const py = 26;
  p1.rrect(px - 4, py - 4, photoSize + 8, photoSize + 8, 9, undefined, t.accentBright, 1.0);
  p1.rrect(px - 1.5, py - 1.5, photoSize + 3, photoSize + 3, 7.5, t.white);
  if (jpeg) {
    p1.imageRounded('Im0', px, py, photoSize, photoSize, 6.5);
  } else {
    p1.text(px + photoSize / 2, py + photoSize / 2 + 6, 'PB', 'F2', 24, t.accent, { align: 'center' });
  }

  let sy = py + photoSize + 24;

  // At a Glance
  sy = sbHeading(p1, sy, 'At a Glance', t);
  const stats = [
    { v: String(ACHIEVEMENT_TALLY.certificates), l: 'Certificates' },
    { v: String(ACHIEVEMENT_TALLY.medals), l: 'Medals' },
    { v: String(ACHIEVEMENT_TALLY.crests), l: 'Crests' },
    { v: String(ACHIEVEMENT_TALLY.trophies), l: 'Trophies' },
  ];
  const cw = (SB_W - 38 - 7) / 2;
  const ch = 34;
  stats.forEach((s, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = 18 + col * (cw + 7);
    const cy = sy - 5 + row * (ch + 6.5);
    p1.rrect(cx, cy, cw, ch, 4, t.sidebarCard, t.sidebarLine, 0.55);
    p1.rect(cx + 8, cy, cw - 16, 1.6, t.accentBright);
    p1.text(cx + cw / 2, cy + 16.5, s.v, 'F2', 14, t.sidebarText, { align: 'center' });
    p1.text(cx + cw / 2, cy + 27, s.l.toUpperCase(), 'F1', 5.2, t.sidebarMuted, {
      align: 'center',
      charSpacing: 0.5,
    });
  });
  sy = sy - 5 + 2 * (ch + 6.5) + 4;
  p1.text((SB_W - 2) / 2, sy + 2, `${uploadedCertCount} uploaded online · Still counting...`, 'F3', 6.0, t.accentBright, {
    align: 'center',
  });
  sy += 24;

  // Contact
  sy = sbHeading(p1, sy, 'Contact', t);
  const contactItems: Array<{ label: string; value: string; url?: string }> = [
    { label: 'HOME', value: CV_META.location },
    { label: 'PHONE', value: CV_META.phoneDisplay, url: `tel:${CONTACT_INFO.phone}` },
    { label: 'EMAIL', value: CONTACT_INFO.email, url: `mailto:${CONTACT_INFO.email}` },
    { label: 'WEB', value: CV_META.websiteDisplay, url: CV_META.websiteUrl },
    ...SOCIAL_LINKS.map((s) => ({
      label: s.name.toUpperCase(),
      value: s.name === 'Instagram' ? s.handle : s.name === 'LinkedIn' ? 'in/parthib-biswas-b12733452' : s.handle,
      url: s.href,
    })),
  ];
  for (const item of contactItems) {
    p1.text(18, sy, item.label, 'F2', 5.2, t.accentBright, { charSpacing: 0.5 });
    p1.text(18, sy + 8.5, truncateText(item.value, 'F1', 6.7, SB_W - 38), 'F1', 6.7, t.sidebarText);
    if (item.url) p1.link(18, sy - 6, SB_W - 38, 17, item.url);
    sy += 19.5;
  }
  sy += 10;

  // Languages
  sy = sbHeading(p1, sy, 'Languages', t);
  for (const lang of CV_LANGUAGES) {
    p1.text(18, sy, lang.name, 'F2', 7.0, t.sidebarText);
    p1.text(SB_W - 20, sy, lang.level, 'F1', 5.8, t.sidebarMuted, { align: 'right' });
    p1.rrect(18, sy + 4, SB_W - 38, 2.8, 1.4, t.track);
    p1.rrect(18, sy + 4, ((SB_W - 38) * lang.percent) / 100, 2.8, 1.4, t.accentBright);
    sy += 17.5;
  }
  sy += 10;

  // Global Exposure
  sy = sbHeading(p1, sy, 'Global Exposure', t);
  const visitedStops = [...TRAVEL_STOPS].filter((s) => s.role === 'visited').reverse();
  for (const stop of visitedStops) {
    p1.circle(21.5, sy - 2.3, 2.0, t.accentBright);
    p1.text(28, sy, `${stop.country}  ·  ${stop.yearLabel}`, 'F2', 7.1, t.sidebarText);
    sy = p1.paragraph(28, sy + 8.8, stop.city, 'F1', 6.2, SB_W - 48, 8.2, t.sidebarMuted) + 6;
  }

  // Key Benchmarks card
  sy += 4;
  if (sy < PH - 108) {
    const bmarks = [
      ['2026', 'WRG Japan Bronze Medal'],
      ['2025', `${BOARD_CREST_DETAILS.length}× Ed. Board Champion`],
      ['2025', '6× 1st · 4th Math & Sci Fest'],
      ['2024', 'SSC GPA 5.00 (A+)'],
      ['2018', 'PSC GPA 5.00 · India Trip'],
    ];
    p1.rrect(18, sy, SB_W - 38, 82, 4, t.sidebarCard, t.sidebarLine, 0.55);
    p1.rect(18, sy, 2.4, 82, t.accentBright);
    p1.text(26, sy + 13, 'KEY BENCHMARKS', 'F2', 5.5, t.accentBright, { charSpacing: 0.7 });
    let by = sy + 26;
    for (const [yr, lbl] of bmarks) {
      p1.text(26, by, yr, 'F2', 5.7, t.accentBright);
      p1.text(47, by, truncateText(lbl, 'F1', 6.3, SB_W - 71), 'F1', 6.3, t.sidebarText);
      by += 11.8;
    }
  }

  // ==================== PAGE 1 MAIN ====================
  let my = 30;
  p1.text(MAIN_X, my, `${CV_META.eyebrow.toUpperCase()}  ·  ${CV_META.location.toUpperCase()}`, 'F2', 6.0, t.accent, {
    charSpacing: 0.9,
  });
  p1.text(MAIN_R, my, `VERIFIED PROFILE · ${TIMELINE[0]?.year ?? '2026'}`, 'F1', 5.6, t.muted, {
    align: 'right',
    charSpacing: 0.6,
  });
  my += 26;
  p1.text(MAIN_X, my, CV_META.fullName.toUpperCase(), 'F2', 25.5, t.ink, { charSpacing: 0.35 });
  my += 10;
  p1.rect(MAIN_X, my, 44, 2.8, t.accent);
  p1.rect(MAIN_X + 48, my + 0.7, 14, 1.4, t.accentBright);
  my += 13;
  p1.text(MAIN_X, my, CV_META.tagline.join('   ·   '), 'F1', 8.2, t.muted);
  my += 11;

  p1.rrect(MAIN_X, my, MAIN_W, 22, 3.5, t.accentSoft, t.accentBorder, 0.6);
  p1.rect(MAIN_X, my, 2.8, 22, t.accent);
  p1.text(
    MAIN_X + 10,
    my + 13.8,
    `${CV_META.featuredBannerLabel.toUpperCase()}  ·  ${CV_META.featuredBannerTitle}  |  ${CV_META.featuredBannerDetail}`,
    'F2',
    6.3,
    t.ink
  );
  my += 36;

  my = mainHeading(p1, my, 'Profile', t);
  const fullProfile =
    `${CV_META.profileSummary} Currently holds a verified record of ${ACHIEVEMENT_TALLY.certificates} certificates, ` +
    `${ACHIEVEMENT_TALLY.medals} medals, ${ACHIEVEMENT_TALLY.crests} crests, and ${ACHIEVEMENT_TALLY.trophies} trophies (2013–2026).`;
  my = p1.paragraph(MAIN_X, my, fullProfile, 'F1', 7.6, MAIN_W, 10.7, t.body) + 11;

  my = mainHeading(p1, my, 'Education', t, '2013 – 2026');
  const primaryEdu = EDUCATION.slice(0, 3).map((edu) => {
    const ov = CV_EDUCATION_OVERRIDES.find((o) =>
      edu.degree.toUpperCase().includes(o.matchDegreeIncludes.toUpperCase())
    );
    return {
      year: ov?.yearDisplay ?? edu.year,
      degree: edu.degree,
      institution: edu.institution,
      gpa: ov?.gpa ?? '',
      note: ov?.extraNote ? `${ov.extraNote} ${edu.note}` : edu.note,
    };
  });

  const spineX = MAIN_X + 56;
  primaryEdu.forEach((edu, idx) => {
    const noteLines = wrapText(edu.note, 'F1', 6.9, MAIN_R - (spineX + 10));
    const nextY = my + 19 + noteLines.length * 9.0 + 7;
    if (idx < primaryEdu.length - 1) {
      p1.line(spineX, my + 0.5, spineX, nextY - 5, t.rule, 0.7);
    }
    p1.circle(spineX, my - 2.3, 2.5, t.pageBg, t.accent, 1.15);
    p1.text(spineX - 7, my + 0.2, edu.year, 'F2', 5.8, t.accent, { align: 'right' });
    p1.text(spineX + 10, my, truncateText(edu.degree, 'F2', 8.0, MAIN_R - spineX - 88), 'F2', 8.0, t.ink);
    if (edu.gpa) {
      p1.text(MAIN_R, my, edu.gpa, 'F2', 6.2, t.accent, { align: 'right' });
    }
    p1.text(spineX + 10, my + 10, edu.institution, 'F3', 7.1, t.muted);
    p1.paragraph(spineX + 10, my + 19, edu.note, 'F1', 6.9, MAIN_R - (spineX + 10), 9.0, t.body);
    my = nextY;
  });

  const earlierEdu = EDUCATION.slice(3);
  if (earlierEdu.length) {
    const earlierText = earlierEdu.map((e) => `${e.institution} (${e.year})`).join('   ·   ');
    p1.rrect(MAIN_X, my - 2, MAIN_W, 25, 3, t.softCard, t.rule, 0.5);
    p1.rect(MAIN_X, my - 2, 2.2, 25, t.accentBright);
    p1.text(MAIN_X + 8, my + 7.5, 'EARLIER SCHOOLING', 'F2', 5.3, t.accent, { charSpacing: 0.6 });
    p1.text(MAIN_X + 8, my + 17.2, truncateText(earlierText, 'F1', 6.5, MAIN_W - 14), 'F1', 6.5, t.body);
    my += 36;
  }

  my = mainHeading(p1, my, 'Leadership & Campus Roles', t);
  for (const item of CV_LEADERSHIP_ROLES) {
    p1.rrect(MAIN_X, my - 7, 47, 11.5, 2, t.accentSoft, t.accentBorder, 0.45);
    p1.text(MAIN_X + 23.5, my + 0.6, item.period.toUpperCase(), 'F2', 4.9, t.accent, { align: 'center' });
    p1.text(
      MAIN_X + 55,
      my,
      truncateText(`${item.role}  —  ${item.organization}`, 'F2', 7.7, MAIN_W - 55),
      'F2',
      7.7,
      t.ink
    );
    my = p1.paragraph(MAIN_X + 55, my + 9.8, item.description, 'F1', 6.85, MAIN_W - 55, 8.9, t.body) + 7.5;
  }
  my += 6;

  my = mainHeading(p1, my, 'Signature Honors & Highlights', t, 'Top Podiums');
  const sigHighlights = [
    ['NOV 2026', 'BRONZE MEDAL', 'World Robot Games Japan 2026 — Innovation Senior', 'Team CARE · Chibagin Arena, Chiba, Japan. Second Runner-Up representing Bangladesh and Notre Dame College.', true],
    ['2025', '2× CHAMPION', 'Mymensingh Education Board — Group A (Higher Secondary)', "1st Place (Champion) in Rubik's Cube and Debate; 1st Runner-Up (2nd) in Chess.", false],
    ['DEC 2025', '6× 1ST SWEEP', '4th Math & Science Fest — Aryabhata Ganit Pathshala', '1st Place in Physics Olympiad, Math Olympiad, Project Display, Wall Magazine, Fiction & Non-Fiction Writing.', false],
    ['2025', '2× 1ST · 1× 2ND', 'Divisional Tech Fest 2025', '1st Tech Nova Summit · 1st Robo Logic Expo · 2nd CodeCraft Arena.', false],
    ['2025–26', '2× 1ST · 1× 2ND', 'Divisional Cultural Fest', '1st Rabindra Sangeet · 1st Modern Song · 2nd Bengali Folk Song.', false],
    ['2025', 'CHAMPION', 'NDC Science Fair (Agri Robo) & ICT Olympiad', 'Champion plaque for Agri Robo smart-agriculture prototype and Notre Dame ICT Olympiad Champion.', false],
    ['2026', '2× WINNER', 'Byapon Youth Science Magazine — National Contests', 'Winner in Biggan Lekha Protiyogita 2026 and Pi Day Quiz Competition 2026.', false],
  ] as const;

  for (let i = 0; i < sigHighlights.length; i++) {
    const [yr, badge, title, detail, featured] = sigHighlights[i];
    const detW = featured ? MAIN_W - 76 : MAIN_W - 68;
    const detLines = wrapText(detail, 'F1', 6.65, detW);
    const bh = 12 + detLines.length * 8.4 + (featured ? 5 : 3);
    if (my + bh > PH - 42) break;
    if (featured) {
      p1.rrect(MAIN_X, my - 3.5, MAIN_W, bh, 3.5, t.accentSoft, t.accentBorder, 0.65);
      p1.rect(MAIN_X, my - 3.5, 2.6, bh, t.accent);
    } else if (i < sigHighlights.length - 1) {
      p1.line(MAIN_X, my + bh - 3.5, MAIN_R, my + bh - 3.5, t.rule, 0.45);
    }
    const ox = MAIN_X + (featured ? 8 : 0);
    p1.text(ox, my + 3.2, yr, 'F1', 5.4, t.muted);
    p1.text(ox, my + 11.4, badge, 'F2', 5.0, t.accent);
    p1.text(MAIN_X + 68, my + 3.2, truncateText(title, 'F2', 7.45, detW), 'F2', 7.45, t.ink);
    p1.paragraph(MAIN_X + 68, my + 11.5, detail, 'F1', 6.65, detW, 8.4, t.body);
    my += bh + (featured ? 4 : 2.5);
  }

  // ==================== PAGE 2+ (DYNAMIC FLOW) ====================
  const createContinuationPage = () => {
    const pg = new PdfPage();
    pages.push(pg);
    drawChrome(pg, t, pages.length);
    return pg;
  };

  let curPage = createContinuationPage();
  let s2y = 30;
  curPage.text(18, s2y, CV_META.fullName.toUpperCase(), 'F2', 11.0, t.sidebarText, { charSpacing: 0.3 });
  curPage.text(18, s2y + 10.5, 'INNOVATOR · MUSICIAN · WRITER · DEBATER', 'F2', 4.7, t.accentBright, { charSpacing: 0.35 });
  curPage.line(18, s2y + 18, SB_W - 20, s2y + 18, t.sidebarLine, 0.6);
  s2y += 34;

  s2y = sbHeading(curPage, s2y, 'Core Competencies', t);
  for (const sk of SKILLS) {
    if (s2y > PH - 200) break;
    curPage.text(18, s2y, truncateText(sk.name, 'F1', 6.3, SB_W - 58), 'F1', 6.3, t.sidebarText);
    curPage.text(SB_W - 20, s2y, `${sk.level}%`, 'F2', 5.3, t.accentBright, { align: 'right' });
    curPage.rrect(18, s2y + 3.5, SB_W - 38, 2.6, 1.3, t.track);
    curPage.rrect(18, s2y + 3.5, ((SB_W - 38) * sk.level) / 100, 2.6, 1.3, t.accentBright);
    s2y += 19.0;
  }
  s2y += 12;

  const editorial = SKILLS.find((s) => s.id === 'editorial');
  if (editorial && s2y < PH - 150) {
    s2y = sbHeading(curPage, s2y, 'Wall Magazine Track', t);
    curPage.rrect(18, s2y - 3, SB_W - 38, 66, 4, t.sidebarCard, t.sidebarLine, 0.55);
    curPage.rect(18, s2y - 3, 2.4, 66, t.accentBright);
    let wy = s2y + 11;
    for (const [c, lbl] of [
      ['3×', 'District Champion (1st)'],
      ['2×', '1st Runner-Up (2nd)'],
      ['2×', '2nd Runner-Up (3rd)'],
    ] as const) {
      curPage.text(27, wy, c, 'F2', 8.8, t.accentBright);
      curPage.text(46, wy - 0.5, lbl, 'F1', 6.6, t.sidebarText);
      wy += 14.5;
    }
    curPage.text(27, wy + 2, '7× District Podiums (Deyal Potrika)', 'F1', 5.3, t.sidebarMuted);
    s2y += 80;
  }

  if (s2y < PH - 105) {
    s2y = sbHeading(curPage, s2y, 'Medal Totals', t);
    for (const grp of MEDAL_BREAKDOWN) {
      curPage.text(18, s2y, truncateText(grp.category, 'F1', 6.5, SB_W - 76), 'F1', 6.5, t.sidebarText);
      curPage.text(SB_W - 20, s2y, grp.count, 'F2', 5.6, t.accentBright, { align: 'right' });
      curPage.line(18, s2y + 4.5, SB_W - 20, s2y + 4.5, t.sidebarLine, 0.4);
      s2y += 15.0;
    }
  }

  my = 30;
  my = mainHeading(curPage, my, 'Achievements by Discipline', t, 'Auto-Synced');

  const buckets: Record<'tech' | 'academic' | 'cultural', Array<{ yr: string; ev: string; res: string }>> = {
    tech: [],
    academic: [],
    cultural: [],
  };
  for (const yb of TIMELINE) {
    for (const grp of yb.groups) {
      for (const e of grp.entries) {
        buckets[e.category].push({
          yr: yb.year,
          ev: `${grp.organization} — ${e.event}`,
          res: e.result,
        });
      }
    }
  }

  const sections = [
    { label: 'ROBOTICS, COMPUTING & SCIENCE PROJECTS', rows: buckets.tech },
    { label: 'OLYMPIADS, DEBATE, WRITING & WALL MAGAZINE', rows: buckets.academic },
    { label: 'VOCAL MUSIC, RECITATION & CULTURAL ARTS', rows: buckets.cultural },
  ];

  const ensureSpace = (needed: number) => {
    if (my + needed > PH - 42) {
      curPage = createContinuationPage();
      my = 32;
      curPage.text(18, 30, CV_META.fullName.toUpperCase(), 'F2', 10.5, t.sidebarText, { charSpacing: 0.3 });
      curPage.text(18, 40, 'CONTINUED ACHIEVEMENTS', 'F2', 5.2, t.accentBright, { charSpacing: 0.6 });
      curPage.line(18, 47, SB_W - 20, 47, t.sidebarLine, 0.6);
      my = mainHeading(curPage, my, 'Achievements & Links (Cont.)', t);
    }
  };

  for (const sec of sections) {
    if (!sec.rows.length) continue;
    ensureSpace(26);
    curPage.rrect(MAIN_X, my - 5.5, MAIN_W, 12.5, 2, t.softCard, t.rule, 0.4);
    curPage.rect(MAIN_X, my - 5.5, 2.4, 12.5, t.accentBright);
    curPage.text(MAIN_X + 7.5, my + 2.8, sec.label, 'F2', 5.55, t.accent, { charSpacing: 0.55 });
    my += 15;

    for (let i = 0; i < sec.rows.length; i++) {
      ensureSpace(12);
      const r = sec.rows[i];
      curPage.text(MAIN_X + 1, my, r.yr, 'F1', 5.5, t.muted);
      const resW = measureText(r.res, 'F2', 5.5);
      const maxEvW = MAIN_W - 42 - resW - 8;
      curPage.text(MAIN_X + 38, my, truncateText(r.ev, 'F1', 6.4, maxEvW), 'F1', 6.4, t.body);
      const strong = /bronze|gold|1st|champion|winner|grand|master|six|4×|3×/i.test(r.res);
      curPage.text(MAIN_R - 1, my, r.res, 'F2', 5.5, strong ? t.accent : t.ink, { align: 'right' });
      if (i < sec.rows.length - 1) {
        curPage.line(MAIN_X + 38, my + 3.4, MAIN_R, my + 3.4, t.rule, 0.35);
      }
      my += 10.2;
    }
    my += 5.0;
  }

  // Verified Online Courses (live from CERTIFICATES)
  const onlineCerts = CERTIFICATES.filter((c) => c.category === 'online');
  if (onlineCerts.length) {
    ensureSpace(22 + onlineCerts.length * 15.5);
    my = mainHeading(curPage, my + 2, 'Online Courses & Training Certifications', t, 'Verified');
    for (const c of onlineCerts) {
      ensureSpace(15);
      curPage.text(MAIN_X + 1, my, c.dateLabel, 'F1', 5.3, t.muted);
      curPage.text(MAIN_X + 42, my, truncateText(c.title, 'F2', 6.75, MAIN_W - 42), 'F2', 6.75, t.ink);
      curPage.text(MAIN_X + 42, my + 7.5, truncateText(`${c.organizer} · ${c.shortNote}`, 'F1', 5.75, MAIN_W - 42), 'F1', 5.75, t.muted);
      my += 15.5;
    }
  }

  // Certificate Vault + Compact Clickable Shortcut Chips (ZERO bulky photos!)
  const quickLinks: Array<{ label: string; path: string }> = [
    { label: 'WRG 2026 Medal', path: '#/robotics' },
    { label: 'Education Board Crests', path: '#/crests' },
    { label: 'Medal Showcase', path: '#/medals' },
    { label: 'Crest & Trophy Cabinet', path: '#/crests' },
    { label: `All ${uploadedCertCount} Certificates`, path: '#/certificates' },
    { label: 'Achievement Journey', path: '#/journey' },
    { label: 'Skills & Expertise', path: '#/skills' },
    { label: 'World Tour', path: '#/travel' },
  ];

  const vaultBoxH = 100;
  const nbLines = wrapText(CERTIFICATE_NICKNAME_NOTE, 'F3', 5.95, MAIN_W - 20);
  const nbH = 14 + nbLines.length * 7.8;
  ensureSpace(vaultBoxH + 10 + nbH + 8);
  my += 4;

  curPage.rrect(MAIN_X, my, MAIN_W, vaultBoxH, 4, t.accentSoft, t.accentBorder, 0.65);
  curPage.rect(MAIN_X, my, 2.8, vaultBoxH, t.accent);
  curPage.text(
    MAIN_X + 10,
    my + 12,
    `VERIFIED ONLINE CREDENTIALS  ·  ${uploadedCertCount} CERTIFICATES`,
    'F2',
    5.6,
    t.accent,
    { charSpacing: 0.6 }
  );
  curPage.text(
    MAIN_X + 10,
    my + 22.5,
    truncateText(`Click any option below to open the matching section on ${CV_META.websiteDisplay}`, 'F1', 6.1, MAIN_W - 18),
    'F1',
    6.1,
    t.body
  );

  // 2x4 compact clickable link chips inside box
  const chipCols = 2;
  const chipGapX = 7;
  const chipGapY = 5.5;
  const chipW = (MAIN_W - 20 - chipGapX) / chipCols;
  const chipH = 11.2;
  quickLinks.forEach((lk, idx) => {
    const col = idx % chipCols;
    const row = Math.floor(idx / chipCols);
    const lx = MAIN_X + 10 + col * (chipW + chipGapX);
    const ly = my + 30 + row * (chipH + chipGapY);
    if (ly + chipH <= my + vaultBoxH - 4) {
      curPage.rrect(lx, ly, chipW, chipH, 2.5, t.pageBg, t.rule, 0.45);
      curPage.text(lx + 6, ly + 7.6, truncateText(lk.label, 'F2', 5.6, chipW - 18), 'F2', 5.6, t.ink);
      curPage.text(lx + chipW - 6, ly + 7.6, '>', 'F2', 5.8, t.accent, { align: 'right' });
      curPage.link(lx, ly, chipW, chipH, `${CV_META.websiteUrl}/${lk.path}`);
    }
  });

  my += vaultBoxH + 10;

  // Name Verification Note ("Bipro") placed directly under the Certificate Vault box
  curPage.rrect(MAIN_X, my, MAIN_W, nbH, 3.5, t.softCard, t.rule, 0.5);
  curPage.rect(MAIN_X, my, 2.2, nbH, t.accentBright);
  curPage.text(MAIN_X + 9.5, my + 9.5, 'NAME VERIFICATION NOTE (N.B.)', 'F2', 5.1, t.accent, {
    charSpacing: 0.55,
  });
  curPage.paragraph(MAIN_X + 9.5, my + 17.5, CERTIFICATE_NICKNAME_NOTE, 'F3', 5.95, MAIN_W - 20, 7.8, t.muted);

  // Stamp exact final page counts onto footers
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    const pg = pages[i];
    pg.rect(SB_W - 56, PH - 25, 38, 12, t.sidebarBg);
    pg.text(SB_W - 20, PH - 18, `0${i + 1} / 0${totalPages}`, 'F2', 6.0, t.accentBright, {
      align: 'right',
      charSpacing: 0.5,
    });
    pg.rect(MAIN_R - 64, PH - 25, 65, 12, t.pageBg);
    pg.text(MAIN_R, PH - 18, `Page ${i + 1} of ${totalPages}`, 'F1', 6.2, t.muted, { align: 'right' });
  }

  const blob = serializePdf(pages, jpeg, theme);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Parthib_Biswas_CV_${theme === 'light' ? 'Light' : 'Dark'}.pdf`;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  window.setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 5000);
}
