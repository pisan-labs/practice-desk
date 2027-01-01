/** Lines that several weeks share. In a file of its own, because the weeks can't import the engine. */
import type { Day } from './types';

export const leftOnDesk = (day: Day): string => `It was still on your desk at 4:00 on ${day}.`;
