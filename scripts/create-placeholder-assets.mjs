import {
  existsSync,
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import { dirname, resolve } from 'node:path';

const projectRoot = resolve(process.cwd());

function ensureDirectory(path) {
  mkdirSync(dirname(path), { recursive: true });
}

function writeTextIfMissing(relativePath, content) {
  const target = resolve(projectRoot, relativePath);

  if (existsSync(target)) {
    return;
  }

  ensureDirectory(target);
  writeFileSync(target, content, 'utf8');
}

const profileSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900" role="img" aria-labelledby="title description">',
  '<title id="title">Professional photograph placeholder for Deepanshu Kumar Prajapati</title>',
  '<desc id="description">Replace this image with the real professional WebP photograph.</desc>',
  '<defs>',
  '<linearGradient id="background" x1="0" y1="0" x2="1" y2="1">',
  '<stop offset="0" stop-color="#07152e"/>',
  '<stop offset="0.5" stop-color="#102a54"/>',
  '<stop offset="1" stop-color="#05101f"/>',
  '</linearGradient>',
  '<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">',
  '<stop offset="0" stop-color="#38bdf8"/>',
  '<stop offset="1" stop-color="#ef4444"/>',
  '</linearGradient>',
  '</defs>',
  '<rect width="900" height="900" rx="120" fill="url(#background)"/>',
  '<circle cx="450" cy="350" r="165" fill="#172f55" stroke="url(#ring)" stroke-width="12"/>',
  '<path d="M220 775c22-166 104-245 230-245s208 79 230 245" fill="#172f55" stroke="url(#ring)" stroke-width="12" stroke-linecap="round"/>',
  '<text x="450" y="835" text-anchor="middle" fill="#dbeafe" font-family="Arial, sans-serif" font-size="28">Replace with Deepanshu&apos;s professional photograph</text>',
  '</svg>',
].join('');

writeTextIfMissing('public/images/profile-placeholder.svg', profileSvg);

const ogSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
  '<defs>',
  '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">',
  '<stop offset="0" stop-color="#061326"/>',
  '<stop offset="0.55" stop-color="#102a54"/>',
  '<stop offset="1" stop-color="#1c0b14"/>',
  '</linearGradient>',
  '</defs>',
  '<rect width="1200" height="630" fill="url(#bg)"/>',
  '<g opacity="0.15" stroke="#7dd3fc">',
  '<path d="M0 100h1200M0 200h1200M0 300h1200M0 400h1200M0 500h1200"/>',
  '<path d="M100 0v630M250 0v630M400 0v630M550 0v630M700 0v630M850 0v630M1000 0v630M1150 0v630"/>',
  '</g>',
  '<text x="80" y="245" fill="#ffffff" font-family="Arial, sans-serif" font-size="62" font-weight="700">Deepanshu Kumar Prajapati</text>',
  '<text x="80" y="330" fill="#7dd3fc" font-family="Arial, sans-serif" font-size="34">Entrepreneur · Developer · Technology Consultant</text>',
  '<text x="80" y="410" fill="#dbeafe" font-family="Arial, sans-serif" font-size="28">Digital products, AI solutions and growth systems</text>',
  '</svg>',
].join('');

writeTextIfMissing('public/og.svg', ogSvg);

function escapePdf(value) {
  return value.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
}

function createPlaceholderResume() {
  const relativePath =
    'public/resume/deepanshu-kumar-prajapati-resume.pdf';
  const target = resolve(projectRoot, relativePath);

  if (existsSync(target)) {
    return;
  }

  ensureDirectory(target);

  const lines = [
    'Deepanshu Kumar Prajapati',
    'Entrepreneur, Developer and Founder of Scallar IT Solution',
    '',
    'Resume placeholder',
    '',
    'Replace this file with the verified professional resume.',
    'Expected filename:',
    'deepanshu-kumar-prajapati-resume.pdf',
  ];

  const operations = [
    'BT',
    '/F1 19 Tf',
    '72 760 Td',
  ];

  lines.forEach(function addLine(line, index) {
    if (index > 0) {
      operations.push('0 -28 Td');
    }

    operations.push('(' + escapePdf(line) + ') Tj');
  });

  operations.push('ET');

  const stream = operations.join('\n');

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' +
      Buffer.byteLength(stream, 'utf8') +
      ' >>\nstream\n' +
      stream +
      '\nendstream',
  ];

  const header = '%PDF-1.4\n';
  const offsets = [0];
  let body = '';

  objects.forEach(function addObject(object, index) {
    offsets.push(Buffer.byteLength(header + body, 'utf8'));
    body += String(index + 1) + ' 0 obj\n' + object + '\nendobj\n';
  });

  const xrefOffset = Buffer.byteLength(header + body, 'utf8');

  let xref = 'xref\n0 ' + String(objects.length + 1) + '\n';
  xref += '0000000000 65535 f \n';

  offsets.slice(1).forEach(function addOffset(offset) {
    xref += String(offset).padStart(10, '0') + ' 00000 n \n';
  });

  const trailer =
    'trailer\n<< /Size ' +
    String(objects.length + 1) +
    ' /Root 1 0 R >>\nstartxref\n' +
    String(xrefOffset) +
    '\n%%EOF\n';

  writeFileSync(target, Buffer.from(header + body + xref + trailer));
}

createPlaceholderResume();
