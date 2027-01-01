// @vitest-environment jsdom
import { DESK_IDS } from '../src/core/desks';
import { pressAtRandom } from './press';

pressAtRandom(DESK_IDS.slice(0, 3).filter((id) => id !== 'clerk'));
