// @vitest-environment jsdom
import { beforeEach, expect, it } from 'vitest';
import { load, save } from '../src/core/store';
import { newState } from '../src/core/state';

beforeEach(() => localStorage.clear());

it('brings back the afternoon that was saved, at its own desk', () => {
  save({ ...newState('hr'), phase: 'sort' });
  expect(load()).toMatchObject({ desk: 'hr', phase: 'sort' });
});
it("keeps an afternoon saved before there were more desks: it was the coordinator's", () => {
  localStorage.setItem('practice-desk', JSON.stringify({ ...newState(), phase: 'start', v: 1, desk: undefined }));
  expect(load()).toMatchObject({ v: 4, desk: 'coordinator' });
});
it('turns an open line of text from before into a check that is still to be made', () => {
  const old = JSON.parse(JSON.stringify(newState('hr')));
  for (const j of Object.values<Record<string, unknown>>(old.jobs)) { delete j.check; j.predict = 'Looks fine to me'; }
  localStorage.setItem('practice-desk', JSON.stringify({ ...old, v: 2, phase: 'desk' }));
  expect(Object.values(load()!.jobs).every((j) => j.check === null && !('predict' in j))).toBe(true);
});
it("starts the clerk again when the saved afternoon is from before there was a week, and keeps the learner's own words", () => {
  const old = newState('clerk', { ...newState().own, task: 'a summary' });
  localStorage.setItem('practice-desk', JSON.stringify({ ...old, v: 3, phase: 'review' }));
  expect(load()).toMatchObject({ v: 4, desk: 'clerk', phase: 'start', dayN: 0, mode: null, own: { task: 'a summary' } });
});
it('starts over when what was saved makes no sense', () => {
  for (const bad of ['{', '{"v":9}', '{"v":2,"desk":"pilot"}', JSON.stringify({ ...newState('support'), phase: 'sort', desk: 'hr' })]) {
    localStorage.setItem('practice-desk', bad);
    expect(load()).toBeNull();
  }
});
