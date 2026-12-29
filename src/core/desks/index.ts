import type { Desk, DeskId } from '../types';
import { COORDINATOR } from './coordinator';
import { CLERK } from './clerk';
import { HR } from './hr';

/** Getters, because the desks and the engine import each other: nothing is read until the page asks. */
export const DESKS: Readonly<Record<DeskId, Desk>> = {
  get coordinator() { return COORDINATOR; },
  get clerk() { return CLERK; },
  get hr() { return HR; },
};
export const DESK_IDS: readonly DeskId[] = ['coordinator', 'clerk', 'hr'];
