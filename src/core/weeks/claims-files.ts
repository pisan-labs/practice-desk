/** What is on the claims processor's desk from Thursday to Tuesday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const CLAIMS_FILES: Readonly<Record<string, DeskFile>> = {
  // Thursday
  cmvisit: {
    title: "Ray's notes, Mrs. Petrakis", kind: 'note', lines: [
      'Thursday, October 29, 8:05 to 9:20.',
      'Roof, back half: take it off and put on a new one, $9,600. The front half is fine.',
      'Our file says: new roof in 2016. So 10 years old.',
      'Back bedroom: ceiling and paint $2,200, new carpet $900.',
      'Under the porch, a beam has come loose in the storm: $700.',
      'Deductible $1,000. I take it off the roof money.',
    ],
  },
  cmroofr: {
    title: 'How we pay for a roof', kind: 'rule', lines: [
      'Shingles last 20 years with us. For each full year of age, 1/20 of the price comes off.',
      'What counts is the age of the part that is damaged.',
      'Paid now: the price of the new work, minus the age, minus the deductible.',
      "Paid later: what came off for age. It goes out when the work is done and the roofer's bill is here.",
    ],
  },
  cmbase: {
    title: 'Email from Aylin Ozkan', kind: 'email', lines: [
      '"Since Saturday morning there has been a foot of water in our basement. The furnace and the washing machine were under water. The river is only two streets away. Do you pay for this?"',
      'Policy: home, with the extra "Water backup."',
    ],
  },
  cmwater: {
    title: 'The policy: water', kind: 'rule', lines: [
      'We pay for rain that comes in through a hole that the wind has made, and for a pipe or a hose that suddenly bursts.',
      'With the extra "Water backup," we pay up to $10,000 for water that comes up through a drain or a sewer.',
      "We don't pay for floods. That is water from a river, from the sea or from the street, also in a storm.",
      "We don't pay for water that comes slowly through a wall or a floor.",
      'Say yes or no only after one of us has seen where the water came in.',
    ],
  },
  cmthings: {
    title: 'What was in the back bedroom', kind: 'form', lines: ["Mrs. Petrakis's list. Everything was wet, and nothing could be saved."], head: ['Thing', 'Bought', 'Price'],
    rows: [
      ['Bed with mattress', '2019', '$780'], ['Blankets and sheets', '2022', '$160'], ['Night table', '2019', '$95'], ['Lamp', '2021', '$45'], ['Carpet, the whole floor', '2018', '$900'], ['Curtains', '2020', '$130'],
      ['Armchair', '2012', '$340'], ['Sewing machine', '2016', '$410'], ['Radio', '2015', '$60'], ['Books, about forty', '', ''], ['Winter coat', '2021', '$220'], ['Two pairs of shoes', '2023', '$110'],
      ["My mother's tablecloth", '', ''], ['Suitcase', '2014', '$75'], ['Bookshelf', '2010', '$120'], ['Clock', '2018', '$40'], ['Picture frame, silver, a present', '', ''], ['Wool blanket', '2017', '$85'],
    ],
  },
  cmlou: {
    title: 'Recorded statement, Lou Ferrante', kind: 'form', lines: [
      'October 22, 10:15 AM, on the phone. Ray asks.',
      'What happened? "I was making lunch. I went out to get the mail, and when I came back, there was smoke."',
      'Where did it start? "On the stove, I think. Or next to it. I couldn\'t see much."',
      'Was the stove on? "I think I had turned it off. I\'m not certain."',
      'How did you put it out? "With a wet towel. Then a neighbor came with a fire extinguisher."',
      'What is damaged? "The counter, one cabinet, and the wall behind it."',
      'Anything else? "No. Only the smell."',
    ],
  },

  // Friday
  cmtext: {
    title: 'Text from Mrs. Petrakis', kind: 'email', lines: [
      'Friday, October 30, 2:31 PM',
      '"My son\'s sofa is bad for my back. The Gull Inn has a room for me from tonight, $140. You said that you would look into it, so I think that it is all right? They need to know by 3:30."',
    ],
  },
  cmyes: {
    title: 'Who may say yes', kind: 'rule', lines: [
      'A hotel: only Marguerite. We pay when the room where somebody sleeps can\'t be used, and only until it can be used again.',
      'We pay what is extra. The room is extra. Breakfast isn\'t, because people eat at home, too.',
      '"It should be fine" is a yes.',
      'Not decided yet? Say so, and say when they will hear.',
    ],
  },
  cmheater: {
    title: 'Claim from Jo Zielinski', kind: 'note', lines: [
      'In the night of October 27, the water heater broke open. Water ran into the hall for hours.',
      'The heater is 13 years old, and the bottom has rusted through.',
      'Claimed: new heater $1,450, hall floor $2,300.',
      'Note from the night team: "Old heater, rust. Worn out, so it\'s a no."',
    ],
  },
  cmpages: {
    title: 'The policy: two pages', kind: 'rule', lines: [
      "Page 8, worn out. We don't pay for things that are worn out, rusted or rotten.",
      'But when water suddenly runs out of a pipe, a heater or a machine, we pay for what the water does to the house. We never pay for the pipe, the heater or the machine itself.',
      "Page 11, trees. When a tree falls on a building, the policy of the building's owner pays, whoever the tree belongs to. The deductible comes off.",
      'If a neighbor knew that the tree was dead, we may ask them for the money back. That is for us to decide, and it can take months.',
      'A letter that says no names the page it rests on.',
    ],
  },
  cmralph: {
    title: 'Email from Ralph Dunmore', kind: 'email', lines: [
      '"The neighbor\'s tree is on our shed, and the neighbor does nothing. In spring I said that it was dead! When does the neighbor\'s insurance pay? Could you write down for me that they have to?"',
      'Claim of October 20. Deductible $500.',
    ],
  },
  cmtwelve: {
    title: 'Claims with wind, water or trees', kind: 'form', lines: ['Twelve of the claims from October, in the order they came in.'], head: ['Name', 'Came in', 'In their words'],
    rows: [
      ['Quill', 'Oct 5', 'Hail on the roof.'],
      ['Tully', 'Oct 19', 'Wind took part of the fence on Sunday the 18th.'],
      ['Dunmore', 'Oct 20', "The neighbor's tree is on our shed."],
      ['Petrakis', 'Oct 24', 'Around 2 in the night, the wind threw a branch through the roof.'],
      ['Barlow', 'Oct 24', 'Around 4 this morning, the wind took the shingles, and then the rain came in.'],
      ['Castellano', 'Oct 25', 'On Saturday morning, the river was in our basement.'],
      ['Achebe', 'Oct 26', 'A pipe burst upstairs on Saturday, around 8 AM.'],
      ['Ekholm', 'Oct 26', 'On Saturday at 6 AM, the wind threw a trash can through our window.'],
      ['Trujillo', 'Oct 26', 'Bike stolen on Saturday at 5 AM, when the street was dark.'],
      ['Mwangi', 'Oct 27', 'Wind took down the power line on Friday around 10 PM. All the food in the freezer is spoiled.'],
      ['Rourke', 'Oct 28', 'On Friday around 9 PM, the wind took half of the carport roof.'],
      ['Kowal', 'Oct 28', 'On Friday around 11 PM, the storm threw a tree on the garage.'],
    ],
  },
  cmcode: {
    title: 'The storm of October 24', kind: 'rule', lines: [
      'Code 1024. From Friday, October 23, 6:00 PM, to Saturday, October 24, noon.',
      'It counts: what the wind broke or threw, rain that came in through such a hole, and a power line that the wind took down.',
      "It doesn't count: things that only happened at the same time. The river has a code of its own.",
      "The code doesn't say whether we pay.",
    ],
  },

  // Monday
  cmdoi: {
    title: 'Letter from the state', kind: 'email', lines: [
      'State Insurance Department, October 14, 2026. Stamped here on October 16.',
      '"Inez Quintero writes to us: I sent you the roofer\'s bill in the first week of October. I have heard nothing since. Please tell us what happened, with dates, within 21 days."',
      'Below: our log for this claim.',
    ], head: ['Date', 'What'],
    rows: [['Sep 8', 'Claim came in. Hail on the roof.'], ['Sep 10', 'We wrote that we have it.'], ['Sep 24', 'Ray was there.'], ['Sep 28', "We paid $4,100. The other $1,900 goes out when the roofer's bill is here."], ['Oct 12', 'No bill yet.']],
  },
  cmstater: { title: 'When the state writes to us', kind: 'rule', lines: ['Marguerite signs the answer.', 'Say what happened, with dates. Also when the mistake was ours.', "Only what we know. Don't write what somebody probably did.", 'Never ask a customer to take a complaint back.'] },
  cmach: {
    title: "Ray's notes, Achebe", kind: 'note', lines: [
      'Fri 10/30. Cold water pipe behind the upstairs bathtub, split, 2 inches. Sudden. OK to pay.',
      'Ceiling below: 12 x 14 ft has to come out.',
      'Bathroom floor: cust. has had fans on it since 10/24, but it is still wet underneath. Dryers come Wed 11/4, 9 AM, for 5 days. I look again on Tue 11/10.',
      'Crack in the hall ceiling, with old paint in it. From before. Not part of this.',
      'Cust. nervous, asks everything twice.',
      'Set aside $9,500.',
    ],
  },
  cmsee: {
    title: 'What customers get from us', kind: 'rule', lines: [
      'Everything that we saw and measured, and what comes next. Also what we don\'t pay for, and why.',
      "Not the money that we set aside. That is our own guess, and people read it as a promise.",
      'Not what we think about them.',
    ],
  },
  cmlevy: {
    title: 'The ceiling at the Levy home', kind: 'note', lines: [
      'Levy, our customer: "It came down on Friday night, October 23. Before that, there was never any water."',
      'Bellini, across the hall: "That ceiling has been brown since July. I see it every time the door is open."',
      'Ray: water from the apartment above. A dishwasher hose, says the owner. On Friday? For months? I can\'t tell anymore, it has been taken away.',
      'A plumber, Hruska, opened the ceiling on Saturday, October 24. Phone 555-0148.',
      'The policy: we pay for sudden water. Not for water that has been dripping for months.',
    ],
  },
  cmsheet: {
    title: 'Money set aside, Petrakis', kind: 'form', lines: [
      'Set aside on October 26: $8,000. That was before the visit.',
      'It has to cover the whole claim, from the first day to the last. Also what we pay later, and everything that we have said yes to.',
      'As of Friday, October 30:',
    ], head: ['What', 'Amount'],
    rows: [['Roof, now and later together', '$9,600'], ['Bedroom: ceiling, paint, carpet', '$3,100'], ['Porch', '$700'], ['Her things', '$2,850'], ['Hotel', 'asked today, not decided'], ['Deductible', '-$1,000']],
  },

  // Tuesday
  cmhurt: {
    title: 'Email from Hurtado', kind: 'email', lines: [
      '"When the old bathroom floor came out, the wood under it was soaked. The floor company wants another $640, and would like to put the new floor in tomorrow. Do I need a new form? And do I pay the $500 again?"',
      'Claim 8, pipe burst on October 14. We paid $870, after the deductible of $500.',
    ],
  },
  cmsecond: {
    title: 'When a claim opens again', kind: 'rule', lines: [
      'The same cause on the same day is the same claim. Open it again. The deductible comes off only once.',
      'Add what we have already paid. Is it over $1,000 in all? Then Ray has to see it first.',
      'Nobody covers up the damage before he has been there. He can come on the same day.',
      'Another cause or another day is a new claim, with a new deductible.',
    ],
  },
  cmbar: {
    title: "Barlow's photos", kind: 'form', lines: ['Six photos, sent on October 26.'], head: ['No.', 'Taken', 'What the photo program says'],
    rows: [['1', 'October 24, 2026, 8:12 AM', 'Roof, shingles missing'], ['2', 'October 24, 2026, 8:20 AM', 'Living room ceiling, old water stain'], ['3', 'October 24, 2026, 8:21 AM', 'Bucket on a floor'], ['4', 'October 26, 2026, 5:40 PM', 'Living room ceiling, old water stain, larger'], ['5', 'March 8, 2026, 4:05 PM', 'Living room, children, birthday cake'], ['6', 'October 26, 2026, 5:44 PM', 'Towels']],
  },
  cmopen: {
    title: 'Open claims, November 3', kind: 'form', lines: ['"How many people haven\'t heard from us for more than 15 days? I need it at 4:00. Marguerite"'], head: ['Name', 'Came in', 'Last thing they got from us'],
    rows: [
      ['Barlow', 'Oct 24', 'Nov 2, phone call'], ['Castellano', 'Oct 25', 'Oct 30, letter'], ['Ekholm', 'Oct 26', 'Oct 28, letter'], ['Fairley', 'Oct 2', 'Oct 6, letter'], ['Kovacs', 'Sep 21', 'Oct 13, phone call'], ['Mwangi', 'Oct 27', 'Oct 29, letter'],
      ['Osman', 'Oct 5', 'Oct 7, letter. Oct 30, automatic email'], ['Rourke', 'Oct 28', 'Oct 30, phone call'], ['Tanaka', 'Sep 28', 'Oct 15, letter'], ['Merrick', 'Oct 12', 'Oct 20, letter'],
    ],
  },
  cmheard: { title: 'The 15 days', kind: 'rule', lines: ['Everybody hears from us at least every 15 days, also when there is nothing new.', 'A letter, a phone call or a visit counts.', 'An automatic email doesn\'t count. Nobody reads "Your claim is important to us."'] },
  cmold: {
    title: 'Letter to Mrs. Petrakis', kind: 'email', lines: [
      'Dear Mrs. Petrakis,',
      'Your claim of October 24, 2026 has been decided.',
      'We pay $9,600 for the roof, $3,100 for the bedroom, $700 for the porch and $2,850 for your things, less the deductible of $1,000. We also pay the room at the Gull Inn, $140 a night, for up to 14 nights.',
      "Part of the money for the roof is paid when the work is done. For this, we need the roofer's bill. It has to reach us by April 22, 2027.",
      'Tidewell Insurance, Claims',
    ],
  },
  cmday: {
    title: 'Money that is paid later', kind: 'rule', lines: [
      "The bill has to be here within 180 days of the damage.",
      'Does somebody need longer? Then they write to us before that day, and say why.',
      'Marguerite looks at each one. She may give up to 180 more days. Nobody else can promise it.',
    ],
  },
};
