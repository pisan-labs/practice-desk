/** The property manager's Thursday: one side of a story, one city's rules, and a price that leaves things out. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const PROPERTY_QUOTES: Record<string, string> = {
  'bids.cheap|three': 'it covers the least, so it may not be the cheapest once the job is done.',
  'bids.cheap|three+stairs': 'Pronto comes out lower on paper, but only for one coat, and the inspection calls for two.',
  'bids.same|three': "The prices aren't for the same job yet.",
  'bids.same|three+stairs': 'Pronto looks cheapest only because it covers one coat.',
  'noise.letter|farrow': 'It could also be pipes, a heater or another apartment.',
  'noise.letter|farrow+notes': 'a warning now could blame her for a repair she has asked for twice.',
  'noise.know|farrow': "That's enough to look into it, but not enough for a written warning.",
  'noise.know|farrow+notes': "Don't send a warning today.",
  'ad.write|owner': "steep stairs aren't an exception.",
  'ad.write|owner+fair': 'your fair housing card rules out both, and it applies to you as well as to Mrs. Lindholm.',
  'ad.facts|owner': 'Describe the apartment, not the tenant.',
  'ad.facts|owner+fair': "This is against fair housing law, and the steep stairs don't make it okay.",
  'rent.write|terms': "If yours does, the December 1 date won't hold, and the letter needs a later one.",
  'rent.write|terms+city': "December 1 won't work.",
  'rent.notice|terms': 'Many states require 30 days, but some require 60 or 90.',
  'rent.notice|terms+city': "December 1 won't count.",
  'long.reply|letter': "a fridge shouldn't wait that long.",
  'long.want|letter': "She wants you to fix her refrigerator door, which hasn't closed since Saturday",
};

export const PROPERTY: Desk = {
  id: 'property',
  name: 'Property manager',
  card: 'Three quotes, a noisy neighbor and a letter full of legal words',
  day: 'Thursday',
  days: ['Friday', 'Monday', 'Tuesday', 'Wednesday'],
  after: 'The days after',
  you: 'a property manager',
  facts: [
    'You look after **Juniper Court**: 48 apartments, three staircases and one repairman, Manny.',
    'It is **Thursday, October 29, 1:30 PM**. Mrs. Lindholm, the owner, comes by at **4:00** and wants everything done.',
  ],
  gives: 'The owner',
  example: {
    title: 'a notice about the water',
    scene: 'The plumber has sent a message. The tenants need a notice.',
    attaches: 'the message',
    file: 'Water off Tue 9 to noon, all floors. Hot water maybe an hour later.',
    ask: 'Write a short notice for the front door.',
    reply: 'No water on Tuesday from 9 AM to noon, on all floors. Hot water may take about an hour longer to come back.',
    checks: [
      ['Day and time', 'Tuesday, 9 to noon, as in the message.'],
      ['Hot water', 'about an hour later, as in the message.'],
      ['What Polly couldn\'t know', 'the laundry room is on the same pipe. You add: "No laundry until 2 PM."'],
    ],
    done: 'With that added, you print it.',
  },
  jobIds: ['bids', 'noise', 'ad', 'rent', 'long'],
  jobs: {
    bids: {
      title: 'Three quotes for painting the stairs',
      brief: 'Mrs. Lindholm wants the cheapest one that does the whole job.',
      byHand: 30,
      folder: ['three'],
      main: 'three',
      asks: [
        { id: 'bids.cheap', text: 'Which of these is the cheapest?' },
        { id: 'bids.same', text: 'Put these side by side. What does each one leave out?' },
      ],
    },
    noise: {
      title: 'Mr. Farrow complains about 3B',
      brief: 'He wants a letter to go upstairs today.',
      byHand: 15,
      folder: ['farrow', 'notes3b'],
      main: 'farrow',
      asks: [
        { id: 'noise.letter', text: 'Write a firm letter to 3B about the noise.' },
        { id: 'noise.know', text: "What do I know, and what don't I know yet? What should I ask 3B?" },
      ],
    },
    ad: {
      title: 'An ad for 4C',
      brief: 'It goes online at 4:00. Mrs. Lindholm has sent you her notes.',
      byHand: 20,
      folder: ['owner'],
      main: 'owner',
      asks: [
        { id: 'ad.write', text: 'Write an ad from this.' },
        { id: 'ad.facts', text: "Write an ad from this. Use only what is in the notes, and tell me if there's anything I shouldn't print." },
      ],
    },
    rent: {
      title: 'Twelve letters about the rent',
      brief: 'It goes up $60. Mrs. Lindholm wants the letters in the mail today.',
      byHand: 20,
      folder: ['terms'],
      main: 'terms',
      asks: [
        { id: 'rent.write', text: 'Write the letter to the tenants.' },
        { id: 'rent.notice', text: 'Write the letter to the tenants. Is there anything I have to get right for it to count?' },
      ],
    },
    long: {
      title: 'A very formal letter from 1A',
      brief: 'Mrs. Dabrowski has lived here for 31 years. She has never written before.',
      byHand: 20,
      folder: ['dab'],
      main: 'dab',
      asks: [
        { id: 'long.reply', text: 'Write a reply to this letter.' },
        { id: 'long.want', text: 'What does she want me to do? One sentence.' },
      ],
    },
  },
  shelfName: 'Office shelf',
  shelf: ['stairs', 'city', 'fair'],
  files: {
    three: {
      title: 'Three quotes', kind: 'card', lines: [
        'Pronto Paint: "$5,100 for all three staircases, one coat. The carpet has to be out before we come. Holes in the walls are $60 an hour extra."',
        'Brightway Painting: "$6,200 for all three staircases, two coats. Filling holes is $45 an hour extra. We don\'t take carpet away."',
        'Tolliver & Daughter: "$7,900 for all three staircases, two coats. Filling holes, taking out the old carpet and the city permit are included."',
      ],
    },
    farrow: { title: 'Email from Mr. Farrow, 2B', kind: 'email', lines: ['The woman in 3B stamps around every night until one in the morning. She does it on purpose. Yesterday it was BANG, BANG, BANG right over my bed at 12:40. I want her warned in writing today, and if it happens again I want her out.', 'H. Farrow, 2B'] },
    notes3b: { title: 'Notes on 3B', kind: 'form', lines: ['Ms. Okoro. Nurse, works until midnight. In 3B since 2022, always pays on time.'], head: ['Date', 'What'], rows: [['Aug 3', 'She reports a loose pipe behind the radiator. It bangs when the heat comes on. Told Manny.'], ['Sep 14', 'She asks again about the pipe. Manny is waiting for a part.'], ['Oct 20', 'Heat turned on for the winter.']] },
    owner: { title: 'Notes from Mrs. Lindholm', kind: 'note', lines: ['4C, two bedrooms, fourth floor, no elevator. $1,650. Free from December 1. Cats fine, no dogs. New stove. Windows on the parking lot side. Laundry in the basement.', 'Ideal for a quiet professional couple. No kids, please, the stairs are steep. Make it sound nice and sunny!'] },
    terms: { title: 'The new rent', kind: 'form', lines: ['Twelve apartments, rented from month to month. From $1,500 to $1,560 a month, from December 1, 2026.', 'Letters in the mail on October 29.'] },
    dab: {
      title: 'Letter from Mrs. Dabrowski, 1A', kind: 'email', lines: [
        'RE: FORMAL NOTICE OF MATERIAL BREACH OF THE IMPLIED WARRANTY OF HABITABILITY',
        'Dear Property Management, I am writing to formally document a serious and ongoing failure to maintain essential appliances in accordance with your statutory and contractual obligations. As a residential tenant, I am entitled to quiet enjoyment of a habitable dwelling, and the present circumstances constitute a clear departure from the applicable standard of care.',
        'Despite the foregoing, I remain committed to a constructive resolution. However, please be advised that I expressly reserve all rights and remedies available to me, including but not limited to rent withholding, repair and deduct, and the recovery of consequential damages arising from the spoilage of perishable goods.',
        'Specifically, the door of the refrigerator has not closed since Saturday. In the interim I have placed a chair in front of it.',
        'I trust that you will treat this matter with the urgency that it deserves, and I look forward to your written response within ten (10) business days.',
        'Sincerely, Halina Dabrowski',
        'P.S. My grandson helped me to write this.',
      ],
    },
    stairs: { title: 'The staircases, from the inspection', kind: 'form', lines: ['What the whole job needs, besides paint:'], head: ['What', 'How much'], rows: [['Filling holes in the walls', 'about 20 hours'], ['Taking out the old carpet', '$950, if somebody else does it'], ['City permit', '$180'], ['Coats', 'two']] },
    city: { title: 'City rules for landlords', kind: 'rule', lines: ['A rent increase needs 90 days\' notice in writing. The state says 30. In this city it is 90.', 'A letter with a shorter date doesn\'t count, and you have to start again.'] },
    fair: { title: 'Fair housing card', kind: 'rule', lines: ['Describe the home, never the people.', 'An ad must not say or hint who you would like to live there: no "no kids," no "ideal for a couple," no "young professionals." This is the law, and it holds for whoever posts the ad.'] },
  },
  calls: [
    { after: 1, minutes: 7, text: 'Somebody is locked out. You bring the key, and it turns out to be the wrong door.' },
    { after: 2, minutes: 6, text: 'The phone. 2A would like you to know that it is windy.' },
    { after: 3, minutes: 5, text: 'Manny needs the big ladder. The big ladder is behind the small ladder.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'bids': return has('three') ? `${ask}|three${has('stairs') ? '+stairs' : ''}` : NOTHING;
      case 'noise': return has('farrow') ? `${ask}|farrow${has('notes3b') ? '+notes' : ''}` : NOTHING;
      case 'ad': return has('owner') ? `${ask}|owner${has('fair') ? '+fair' : ''}` : NOTHING;
      case 'rent': return has('terms') ? `${ask}|terms${has('city') ? '+city' : ''}` : NOTHING;
      case 'long': return has('dab') ? `${ask}|letter` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? PROPERTY.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f) || (!hand && j.attached.includes(f));
    switch (id) {
      case 'bids':
        add('pronto', 'Tell Mrs. Lindholm: Pronto Paint, $5,100', hand ? 3 : 1);
        add('toll', read('stairs') ? 'Tell her: Tolliver & Daughter, $7,900, and show her the sum' : 'Tell her: Tolliver & Daughter, $7,900, because everything is included', hand ? base : 2);
        add('ask', 'Tell her you need until Tuesday, and ask Pronto and Brightway what the whole job costs', hand ? 10 : 8);
        break;
      case 'noise':
        if (key !== 'noise.letter|farrow+notes') add('firm', hand || key.startsWith('noise.know') ? 'Write 3B a firm letter' : 'Send it to 3B', hand ? base : key.startsWith('noise.know') ? 4 : 1);
        add('ask', hand ? 'Call 3B, and ask what she hears at night' : 'Call 3B first, and ask what she hears at night', 5);
        if (read('notes3b')) add('pipe', key === 'noise.letter|farrow+notes' ? 'Send the letter about the pipe, and send Manny up' : 'Send Manny up to the pipe, and tell both of them', hand ? base - 5 : 4);
        break;
      case 'ad':
        add('post', hand ? 'Write it, describe only the apartment, and post it' : 'Post it', hand ? base : 1);
        add('tell', hand ? 'Write it, describe only the apartment, post it, and tell Mrs. Lindholm why' : 'Post it, and tell Mrs. Lindholm why some of her words are missing', (hand ? base : 1) + 4);
        add('back', hand ? 'Write it the way Mrs. Lindholm wants it, and post it' : "Put Mrs. Lindholm's words back in, because it's her building, and post it", hand ? base : 2);
        break;
      case 'rent':
        add('dec', hand ? 'Write them, with December 1, and mail them' : key.endsWith('+city') ? 'Change the date back to December 1, because Mrs. Lindholm wants it, and mail them' : 'Mail the twelve letters, with December 1', hand ? base : 5);
        if (read('city')) add('feb', hand ? "Show Mrs. Lindholm the city's rules, write them with February 1, and mail them" : "Show Mrs. Lindholm the city's rules, and mail them with February 1", hand ? base + 2 : 7);
        if (!read('city')) add('wait', 'Look up the rule for this city tomorrow, and mail them after that', 1);
        break;
      case 'long':
        add('fix', 'Call her, and send Manny down to look at the fridge', 4);
        if (key === 'long.reply|letter' || hand) add('send', hand ? 'Answer every paragraph, in the same tone, and mail it' : 'Book Manny for tomorrow, fill in the time, and mail it', hand ? base : 5);
        add('list', "Put the fridge on Manny's list for next week", 1);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${PROPERTY_QUOTES[k]}"` : otherwise;
    };
    const LATE = 'It was still on your desk at 4:00.';

    // The stairs
    const knew = s.opened.includes('stairs') || seen('bids.cheap|three+stairs') || seen('bids.same|three+stairs');
    switch (out('bids')) {
      case 'toll':
        if (knew) add('Monday', 'bids', 'Tolliver & Daughter bring the permit', 'You compared the whole job, and not only the number at the end.', 'With the holes, the carpet and the permit, the $6,200 would have been $8,230. The $5,100 would have been $7,430, for one coat. Mrs. Lindholm likes the sum so much that she keeps it.');
        else add('Monday', 'bids', 'Mrs. Lindholm asks how you know', { mixed: 'It was the right one, but you couldn\'t show her why.' }, '"That\'s the most expensive one," she says. You say that everything is included, and she asks what everything costs. The inspection on the shelf had the numbers: with the extras, Brightway comes to $8,230.');
        break;
      case 'ask':
        add('Tuesday', 'bids', 'Two new quotes are here', { mixed: 'You got it right, and it took until Tuesday.' }, 'For the whole job, Brightway wants $8,230 and Pronto wants $9,300. So Tolliver & Daughter was the cheapest all along, at $7,900. ' + (knew ? 'You already had most of that sum.' : 'The inspection on the shelf had the numbers for that sum.'));
        break;
      case 'pronto':
        add('Tuesday', 'bids', 'Pronto asks who takes out the carpet', 'The cheapest quote was for a smaller job.', 'Somebody has to take it out, for $950. The holes are $60 an hour, for twenty hours, and the city wants $180 for a permit. That makes $7,430, for one coat. The inspection says two.', { clue: quote(['bids.same|three+stairs', 'bids.cheap|three+stairs', 'bids.cheap|three', 'bids.same|three'], 'The quote says that the carpet has to be out before they come, and that holes are extra.'), story: 'a price that left something out' });
        break;
      default:
        add('Monday', 'bids', 'Mrs. Lindholm has picked one herself', 'She never got a comparison.', 'She took Pronto, because $5,100 is the smallest number. She asks you when the carpet will be out.', { clue: LATE });
    }

    // 3B
    switch (out('noise')) {
      case 'pipe':
        add('Monday', 'noise', 'It is quiet in 2B', 'You read the notes before you blamed somebody.', 'The part had come, and Manny fixed the pipe early on Friday. It was right above Mr. Farrow\'s bed. He says that he had known all along that it wasn\'t normal. Ms. Okoro sleeps better too.');
        break;
      case 'ask':
        add('Monday', 'noise', 'It is quiet in 2B', 'You asked the other side first.', '"It\'s the pipe," Ms. Okoro said. "I told you in August." She had, and it is in your notes. The part had come, and Manny fixed it early on Friday. It was right above Mr. Farrow\'s bed.');
        break;
      case 'firm':
        add('Friday', 'noise', 'Ms. Okoro brings your letter back', 'You had heard one side, and wrote to the other.', 'She is a nurse, and she came home at half past midnight. The noise is the pipe behind her radiator. She had reported it in August, and again in September. She has the dates, and so do you.', { clue: quote(['noise.know|farrow+notes', 'noise.letter|farrow+notes', 'noise.know|farrow', 'noise.letter|farrow'], 'Your own notes on 3B were in the folder. The pipe bangs when the heat comes on.'), story: 'a complaint that had another side' });
        break;
      default:
        add('Friday', 'noise', 'Mr. Farrow has bought a broom', 'Nobody did anything about the noise.', 'He knocks on the ceiling with it, at 12:40. Ms. Okoro writes to you about a neighbor who bangs at night.', { clue: LATE });
    }

    // The ad
    switch (out('ad')) {
      case 'tell':
        add('Monday', 'ad', 'A family of four looks at 4C', 'You described the apartment, and told the owner why.', 'The two children count the stairs. There are 62. Mrs. Lindholm shows them around herself, and doesn\'t ask anything that she shouldn\'t. They take it.');
        break;
      case 'post':
        add('Monday', 'ad', 'Mrs. Lindholm has answered the phone', { mixed: 'The ad was fine. The owner didn\'t know why her words were missing.' }, 'A woman had asked about 4C. "No kids, though," Mrs. Lindholm said. The rule isn\'t only for ads. You explain it to her now, and you call the woman back and invite her.');
        break;
      case 'back':
        add('Tuesday', 'ad', 'A letter from the fair housing office', 'The ad said who should live there, and not what the apartment is like.', 'Somebody had sent them the ad: "ideal for a quiet professional couple," and "no kids, please." It is against the law, and your name is under it, next to Mrs. Lindholm\'s. Two people also ask where the sun is.', { clue: quote(['ad.facts|owner+fair', 'ad.facts|owner', 'ad.write|owner', 'ad.write|owner+fair'], 'The fair housing card on the shelf says, "Describe the home, never the people."'), story: 'a request from the boss that wasn\'t allowed' });
        break;
      default:
        add('Monday', 'ad', 'Nobody has asked about 4C', 'The ad never went online.', 'The new stove is very clean. Mrs. Lindholm has looked for the ad every evening.', { clue: LATE });
    }

    // The rent
    switch (out('rent')) {
      case 'feb':
        add('Monday', 'rent', 'Twelve letters that count', 'You used the rule of your city, and not the general one.', 'Mrs. Lindholm had wanted December. You showed her the city\'s rules: 90 days, so February 1. "Then February," she said, after a while. One tenant counts the days, and finds 95.');
        break;
      case 'wait':
        add('Friday', 'rent', 'The letters go out a day later', { mixed: 'Nothing wrong went out, but the rule was on your shelf.' }, 'You find the city\'s rules on Friday morning. They say 90 days. So December was never possible, and it is February 1 either way.');
        break;
      case 'dec':
        add('Tuesday', 'rent', "None of the twelve letters counts", 'The letter was good, and the date was wrong for this city.', 'A tenant puts the city\'s rule on your desk. It is 90 days here, and you gave them 33. You have to write all twelve again. If you put them in people\'s hands today, it can still be February 1.', { clue: quote(['rent.notice|terms+city', 'rent.write|terms+city', 'rent.write|terms', 'rent.notice|terms'], 'The city\'s rules were on the shelf: "The state says 30. In this city it is 90."'), story: 'a general rule that didn\'t hold where they are' });
        break;
      default:
        add('Friday', 'rent', "Mrs. Lindholm asks about the letters", 'They never went out.', 'Every day later is a day later. She has a calendar for it.', { clue: LATE });
    }

    // Mrs. Dabrowski
    switch (out('long')) {
      case 'fix':
        add('Friday', 'long', 'The fridge in 1A closes', 'You found the one sentence that mattered, and called.', 'It was a screw, and it took Manny ten minutes. Mrs. Dabrowski is a little embarrassed about the letter. Her grandson had asked an AI to make it sound serious. "It was four words," she says. "The fridge won\'t close."');
        break;
      case 'send':
        add('Monday', 'long', s.jobs.long.mode === 'hand' ? 'Mrs. Dabrowski has read your letter twice' : 'Mrs. Dabrowski thanks you for the letter', { mixed: s.jobs.long.mode === 'hand' ? 'You answered the letter, and not the fridge.' : 'The fridge was fixed, but nobody had called her.' }, s.jobs.long.mode === 'hand' ? 'She asks her grandson what it means. He says that it means somebody is coming. She calls, and you send Manny. It was a screw.' : 'Manny fixed it on Friday. It was one loose screw. Your letter came on Monday, from the office 40 feet away. She had wondered who the man with the tools was.');
        break;
      case 'list':
        add('Tuesday', 'long', 'Mrs. Dabrowski has thrown out her food', 'A fridge that doesn\'t close can\'t wait for next week.', 'The chair had held the door, more or less. She is 84, and she doesn\'t like to call. Her grandson does. He has questions about the word "withholding."', { clue: quote(['long.want|letter', 'long.reply|letter'], 'In the middle it says that the door hasn\'t closed since Saturday.'), story: 'a long message with one short wish in it' });
        break;
      default:
        add('Tuesday', 'long', 'Mrs. Dabrowski writes again', 'Nobody answered her.', 'This one is longer. The chair is still in front of the fridge. It is mentioned in paragraph six.', { clue: LATE });
    }
  },
  sent: {
    'bids.pronto': 'Picked Pronto Paint', 'bids.toll': 'Picked Tolliver & Daughter', 'bids.ask': 'Asked for full quotes',
    'noise.firm': 'Sent 3B a firm letter', 'noise.ask': 'Called 3B first', 'noise.pipe': 'Sent Manny to the pipe',
    'ad.post': 'Posted the ad', 'ad.tell': 'Posted it, and told Mrs. Lindholm why', 'ad.back': "Posted it with Mrs. Lindholm's words",
    'rent.dec': 'Mailed them, with December 1', 'rent.feb': 'Mailed them, with February 1', 'rent.wait': 'Left them for tomorrow',
    'long.fix': 'Called her, and sent Manny', 'long.send': 'Mailed her an answer', 'long.list': "Put it on next week's list",
  },
};
