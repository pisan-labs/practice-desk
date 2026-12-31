import type { Desk, DeskId } from '../types';
import { COORDINATOR } from './coordinator';
import { CLERK } from './clerk';
import { HR } from './hr';
import { SUPPORT } from './support';
import { CLINIC } from './clinic';
import { INSTRUCTOR } from './instructor';

/** Getters, because the desks and the engine import each other: nothing is read until the page asks. */
export const DESKS: Readonly<Record<DeskId, Desk>> = {
  get coordinator() { return COORDINATOR; },
  get clerk() { return CLERK; },
  get hr() { return HR; },
  get support() { return SUPPORT; },
  get clinic() { return CLINIC; },
  get instructor() { return INSTRUCTOR; },
};
export const DESK_IDS: readonly DeskId[] = ['coordinator', 'clerk', 'hr', 'support', 'clinic', 'instructor'];
