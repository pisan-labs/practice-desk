// @vitest-environment jsdom
import { pressAtRandom } from './press';

// A whole week is longer, so it gets more presses and a file of its own.
pressAtRandom(['clerk'], 4000, ['Two ways to play the week', 'Monday is done', 'Friday, October 9', 'After Friday', 'Your score card', 'My certificates']);
