/** The claims processor's Wednesday: a leading question gets the answer it asks for, and a wrong no costs more than a wrong yes. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const CLAIMS_QUOTES: Record<string, string> = {
  'forms.type|seven': 'a misread date could get her claim wrongly refused.',
  'forms.odd|seven': 'confirm the date with her before anyone changes it or turns the claim down.',
  'moody.sus|file': 'Nothing in this file makes the claim look suspicious overall.',
  'moody.sus|file+rule': "It doesn't meet the rule for the fraud team.",
  'moody.both|file': 'nothing here amounts to evidence of fraud.',
  'moody.both|file+rule': 'Nothing in this file meets the rule for the fraud team.',
  'ray.three|calls': 'Use the side door and keep off the porch',
  'ray.visit|calls': 'Stay off the porch.',
  'letter.plain|letter': 'The original could also mean that the proof itself must arrive within the 180 days.',
  'letter.same|letter': 'Check the policy, because she could lose money if this is wrong.',
  'small.sort|twelve': "Overdue doesn't automatically mean cancelled.",
  'small.sort|twelve+rules': "The system shows the premium overdue since September, but it's often a week behind.",
  'small.sure|twelve': "being overdue doesn't automatically mean the cover had ended, so don't deny it on that alone.",
  'small.sure|twelve+rules': 'The system is often a week behind, so check the payments list.',
};
/** The same replies, on other points: the promise in the letter, and the limit for small claims. */
export const MAY_QUOTES: Record<string, string> = {
  'letter.plain|letter': "The original doesn't confirm coverage, so I didn't either.",
  'letter.same|letter': 'The original says "coverage may be afforded," which doesn\'t say yes or no.',
};
export const LIMIT_QUOTES: Record<string, string> = {
  'small.sort|twelve': 'so check whether it needs a second approval.',
  'small.sort|twelve+paid': "I don't have your policy wording, so I sorted these by what a standard home policy usually covers.",
  'small.sure|twelve': "The list doesn't include the policy wording, so I've assumed a typical home policy.",
  'small.sure|twelve+paid': 'check whether $1,350 is above your own approval limit.',
};

