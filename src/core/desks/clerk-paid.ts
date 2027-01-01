/** What was paid in September. It lies on the shelf all week. */
import type { DeskFile } from '../types';

const PAID = [
  ['Sep 3', 'Marl Hill Produce', '5448', '1,076.40'],
  ['Sep 8', 'Corvin Party Rentals', 'deposit, R-2206', '800.00'],
  ['Sep 10', 'Marl Hill Produce', '5459', '1,118.90'],
  ['Sep 17', 'Penhallow Linen', '20417', '588.00'],
  ['Sep 17', 'Harrow Lea Dairy', '30641', '871.40'],
  ['Sep 17', 'Tarn Seafood', '11840', '960.10'],
  ['Sep 17', 'Marl Hill Produce', '5467', '1,102.25'],
  ['Sep 24', 'Pell & Daughter, Butchers', '7688', '1,745.00'],
  ['Sep 24', 'Sorrel Bakery', '5990', '688.50'],
  ['Sep 24', 'Ollerton Coffee', '9861', '498.30'],
  ['Sep 24', 'Marl Hill Produce', '5490', '1,131.60'],
];
export const PAID_FILE: DeskFile = { title: 'Paid in September', kind: 'form', lines: [], head: ['Paid', 'Supplier', 'Invoice', 'Amount'], rows: PAID };
