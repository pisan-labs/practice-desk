/** A page that was open while a new version went online can't find its own files any more. A reload brings the new ones. */
import { h } from './dom';

const KEY = 'practice-desk-reloaded';
const MINUTE = 60_000;
/** Reloads, unless it did so a moment ago and that didn't help. What is under way lies in this browser, so nothing is lost. */
export function reloadOnce(): boolean {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY)) < MINUTE) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch { return false; }
  location.reload();
  return true;
}
export const couldNotLoad = (): HTMLElement => h('div', { class: 'note-box', role: 'alert' }, h('p', {}, "This job didn't load. Check your connection, and reload the page. Nothing is lost."), h('button', { type: 'button', class: 'go', onclick: () => location.reload() }, 'Reload the page'));
