/** The small part of Markdown the recorded replies use, as plain data. */
export type Span = { t: 'text' | 'strong' | 'em' | 'code'; v: string } | { t: 'br'; dot?: true };
export type Block =
  | { t: 'h'; level: number; spans: Span[] }
  | { t: 'p'; spans: Span[] }
  | { t: 'ul'; items: Span[][] }
  | { t: 'ol'; items: Span[][]; start?: number }
  | { t: 'quote'; blocks: Block[] }
  | { t: 'table'; head: Span[][]; rows: Span[][][] }
  | { t: 'pre'; v: string }
  | { t: 'hr' };

/** A star that stands for itself, as in the line that explains one. */
const STAR = '\uE000';
export function spans(text: string): Span[] {
  return pieces(text.replaceAll('\\*', STAR)).map((s) => ('v' in s ? { ...s, v: s.v.replaceAll(STAR, '*') } : s));
}
function pieces(text: string): Span[] {
  return text.split(/(`[^`]+`|\*\*.+?\*\*(?!\*)|\*[^*\s][^*]*\*|<br>)/).filter(Boolean).map((v): Span => {
    if (v === '<br>') return { t: 'br' };
    if (/^`[^`]+`$/.test(v)) return { t: 'code', v: v.slice(1, -1) };
    // Italics and code inside bold are drawn as bold. A third star at the end alone points to a footnote.
    if (/^\*\*.+\*\*$/.test(v)) return { t: 'strong', v: v.slice(2, -2).replace(/[*`]/g, '') + (/^\*\*[^*].*[^*]\*{3}$/.test(v) ? STAR : '') };
    return /^\*[^*]+\*$/.test(v) ? { t: 'em', v: v.slice(1, -1) } : { t: 'text', v };
  });
}

/** A line under an item. A list inside a list is drawn as lines with a dot. */
const under = (line: string): Span[] => (/^\s+- /.test(line) ? [{ t: 'br', dot: true }, ...spans(line.trim().slice(2))] : [{ t: 'br' }, ...spans(line.trim())]);
const cells = (line: string): Span[][] => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => spans(c.trim()));

export function parse(md: string): Block[] {
  // Polly writes a hard space now and then. It is only there for the look.
  const lines = md.replace(/&nbsp;/g, ' ').split('\n');
  const out: Block[] = [];
  const take = (re: RegExp, i: number): number => { while (i < lines.length && re.test(lines[i])) i++; return i; };
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^---+$/.test(line)) { out.push({ t: 'hr' }); i++; continue; }
    if (/^```/.test(line)) { const j = take(/^(?!```)/, i + 1); out.push({ t: 'pre', v: lines.slice(i + 1, j).join('\n') }); i = j + 1; continue; }
    const h = line.match(/^(#{1,4}) (.*)/);
    if (h) { out.push({ t: 'h', level: h[1].length, spans: spans(h[2]) }); i++; continue; }
    if (/^>/.test(line)) { const j = take(/^>/, i); out.push({ t: 'quote', blocks: parse(lines.slice(i, j).map((l) => l.replace(/^> ?/, '')).join('\n')) }); i = j; continue; }
    if (/^\|/.test(line)) { const j = take(/^\|/, i); out.push({ t: 'table', head: cells(line), rows: lines.slice(i + 2, j).map(cells) }); i = j; continue; }
    // A numbered list, with blank lines between its items and more lines under each. It may go on after a heading, at 5.
    if (/^\d+\. /.test(line)) {
      const start = parseInt(line, 10);
      const items: Span[][] = [];
      while (i < lines.length) {
        if (/^\d+\. /.test(lines[i])) items.push(spans(lines[i].replace(/^\d+\. /, '')));
        else if (/^ {2,}\S/.test(lines[i])) items[items.length - 1].push(...under(lines[i]));
        else if (lines[i].trim() || !/^\d+\. /.test(lines[i + 1] ?? '')) break;
        i++;
      }
      out.push(start === 1 ? { t: 'ol', items } : { t: 'ol', items, start }); continue;
    }
    if (/^- /.test(line)) {
      const items: Span[][] = [];
      for (; i < lines.length && /^(- | {2,}\S)/.test(lines[i]); i++) { if (lines[i].startsWith('- ')) items.push(spans(lines[i].slice(2))); else items[items.length - 1].push(...under(lines[i])); }
      out.push({ t: 'ul', items }); continue;
    }
    const j = Math.max(i + 1, take(/^(?!>|\||- |\d+\. |#|---|```)\S/, i));
    out.push({ t: 'p', spans: lines.slice(i, j).flatMap((l, n): Span[] => (n ? [{ t: 'br' }, ...spans(l)] : spans(l))) });
    i = j;
  }
  return out;
}
