/** The smallest PDF that holds one picture on one letter page. Written by hand, so the page needs no library for it. */
export function onePagePdf(jpeg: Uint8Array, width: number, height: number, title: string): Uint8Array {
  const enc = new TextEncoder();
  const hex = (x: string): string => `<FEFF${[...Array(x.length).keys()].map((i) => x.charCodeAt(i).toString(16).padStart(4, '0')).join('')}>`;
  const draw = 'q 612 0 0 792 0 0 cm /I Do Q';
  const parts: Uint8Array[] = [];
  const at: number[] = [];
  let size = 0;
  const put = (x: string | Uint8Array): void => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); size += b.length; };
  const obj = (body: string, data?: Uint8Array): void => {
    at.push(size);
    put(`${at.length} 0 obj\n${body}\n`);
    if (data) { put('stream\n'); put(data); put('\nendstream\n'); }
    put('endobj\n');
  };
  put('%PDF-1.4\n');
  put(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  obj('<< /Type /Catalog /Pages 2 0 R /Lang (en-US) /ViewerPreferences << /DisplayDocTitle true >> >>');
  obj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /I 5 0 R >> >> /Contents 4 0 R >>');
  obj(`<< /Length ${draw.length} >>`, enc.encode(draw));
  obj(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
  obj(`<< /Title ${hex(title)} /Creator (HintWise Practice Desk) >>`);
  const xref = size;
  put(`xref\n0 ${at.length + 1}\n0000000000 65535 f \n${at.map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${at.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const all = new Uint8Array(size);
  let n = 0;
  for (const p of parts) { all.set(p, n); n += p.length; }
  return all;
}
