/** The page loads a job when somebody sits down at it. The tests want them all. */
import { DESK_IDS, loadDesk } from '../src/core/desks';

await Promise.all(DESK_IDS.map(loadDesk));
