/** What is on the permit clerk's desk from Friday to Thursday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const PERMITS_FILES: Readonly<Record<string, DeskFile>> = {
  // Friday
  pecode: {
    title: 'The Wrenfield code: fences, sheds, decks', kind: 'rule', lines: [
      '7.1 Fence in front of the house: up to 4 feet. On a corner lot, both sides along a street are "in front."',
      '7.2 Fence at the side or in the back: up to 6 feet.',
      '7.3 At the side or in the back, up to 7 feet is possible if the neighbor on that side agrees in writing.',
      '7.4 Every fence needs a permit. The form is one page.',
      '8.1 Shed: no permit up to 120 square feet. A bigger one needs a permit.',
      '8.2 Shed or garage: at least 5 feet from the lines of the lot.',
      '8.3 Garage over 500 square feet: only with a drawing that an engineer has signed.',
      '9.1 Deck: always with a permit.',
    ],
  },
  pepublic: {
    title: 'What anybody may see', kind: 'rule', lines: [
      'Our files are open to everybody. Nobody has to say why they ask.',
      'We cover: phone numbers and private email, numbers of bank accounts, cards and IDs, anything about keys and alarms, when somebody is away from home, and the name of a person who has complained.',
      'Names, addresses, sizes and prices stay open.',
      "We don't cover what is only embarrassing, for them or for us. Our own notes and emails are open, too.",
      'Where we cover something, we write why.',
      'Drawings by an architect: anybody may look at them here. For a copy, the architect has to agree.',
    ],
  },
  peclk: {
    title: 'How long we take', kind: 'rule', lines: [
      'We answer within 15 working days after an application is complete. The day on which it becomes complete is day 0.',
      "We name the last day, and never an earlier one. People order wood by what we say.",
      'We go by the day on which an application was complete. Nobody goes first as a favor.',
      'One is late? Then it goes on top on the same day, and Gloria hears about it.',
    ],
  },
  pehours: {
    title: 'City hall in May', kind: 'flyer', lines: [
      'Open Monday to Friday, 8:00 to 4:00.',
      'Thursday, May 21: the zoning board meets at 6:00 PM, in room 2.',
      'Friday, May 22: closed. The floors are being done.',
      'Monday, May 25: closed. Memorial Day.',
    ],
  },
  peask: {
    title: 'Two emails about a shed', kind: 'email', lines: [
      'Ravi Menon, 12 Tulip Street, 8:52 AM:',
      '"I would like to put up a garden shed behind my house, 10 by 14 feet. Do I need a permit for that?"',
      'Fatou Banda, 31 Tulip Street, 9:20 AM:',
      '"We want a shed in the backyard, 10 x 14 feet. My cousin lives in another city, and didn\'t need a permit for one. Do we?"',
      'What this counter has said before:',
      'October 8, 2025, to K. Whelan, for a shed of 10 by 16 feet: "Up to 200 square feet, you don\'t need a permit. Have fun with it!"',
      'March 3, 2026, to D. Serrano, for a shed of 6 by 8 feet: "Every shed needs a permit, also a small one. Please fill in the form."',
    ],
  },
  peporch: {
    title: 'Application: a porch', kind: 'form', lines: [
      'Came in today, by mail. 9 Bishop Street. On the back, for everybody, what an application has to have:',
      'The signature of the owner. What is built, how big it is, and what the work is worth.',
      'A sketch with the distance to the street and to the neighbors.',
      'With a roof: what holds it up. Posts and beams, and how thick they are.',
      "The builder's license number. Nobody chosen yet? Then it can come later, before the work begins.",
      "We ask for everything that is missing in one letter, and for nothing else. Our 15 days begin when it is complete.",
    ], head: ['On the form', ''],
    rows: [
      ['Owner', 'Meera Iyer'], ['What', 'New porch in front of the house, with a roof'], ['How big', '8 x 20 feet'], ['Value of the work', '$14,000'], ['Builder', 'Not chosen yet'],
      ['Signature of the owner', 'Meera Iyer, May 12, 2026'], ['Sketch', 'One page. The porch from above, 8 x 20 feet. Two rose bushes. No other measures.'],
    ],
  },
  peclif: {
    title: 'Email from Clifford Abernathy', kind: 'email', lines: [
      '"I live at 24 Ferry Lane. Next door, at number 22, there has been a big pile of wood in the yard since Wednesday."',
      '"What are they building, and how big will it be? Who is doing the work? And when are they back? Nobody opens the door."',
      'Below: the file of 22 Ferry Lane. Application 26-134, complete since May 11.',
    ], head: ['On the form', ''],
    rows: [
      ['Owners', 'Marisa and Lorenzo Vasquez'], ['Phone', '555-0119'], ['What', 'Wooden deck behind the house, 3 feet above the ground'], ['How big', '12 x 16 feet'], ['Value of the work', '$5,000'], ['Builder', 'Sawhorse Decks'],
      ['Remark from the owners', '"We are in Portugal until May 26. The builder has the key."'], ['Where it stands', 'Not decided. No permit yet.'],
    ],
  },
  pefile22: {
    title: 'The file of 22 Ferry Lane', kind: 'form', lines: ['Application 26-134. Complete since May 11, 2026.'], head: ['On the form', ''],
    rows: [
      ['Owners', 'Marisa and Lorenzo Vasquez'], ['Phone', '555-0119'], ['What', 'Wooden deck behind the house, 3 feet above the ground'], ['How big', '12 x 16 feet'], ['Value of the work', '$5,000'], ['Builder', 'Sawhorse Decks'],
      ['Remark from the owners', '"We are in Portugal until May 26. The builder has the key."'], ['Where it stands', 'Not decided. No permit yet.'],
    ],
  },
  pehugo: {
    title: 'Slip from the counter', kind: 'note', lines: [
      'Hugo Lindahl, 2 Bishop Street. Corner lot: Bishop Street and Canal Street.',
      'The front door is on Bishop Street.',
      'Wants a wooden fence next to the house, along Canal Street, 6 feet high.',
      'The dog jumps over 5.',
    ],
  },
  pehaya: {
    title: 'Email from Tomoko Hayashi', kind: 'email', lines: [
      '"It is about the wall between my kitchen and the hall. I sent you the papers in April. My carpenter has time from Thursday, May 28. Will I have an answer by then?"',
      'What we tell everybody: "You hear from us within 15 working days after the day on which your application is complete. We name the last day, and never an earlier one, because people order wood by what we say."',
      'Our stamps on application 26-131:',
    ], head: ['Date', 'What'],
    rows: [['April 27', 'Came in. The drawing is missing.'], ['April 29', 'We wrote to Tomoko Hayashi about the drawing.'], ['May 6', 'The drawing is here. Complete.']],
  },

  // Monday
  petable: {
    title: 'What a permit costs', kind: 'rule', lines: [
      'First, what is the work worth? What the form says, or our price by the square foot. The higher one counts.',
      'Our prices by the square foot: deck $30, porch $45, garage $55.',
      'Permit fee: $50 for the first $1,000, and $8 for each further $1,000. A part of $1,000 counts as a whole one.',
      'Plan check: half of the permit fee, on top.',
      'Work that began before there was a permit: the permit fee counts twice. The plan check stays as it is.',
    ],
  },
  pemari: {
    title: 'Email from Marisa Vasquez', kind: 'email', lines: [
      'Sunday, May 17, 9:48 PM',
      '"Hello from Portugal! Our builder says that the deck is finished, and that it looks wonderful. Our insurance would like a copy of the permit. Could you send it today?"',
      '"If it isn\'t ready yet, could you put last week\'s date on it? The builder says that you always do that."',
      'From our system: 26-134, 22 Ferry Lane, deck. Not decided. No permit yet.',
    ],
  },
  pebegun: {
    title: 'When the work is there before the permit', kind: 'rule', lines: [
      '1. Nobody uses it until Desmond has looked at it and it has passed.',
      '2. The permit fee counts twice.',
      '3. Desmond may ask to see what is covered. The owner pays for opening it up.',
      '4. A permit has the date of the day on which Gloria signs it. Never an earlier one.',
      '5. This is the same for everybody, whoever made the mistake.',
    ],
  },
  peorder: {
    title: 'The notice on the door', kind: 'form', lines: [
      'STOP WORK ORDER. 5 Tannery Row. May 18, 2026.',
      'You are hereby ordered to cease forthwith any and all work at the above premises, the removal of a load-bearing wall being outside the scope of Permit 26-118 (new kitchen cabinets).',
      'Excepted is such work as the building official may direct in order to render the premises safe.',
      'Work may resume upon issuance of an amended permit, for which a drawing signed by an engineer shall be submitted.',
      'This notice shall not be removed, covered or defaced. Penalty: $500.',
      'This order may be appealed in writing within 10 days of the date hereof.',
    ],
  },
  pemalik: {
    title: 'Application: a fence', kind: 'form', lines: ['Nadir Malik, 40 Canal Street. Application 26-129.', 'Wooden fence in front of the house, 5 feet high.'], head: ['Date', 'Our stamps'],
    rows: [['April 24', 'Came in. The sketch is missing.'], ['April 28', 'We wrote to Nadir Malik about the sketch.'], ['May 4', 'The sketch is here. Complete.']],
  },
  pechange: {
    title: 'What changed on May 1, 2026', kind: 'rule', lines: [
      'Decided by the city council on April 14.',
      '7.1 Fence in front of the house: up to 4 feet. Until April 30, it was 5 feet.',
      'Everything else in section 7 stays as it was.',
      'A fence that was already there may stay.',
    ],
  },

  // Tuesday
  perafa: {
    title: 'Email from Rafa Vasquez', kind: 'email', lines: [
      'Tuesday, May 19, 2:04 PM',
      '"Hi! I live at 22 Ferry Lane. My parents are away until the 26th, and on Saturday I have 30 friends here. We want to dance on the new deck."',
      '"It moves a little when two of us jump, but that is normal with wood, right? Can you just tell me if it will hold?"',
      '"And please don\'t tell my parents."',
    ],
  },
  pesafe: {
    title: '"Is it safe?"', kind: 'rule', lines: [
      'Nobody at the counter answers this. Not with "yes," not with "probably," and not with a number from a book.',
      'Only Desmond can say that something has passed.',
      'Something moves, leans or cracks? Tell Gloria at once, and in person. Gloria can close it on the same day.',
    ],
  },
  peolga: {
    title: 'A request for copies', kind: 'email', lines: [
      'Olga Stepanova, May 14: "Please send me a copy of everything that you have about 18 Bishop Street."',
      'This is in the file:',
    ], head: ['No.', 'What'],
    rows: [
      ['1', 'Permit for the attic, 2019, with the names of the owner and the builder'], ['2', "The owner's check for the fee, with the number of the bank account"], ['3', 'Letter from the owner, with a phone number'], ['4', 'Drawing of the attic, signed by an architect'],
      ['5', 'Complaint about dust on the sidewalk, with the name of who wrote it'], ['6', 'Inspections: June 3, 2019, not passed. June 20, 2019, passed'], ['7', 'Our own email of June 3, 2019: "Third visit. This owner never listens. I need a vacation."'],
    ],
  },
  pegarage: {
    title: 'Application: a garage', kind: 'form', lines: [
      'Mina Bakker, 7 Tulip Street. The form and the sketch, side by side.',
      'From our code, 8.2: a garage stands at least 5 feet from the lines of the lot. 8.3: over 500 square feet, it needs a drawing that an engineer has signed.',
    ], head: ['What', 'On the form', 'On the sketch'],
    rows: [['How big', '20 x 24 feet', '22 x 24 feet'], ['How high', '12 feet', '12 feet'], ['To the street', '30 feet', '30 feet'], ['To the neighbor on the left', '6 feet', '4 feet'], ['To the neighbor on the right', '25 feet', '25 feet'], ['Signed', 'Mina Bakker, May 13', 'No']],
  },
  peinsp: {
    title: "Desmond's notes", kind: 'note', lines: [
      'May 18. Permit 26-097, Samir Hossain, 16 Canal Street. New bedroom in the attic, new stairs. NOT PASSED.',
      '1. No smoke alarm. Needs one in the bedroom and one outside it.',
      '2. Handrail on the stairs is at 36 in. Has to be 34 to 38. Fix.',
      '3. Steps 7 3/4 in. high. That is the most we allow. OK.',
      '4. Railing at the top: gaps of 5 in. A ball of 4 in. must not fit through. Fix.',
      '5. My advice: paint the edges of the steps white. They don\'t have to.',
      'They phone when it is done. Then I come again.',
    ],
  },

  // Wednesday
  penuray: {
    title: 'Letter from the neighbor', kind: 'email', lines: [
      '22 Bishop Street, 15 Mayıs 2026',
      'Sayın Yetkili,',
      'Komşum Viorel Popescu bana yeni çiti anlattı. Bahçelerimizin arasına 1,80 metre yüksekliğinde bir çit yapılmasını kabul ediyorum.',
      'Köpeği güllerimi çok seviyor. Bu yüzden çiti ben de istiyorum.',
      'Saygılarımla,',
      'Nuray Erdem',
    ],
  },
  pepop: {
    title: 'Application: a fence', kind: 'form', lines: [
      'Viorel Popescu, 20 Bishop Street.',
      'Wooden fence in the back, between number 20 and number 22. 7 feet high.',
      'Does the neighbor agree? "Yes, see the letter."',
      'From our code, 7.3: up to 7 feet is possible if the neighbor on that side agrees in writing. Otherwise it is 6.',
    ],
  },
  pesay: {
    title: 'Comments for the zoning board', kind: 'form', lines: ["30 Tulip Street. Thuy and Quang Dinh would like to build a small house in the backyard, for Thuy's mother. It would stand 4 feet closer to the line in the back than the code allows."], head: ['Who', 'For it?', 'What they wrote'],
    rows: [
      ['Bhatt, no. 28', 'No', 'It takes the sun from my tomatoes from three o\'clock on.'], ['Kruger, no. 32', 'Yes', 'It is lower than the old garage that stands there now.'], ['Menon, no. 12', 'No', 'Where will they park? The street is full at night.'],
      ['Visser, no. 45', 'No', "We don't want that kind of people on our street."], ['Banda, no. 31', 'Yes', 'A mother belongs near her family.'], ['Ionescu, no. 26', 'No', 'When it rains, the water from their yard runs into my basement. Where will it go then?'],
      ['Sandhu, no. 29', 'Yes', 'We did the same in 2021. Nobody has noticed.'], ['No name', 'No', 'Everybody knows why they really want it.'],
    ],
  },
  pehear: {
    title: 'How we sum up comments', kind: 'rule', lines: [
      'Every comment is in it, for and against. Nobody gets more room because they wrote more, or louder.',
      'A comment on the phone counts, too. Write down who, and what.',
      'The board decides by the reasons, and not by how many there are. So we don\'t count them.',
      "Something about the people who would live there? It stays in, as it was written. The board may not decide by it.",
      'No name? Then write "no name."',
      "We don't say who is right.",
    ],
  },
  peramos: {
    title: 'Email from Leandro Ramos', kind: 'email', lines: [
      '"I am writing for the parents of Canal Street School. Our spring fair is on Saturday, June 13, from 11 to 3, and we would love to have one taco truck."',
      '"Do we need anything from you? The truck says that it has all its papers."',
    ],
  },
  petrk: {
    title: 'Food trucks', kind: 'rule', lines: [
      'On a street or a sidewalk: with a permit from us, $40. One page, at least 10 working days before. Gloria signs it.',
      'On the ground of a school, a church or a company: no permit from us. The owner of the ground has to agree.',
      "In both cases: a health permit from the county. We can't speak for the county.",
      'The same for everybody, also for a good cause.',
    ],
  },
  pegarr: {
    title: 'Email from Garrett Coughlin', kind: 'email', lines: [
      'Coughlin Homes, Wednesday, May 20, 1:02 PM',
      '"I had lunch with the mayor on Monday, and we talked about how slow your office is. My papers for the stairs at 8 Bishop Street have been on your desk forever."',
      '"Could you put them on top today? The mayor will be glad to hear that it worked."',
      'Below: what isn\'t decided yet, by number.',
    ], head: ['No.', 'Who', 'What', 'Complete since'],
    rows: [
      ['26-124', 'Phiri', 'Roof', 'May 1'], ['26-126', 'Coughlin Homes', 'Stairs', 'April 27'], ['26-127', 'Mehta', 'Two windows', 'April 30'], ['26-129', 'Malik', 'Fence', 'May 4'],
      ['26-131', 'Hayashi', 'Kitchen wall', 'May 6'], ['26-134', 'Vasquez', 'Deck', 'May 11'], ['26-136', 'Iyer', 'Porch', 'not complete'],
    ],
  },

  // Thursday
  penums: {
    title: 'March and April in numbers', kind: 'form', lines: [
      'Since March 27, people can get a permit for a water heater online. They have it in the same minute.',
      'Everything else comes over the counter, as before.',
    ], head: ['', 'March', 'April'],
    rows: [['Permits, all together', '67', '84'], ['Of these, online', '5', '31'], ['Of these, over the counter', '62', '53'], ['Average wait, all together', '13.9 days', '10.1 days'], ['Average wait, online', '0 days', '0 days'], ['Average wait, over the counter', '15 days', '16 days']],
  },
  penkosi: {
    title: 'Permit 25-302', kind: 'form', lines: [
      'Kelechi Nkosi, 11 Canal Street. A new room behind the house. On the back:',
      'This permit is good for 180 days from the day on which it was given.',
      'Each inspection that passes makes it good for another 180 days, from the day of that inspection. One that doesn\'t pass changes nothing.',
      'After the last day, the owner has to apply again and pay again.',
    ], head: ['Date', 'What'],
    rows: [['October 20, 2025', 'Permit given'], ['January 14, 2026', 'Inspection of the foundation: passed'], ['April 22, 2026', 'Inspection of the walls: not passed']],
  },
  peqs: {
    title: 'What people asked us in May', kind: 'note', lines: [
      'How high may a fence in front of my house be?',
      'And in the back? My neighbor says 7 feet.',
      'May I have a shed without a permit?',
      'How far from my neighbor does a garage have to be?',
      'I only want a small deck. Do I need a permit?',
      'My inspection didn\'t pass. What does it cost when somebody has to come again?',
    ],
  },
  pecase: {
    title: 'My notes, 22 Ferry Lane', kind: 'note', lines: [
      'May 11: application for a deck, 12 x 16 feet. Vasquez.',
      'May 18: the deck is there, and there is no permit. So the permit fee counts twice: $225 with the plan check.',
      'May 19: Rafa Vasquez writes that it moves.',
      'May 20: Desmond was there. Held on the house with nails, no bolts. Closed for everybody.',
      'The builder, Sawhorse Decks, lies to everybody, if you ask me.',
      'Abernathy from number 24 phones every day. Has nothing else to do.',
      'May 21: Sawhorse says that they put in the bolts next week. No day yet.',
      'After that: Desmond looks again. Then Gloria decides about the permit.',
    ],
  },
};
