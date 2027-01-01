/** What is on the sales rep's desk from Thursday to Tuesday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const SALES_FILES: Readonly<Record<string, DeskFile>> = {
  // On the shelf
  sahouse: {
    title: 'How we sell at Halden', kind: 'rule', lines: [
      'The price list is for standard boxes. Delivery is included.',
      'Coated boxes, for damp rooms or greasy food: 6 cents more each.',
      'You may take up to 5 cents off each box on your own. For more than that, ask Imani.',
      'Customers pay within 30 days. For anything longer, ask Imani.',
      "When the factory starts, we've accepted the order the way the customer wrote it.",
    ],
  },
  sasheet: {
    title: 'What our boxes are made for', kind: 'rule', lines: [
      'Halden Packaging, from the factory.',
      'Standard box: meets the FDA rules for paper that touches dry food (21 CFR 176.180). Not for food that is damp or leaves grease.',
      'Coated box: also meets the FDA rules for paper that touches damp or fatty food (21 CFR 176.170).',
    ],
  },

  // Thursday
  savoice: {
    title: 'Your voice memo, from the car', kind: 'note', lines: [
      'Thursday, November 5, 9:50 AM. After the visit to Mr. Pryor, Pryor Pies.',
      '"The price is in the system already."',
      '"The Tuesday before Christmas, December 22. Can we come on Monday the 21st instead? He bakes all night on Monday. I said that I would ask."',
      '"The lids on the last delivery were too tight. I have two of them in the car. I said that somebody will phone him about it tomorrow."',
      '"He may sell the bakery in the spring. That would be 30,000 boxes a year."',
      '"And he gave me a pie for the drivers."',
    ],
  },
  sapack: { title: "Packwell's price list", kind: 'form', lines: ['Packwell Direct. Boxes for bakeries and food.', 'Delivery is extra: $95 for each 1,000 boxes.', 'On a yellow note: "Halden delivers for free."'], head: ['How many', 'Price for 1,000'], rows: [['from 5,000', '$1,290'], ['from 10,000', '$1,180'], ['from 20,000', '$1,150']] },
  sazain: {
    title: 'What you found about Zainab Coker', kind: 'note', lines: [
      'Buys the packaging at Thornbury Biscuits. Started there in August.',
      'Before that, seven years at a tea company.',
      'Said in Snack Trade Monthly in October: "One in twelve of our boxes arrives with broken biscuits."',
      'Ran the city half marathon on October 18, in 2 hours and 14 minutes. There is a photo.',
      'Two children. The younger one started school in September.',
      "About us: Halden Packaging, boxes for food companies. In one customer's test with jars, breakage fell from 5% to 4%.",
    ],
  },
  sabianca: { title: 'Email from Bianca Torres', kind: 'email', lines: ['"We met at the food fair. What would 4,500 boxes cost us, delivered? They stand in our cooler, and it is damp in there. We have room for a few more than that, but not for thousands."', 'Bianca Torres, Torres Tortillas, Thursday, November 5'] },

  // Friday
  salist: {
    title: 'Old customers', kind: 'form', lines: ['Everybody who has stopped buying. Printed on Monday, November 2.'], head: ['Company', 'Contact', 'Last order', 'Note'],
    rows: [
      ['Bluebird Bagels', 'Tobias Renner', 'March 2025', 'Moved to a bigger kitchen'],
      ['Kettle & Crumb', 'Anselm Roth', 'January 2025', 'Found us expensive'],
      ['Norvale Foods', 'Ingrid Solheim', 'December 2022', '4,000 boxes a month'],
      ['Old Mill Flour', 'Greta Holm', 'October 2023', 'Closed in 2024'],
      ['Pepper Lane Sauces', 'Rosario Quispe', 'May 2025', 'Wanted smaller boxes. We have them now'],
      ['Sweetwater Jam', 'Precious Ndlovu', 'June 2024', '"No more emails, please." August 2025'],
    ],
  },
  satheirs: { title: 'The order, as it came back', kind: 'form', lines: ['Holt & Hale Foods. 12,000 standard boxes at $1.25. Total $15,000.', 'Delivery: by November 20.', 'Payment: within 60 days.', 'If the delivery is late, the price goes down by 2% for each day.', 'Signed: Graham Holt, Friday, November 6', 'Handwritten: "All good! Please start right away."'] },
  saours: { title: 'Our offer, as you sent it', kind: 'form', lines: ['Halden Packaging, for Holt & Hale Foods. 12,000 standard boxes at $1.25. Total $15,000.', 'Delivery: about November 20.', 'Payment: within 30 days.'] },
  sahamza: { title: 'Email from Hamza Idrissi', kind: 'email', lines: ['"We counted again. 80 broken jars out of 2,000, and it was 100 with the old boxes. So that is a bit better. Your boxes are easy to fold, and my people like them. One delivery was late, but you phoned us before we noticed."', 'Hamza Idrissi, Tidepool Pickles'] },
  sathorn: {
    title: 'What you know about Thornbury Biscuits', kind: 'note', lines: [
      '40,000 boxes a year. They buy from Packwell now.',
      'One box in twelve arrives with broken biscuits.',
      'They like to get new boxes five days after they order. We need about two weeks.',
      'Our price from 30,000 boxes: $1.15 each, with delivery. They may pay less now.',
      'Our test: one customer, 2,000 jars. Breakage fell from 5% to 4%. We have never tested biscuits.',
      'Zainab Coker decides.',
    ],
  },

  // Monday
  sadeals: {
    title: 'Orders that may come', kind: 'form', lines: ['New orders over $8,000. Printed on Friday, November 6.'], head: ['Customer', 'Boxes', 'Amount', 'Where it stands'],
    rows: [
      ['Vandermeer Nuts', '10,000', '$12,500', 'Signed on November 3'],
      ['Holt & Hale Foods', '12,000', '$15,000', 'Signed on November 6'],
      ['Ostara Granola', '8,000', '$10,800', 'Said yes on the phone, nothing signed yet'],
      ['Marrow Bakery', '20,000', '$24,000', '"It sounds good. In principle, why not."'],
      ['Thornbury Biscuits', '40,000', '$46,000', 'First call on Monday, November 9'],
    ],
  },
  sarowena: { title: 'Email from Thornbury Biscuits', kind: 'email', lines: ['"Are your standard boxes FDA approved for food? One sentence is enough, for our files."', 'Rowena Achterberg, Quality, Thornbury Biscuits, Monday, November 9'] },
  saoak: {
    title: 'Hollow Oak Coffee', kind: 'email', lines: ['"Dear Halden team, thank you for eleven good years. We would like to stop after the December delivery. It is nothing personal. No need to call."', 'Yvonne Okeke, Hollow Oak Coffee, Monday, November 9', 'Below: from our own records.'], head: ['2026', 'Boxes', 'Times we phoned them'],
    rows: [['January to March', '6,000', '3'], ['April to June', '6,000', '2'], ['July to September', '4,000', '0'], ['October', '1,000', '0']],
  },
  sapoints: {
    title: 'Your notes for the talk', kind: 'note', lines: [
      'For Thornbury Biscuits, Tuesday, November 10, 10:00 AM',
      'Halden Packaging: since 1988, 64 people, a new machine, photos of the factory',
      'Thornbury: one box in twelve arrives with broken biscuits',
      'Our test, one customer: 100 broken jars out of 2,000 in the old boxes, 80 in ours',
      'We have never tested biscuits. We could send 500 boxes to try',
      '$1.15 each for standard boxes, delivery included',
      'About two weeks from the order to the delivery',
      'Made from recycled paper',
    ],
  },

  // Tuesday
  sacarrow: {
    title: 'Carrow Mill, from start to end', kind: 'form', lines: [], head: ['When', 'What'],
    rows: [
      ['Monday, October 12', 'They ask for a price for 6,000 boxes.'],
      ['Wednesday, October 14', 'They have an offer from somebody else, and ask when ours will come.'],
      ['Wednesday, October 21', 'We send our offer: $1.35 each.'],
      ['Thursday, October 22', 'They ask, "Do you have it in brown?"'],
      ['Tuesday, October 27', 'We answer: yes.'],
      ['Friday, November 6', '"We have chosen somebody else. Price was one of the reasons. Thank you."'],
    ],
  },
  sazmail: { title: 'Email from Zainab Coker', kind: 'email', lines: ['"Thank you for coming this morning. We need 40,000 boxes a year. If you can do $1.05 a box and 60 days to pay, I\'ll sign today."', 'Zainab Coker, Thornbury Biscuits, Tuesday, November 10, 1:45 PM'] },
  sastan: { title: 'Stan Kubiak', kind: 'card', lines: ['Kubiak Pierogi. "Happy with his supplier of 20 years. Just being nice."', 'Vandermeer Nuts: 10,000 boxes, $12,500, signed on November 3. They came to our table because of Stan.'] },
  sadiary: {
    title: 'Your week, in short', kind: 'note', lines: [
      'Wed: six cards from Saturday were still in my coat',
      'Thu: Bianca wanted a price the same day',
      'Fri: the system is full of old names. Website needs a better photo',
      'Mon: nobody had phoned Hollow Oak Coffee since June',
      'Tue: Carrow Mill waited nine days for our offer, and five for one word',
      'Also: practice more, learn the new price list, clean the car',
    ],
  },
};
