/**
 * The drawings: one desk for each job, and the badge that marks what Polly wrote. They go into
 * the page as SVG, because an image file can't follow the page's own light and dark switch.
 */
import type { DeskId } from '../core/types';
import badgeSvg from '../img/polly.svg?raw';
import perchSvg from '../img/polly-perch.svg?raw';

const drawings = import.meta.glob<string>('../img/jobs/*.svg', { eager: true, query: '?raw', import: 'default' });

/** What each picture shows, for somebody who can't see it. */
export const ALT: Readonly<Record<DeskId, string>> = {
  clerk: 'A tall pile of invoices and a calculator.',
  payroll: 'A punch clock with a time card, and an envelope with pay in it.',
  claims: 'A claim form with a photo of a storm-damaged house, and a rubber stamp.',
  orders: 'A box with a barcode, a hand scanner and an order list.',
  coordinator: 'A room timetable, newsletters and a ringing phone.',
  hr: 'A staff badge and a folder of applications.',
  clinic: 'A patient form on a clipboard, and a ringing desk bell.',
  property: 'An apartment building and a ring of keys with a tag.',
  support: "A headset, and a customer's message about a toaster.",
  sales: 'An offer with a line to sign, a sales case and business cards.',
  paralegal: 'A binder with tabs, and a row of law books.',
  instructor: 'A chalkboard with a graph, and marked papers.',
  biller: 'An X-ray of a knee, and a bill in a window envelope.',
  loans: 'A small house on a pile of papers, a tag with a percent sign, and a pencil.',
  dispatch: 'A truck in front of a road map with a route on it.',
  school: 'A yellow school bus, and an apple on two books.',
  permits: 'A house plan, a piece of fence and a ruler.',
  marketing: 'A backpack and a megaphone.',
};

function draw(source: string, cls: string, alt?: string): SVGElement {
  const t = document.createElement('template');
  t.innerHTML = source.trim();
  const svg = t.content.firstElementChild as SVGElement;
  svg.setAttribute('class', cls);
  if (alt) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', alt); } else svg.setAttribute('aria-hidden', 'true');
  return svg;
}

/** Without `alt`, the picture is decoration: on the start page the job's name is right beside it. */
export const picture = (id: DeskId, alt?: string): SVGElement => draw(drawings[`../img/jobs/${id}.svg`], 'picture', alt);
/** Polly in full, where people first meet it. */
export const perch = (): SVGElement => draw(perchSvg, 'perch', 'Polly, a teal parrot on a perch, next to a plate of crackers.');
export const badge = (): SVGElement => draw(badgeSvg, 'badge');
