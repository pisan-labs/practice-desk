/** What is on the school secretary's desk from Thursday to Wednesday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const SCHOOL_FILES: Readonly<Record<string, DeskFile>> = {
  // Thursday
  scnote: {
    title: 'Note from home', kind: 'note', lines: [
      '"Leif\'s uncle picks Leif up today at 3:00. So please not the bus! If you have a question: 555-0143."',
      'It was in Leif\'s lunch box. There is no name under it.',
    ],
  },
  sccard: {
    title: 'Our card for Leif Nyberg', kind: 'card', lines: [
      'Grade 1, room 1. Goes home with bus 5.',
      'Parent: Maren Nyberg, 555-0117.',
      'May also pick Leif up: Soren Vestby, uncle. Hedda Nyberg, grandparent.',
      'On the back of every card:',
      'Who picks up a child has to be on this card, and shows an ID.',
      'A change for today comes from a parent. It is signed, or we have heard it on the phone.',
      'Not sure who wrote something? Phone the number on this card.',
    ],
  },
  scafter: {
    title: 'Not in class after lunch', kind: 'form', lines: ['Thursday, September 10, 1:15 PM. Sent in by the teachers.'], head: ['Child', 'Room', 'This morning', 'Word from home'],
    rows: [
      ['Dilan Kozak', '2', 'away', 'none, we left a message at 9:40'],
      ['Kaito Hirano', '3', 'away', 'phoned, has a fever'],
      ['Liv Ekstrom', '4', 'here', ''],
      ['Bastien Lachance', '6', 'here', ''],
      ['Silvan Gorski', '8', 'away', 'none, we left a message at 9:45'],
      ['Zuri Mbaye', '11', 'here', ''],
      ['Wren Pettibone', '14', 'away', 'phoned, back on Monday'],
    ],
  },
  scbook: {
    title: 'The sign-out book', kind: 'form', lines: [
      'Every child who leaves before 3:00 is in this book, with the person who came.',
      'Was a child here in the morning, and is now not in class and not in this book? Then the child should be in the building. Look there first, right away.',
      'Thursday, September 10:',
    ], head: ['Time', 'Child', 'With'],
    rows: [['11:50', 'Bastien Lachance', 'parent, to the eye doctor'], ['12:25', 'Liv Ekstrom', 'grandparent, stomachache']],
  },
  scletter: {
    title: 'Letter to all families', kind: 'email', lines: [
      'Dear families,',
      'What a good start we have had! The garden has its first pumpkins, and 41 of you came to the picnic. Thank you for the many salads.',
      'The north gate stays closed until the new path is dry. Please use the front door.',
      'Our teachers meet to plan the year. So school ends at 1:00 PM on Wednesday, September 17. The buses leave at 1:10. Lunch is early on that day, and there is no after-school club.',
      'If nobody can be at home at that time, please tell the office by Monday at noon. Children can stay in our library until 3:00.',
      'Warmly, Bernadette',
    ],
  },
  sccal: {
    title: 'School calendar', kind: 'rule', lines: ['Monday, September 7: Labor Day, no school.', 'Tuesday, September 15: room 14 is at the farm all day.', 'Wednesday, September 16: school ends at 1:00 PM.', 'Friday, September 25: picture day.'],
  },
  scfall: {
    title: "Food, from this fall's cards", kind: 'form', lines: ['What families wrote on the cards in August. Three cards haven\'t come back yet: Yael Barrientos (room 2), Jasper Lathrop (room 8) and Nell Quigley (room 12).'], head: ['Child', 'Room', "Can't have"],
    rows: [['Odin Merriweather', '3', 'nuts'], ['Remy Yates', '4', 'milk'], ['Kavya Sethi', '5', 'eggs'], ['Dario Umland', '10', 'fish'], ['Elif Rasheed', '12', 'sesame']],
  },
  scold: {
    title: 'The list in the kitchen now', kind: 'form', lines: ['School year 2025-26.'], head: ['Child', 'Room', "Can't have"],
    rows: [['Odin Merriweather', '1', 'nuts'], ['Remy Yates', '2', 'milk, soy'], ['Kavya Sethi', '3', 'eggs'], ['Nell Quigley', '9', 'eggs'], ['Dario Umland', '6', 'fish'], ['Ilya Zepeda', '12', 'wheat. Moved away in June']],
  },
  scfather: {
    title: 'Email from Anton Belov', kind: 'email', lines: [
      'From: anton.belov@mail.example',
      '"Hello, I am Sasha\'s father. I live in another town now. Could you please send me Sasha\'s report from June? I would like to know how math is going."',
      'Our folder on Sasha:',
      'Parents: Nika Zeller, and Anton Belov (anton.belov@mail.example).',
      'Court paper of March 4, 2026: Sasha lives with Nika Zeller. Anton Belov has Sasha every second weekend, and doesn\'t pick Sasha up at school. The paper says nothing else about school.',
    ],
  },
  scboth: {
    title: 'What parents may see', kind: 'rule', lines: [
      'Both parents may see what we keep about their child, and have a copy. That is also true when they live apart.',
      'A court paper can take this away from a parent. Then it has to say so.',
      'One parent can\'t decide this for the other one.',
    ],
  },

  // Friday
  scslip: {
    title: 'Your note from the phone', kind: 'note', lines: [
      'Friday, 2:10 PM. Cleo Jaramillo, room 6. The father phoned. I phoned back, with the number on our card: it is right.',
      'Today bus 2, to the grandparents. Not bus 7.',
      'Room 6 on Fridays: 2:00 garden, with Viktor. At 3:05, they go from the garden to the buses.',
      'Viktor reads messages on the computer in room 6.',
    ],
  },
  scfarm: {
    title: 'Room 14, money for the farm', kind: 'form', lines: [
      'Tuesday, September 15. $8 for each child. 21 children.',
      '15 names have a check mark. In the envelope: $112, counted twice.',
      'Gideon writes: "Could you put the missing names on the board at our door? Then everybody pays by Monday."',
      'The office copy. Only the names with a remark, or without a check mark:',
    ], head: ['Child', 'On the list'],
    rows: [['Rowan Yoder', 'check mark, "brings it on Monday"'], ['Uma Wadsworth', ''], ['Jalen Pak', 'N'], ['Idan Vang', ''], ['Freya Iwu', 'N'], ['Nico Tolentino', ''], ['Quentin Ibekwe', 'N']],
  },
  scsigns: {
    title: 'Money from families', kind: 'rule', lines: [
      'N means: this family pays nothing. They have talked with the office, and it stays in the office. Teachers hear only, "It is settled."',
      'Who still has to pay gets a note in a closed envelope. We don\'t show names to others.',
      'No child misses a trip because of money.',
    ],
  },
  scstart: {
    title: 'New child: Delmi Calmo', kind: 'form', lines: [
      'Form of 2018: "A child can start when all five papers are here."',
      'Delmi Calmo, 8 years old, grade 3. Parent: Floridalma Calmo.',
      'Where do you live? "With my aunt. We had to leave our apartment in August, and we have no other place."',
    ], head: ['Paper', 'Here?'],
    rows: [['Birth certificate', 'no, lost in the move'], ['Something with the address on it', 'no'], ['List of shots', 'no, at the old clinic'], ['Social Security number', 'empty'], ['Report from the last school', 'no']],
  },
  scenroll: {
    title: 'New children, 2026', kind: 'rule', lines: [
      'A family that has lost its home, and stays with others because of that: the child starts on the next school day. Papers, shots and an address can come later.',
      'We ask the last school for the papers ourselves. Callum helps with the shots.',
      'We don\'t need a Social Security number. We don\'t ask about passports or visas.',
      'Every child of this town may go to school here.',
    ],
  },
  scbite: {
    title: 'Email from Ngaio Tanabe', kind: 'email', lines: [
      'To: the office. Copy to: 21 families of room 3.',
      '"Kiri came home with teeth marks on the arm, and says that it was \'the kid who bites.\' Nobody has told me anything. Who is this child, and what are you doing about it? We all want to know."',
    ],
  },
  scsand: {
    title: "Callum's note, Thursday", kind: 'note', lines: [
      '11:20 AM, sandbox. Kiri Tanabe, room 3. Bitten on the left arm, the skin isn\'t broken. Washed it, ice, a sticker with a whale.',
      'Back in class at 11:40. Phoned home at 11:45, nobody there. I should have tried again.',
      'The other child: Emmett Obiang, room 3. Talks with our counselor every Friday from now on. Another adult is at the sandbox from today.',
      'Printed below: "Parents hear about their own child, and not about another one."',
    ],
  },

  // Monday
  sclist9: {
    title: 'Late list, Abe Sutter', kind: 'form', lines: ['Grade 5, room 8. School starts at 8:10. The first day was Monday, August 24.', 'After the ninth time, the letter goes home: "Your family has to come to a meeting."'], head: ['Day', 'Came in at'],
    rows: [['Monday, August 24', '8:16'], ['Wednesday, August 26', '8:17'], ['Friday, August 28', '8:16'], ['Monday, August 31', '8:16'], ['Wednesday, September 2', '8:15'], ['Friday, September 4', '8:17'], ['Wednesday, September 9', '8:16'], ['Friday, September 11', '8:16'], ['Monday, September 14', '8:17, with a very small pink backpack']],
  },
  scpics: {
    title: 'Three photos from the garden', kind: 'form', lines: ['Taken this morning. One of them goes into the newsletter, on our web page.', 'Bernadette writes: "Number 2, please! Look at those faces."'], head: ['No.', 'What you see', 'Who it is'],
    rows: [['1', 'Three children carry a pumpkin', 'Odin Merriweather, Liv Ekstrom, Sunil Sethi'], ['2', 'Two children laugh, one has a watering can', 'Kaito Hirano, Delmi Calmo'], ['3', 'Two children from behind, in big boots', 'Bastien Lachance, Zuri Mbaye']],
  },
  scyes: {
    title: 'Photos: what families have said', kind: 'form', lines: ['From the forms of August. No answer yet? Then no photo.', 'The names A to S:'], head: ['Child', 'Answer'],
    rows: [['Ekstrom, Liv', 'yes on paper, no on the web'], ['Gorski, Silvan', 'no'], ['Hirano, Kaito', 'yes'], ['Lachance, Bastien', 'yes'], ['Mbaye, Zuri', 'yes'], ['Merriweather, Odin', 'yes'], ['Nyberg, Leif', 'no'], ['Sethi, Sunil', 'yes']],
  },
  scroom9: {
    title: "Orla's notes on room 9", kind: 'note', lines: [
      'Gym at 10:00. Garden at 1:15.',
      'Mika: a bee sting is dangerous. The red bag with the pen goes where Mika goes, also to the garden.',
      'Lumi: the parents have just separated. Cries when it gets loud. Sits best next to Runa.',
      'Yuval: needs the inhaler before gym. Callum has it.',
      'Boaz: gets lunch for free. Don\'t send Boaz to the office for lunch money.',
      'Inti: can\'t read the board from the back. New glasses are on the way.',
      'Delmi: new since Monday. Speaks Mam, and a little Spanish. They lost their apartment, and live with an aunt. Very good with numbers.',
      'Runa: talks. Always.',
    ],
  },
  scdelmi: {
    title: "The message, and Delmi's card", kind: 'card', lines: [
      'The text that all families got on Thursday: "On Wednesday, September 16, school ends at 1:00 PM."',
      'Delmi Calmo, room 9. New since this morning.',
      'Goes home: Floridalma Calmo picks Delmi up at 3:00, on foot. Phone 555-0162.',
      'At home they speak Mam, and a little Spanish. "We don\'t read much," the aunt has said for them.',
      'A cousin is in room 12, grade 5: Mam, Spanish and English.',
    ],
  },
  scline: {
    title: 'Families and their languages', kind: 'rule', lines: [
      'Every family hears what the others hear, in a language that they understand.',
      'The interpreters on the phone: 555-0190, weekdays until 3:30. Spanish, Mam, Vietnamese and many more.',
      'Children don\'t interpret for the school. Not for their own family, either.',
      'A translation by a computer goes out only after somebody who knows the language has read it.',
    ],
  },

  // Tuesday
  sccaller: {
    title: 'On the phone, right now', kind: 'note', lines: [
      '"This is Hobbs, from Coastline Insurance. It is about Bo Crowe\'s fall from the climbing wall on September 3. The family has sent us the doctor\'s bill."',
      '"I only need three things. Is the day right? What happened? And do you still have the same address for them?"',
      '"No hurry, I can wait."',
    ],
  },
  scphone: {
    title: 'Who is on the phone?', kind: 'rule', lines: [
      'We can\'t see who it is. So we don\'t even say if a child goes to this school.',
      'Somebody else wants to know something from a folder? First we need a paper from a parent: what, for whom and why, with the date and a signature.',
      'Be friendly. Say what they can do next.',
    ],
  },
  sccount: {
    title: 'Fire drill, Tuesday, 1:40 PM', kind: 'form', lines: ['"On the list" is the list that was printed on Friday.'], head: ['Room', 'On the list', 'Away today', 'Should be outside', 'Counted outside'],
    rows: [
      ['1', '24', '2', '22', '22'], ['2', '25', '1', '24', '24'], ['3', '22', '0', '22', '22'], ['4', '26', '2', '24', '24'], ['5', '25', '1', '24', '24'], ['6', '25', '1', '24', '24'],
      ['8', '26', '2', '24', '24'], ['9', '23', '1', '22', '23'], ['10', '24', '1', '23', '23'], ['11', '24', '0', '24', '23'], ['12', '25', '1', '24', '24'], ['14', '21', '21, at the farm', '0', '0'],
    ],
  },
  scviktor: {
    title: "Viktor's letter to room 6", kind: 'note', lines: [
      'Dear families,',
      'Somebody in our class has LICE! Please look at your child\'s head tonight.',
      'If you find something: nobody may come back to school until every last egg is gone.',
      'Please also wash your children\'s hair more often.',
      'Viktor',
    ],
  },
  sclicer: {
    title: 'Head lice', kind: 'rule', lines: [
      'A child with lice stays until the end of the day, and comes back after the first treatment. Eggs are no reason to stay at home.',
      'Anybody can get them. They come from heads that touch, and not from dirty hair. They don\'t make anybody ill.',
      'Callum phones the family of the child. Other families don\'t hear whose child it is, or anything that lets them guess.',
      'Questions go to Callum, 555-0100.',
    ],
  },
  scdoc: {
    title: "Doctor's paper for Sunil Sethi", kind: 'form', lines: [
      'Room 5. One tablet at 12:30 PM, with food, on every school day until September 25.',
      'Signed by the doctor and by a parent. The label on the bottle says the same.',
      'Our rule, printed below: "Callum gives the medicine. Only the doctor can change how much, or when."',
    ],
  },
  scbell: {
    title: 'When is what?', kind: 'rule', lines: ['A normal day: room 5 has lunch from 12:20 to 12:50. School ends at 3:00.', 'Wednesday, September 16: all rooms have lunch at 11:10. School ends at 1:00 PM.'],
  },

  // Wednesday
  scmoved: {
    title: 'Email from Millpond Elementary', kind: 'email', lines: [
      'Wednesday, September 9, 2026',
      '"Anouk Tremblay is in our grade 4 now. Could you please send us the folder?"',
      'Your note: phoned the school back on the 10th, with the number from the district. The email is from them.',
      'A yellow note on it: "Anouk still has our book about owls, $23. Please keep the folder until we have it back. Winnie, library"',
    ],
  },
  scleave: {
    title: 'When a child moves', kind: 'rule', lines: [
      'The new school gets the folder within 5 school days after it has asked. The day it asks doesn\'t count.',
      'The parents don\'t have to sign for this. We let them know that we have sent it.',
      'In the folder: reports, attendance, shots, and plans for extra help.',
      'Not in the folder: what a family has paid, or owes.',
      'A folder never waits for money.',
    ],
  },
  scgarden: {
    title: 'The garden club, and an email', kind: 'form', lines: [
      '"Hello, I would like to invite the garden club to Kenna\'s birthday. Could you send me everybody\'s phone number? Renzo Fuentes"',
      'Our list. In August we asked: may other parents in the club have your number? Only a yes is a yes.',
    ], head: ['Child', 'Phone', 'Answer'],
    rows: [['Inti Zamudio', '555-0128', 'yes'], ['Liv Ekstrom', '555-0174', 'no'], ['Mika Watanabe', '555-0136', 'yes'], ['Odin Merriweather', '555-0119', ''], ['Orson Pak', '555-0182', 'yes'], ['Runa Nakasone', '555-0155', 'yes'], ['Suri Vang', '555-0167', 'no, please not to anybody'], ['Yuval Abiodun', '555-0151', 'yes'], ['Zeke Hobart', '555-0123', 'yes'], ['Zuri Mbaye', '555-0148', '']],
  },
  scdays: {
    title: 'Attendance for the district', kind: 'form', lines: [
      'Thursday, September 10, to Wednesday, September 16.',
      'How the district counts: all days together, present children divided by children on the list. A school trip counts as present. A short day counts as a whole day.',
      'Below 95%, somebody from the district phones.',
    ], head: ['Day', 'On the list', 'Absent'],
    rows: [['Thursday', '290', '11'], ['Friday', '290', '13'], ['Monday', '291', '12'], ['Tuesday', '291', '33'], ['Wednesday', '291', '9']],
  },
  scmine: {
    title: 'Your own notes', kind: 'note', lines: [
      'Doors open at 7:50. School 8:10 to 3:00, buses 3:10.',
      'Away, and no word by 9:30? Phone home.',
      'Somebody else picks up a child: look at the card, ask for an ID.',
      'Sasha Belov: the father may have reports, but doesn\'t pick Sasha up. Court paper in the folder.',
      'Delmi Calmo: speaks Mam at home. They live with an aunt for now. Interpreters: 555-0190.',
      'Bo Crowe: an insurer may phone again. Nothing without the paper.',
      'Sunil Sethi: tablet at 12:30, from Callum.',
      'The copy machine likes to be hit on the left side.',
    ],
  },
};
