/** Showing and downloading a certificate. Drawn in the browser from what the account keeps. */
import { certificateSvg, describe, fileName, HEIGHT, WIDTH } from '../core/certificate';
import { onePagePdf } from '../core/pdf';
import type { Certificate } from '../core/score';
import { h } from './dom';

const source = (c: Certificate): string => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(certificateSvg(c))}`;
export const certificateImage = (c: Certificate): HTMLElement => h('img', { class: 'certificate', src: source(c), alt: describe(c), width: String(WIDTH), height: String(HEIGHT) });

async function paint(c: Certificate, scale: number, type: string): Promise<Blob> {
  const img = new Image(WIDTH * scale, HEIGHT * scale);
  await new Promise<void>((done, fail) => { img.onload = () => done(); img.onerror = () => fail(new Error('The certificate could not be drawn')); img.src = source(c); });
  const canvas = h('canvas', { width: WIDTH * scale, height: HEIGHT * scale });
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('The certificate could not be saved'))), type, 0.93));
}
export async function download(c: Certificate, as: 'pdf' | 'png'): Promise<void> {
  const blob = as === 'png' ? await paint(c, 2, 'image/png')
    : new Blob([onePagePdf(new Uint8Array(await (await paint(c, 3, 'image/jpeg')).arrayBuffer()), WIDTH * 3, HEIGHT * 3, describe(c)) as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = h('a', { href: url, download: fileName(c, as) });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