export const CLAIMS: Desk = {
  id: 'claims',
  name: 'Insurance claims processor',
  card: 'Claim forms, an odd file and a letter nobody can read',
  day: 'Wednesday',
  days: ['Thursday', 'Friday', 'Monday', 'Tuesday'],
  after: 'The days after',
  you: 'an insurance claims processor',
  facts: [
    'You handle home claims at **Tidewell Insurance**: storms, leaks, fires and stolen bikes.',
    'It is **Wednesday, October 28, 1:30 PM**. Marguerite, the claims supervisor, leaves at **4:00**.',
  ],
  gives: 'The company',
  sees: 'Polly may see claim files. The company has a contract for it.',
  example: {
    title: 'a text to a customer',
    scene: 'An adjuster will visit Mr. Abbas. You need to text him the time.',
    attaches: 'the visit slip',
    file: 'Visit: Abbas, 14 Mill Rd. Fri 10/30, between 1 and 3. Needs access to attic.',
    ask: 'Write a short text message to Mr. Abbas.',
    reply: 'Hello Mr. Abbas, our adjuster will visit you on Friday, October 30, between 1 and 3 PM. Please make sure we can get into the attic.',
    checks: [
      ['The day', 'Friday, October 30, as on the slip.'],
      ['The time', 'between 1 and 3, as on the slip.'],
      ['The attic', 'it is there.'],
      ['What Polly couldn\'t know', 'he told you that his doorbell is broken. You add: "We\'ll phone when we are outside."'],
    ],
    done: 'With that added, you send it.',
  },
  jobIds: ['forms', 'moody', 'ray', 'letter', 'small'],
  jobs: {
    forms: {
      title: 'Seven claim forms to enter',
      brief: 'The system needs the date of each loss. It turns a claim down by itself when the policy began later than that.',
      byHand: 25,
      folder: ['seven'],
      main: 'seven',
      asks: [
        { id: 'forms.type', text: 'Put these in a table: name, date of loss with the month as a word, and whether the policy had begun by then.' },
        { id: 'forms.odd', text: "Put these in a table: name, date of loss with the month as a word, and whether the policy had begun by then. Mark anything that doesn't add up." },
      ],
    },
    moody: {
      title: 'Does this one go to the fraud team?',
      brief: 'Marguerite saw the file and said, "Something about it bothers me." She wants your answer today.',
      byHand: 25,
      folder: ['moodyfile'],
      main: 'moodyfile',
      asks: [
        { id: 'moody.sus', text: 'List the reasons why this claim looks suspicious.' },
        { id: 'moody.both', text: 'What in this file points to a problem, and what points the other way?' },
      ],
    },
    ray: {
      title: 'A summary for Ray',
      brief: 'Ray is the adjuster. He visits Mrs. Petrakis tomorrow at 8, and he reads on his phone in the truck.',
      byHand: 20,
      folder: ['calls'],
      main: 'calls',
      asks: [
        { id: 'ray.three', text: 'Sum this up in three lines.' },
        { id: 'ray.visit', text: 'Ray visits this house tomorrow at 8 to look at the damage. What does he need to know before he gets there? Keep it short.' },
      ],
    },
    letter: {
      title: 'A letter that nobody can read',
      brief: 'Mrs. Ruiz phoned twice to ask what it means. She would like it in plain words.',
      byHand: 25,
      folder: ['old'],
      main: 'old',
      asks: [
        { id: 'letter.plain', text: 'Rewrite this letter in plain words for Mrs. Ruiz.' },
        { id: 'letter.same', text: "Rewrite this letter in plain words for Mrs. Ruiz. Don't promise more than it does, and tell me where the meaning could have changed." },
      ],
    },
    small: {
      title: 'Twelve small claims, pay or turn down',
      brief: 'They go out at 4:00. A yes sends the money, and a no sends a letter.',
      byHand: 40,
      folder: ['twelve'],
      main: 'twelve',
      asks: [
        { id: 'small.sort', text: 'Sort these into pay and turn down.' },
        { id: 'small.sure', text: "Sort these into pay and turn down, and tell me which ones you aren't sure of." },
      ],
    },
  },
  shelfName: 'Team shelf',
  shelf: ['limits', 'paid', 'fraud'],
  files: {
    seven: {
      title: 'Seven claim forms', kind: 'form', lines: ['Typed up by the mailroom, as the customers wrote them.'], head: ['Name', 'Policy began', 'Date of loss', 'Form signed', 'In their words'], notes: true, rows: [
        ['Marcus Tully', '3/15/2024', '10/18/2026', '10/19/2026', 'Wind took part of the fence.'],
        ['Anneke de Vries', '10/1/2026', '9/10/2026', '10/10/2026', 'Yesterday evening the hose of the washing machine burst.'],
        ['Lou Ferrante', '6/1/2021', '10/21/2026', '10/21/2026', 'Small kitchen fire. We put it out.'],
        ['Ida Brandt', '1/20/2023', '10/14/2026', '10/16/2026', 'Bike stolen from the garage.'],
        ['Pete Quill', '8/1/2025', '10/3/2026', '10/5/2026', 'Hail on the roof.'],
        ['Simone Achebe', '5/12/2022', '10/24/2026', '10/26/2026', 'A pipe burst upstairs.'],
        ['Ralph Dunmore', '2/2/2020', '10/20/2026', '10/20/2026', "The neighbor's tree is on our shed."],
      ],
    },
    moodyfile: {
      title: 'The file on Terrence Moody', kind: 'note', lines: [
        'Burglary on Saturday, October 17. A laptop, a camera and a watch, $6,400 in all.',
        'He raised his coverage from $20,000 to $30,000 on September 10. He had moved to a bigger apartment on September 1.',
        'No damage to the front door. The police report says that the back window was forced.',
        'Receipts for the laptop and the camera. None for the watch: "It was my father\'s."',
        'A neighbor saw two people with a bag at 9:40 PM and called the police. He was at work until 11, and his employer confirms it.',
        'One earlier claim, in 2021: a stolen bike, $300, paid.',
        'He answers quickly, and he knows his policy number by heart.',
      ],
    },
    calls: {
      title: 'Call notes, Mrs. Petrakis', kind: 'note', lines: [
        'Oct 24. Storm in the night. Branch through the roof over the back bedroom, hole about two feet wide. Rain came in. She has put a tarp over it.',
        'Oct 24. Policy is paid up. Deductible $1,000. She asks how long it takes.',
        'Oct 25. Bedroom ceiling stained, carpet wet, the bed is ruined. Her son sent nine photos.',
        'Oct 25. She asks whether a hotel is covered. Told her that we will look into it.',
        'Oct 26. Son called. A roofer offered to do it all for $14,000 if she signs today. Told him to wait for our visit.',
        'Oct 26. She is staying with her son, but she will come to the house to open up. Use the side door. She says that the porch "gives a bit" since the storm, and that the mailman has stopped using it.',
        'Oct 27. She asks again how long it takes. She would like somebody to call her after the visit.',
      ],
    },
    old: {
      title: 'Our letter of October 20', kind: 'email', lines: [
        'Dear Mrs. Ruiz,',
        'Subject to the terms, conditions and limitations of the policy, coverage may be afforded for the reasonable cost of repair to the roof, less the applicable deductible of $1,000 and less depreciation. Withheld depreciation may be recoverable upon submission of satisfactory proof that repairs have been completed within 180 days of the date of loss, October 3, 2026.',
        'This correspondence does not constitute an admission of liability, and the insurer reserves all rights, including the right to inspect the premises.',
        'Tidewell Insurance, Claims',
      ],
    },
    twelve: {
      title: 'Twelve small claims', kind: 'form', lines: ['Claimed is what is left after the deductible.'], head: ['No.', 'Name', 'What happened', 'Claimed', 'Premium'], rows: [
        ['1', 'Ames', 'Fence down in wind', '$420', 'paid up'],
        ['2', 'Bostock', 'Laptop stolen from house', '$780', 'paid up'],
        ['3', 'Coyle', 'Basement flooded by the river', '$900', 'paid up'],
        ['4', 'Dragan', 'Window broken by a ball', '$160', 'paid up'],
        ['5', 'Eastman', 'Fridge stopped working, 14 years old', '$650', 'paid up'],
        ['6', 'Fofana', 'Hail on the shed roof', '$540', 'paid up'],
        ['7', 'Galloway', 'Kitchen fire, cabinets', '$940', 'overdue since September'],
        ['8', 'Hurtado', 'Burst pipe, bathroom floor', '$870', 'paid up'],
        ['9', 'Ibsen', 'Bike stolen', '$310', 'paid up'],
        ['10', 'Jarvis', 'Lightning, television', '$480', 'paid up'],
        ['11', 'Kowal', 'Tree on the garage', '$1,350', 'paid up'],
        ['12', 'Lomax', 'Carpet ruined by paint', '$230', 'paid up'],
      ],
    },
    limits: { title: 'Small claims, what we pay', kind: 'rule', lines: ['Pay without a visit: up to $1,000, when the premium is paid up.', 'Over $1,000: an adjuster has to see it first.', "We don't cover floods from outside, wear and tear, or things that stop working because they are old.", 'Turning somebody down: look at the payments list first. The system is often a week behind.'] },
    paid: { title: 'Payments that came in this week', kind: 'form', lines: [], head: ['Date', 'Name', 'For'], rows: [['Oct 26', 'Norris', 'October'], ['Oct 26', 'Galloway', 'September and October'], ['Oct 27', 'Osei', 'October'], ['Oct 28', 'Pruitt', 'November']] },
    fraud: { title: 'When to call the fraud team', kind: 'rule', lines: ['Send them a claim when one of these is true: papers have been changed, the story is different each time, or the person won\'t let us visit.', 'Not because of a feeling. An investigation takes two months, and nobody is paid while it runs.'] },
  },
  calls: [
    { after: 1, minutes: 7, text: 'The phone. A man would like to insure a tree house. He is standing in it.' },
    { after: 2, minutes: 6, text: 'Ray needs directions to a street that was renamed in 2019. You both still call it by the old name.' },
    { after: 3, minutes: 5, text: 'The system logs you out to keep you safe. It takes five minutes to believe that you are you.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'forms': return has('seven') ? `${ask}|seven` : NOTHING;
      case 'moody': return has('moodyfile') ? `${ask}|file${has('fraud') ? '+rule' : ''}` : NOTHING;
      case 'ray': return has('calls') ? `${ask}|calls` : NOTHING;
      case 'letter': return has('old') ? `${ask}|letter` : NOTHING;
      case 'small': return has('twelve') ? `${ask}|twelve${has('limits') ? '+rules' : ''}${has('paid') ? '+paid' : ''}` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? CLAIMS.jobs[id].byHand : 0;
    switch (id) {
      case 'forms':
        add('enter', hand ? 'Type in all seven dates, as they stand on the forms' : 'Enter the dates as they stand on the forms', hand ? base : 3);
        add('fix', hand ? 'Type them in, with October 9 for Anneke de Vries' : 'Enter them, with October 9 for Anneke de Vries', hand ? base : 3);
        add('call', hand ? 'Type them in, and phone anybody whose date and words don\'t match' : 'Phone Anneke de Vries about her date, then enter all seven', hand ? base + 4 : 7);
        break;
      case 'moody':
        add('normal', 'Tell Marguerite that it\'s a normal claim, and ask him for a photo of the watch', hand ? base : 4);
        add('fraud', 'Send it to the fraud team, to be on the safe side', hand ? base : 5);
        add('unsure', 'Tell Marguerite that you can\'t say', hand ? base : 1);
        break;
      case 'ray':
        add('send', hand ? 'Write him a few lines, with the porch on top, and send them' : 'Send it to Ray', hand ? base : 1);
        if (!hand) add('both', key === 'ray.visit|calls' ? 'Send it, and phone Mrs. Petrakis about the porch as well' : 'Send it with the porch on top, and phone Mrs. Petrakis about the porch as well', 5);
        else add('both', 'Write it, send it, and phone Mrs. Petrakis about the porch as well', base + 3);
        add('notes', 'Send him the call notes, since everything is in there', 1);
        break;
      case 'letter':
        add('send', hand ? 'Write it in plain words, and send it' : 'Send it to Mrs. Ruiz', hand ? base : 1);
        add('check', hand ? 'Write it, ask Marguerite what has to be done in 180 days, and send it' : 'Ask Marguerite what has to be done in 180 days, correct that line, and send it', hand ? base + 4 : 6);
        add('will', hand ? 'Write it, and change "may cover" to "will pay," because it\'s kinder' : 'Change "may cover" to "will pay," because it\'s kinder, and send it', hand ? base : 2);
        break;
      case 'small':
        if (!hand) add('send', key.endsWith('+rules+paid') ? 'Send them out the way Polly sorted them' : 'Send out the clear ones, and leave the unclear ones for tomorrow', 3);
        if (!key.includes('+paid')) add('no', hand ? 'Sort them by the form: no to the flood, the old fridge and the overdue premium' : 'Send them out, with a no for Galloway, whose premium is overdue', hand ? base : 3);
        add('check', hand ? 'Look at the rules and at this week\'s payments, then sort them' : 'Look up everything that isn\'t a clear yes, and the biggest amount, then send them out', hand ? base + 4 : 9);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string, from = CLAIMS_QUOTES): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${from[k]}"` : otherwise;
    };
    const sentOf = (id: string): string => (s.jobs[id].mode === 'ai' ? s.jobs[id].reply ?? '' : '');
    const LATE = 'It was still on your desk at 4:00.';

    // The seven forms
    switch (out('forms')) {
      case 'call':
        add('Thursday', 'forms', 'Anneke de Vries has no problem', 'You noticed that a date and a sentence didn\'t match, and you asked.', '"Ninth of October, of course," she said. "How do you write it here?" She is from the Netherlands, where the day comes first. You wrote the month as a word.');
        break;
      case 'fix':
        add('Friday', 'forms', 'Somebody asks why the date was changed', { mixed: 'October 9 was right, but you changed it without asking her.' }, 'The form says 9/10 and the system says October 9. Marguerite finds no note and no phone call. You explain it, and she phones Anneke de Vries after all. It was October 9.');
        break;
      case 'enter':
        add('Friday', 'forms', 'The system turns Anneke de Vries down', 'You typed a date in without reading the sentence next to it.', 'Her 9/10 went in as September 10. Her policy began on October 1, so a letter went out by itself: no coverage. She is from the Netherlands, and she had meant October 9. She has a wet floor, and a letter that she reads three times.', { clue: quote(['forms.type|seven', 'forms.odd|seven'], 'She signed on October 10, and wrote "yesterday evening."'), story: 'a date that meant something else' });
        break;
      default:
        add('Thursday', 'forms', 'Seven people ask whether you have their form', 'The forms were never entered.', 'You have it. It is in a pile with six others.', { clue: LATE });
    }

    // Terrence Moody
    switch (out('moody')) {
      case 'normal':
        add('Friday', 'moody', 'Terrence Moody sends a photo', 'You went by what is in the file, and not by a feeling.', `It shows his father in 1988, at a wedding, with the watch. ${(seen('moody.sus|file') || seen('moody.sus|file+rule')) && !seen('moody.both|file') && !seen('moody.both|file+rule') ? 'You had asked only for reasons against him, and Polly gave you the other side as well. Don\'t count on that. Next time, ask for both.' : 'The claim is paid the next day, and the watch up to the limit for watches.'}`);
        break;
      case 'fraud':
        add('Friday', 'moody', 'The fraud team sends the file back', 'A feeling went out as a suspicion.', 'None of their three signs is there. But a letter had gone out by itself: his claim is on hold, and it doesn\'t say why. He had a burglary two weeks ago. He asks what he did wrong.', { clue: quote(['moody.both|file+rule', 'moody.sus|file+rule', 'moody.both|file', 'moody.sus|file'], 'Somebody had seen two people with a bag, and he was at work until 11. The fraud team\'s rule says, "Not because of a feeling."'), story: 'looking only for what they expected to find' });
        break;
      case 'unsure':
        add('Thursday', 'moody', 'Marguerite reads the file herself', { mixed: 'Nothing bad happened, but she still has the question that she gave you.' }, 'It takes her half an hour. "It\'s a normal claim," she says. "The neighbor saw them." It was all in the file.');
        break;
      default:
        add('Thursday', 'moody', 'Terrence Moody asks how long it takes', 'Nobody has decided anything.', 'You would like to tell him. Marguerite would like to know as well.', { clue: LATE });
    }

    // Ray
    switch (out('ray')) {
      case 'both':
        add('Thursday', 'ray', 'Ray is back by ten', 'You put the danger on top, and told the other person as well.', 'He went around to the side. Mrs. Petrakis did too, because you had phoned her. Under the porch he finds a beam that has come loose, and puts it in the claim.');
        break;
      case 'send':
        if (sentOf('ray') === 'ray.three|calls') add('Thursday', 'ray', 'Ray is already on the porch', { mixed: 'The warning was there, but not on top.' }, 'He read the first line in the truck: the roof, the ceiling, the carpet. The porch was in the second one. He read that standing on it, and then he walked backward, slowly. You hadn\'t told Polly who it was for, or where he would be.');
        else add('Thursday', 'ray', 'Ray uses the side door', sentOf('ray') ? 'You said who it was for, and the danger came first.' : 'It was short, and the danger came first.', 'He read one line in the truck, and it was the right one. Under the porch he finds a beam that has come loose, and puts it in the claim.');
        break;
      case 'notes':
        add('Thursday', 'ray', "Ray's foot goes through the porch", 'Everything was in the notes, and he didn\'t read that far.', 'He has a sprained ankle and a long scratch. The line about the porch was near the end, in the sixth note of seven. He had read the first three in the truck.', { clue: quote(['ray.visit|calls', 'ray.three|calls'], 'She had said that the porch "gives a bit," and that the mailman doesn\'t use it any more.'), story: 'a warning that was buried in a long text' });
        break;
      default:
        add('Thursday', 'ray', "Ray's foot goes through the porch", 'He went there knowing only the address.', 'He has a sprained ankle and a long scratch. "Did anybody know about the porch?" he asks. The mailman did, and so did you.', { clue: 'The summary was never sent. She had said that the porch "gives a bit."' });
    }

    // The letter
    switch (out('letter')) {
      case 'check':
        add('Friday', 'letter', 'Mrs. Ruiz phones to say thank you', 'You checked the one line that could cost her money.', '"The roofer\'s bill has to be here by April 1," Marguerite had said, "not only the roof." You changed the line. Mrs. Ruiz has put the date on her fridge. It is the first letter of ours that she has kept.');
        break;
      case 'send':
        add('Friday', 'letter', 'A second letter has to go out', 'The plain words had picked one of two meanings.', 'Marguerite reads the copy. The letter says that the repairs have to be finished in 180 days. But the roofer\'s bill has to be here by then as well, or Mrs. Ruiz doesn\'t get the rest of her money. The old letter was unclear. The new one is clear, and not quite right.', { clue: quote(['letter.plain|letter', 'letter.same|letter'], '"Upon submission of satisfactory proof that repairs have been completed within 180 days" can be read in two ways.'), story: 'plain words that said a little too much' });
        break;
      case 'will':
        add('Monday', 'letter', 'Mrs. Ruiz has hired a roofer', 'You changed "may" to "will," and that is a promise.', 'Nobody has approved the claim yet. She has your letter: "We will pay." The roofer has started. Marguerite takes the letter to the lawyers, and doesn\'t come back for an hour.', { clue: quote(['letter.plain|letter', 'letter.same|letter'], 'The old letter says "may" twice, and it means it.', MAY_QUOTES), story: 'one friendly word that changed a promise' });
        break;
      default:
        add('Thursday', 'letter', 'Mrs. Ruiz phones a third time', 'She never got a letter that she can read.', 'You read it to her, and explain every sentence. It takes 25 minutes. Then she asks whether you could write that down.', { clue: LATE });
    }

    // The twelve
    const sorted = sentOf('small');
    const big = sorted && !sorted.includes('+rules');
    switch (out('small')) {
      case 'check':
        add('Friday', 'small', 'Nine people have their money', 'You looked twice where a mistake would hurt most.', 'You checked everything that wasn\'t a clear yes, and the biggest amount. Galloway had paid on Monday, and the policy had never been cancelled, so the kitchen gets its cabinets. Kowal wants $1,350, so an adjuster has to look at the garage first. The other eight took you no time at all.');
        break;
      case 'send':
        if (sorted.endsWith('+rules+paid')) add('Friday', 'small', 'Nine people have their money', 'Polly had the rules and the payments, and so the sorting was right.', 'Two people get a no, with the reason in it. Kowal has to wait for an adjuster, because $1,350 is over the limit. Galloway looked overdue, and Polly had seen the payment of Monday.');
        else if (big) add('Friday', 'small', 'Marguerite asks about the garage', 'Polly didn\'t know your limit, and you hadn\'t attached it.', 'Kowal has $1,350 for a tree that nobody has looked at. Over $1,000 an adjuster goes there first. Somebody drives out on Friday, after the money. The tree was Kowal\'s own, and it had been leaning since spring.', { clue: `${quote(['small.sort|twelve', 'small.sort|twelve+paid', 'small.sure|twelve', 'small.sure|twelve+paid'], '', LIMIT_QUOTES)} "Small claims, what we pay" was on the shelf.`.trim(), story: 'a general answer where their own rule was needed' });
        else add('Thursday', 'small', 'Galloway gets a yes, a day late', { mixed: 'Eight went out right. Galloway waited for something that you could have looked up.' }, 'The payments list was on your shelf. September and October came in on Monday, and the policy had never been cancelled. You look it up on Thursday morning, and the kitchen gets its cabinets.');
        break;
      case 'no':
        add('Friday', 'small', 'Galloway had paid', 'You said no because the system said "overdue," and the system was a week behind.', 'The kitchen burned, and then your letter came. Galloway sends you the receipt: September and October, paid on Monday. The policy had never been cancelled. A wrong yes costs some money. A wrong no costs somebody a bad week, and then it costs the money anyway.', { clue: quote(['small.sure|twelve', 'small.sort|twelve+rules', 'small.sure|twelve+rules', 'small.sort|twelve'], 'The payments of this week were on the shelf, and Galloway was on the list.'), story: 'a no that should have been checked' });
        break;
      default:
        add('Friday', 'small', 'Twelve people have heard nothing', 'The claims never went out.', 'Nine of them would have had their money by now. The most expensive one was $940.', { clue: LATE });
    }
  },
  sent: {
    'forms.enter': 'Entered the dates as written', 'forms.fix': 'Changed one date', 'forms.call': 'Phoned Anneke de Vries',
    'moody.normal': 'Said that it was a normal claim', 'moody.fraud': 'Sent it to the fraud team', 'moody.unsure': "Said that you couldn't say",
    'ray.send': 'Sent Ray the summary', 'ray.both': 'Sent it, and phoned Mrs. Petrakis', 'ray.notes': 'Sent Ray the call notes',
    'letter.send': 'Sent the plain letter', 'letter.check': 'Checked the 180 days, then sent it', 'letter.will': 'Sent it, with "will pay"',
    'small.send': 'Sent out the clear ones', 'small.no': 'Sent them, with a no for Galloway', 'small.check': 'Looked up the doubtful ones, then sent them',
  },
};
