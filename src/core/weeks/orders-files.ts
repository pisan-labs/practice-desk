/** What is on the order clerk's desk from Friday to Wednesday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const ORDERS_FILES: Readonly<Record<string, DeskFile>> = {
  // On the shelf
  orterms: { title: 'What we agreed with Aldous Cleaners', kind: 'rule', lines: ['Damage that you find later: tell us within 5 working days of the delivery.', 'Send photos of the bottles, the boxes and the label on the pallet.', 'Keep everything until we have answered.', 'We pay for what is broken.'] },
  orold: {
    title: 'Tolman Paper: the old price list', kind: 'form', lines: ['Until Monday, November 9, 2026. What we pay for a case.'], head: ['Item', 'In a case', 'Price'],
    rows: [['Paper towels', '12 rolls', '$18.00'], ['Table paper', '12 rolls', '$42.00'], ['Folded hand towels', '4,000', '$26.00'], ['Paper cups', '1,000', '$30.00'], ['Napkins', '3,000', '$24.00']],
  },
  orship: {
    title: 'Hand soap refills that went out', kind: 'form', lines: ['Item 02231. Printed on Monday, November 2.'], head: ['Date', 'Customer', 'Bottles', 'Lot'],
    rows: [['Sep 21', 'Pine Street Library', '12', '26240'], ['Sep 28', 'Larch Hill Clinic', '6', '26243'], ['Oct 1', 'Corner Gym', '8', '26246'], ['Oct 6', 'Hillside Home', '5', '26240'], ['Oct 14', "Dr. Fenn's office", '4', '26251'], ['Oct 20', 'Maple Street School', '20', '26274'], ['Oct 27', "St. Anne's Church", '3', '26245']],
  },
  orsys: { title: 'What the system says', kind: 'form', lines: ['Printed on Tuesday at 6:30 AM.'], head: ['Item', 'The system counts in', 'In the system'], rows: [['Table paper', 'cases', '14'], ['Sponges', 'pieces', '60'], ['Dustpans', 'pieces', '12'], ['Spray bottles', 'pieces', '41'], ['Vinyl gloves, small', 'boxes', '22'], ['Hand lotion', 'bottles', '30'], ['Brooms', 'pieces', '15']] },
  orsheet: { title: 'Product sheet for customers, October 2026', kind: 'form', lines: [], head: ['Item', 'Name', 'Packed'], rows: [['00417', 'Nitrile gloves, blue, medium', '100 gloves in a box, 10 boxes in a case'], ['01180', 'Table paper', '12 rolls in a case'], ['03066', 'Paper towels', '12 rolls in a case']] },
  orword: { title: 'Words on our website', kind: 'rule', lines: ['Two or three sentences. For anything about health, use the words of the maker.', 'Never "latex-free." The FDA asks makers not to use it, because no test can show it. Write "not made with natural rubber latex."', 'No "safe for" and no "best."'] },

  // Friday
  ordam: { title: 'Note from Emre', kind: 'note', lines: ['Lemon floor cleaner, item 02960, from Aldous Cleaners. Came Monday, November 2.', '12 cases, 4 bottles in each. We paid $46.00 a case.', 'Opened them today. 2 cases are wet at the bottom, 5 bottles are cracked.', 'You couldn\'t see it from the outside, so I had signed "OK" for the driver.'] },
  orwant: { title: "Dominic's winter list for Brandvold", kind: 'form', lines: ['"On December 1, I want at least this many on the shelf."', 'Brandvold sells full cases only, and takes nothing back.'], head: ['Item', 'On hand', 'Wanted', 'In a case'], rows: [['Tissues, boxes', '96', '600', '36'], ['Hand lotion, bottles', '30', '150', '24'], ['Ice melt, bags', '15', '100', '10'], ['Wet floor signs', '4', '10', '6']] },
  ornew: {
    title: 'Tolman Paper: the new price list', kind: 'form', lines: ['"Good news: two of our prices go down!"', 'From Tuesday, November 10, 2026. What you pay for a case.'], head: ['Item', 'In a case', 'Price'],
    rows: [['Paper towels', '8 rolls', '$14.00'], ['Table paper', '12 rolls', '$42.00'], ['Folded hand towels', '3,200', '$24.00'], ['Paper cups', '1,000', '$31.50'], ['Napkins', '3,000', '$25.20']],
  },
  orimp: {
    title: 'Orders from the website', kind: 'form', lines: ['3 orders loaded. 1 order stopped.', 'LINE 4: UNIT "BX" NOT VALID FOR ITEM 00417. VALID: CS.'], head: ['Line', 'Customer', 'Item', 'We sell it by', 'Quantity', 'Unit'],
    rows: [['1', 'Pine Street Library', '03066 Paper towels', 'case of 12 rolls', '2', 'CS'], ['2', 'Quarry Road Clinic', '01903 Trash bags, 13 gallon', 'case of 200', '4', 'CS'], ['3', 'Larch Hill Clinic', '00852 Spray bottle', 'each', '6', 'EA'], ['4', 'Bayview School', '00417 Nitrile gloves, blue, medium', 'case of 10 boxes', '30', 'BX']],
  },

  // Monday
  orrec: { title: 'Recall from Wexcombe Soap', kind: 'email', lines: ['Monday, November 9, 2026', 'Hand soap refill, 1 liter. Some bottles may have bacteria in them. Please stop using them, and tell your customers today.', 'It is about everything that we made from August 31 to September 4, 2026.', 'The lot number on the bottle is the year and the day of the year. 26001 is January 1, 2026.'] },
  orcust: {
    title: 'From the customer list', kind: 'form', lines: [], head: ['Number', 'Name', 'Address', 'Phone', 'Last order'],
    rows: [['1041', 'Maple Street School', '210 Maple Street', '555-0121', 'Nov 5'], ['1188', 'Maple St. School', '210 Maple St.', '555-0121', 'Nov 9'], ['1302', 'MAPLE STREET SCHOL', '210 Maple Street', '555-0121', 'Mar 12'], ['1077', "St. Anne's Church", '8 Bell Lane', '555-0134', 'Nov 5'], ['1215', "St. Anne's School", '8 Bell Lane', '555-0135', 'Oct 19'], ['1063', 'Hillside Home', '4 Birch Road', '555-0143', 'Nov 5'], ['1240', 'Hillside Home', '14 Birch Road', '555-0143', 'Oct 30']],
  },
  orret: {
    title: 'What came back in October', kind: 'form', lines: ['In October, Emre picked 410 orders, and Wendell picked 130.', 'The two kinds of trash bags are next to each other on shelf 9.'], head: ['Date', 'Ordered', 'Why it came back', 'Picked by'],
    rows: [['Oct 2', 'Trash bags, 55 gallon', 'Got 13 gallon', 'Emre'], ['Oct 6', 'Spray bottles', 'Cracked', 'Wendell'], ['Oct 8', 'Trash bags, 13 gallon', 'Got 55 gallon', 'Emre'], ['Oct 9', 'Nitrile gloves, medium', 'Ordered too many', 'Emre'], ['Oct 14', 'Trash bags, 55 gallon', 'Got 13 gallon', 'Wendell'], ['Oct 15', 'Paper cups', 'Ordered too many', 'Emre'], ['Oct 16', 'Trash bags, 55 gallon', 'Got 13 gallon', 'Emre'], ['Oct 20', 'Hand soap refills', 'Leaked', 'Wendell'], ['Oct 22', 'Trash bags, 13 gallon', 'Got 55 gallon', 'Emre'], ['Oct 23', 'Trash bags, 55 gallon', 'Got 13 gallon', 'Wendell'], ['Oct 27', 'Mop heads', 'Changed their mind', 'Emre'], ['Oct 29', 'Trash bags, 55 gallon', 'Got 13 gallon', 'Emre']],
  },
  orstop: {
    title: "Tomorrow's six stops", kind: 'form', lines: ['The truck leaves on Tuesday at 7:00 AM. Today at 4:00, it is loaded from the back door.', 'The minutes are from a map for cars.'], head: ['Stop', 'Somebody is there', 'Minutes from here'],
    rows: [['Riverside Day Care', 'from 7:00', '10'], ['Larch Hill Clinic', '7:30 to 11:30', '25'], ['Maple Street School', '8:30 to 3:00', '12'], ['Corner Gym', 'from 9:00', '18'], ["St. Anne's Church", '10:00 to 12:00', '15'], ['Hillside Home', 'always', '30']],
  },

  // Tuesday
  orray: { title: "Emre's count", kind: 'form', lines: ['Counted on Monday evening, by hand. A scanner has read the sheet.', '"?" is where the scanner couldn\'t read something.'], head: ['Item', 'What the scanner read'], rows: [['Table paper', '14 cs'], ['Sponges', '6O'], ['Dustpans', 'l2'], ['Spray bottles', '3 doz + 5'], ['Vinyl gloves, small', '2?'], ['Hand lotion', '1 cs + 6'], ['Brooms', '?5']] },
  ornov: {
    title: 'The stock sheet', kind: 'form', lines: ['What is on the shelves, in dollars. Counted on October 1 and on November 2, 2026.', 'C10 is =SUM(C2:C8). D10 is =SUM(D2:D8).'], head: ['Row', 'B: Shelf', 'C: October', 'D: November'],
    rows: [['2', 'Gloves', '17,100', '18,400'], ['3', 'Soap', '6,800', '6,250'], ['4', 'Paper', '13,500', '12,900'], ['5', 'Trash bags', '4,050', '4,300'], ['6', 'Cleaners', '4,900', '5,150'], ['7', 'Mops and brushes', '2,650', '2,700'], ['8', 'Cups', '2,100', '1,900'], ['9', 'Masks', '3,000', '3,400'], ['10', 'Total', '51,100', '51,600']],
  },
  orfenn: { title: "Email from Dr. Fenn's office", kind: 'email', lines: ['"Where are our two paper holders? We ordered them on October 20. Thank you!"', 'Tuesday, November 10, 2026'] },
  orirl: { title: 'From the maker of the holders, in Ireland', kind: 'card', lines: ['2 wall holders for table paper, steel', 'Ordered: 20/10/2026', 'Leaves our factory: 09/11/2026', 'Reaches you: 11/12/2026'] },
  orlarch: { title: 'Email from Larch Hill Clinic', kind: 'email', lines: ['"Hello! For Thursday, please:', '96 rolls of paper towels', '1,500 pairs of nitrile gloves, blue, medium', '48 rolls of table paper"'] },

  // Wednesday
  orglove: { title: 'From the maker: nitrile gloves, small', kind: 'card', lines: ['Merriden Gloves. Blue. 100 in a box.', 'Powder-free. Not made with natural rubber latex.', 'Rough fingertips, for a better grip when wet.', 'For exams. Not for surgery.'] },
  orpal: { title: 'Pallet for Bayview School', kind: 'form', lines: ['Order 5520. On the truck today, Wednesday, November 11, at 4:00. At the school on Thursday.', 'Emre: "Packed. 4 layers, 9 cases in each layer."'], head: ['Item', 'Cases'], rows: [['Paper towels', '16'], ['Trash bags, 13 gallon', '12'], ['Paper cups', '6'], ['Napkins', '4'], ['Total', '38']] },
  orshut: { title: 'Three suppliers, and when they are closed', kind: 'form', lines: ['We need it all here by Tuesday, December 1, 2026.', 'Count working days, Monday to Friday, from the day after the order. A day when the supplier is closed doesn\'t count.'], head: ['Supplier', 'Arrives on', 'Closed'], rows: [['Tolman Paper', 'the 5th working day', 'Nov 11, 26 and 27'], ['Wexcombe Soap', 'the 10th working day', 'Nov 26'], ['Merriden Gloves, in Canada', 'the 3rd working day', 'Nov 11']] },
  ornotes: {
    title: 'Your notes, from August', kind: 'note', lines: [
      'orders come by email. type in customer number, item number, how many',
      'the system counts in what the product list says under "sold by." NOT what the customer writes',
      'item numbers: exactly as on the product list, with the zeros in front',
      "don't understand something? phone the customer, don't guess",
      'last orders in by 3:30, truck is loaded at 4:00',
      'things that come back: on the cart next to the door',
      'corner gym pays late. show dominic their orders before you type them in',
      'questions: Dominic',
    ],
  },
};
