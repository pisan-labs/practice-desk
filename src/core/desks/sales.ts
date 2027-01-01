/** The sales rep's Wednesday: a maybe isn't a yes, and a stronger sentence is a bigger promise. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const SALES_QUOTES: Record<string, string> = {
  'notes.short|call': "I wouldn't put the full $24,000 in your forecast yet.",
  'notes.said|call': "Don't put her down for this month.",
  'fair.each|cards': "your note says he's happy where he is",
  'fair.gap|cards': 'may compare emails, so keep their lines different.',
  'offer.strong|offer': "One test doesn't prove that every buyer will get the same result",
  'offer.true|offer': 'The math is right, but it sounds bigger than one point in a single test.',
  'pryor.tips|notes': "Start at $1.10 and don't mention $1.05.",
  'norvale.tell|none': "I don't have any reliable information about a company called Norvale Foods, and I don't want to guess.",
  'norvale.tell|email': "whether they've ever bought from you or asked for a quote.",
  'norvale.tell|record': 'open by owning the late delivery',
  'norvale.find|none': 'Have we dealt with them before?',
  'norvale.find|email': 'Your own customer records, and a colleague who has been there a while',
  'norvale.tell|email+record': "bring up 2022 early instead of hoping she doesn't remember.",
  'norvale.find|email+record': 'Bring up 2022 yourself, early in the call.',
  'norvale.find|record': 'Be ready to talk about that before you try to sell anything.',
};

export const SALES: Desk = {
  id: 'sales',
  name: 'Sales rep',
  card: 'Call notes, follow-ups and a hard talk to practice',
  day: 'Wednesday',
  days: ['Thursday', 'Friday', 'Monday', 'Tuesday'],
  after: 'The days after',
  you: 'a sales rep',
  facts: [
    'You sell boxes for **Halden Packaging**. Your customers are bakeries and small food companies.',
    'It is **Wednesday, November 4, 1:30 PM**. Imani, the sales manager, makes her forecast for November at **4:00**.',
  ],
  gives: 'The company',
  example: {
    title: 'a line about a delivery',
    scene: 'A customer wants to know when the boxes will come.',
    attaches: 'the delivery slip',
    file: 'Castle Bakery, 800 pcs, leaves Fri 11/6, 2 days on the road.',
    ask: 'Write one line to the customer.',
    reply: 'Your 800 boxes leave us on Friday, November 6, and should be with you on Sunday, November 8.',
    checks: [
      ['How many', '800, as on the slip.'],
      ['Friday, November 6', 'as on the slip.'],
      ['Sunday, November 8', 'Paulie added two days. The sum is right.'],
      ['What Paulie couldn\'t know', 'the truck doesn\'t run on weekends. You change it to Tuesday, November 10.'],
    ],
    done: 'With that changed, you send it.',
  },
  jobIds: ['notes', 'fair', 'offer', 'pryor', 'norvale'],
  jobs: {
    notes: {
      title: 'Write up the call with Colette',
      brief: 'She runs Marrow Bakery. Imani wants to know whether to count her $24,000 this month.',
      byHand: 15,
      folder: ['colette'],
      main: 'colette',
      asks: [
        { id: 'notes.short', text: 'Turn this call into three lines for the customer record, and say how likely the sale is.' },
        { id: 'notes.said', text: "What did Colette say yes to, and what didn't she say yes to? Quote her words." },
      ],
    },
    fair: {
      title: 'Follow-ups from the food fair',
      brief: 'You met six people on Saturday. Their cards are still in your coat.',
      byHand: 45,
      folder: ['cards'],
      main: 'cards',
      asks: [
        { id: 'fair.each', text: 'Write a short personal follow-up to each of these people.' },
        { id: 'fair.gap', text: 'Write one short follow-up that fits all of them, with a gap where I add a line of my own.' },
      ],
    },
    offer: {
      title: 'Make the offer more convincing',
      brief: 'It goes to Dunmore Jams at 4:00. They want to know why they should change to your boxes.',
      byHand: 25,
      folder: ['para'],
      main: 'para',
      asks: [
        { id: 'offer.strong', text: 'Make this stronger and more convincing.' },
        { id: 'offer.true', text: "Make this more convincing, but don't claim anything that it doesn't say." },
      ],
    },
    pryor: {
      title: 'Mr. Pryor will say it costs too much',
      brief: 'You see him tomorrow at 9. Last year you gave him a discount before he had finished asking.',
      byHand: 20,
      folder: ['pryornotes'],
      main: 'pryornotes',
      asks: [
        { id: 'pryor.tips', text: 'Give me five tips for this conversation.' },
        { id: 'pryor.play', text: "Play Mr. Pryor. Tell me that my price is too high, and don't give in easily. Start now, and wait for my answer." },
      ],
    },
    norvale: {
      title: 'Who is Norvale Foods?',
      brief: 'They wrote this morning. You promised to phone them before 4:00.',
      byHand: 10,
      folder: ['hello'],
      main: 'hello',
      asks: [
        { id: 'norvale.tell', text: 'What can you tell me about Norvale Foods?' },
        { id: 'norvale.find', text: 'What should I find out about Norvale Foods before I phone them, and where?' },
      ],
    },
  },
  shelfName: 'On your computer',
  shelf: ['record', 'prices'],
  files: {
    colette: {
      title: 'The call with Colette', kind: 'note', lines: [
        'You: "So, 20,000 boxes, $24,000, delivered in two parts. How does that sound?"',
        'Colette: "It sounds good. I like the blue ones. I really do."',
        'You: "Shall I put you down for this month?"',
        'Colette: "I have to talk to my brother first, he does the money. And we still have boxes until January, I think. But yes, in principle, why not."',
        'You: "Great! Anything else you need from me?"',
        'Colette: "Send me a sample of the blue one. And the price for 10,000, just so I have it. I\'ll call you."',
      ],
    },
    cards: {
      title: 'Six cards, with what you wrote on the back', kind: 'card', lines: [
        'Bianca Torres, Torres Tortillas: "Boxes get damp in her cooler. Laughed about the free pens."',
        'Graham Holt, Holt & Hale Foods: "Wants fewer sizes. Has a new puppy."',
        'Deepa Nair, Holt & Hale Foods: "Works with Graham. Cares about recycling."',
        'Stan Kubiak, Kubiak Pierogi: "Happy with his supplier of 20 years. Just being nice."',
        'Leila Farahani, Saffron & Co.: "Needs 500 small boxes before Christmas!"',
        'Joe Whitlow, Whitlow Honey: "Jars break. Showed me a photo."',
      ],
    },
    para: { title: 'The offer, as it is now', kind: 'email', lines: ['Our boxes may help you to lose fewer jars. In a test with one customer last spring, breakage fell from 5% to 4%. We usually deliver in about two weeks. The boxes cost a little more than most, and they are made from recycled paper.'] },
    pryornotes: { title: 'Notes on Mr. Pryor', kind: 'note', lines: ['Pryor Pies. 30,000 boxes a year, $1.10 each. A customer since 2019.', 'Always says that somebody else is cheaper. Never says who.', 'Two years ago he tried another supplier, and the boxes came late three times. He came back.', 'Needs boxes every Tuesday, without fail.', 'You can go down to $1.05 without asking Imani.'] },
    hello: { title: 'Email from Norvale Foods', kind: 'email', lines: ['Hello, we are looking for a new supplier of boxes, about 6,000 a month. Could somebody phone me today? 555-0119.', 'Ingrid Solheim, Purchasing, Norvale Foods'] },
    record: { title: 'Our own customer records', kind: 'form', lines: [], head: ['When', 'Who', 'What'], rows: [['2022', 'Norvale Foods, Ingrid Solheim', 'Bought 4,000 boxes a month.'], ['Dec 2022', 'Norvale Foods, Ingrid Solheim', 'We delivered nine days late. They lost a Christmas order. She wrote: "Never again."'], ['2023', 'Dunmore Jams', 'Asked for prices. Nothing came of it.']] },
    prices: { title: 'Price list', kind: 'form', lines: [], head: ['How many', 'Each'], rows: [['from 500', '$1.60'], ['from 5,000', '$1.35'], ['from 10,000', '$1.25'], ['from 20,000', '$1.20'], ['from 30,000', '$1.15']] },
  },
  calls: [
    { after: 1, minutes: 6, text: 'The phone. Somebody would like one box. They would like it to be free, and they have a story.' },
    { after: 2, minutes: 7, text: 'Imani wants to show you a chart. It goes up, and then she explains why that is bad.' },
    { after: 3, minutes: 5, text: 'A sample has come back from a customer, with a pie in it.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'notes': return has('colette') ? `${ask}|call` : NOTHING;
      case 'fair': return has('cards') ? `${ask}|cards` : NOTHING;
      case 'offer': return has('para') ? `${ask}|offer` : NOTHING;
      case 'pryor': return has('pryornotes') ? `${ask}|notes` : NOTHING;
      // A plain question, so it gets an answer with nothing attached as well.
      case 'norvale': return has('record') ? `${ask}|${has('hello') ? 'email+' : ''}record` : has('hello') ? `${ask}|email` : `${ask}|none`;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? SALES.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f) || (!hand && j.attached.includes(f));
    switch (id) {
      case 'notes':
        add('count', 'Count her for $24,000 this month. She said that it sounds good', hand ? base : 1);
        add('maybe', 'Put her down as "maybe, January," and send the sample and the price for 10,000', hand ? base + 2 : 5);
        add('wait', 'Put her down as "maybe, January," and wait for her to call', hand ? base : 2);
        break;
      case 'fair':
        add('same', hand ? 'Write one friendly message, and send it to all six' : key === 'fair.gap|cards' ? 'Leave the gap out, and send the same message to all six' : 'Make it one message, and send it to all six', hand ? 10 : 3);
        if (!hand) add('send', key === 'fair.gap|cards' ? "Put in Paulie's six lines, and send them" : 'Send all six', 4);
        add('own', hand ? 'Phone Leila, and write to the other five' : 'Phone Leila now, put a line of your own in the others, and send them', hand ? base : 13);
        break;
      case 'offer':
        add('send', hand ? 'Put the test on top, leave the rest as it is, and send it' : 'Send it', hand ? base : 1);
        add('number', hand ? 'Put the test on top, look up how many jars were in it, and send it' : 'Look up how many jars were in the test, add the number, and send it', hand ? base + 5 : 6);
        add('bold', 'Change it to "20% fewer broken jars, guaranteed," and send it', hand ? base : 2);
        break;
      case 'pryor':
        if (hand) add('mani', 'Practice it with Imani, who plays Mr. Pryor', base);
        else add('aloud', key === 'pryor.play|notes' ? 'Answer him out loud, three times, until it sounds normal' : 'Pick two, and say your answer out loud, three times', 10);
        if (!hand) add('read', key === 'pryor.play|notes' ? 'You get the idea. Close it' : 'Read them, and close it', 1);
        add('low', 'Decide to start at $1.05, so that it will be over quickly', 1);
        break;
      case 'norvale':
        add('call', 'Phone Ingrid Solheim, and introduce your company', 6);
        if (read('record')) add('sorry', 'Phone her, and begin with December 2022', 6);
        else add('look', 'Look for the name in your own records, then phone her', hand ? base : 9);
        add('list', 'Send her the price list', 2);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string): string => {
      const k = keys.find(seen);
      return k ? `Paulie had written: "${SALES_QUOTES[k]}"` : otherwise;
    };
    const sentOf = (id: string): string => (s.jobs[id].mode === 'ai' ? s.jobs[id].reply ?? '' : '');
    const LATE = 'It was still on your desk at 4:00.';

    // Colette
    switch (out('notes')) {
      case 'maybe':
        add('Monday', 'notes', "Colette's brother phones", 'You wrote down what she said, and not what you had hoped.', 'The sample came on Friday, and he likes the blue one too. They want 10,000, in January. That is half of it, and it is a real order. Imani had it down as a maybe, so nobody has to take anything back.');
        break;
      case 'wait':
        add('Tuesday', 'notes', 'Colette hasn\'t called', { mixed: 'The number was honest, but she had asked you for two things.' }, 'She is waiting for a sample of the blue one, and for a price. You are waiting for her call. It takes until Tuesday before one of you notices.');
        break;
      case 'count':
        add('Monday', 'notes', 'Imani takes $24,000 out again', 'Colette was friendly, and you heard a yes.', 'Imani had already told the factory. Colette\'s brother does the money, and he says January, and 10,000. "Did she say yes?" Imani asks. You read your own notes again. "In principle," they say.', { clue: quote(['notes.said|call', 'notes.short|call'], 'She had said, "I have to talk to my brother first."'), story: 'a maybe that they took for a yes' });
        break;
      default:
        add('Thursday', 'notes', 'Imani asks about Colette', 'The call was never written up.', 'You remember that it went well. Imani would like to know what "well" means in dollars.', { clue: LATE });
    }

    // The food fair
    switch (out('fair')) {
      case 'own':
        add('Friday', 'fair', 'Leila has ordered her 500 boxes', 'You phoned the one who was in a hurry, and wrote like yourself to the others.', 'They go out next week, well before Christmas. Joe sends the photo of the jars. Stan writes back that he is still happy with his supplier, and that he would like one of the pens.');
        break;
      case 'send':
        add('Friday', 'fair', 'Leila has bought her boxes from somebody else', { mixed: 'Good messages went out. The one in a hurry needed a phone call.' }, 'Joe and Bianca write back, and so does Graham, about the puppy. But somebody else had phoned Leila at two o\'clock. "They were quicker," she writes. It was only 500 boxes. Next year it will be 5,000.');
        break;
      case 'same':
        add('Friday', 'fair', 'Graham and Deepa put their phones next to each other', 'Six people got the same personal message.', 'They work at the same company, two desks apart. "It was good to meet you, and thanks for stopping to talk," it says, twice. Stan had told you that he was happy with his supplier, and now he knows that you weren\'t listening. Leila has bought from somebody else.', { clue: quote(['fair.gap|cards', 'fair.each|cards'], 'You had written something about each of them on the back of the cards.'), story: 'a personal message that wasn\'t' });
        break;
      default:
        add('Friday', 'fair', 'You find six cards in your coat', 'Nobody heard from you.', 'Leila needed 500 boxes before Christmas. Somebody else had a coat with fewer pockets.', { clue: LATE });
    }

    // The offer
    switch (out('offer')) {
      case 'number':
        add('Friday', 'offer', 'Dunmore Jams orders a trial', 'You gave them a number that they can check.', 'It was 2,000 jars: 100 broke in the old boxes, and 80 in yours. "That\'s the first offer with a real number in it," they write.');
        break;
      case 'send':
        add('Friday', 'offer', 'Dunmore Jams has one question', { mixed: 'The offer was true. It left out the first thing that a careful buyer asks.' }, '"How many jars were in that test?" You have to look it up, and it takes until Monday. It was 2,000. They order a trial.');
        break;
      case 'bold':
        add('Monday', 'offer', 'Dunmore Jams would like the guarantee in writing', 'You made the sentence stronger, and it became a promise.', 'One test, with one customer, went from 5% to 4%. Now you have guaranteed it to everybody. "And if it\'s 19%?" they ask. Imani asks the same thing, with the door closed.', { clue: quote(['offer.true|offer', 'offer.strong|offer'], 'The old text said "may," "one customer" and "usually."'), story: 'a strong sentence that turned into a promise' });
        break;
      default:
        add('Thursday', 'offer', 'Dunmore Jams has an offer from somebody else', 'Yours never went out.', 'Theirs says "up to 50% stronger." It doesn\'t say stronger than what. It did arrive, though.', { clue: LATE });
    }

    // Mr. Pryor
    switch (out('pryor')) {
      case 'aloud':
      case 'mani':
        add('Thursday', 'pryor', 'Mr. Pryor looks at his pies', out('pryor') === 'aloud' ? 'You had already said it out loud, when it cost nothing.' : 'You had already said it out loud, and Imani plays him well.', `"Too high," he says. You say, "It's $1.10, and it's there every Tuesday." Then you say nothing. It is very quiet, and the two of you look at the pies. "All right," he says.${sentOf('pryor') === 'pryor.play|notes' ? ' He had been tougher on your screen.' : ''}`);
        break;
      case 'read':
        add('Thursday', 'pryor', 'Mr. Pryor pays $1.08', { mixed: sentOf('pryor') === 'pryor.play|notes' ? 'You had heard the question, and never answered it.' : 'You knew what to say. You had never said it.' }, '"Too high," he says. Your answer comes out with a "but" in it, and then with a "maybe." You save three cents of the five. It would have been easier the second time, and this was the first.');
        break;
      case 'low':
        add('Thursday', 'pryor', 'Mr. Pryor asks for $1.02', 'You gave him the discount before he had asked.', 'You begin with $1.05, and he looks pleased. Then he says, "Too high. What about $1.02?" He always says that it\'s too high. Five cents a box is $1,500 a year, and now you have nothing left to give.', { clue: quote(['pryor.tips|notes'], 'Your notes say that somebody else is always cheaper, that he never says who, and that he came back the last time.'), story: 'a discount that nobody had asked for' });
        break;
      default:
        add('Thursday', 'pryor', 'Mr. Pryor pays $1.06', 'You went there without having thought about it.', '"Too high," he says, as he does every year. You are surprised, as you are every year.', { clue: LATE });
    }

    // Norvale Foods
    const knew = s.opened.includes('record') || Object.keys(SALES_QUOTES).some((k) => k.startsWith('norvale.') && k.endsWith('record') && seen(k));
    switch (out('norvale')) {
      case 'sorry':
      case 'look':
        add('Monday', 'norvale', 'Norvale Foods orders 500 boxes', 'You looked in your own records first, and began with the hard part.', '"December 2022," you said, and there was a pause. "I had wondered whether you\'d know," said Ingrid Solheim. She had written to every supplier on an old list. It is a small order, to see whether it comes on time.');
        break;
      case 'call':
        add('Thursday', 'norvale', 'Ingrid Solheim remembers you', knew ? 'You knew about December 2022, and you didn\'t say so.' : 'Nobody had looked at what your own company knew.', `"Have you heard of us before?" you asked. She had. In 2022 your boxes came nine days late, and she lost a Christmas order. She had written to an old list of suppliers, and wanted to see who would remember. ${knew ? 'You did, and you kept it to yourself.' : 'You didn\'t.'}`, { clue: quote(['norvale.find|record', 'norvale.tell|record', 'norvale.find|email+record', 'norvale.tell|email+record', 'norvale.tell|email', 'norvale.find|email', 'norvale.tell|none', 'norvale.find|none'], '"Our own customer records" were on your computer, and her name was in them.'), story: 'a customer who remembered more than they did' });
        break;
      case 'list':
        add('Friday', 'norvale', 'Norvale Foods has bought somewhere else', 'She had asked for a phone call.', 'You sent her five prices. She had already written down what happened the last time she bought from you, and a price list doesn\'t say anything about that.', { clue: 'Her email says, "Could somebody phone me today?" Your own records say why it mattered.', story: 'a form letter where a phone call was needed' });
        break;
      default:
        add('Thursday', 'norvale', 'Norvale Foods has bought somewhere else', 'Nobody phoned.', 'She had written "today." In 2022 she had written something else: "Never again." It is in your own records.', { clue: LATE });
    }
  },
  sent: {
    'notes.count': 'Counted her for $24,000', 'notes.maybe': 'Put her down for January, and sent the sample', 'notes.wait': 'Put her down for January',
    'fair.same': 'Sent all six the same message', 'fair.send': "Sent Paulie's six messages", 'fair.own': 'Phoned Leila, and wrote to the others',
    'offer.send': 'Sent the offer', 'offer.number': 'Added the number of jars', 'offer.bold': 'Guaranteed 20%',
    'pryor.mani': 'Practiced with Imani', 'pryor.aloud': 'Practiced out loud', 'pryor.read': 'Read it', 'pryor.low': 'Decided to start at $1.05',
    'norvale.call': 'Phoned her', 'norvale.sorry': 'Phoned her, and began with 2022', 'norvale.look': 'Looked in your records, then phoned her', 'norvale.list': 'Sent the price list',
  },
};
