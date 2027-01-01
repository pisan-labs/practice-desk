/** Folds the built site into one HTML file that opens from disk: dist-single/practice-desk.html. It only pretends to sign people in. */
import { readFileSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist-single/', import.meta.url);
const file = (name: string): string => readFileSync(new URL(name, dist), 'utf8');
let html = file('index.html');
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/, (_, f: string) => `<style>${file(f)}</style>`);
// The copy that opens from disk counts no visits.
html = html.replace(/\s*<script defer[^>]*hw-events\.js"[^>]*><\/script>/, '');
let script = '';
html = html.replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/, (_, f: string) => {
  script = file(f).replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '').replace(/<\/script/gi, '<\\/script');
  return '';
});
// At the end of the body, where a module from disk would not be allowed to load.
html = html.replace('</body>', () => `<script type="module">${script}</script>\n  </body>`);
if (!script || /(?:src|href)="\.\//.test(html)) throw new Error('Something is still a separate file');
writeFileSync(new URL('practice-desk.html', dist), html);
console.log(`dist-single/practice-desk.html, ${Math.round(html.length / 1024)} KB`);
