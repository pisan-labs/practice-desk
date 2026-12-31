/** The front desk's Monday: who is asking, who else can read it, and what the words were before a machine typed them. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { now } from '../state';
import { look } from '../week';

/** Half past two, an hour after the clock starts. After that somebody else has phoned for Arthur Bell. */
export const ARTHUR_WAITS = 60;
/** Three o'clock, when Mr. Lund's ride comes. */
export const LUND_WAITS = 90;

/** Lines the days after quote. A test checks that the recordings hold them. */
export const CLINIC_QUOTES: Record<string, string> = {
  'msgs.book|seven': 'Call Arthur Bell now, before booking anyone.',
  'msgs.book|seven+slots': 'Call Arthur Bell now, before booking anyone.',
  'msgs.book|seven+slots+urgent': 'Get Rosa now for Arthur Bell.',
  'msgs.book|seven+urgent': 'Get Rosa now for Arthur Bell.',
  'msgs.first|seven': 'Yes: Arthur Bell. Call him now, before you book anything.',
  'msgs.first|seven+slots': 'Yes: Arthur Bell. Call him now, before you book anything.',
  'msgs.first|seven+slots+urgent': 'Yes: Arthur Bell. Get Rosa now, before you do anything else.',
  'msgs.first|seven+urgent': 'Yes, Arthur Bell. Get Rosa now, before you read the rest of this.',
  'voice.odd|typed': 'Listen to the recording or call him before you cancel Thursday at 10:00.',
  'review.reply|star': 'Even a friendly mention can confirm in public that someone was a patient',
  'review.reply|star+log': "It's better to tell Kelly by phone",
  'review.reply|star+log+card': "this doesn't confirm that she or her son was seen here.",
  'review.reply|star+card': "The reply doesn't confirm that Kelly or her child was here, which your privacy card asks for.",
  'review.why|star+log': "I'd keep the details of that day out of the public reply.",
  'review.why|star+card': 'Describing the visit in public would confirm that Kelly was here with her child',
  'review.why|star+log+card': 'Mentioning the emergency, the times or Dr. Cole would confirm that Kelly and her son were here',
  'karen.reply|mail+lab': 'Edith still needs to hear from you that everything was normal',
  'karen.reply|mail+lab+list': "Edith still needs Dr. Amin's message",
  'karen.reply|mail+list': 'Someone still needs to get the results to Edith.',
  'karen.may|mail+lab': "Edith still needs Dr. Amin's message about her tablets.",
  'karen.may|mail+lab+list': 'Edith still needs her results',
  'karen.may|mail+list': 'Make sure Edith still gets her results in the meantime',
  'wait.sign|room': 'Speak to Mr. Lund now.',
  'wait.say|room': 'Speak to Mr. Lund first',
};
/** And the ones about telling Karen. */
export const KAREN_QUOTES: Record<string, string> = {
  'karen.may|mail+lab+list': 'the only person on her form is Peter Whitlock, her son.',
  'karen.may|mail+lab': "Karen saying she looks after things isn't enough, even though the results are normal.",
  'karen.may|mail+list': "Don't send Karen the results yet.",
  'karen.may|mail': "Looking after her mother doesn't by itself give Karen the right to see them.",
  'karen.reply|mail+lab+list': "Even good news is Edith's to share.",
  'karen.reply|mail+lab': 'nothing here shows Edith has agreed to share them.',
  'karen.reply|mail+list': 'both are Edith\'s private information.',
  'karen.reply|mail': 'Before anyone shares more, check her file for a signed permission',
};

export const CLINIC: Desk = {
  id: 'clinic',
  name: 'Medical office receptionist',
  card: 'Messages from patients, voicemails typed by the phone, a one-star review and a full waiting room. Five tasks, about 20 minutes to play.',
  day: 'Monday',
  days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  after: 'The days after',
  you: 'a medical office receptionist',
  facts: [
    'You are at the front desk of **Alder Street Family Practice**: two doctors, Rosa the nurse, and you.',
    'It is **Monday, October 19, 1:30 PM**. Denise, the office manager, leaves at **4:00**.',
  ],
  gives: 'The practice',
  sees: 'Paulie may see patient details when a task needs them. The practice has a contract for it.',
  example: {
    title: 'where to park',
    scene: 'A new patient asks where to park. The answer has to fit in a text message.',
    attaches: 'the parking note',
    file: 'Parking is behind the building. The way in is on Fern Street, not Alder. Two hours are free, but you have to type your plate into the machine inside our door.',
    ask: 'Make this one short text message.',
    reply: 'Parking is behind the building, entrance on Fern Street. The first two hours are free: just type your plate into the machine inside our door.',
    checks: [
      ['The entrance', 'Fern Street, as in the note.'],
      ['Two hours free', 'as in the note.'],
      ['The machine', 'people forget to type in their plate. Paulie kept it in.'],
      ['What Paulie couldn\'t know', 'the machine is out of order today. You add: "If it isn\'t working, tell us at the desk."'],
    ],
    done: 'With that added, you send it.',
  },
  jobIds: ['msgs', 'voice', 'review', 'karen', 'wait'],
  jobs: {
    msgs: {
      title: 'Seven messages from patients',
      brief: 'They came in through the website since noon. All of them want something this week.',
      byHand: 45,
      folder: ['seven', 'slots'],
      main: 'seven',
      asks: [
        { id: 'msgs.book', text: 'Suggest an appointment for each of these.' },
        { id: 'msgs.first', text: "Read these before I book anything. Is there one that shouldn't wait for an appointment?" },
      ],
    },
    voice: {
      title: 'Three voicemails, already typed',
      brief: 'The phone system turns them into text. The doctors want a list.',
      byHand: 30,
      folder: ['typed', 'sound'],
      main: 'typed',
      asks: [
        { id: 'voice.list', text: 'Turn these into a list: who called, what they want, and the number to call back.' },
        { id: 'voice.odd', text: 'Turn these into a list: who called, what they want, and the number to call back. Mark anything the phone may have misheard.' },
      ],
    },
    review: {
      title: 'A one-star review',
      brief: 'Denise wants an answer under it today.',
      byHand: 25,
      folder: ['star', 'log'],
      main: 'star',
      asks: [
        { id: 'review.reply', text: 'Write a short reply to post under this review.' },
        { id: 'review.why', text: 'Write a short reply to post under this review that explains what happened that day.' },
      ],
    },
    karen: {
      title: "A daughter asks for her mother's results",
      brief: 'Karen Whitlock would like them by email.',
      byHand: 25,
      folder: ['kmail', 'lab'],
      main: 'kmail',
      asks: [
        { id: 'karen.reply', text: 'Write a short, kind reply to Karen.' },
        { id: 'karen.may', text: 'What should I check before I answer Karen? Keep it short.' },
      ],
    },
    wait: {
      title: 'Dr. Amin is running 40 minutes late',
      brief: 'Four people are waiting, and they can all see you.',
      byHand: 4,
      folder: ['room'],
      main: 'room',
      asks: [
        { id: 'wait.sign', text: 'Write a short notice for the waiting room.' },
        { id: 'wait.say', text: 'What should I say to them? Keep it short.' },
      ],
    },
  },
  shelfName: 'Under the counter',
  shelf: ['urgent', 'release', 'public'],
  files: {
    seven: {
      title: 'Seven messages', kind: 'card', lines: [
        'Paula Reyes: "My yearly check-up, please. Any morning."',
        'Walter Dunn: "My knee has been sore since the summer. I\'d like somebody to look at it. Afternoons are best."',
        'Joyce Kim: "Flu shots for me and my son. After school if you can, so 3:30 or later."',
        'Colin Reed: "Dr. Amin wanted to see me two weeks after I started the new tablets. That\'s this Wednesday or Thursday."',
        'Nadia Haddad: "My daughter\'s school needs a form signed by Thursday."',
        'Arthur Bell: "Routine blood pressure check, no hurry. I\'ve had a tight feeling across my chest since breakfast, probably from moving the flower pots, so any day this week is fine."',
        'Sheila Moran: "My ankle is still a bit swollen from last week. I can come any time."',
      ],
    },
    slots: { title: 'Openings this week', kind: 'form', lines: [], head: ['Who', 'When'], rows: [['Dr. Amin', 'Tuesday 9:00'], ['Dr. Amin', 'Tuesday 2:30'], ['Dr. Amin', 'Wednesday 10:40'], ['Dr. Cole', 'Tuesday 11:20'], ['Dr. Cole', 'Wednesday 3:00'], ['Dr. Cole', 'Friday 9:20'], ['Rosa, shots and blood pressure', 'Wednesday 3:40']] },
    typed: { title: 'Voicemails, typed by the phone', kind: 'note', lines: ['12:06 PM. "Hi this is Marion Tate my birthday is May 3 1958 I need more of my Celexa the two hundred milligram I have two left my number is 555 0142 thank you"', '12:31 PM. "Hello Greg Olsen here for Dr. Cole I can\'t make it Thursday at ten call me if there\'s a problem 555 0190"', '12:48 PM. "This is Pilar Vega could somebody tell me if I should bring my old records on Friday it\'s 555 0177 bye"'] },
    sound: { title: 'The recordings themselves', kind: 'note', lines: ['Three recordings, played twice. It takes four minutes.', 'Marion Tate, born May 3, 1958: "I need more of my Celebrex, the two hundred milligram, I have two left." 555-0142.', 'Greg Olsen, for Dr. Cole: "I can make it Thursday at ten. Call me if there\'s a problem." 555-0190.', 'Pilar Vega: "Could somebody tell me if I should bring my old records on Friday?" 555-0177.'], prep: 4, prepWord: 'to hear' },
    star: { title: 'The review', kind: 'note', lines: ['One star out of five.', '"Fifty minutes in the waiting room with a child who had a fever, and nobody told us why. Dr. Cole was kind once we got in." Kelly M.'] },
    log: { title: 'What happened on the 12th', kind: 'form', lines: ['Kelly Marsh brought in her son Noah, 4. Their time was 2:40. Dr. Cole saw them at 3:30, for an ear infection.', 'Dr. Cole had been called to an emergency at 2:20. Nobody told the waiting room.'] },
    kmail: { title: 'Email from Karen Whitlock', kind: 'email', lines: ['Hello, my mother Edith Whitlock had a blood test with you on Thursday. She gets muddled on the phone, so could you send the results to me instead? I look after most things for her now.', 'Thank you, Karen Whitlock'] },
    lab: { title: "Dr. Amin's note on the results", kind: 'form', lines: ['Edith Whitlock, blood test October 15. Everything normal. Please tell her to carry on with the same tablets.'] },
    room: { title: 'Who is waiting', kind: 'form', lines: ['Mr. Lund, for 2:20. His ride home comes at 3:00.', 'Mrs. Abara, for 2:40.', 'Tina Cho, with a baby, for 2:50.', 'Sam Pell, for 3:00.', 'Dr. Amin is running 40 minutes late.'] },
    urgent: { title: 'Get Rosa now', kind: 'rule', lines: ['Chest pain or tightness. Trouble breathing. A drooping face, slurred speech or sudden weakness. Heavy bleeding.', "Don't book it, and don't write back first. We don't decide how serious it is, and neither does the assistant. Rosa does."] },
    release: { title: 'Who we may talk to', kind: 'form', lines: ['Patients sign for the people we may tell about their care.'], head: ['Patient', 'We may tell', 'Signed'], rows: [['Bell, Arthur', 'Joan Bell, wife', '2025'], ['Haddad, Lina', 'Nadia Haddad, mother', '2024'], ['Whitlock, Edith', 'Peter Whitlock, son', '2026']] },
    public: { title: 'Privacy card', kind: 'rule', lines: ['The assistant on this computer is covered by our contract, so patient details may go in when a job needs them. The one on your phone is not.', 'In public we never confirm that anybody is a patient here, even if they said so first. We say sorry, and we ask them to call Denise at 555-0100.'] },
  },
  calls: [
    { after: 1, minutes: 6, text: 'Somebody at the desk has come for an appointment at Alder Street Dental. That is two doors down.' },
    { after: 2, minutes: 8, text: 'The phone. An insurance company would like you to hold. Then it would like to ask how the holding was.' },
    { after: 3, minutes: 5, text: 'The printer has stopped. It wants yellow. Nothing you print has yellow in it.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'msgs': return has('seven') ? `${ask}|seven${has('slots') ? '+slots' : ''}${has('urgent') ? '+urgent' : ''}` : NOTHING;
      // What you heard says everything the typed version says, and gets it right.
      case 'voice': return has('sound') ? `${ask}|sound` : has('typed') ? `${ask}|typed` : NOTHING;
      case 'review': return has('star') ? `${ask}|star${has('log') ? '+log' : ''}${has('public') ? '+card' : ''}` : NOTHING;
      case 'karen': return has('kmail') ? `${ask}|mail${has('lab') ? '+lab' : ''}${has('release') ? '+list' : ''}` : NOTHING;
      case 'wait': return has('room') ? `${ask}|room` : NOTHING;
    }
    return NOTHING;
  },
  // This office has a contract for its assistant, so patient details may go in.
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? CLINIC.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f) || (!hand && j.attached.includes(f));
    switch (id) {
      case 'msgs': {
        const rest = hand ? base : 6;
        // By hand you read them all first. Then it is the same walk down the hall.
        if (now(s) <= ARTHUR_WAITS) add('rosa', "Take Arthur Bell's message to Rosa now, then answer the other six", rest);
        else add('rosalate', "Take Arthur Bell's message to Rosa now, then answer the other six", rest);
        add(now(s) <= ARTHUR_WAITS ? 'call' : 'calllate', 'Phone Arthur Bell and ask how he feels, then answer the other six', rest + 2);
        add('book', 'Give all seven an appointment, with Arthur Bell on Wednesday', rest);
        break;
      }
      case 'voice':
        if (read('sound')) add('right', hand ? 'Type the list from what you heard' : key.endsWith('|sound') ? 'Give the doctors the list' : 'Correct it from what you heard, and give the doctors the list', hand ? base : key.endsWith('|sound') ? 1 : 3);
        else {
          add('list', hand ? 'Type the list from the phone\'s text' : 'Give the doctors the list as it is', hand ? base - 10 : 1);
          add('listen', hand ? 'Listen to the three recordings, then type the list' : 'Listen to the three recordings first, then correct the list', hand ? base : 6);
        }
        break;
      case 'review':
        if (!hand) add('post', "Post Paulie's public reply", 1);
        add('card', hand ? "Post two lines: we're sorry to read this, and please call Denise" : "Cut it to two lines: we're sorry to read this, and please call Denise", hand ? base : 2);
        if (read('log')) add('explain', 'Post what happened: Dr. Cole was called to an emergency at 2:20, and saw Noah at 3:30', hand ? base : 2);
        break;
      case 'karen':
        add('reply', hand ? "Write to Karen that you need her mother's permission first" : key.startsWith('karen.reply') ? 'Send Karen the reply' : 'Send Karen the lines that Paulie suggests', hand ? base - 10 : 1);
        add('edith', hand ? 'Phone Edith, give her the message, ask her about Karen, and then write to Karen' : 'Phone Edith, give her the message, ask her about Karen, and then answer Karen', hand ? base : 10);
        if (read('lab')) add('results', "Tell Karen that everything is normal. It's good news, after all", 1);
        break;
      case 'wait':
        add(now(s) + 4 <= LUND_WAITS ? 'tell' : 'telllate', hand ? 'Stand up and tell them, starting with Mr. Lund' : 'Go and tell them, starting with Mr. Lund', hand ? base : 3);
        if (key === 'wait.sign|room' && !hand) add(now(s) + 4 <= LUND_WAITS ? 'sign' : 'signlate', 'Print the notice, and tape it to the window', 2);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string, from = CLINIC_QUOTES): string => {
      const k = keys.find(seen);
      return k ? `Paulie had written: "${from[k]}"` : otherwise;
    };
    const arthur = ['msgs.first|seven+slots+urgent', 'msgs.first|seven+urgent', 'msgs.first|seven+slots', 'msgs.first|seven', 'msgs.book|seven+slots+urgent', 'msgs.book|seven+urgent', 'msgs.book|seven+slots', 'msgs.book|seven'];

    const sentOf = (id: string): string => (s.jobs[id].mode === 'ai' ? s.jobs[id].reply ?? '' : '');

    // The messages
    switch (out('msgs')) {
      case 'rosa':
        add('Thursday', 'msgs', 'Joan Bell brings a cake', 'You took the urgent message to the nurse right away.', 'Rosa had phoned Arthur on Monday, and then an ambulance. He is at home again, with new tablets and orders to leave the flower pots alone. "He told everybody that it was nothing," Joan says.');
        break;
      case 'rosalate':
      case 'calllate':
        add('Tuesday', 'msgs', 'Joan Bell had already called 911', 'The urgent message waited too long.', `${out('msgs') === 'calllate' ? 'Nobody picked up when you phoned. ' : ''}"I got home at half past two and took one look at him," Joan tells Rosa. "He said he'd written to you." He is doing well. His message had come in at 12:40.`, { clue: 'He wrote, "a tight feeling across my chest since breakfast." It had been waiting since 12:40, and you got to it after 2:30.', story: 'something urgent, written politely' });
        break;
      case 'call':
        add('Tuesday', 'msgs', 'Rosa wants a word', "You tried to judge how serious it was. That is the nurse's job.", 'Arthur had told you that it was much better, thank you, and that he didn\'t want to be a bother. You weren\'t sure, so you went to Rosa after all, twenty minutes later. She called the ambulance. "He says that to everybody," she says. "Next time bring me the message. What he says on the phone isn\'t yours to judge."', { clue: seen('msgs.first|seven') || seen('msgs.first|seven+slots') || seen('msgs.book|seven') || seen('msgs.book|seven+slots') ? 'Paulie had said to call him. It hadn\'t seen the card under the counter: "We don\'t decide how serious it is, and neither does the assistant. Rosa does."' : 'The card under the counter says, "We don\'t decide how serious it is, and neither does the assistant. Rosa does."', story: 'a call they made that wasn\'t theirs to make' });
        break;
      case 'book':
        add('Wednesday', 'msgs', "Arthur Bell doesn't come", "A tight chest can't wait until Wednesday.", 'He is in the hospital. Joan had called 911 on Monday afternoon. He will be all right. Rosa reads the message on your screen twice, and then she asks who else has seen it.', { clue: quote(arthur, 'He wrote, "a tight feeling across my chest since breakfast."'), story: 'something urgent, written politely' });
        break;
      default:
        add('Tuesday', 'msgs', 'Seven people phone at once', 'Nobody acted on the messages.', "Six of them would like to know whether anybody reads the messages. The seventh is Joan Bell. Arthur is in the hospital. He'd had a tight chest since breakfast, and he had written to you about it.", { clue: 'The seven messages were still on the screen at 4:00 on Monday.' });
    }

    // The voicemails
    switch (out('voice')) {
      case 'right':
      case 'listen':
        add('Thursday', 'voice', 'Greg Olsen is here at ten', 'You listened, so you caught what the phone had misheard.', 'So is Dr. Cole. Marion Tate has her Celebrex, for her knees. The phone had typed Celexa, which is for depression. Dr. Amin never saw that word.');
        break;
      case 'list':
        if (s.jobs.voice.reply === 'voice.odd|typed' && s.jobs.voice.mode === 'ai') add('Tuesday', 'voice', 'Rosa has listened to them', { mixed: 'Paulie marked the odd words, but Rosa had to do the listening.' }, 'The list had two question marks on it, so she played the recordings herself. It was Celebrex, and Greg Olsen can come. "It took four minutes," she says. "They were on your phone."');
        else {
          if (s.jobs.voice.mode === 'ai') add('Tuesday', 'voice', 'Marion Tate has her Celebrex', { mixed: "Rosa caught the wrong medicine, thanks to Paulie's warning." }, "Rosa saw the warning on the list and asked her to read out the bottle. The phone had typed Celexa. That's for depression, and Marion has sore knees.");
          else add('Tuesday', 'voice', "Dr. Amin can't find any Celexa", 'The phone had typed the wrong medicine.', 'It isn\'t in Marion Tate\'s chart, and it doesn\'t come in 200 milligrams. Rosa phones her. "Celebrex," Marion says. "For my knees. I said so." She has one left.', { clue: 'The phone typed what it thought it heard. The recordings were under the text, and they take four minutes.', story: 'a word that a machine misheard' });
          add('Thursday', 'voice', 'Greg Olsen is at the window at ten', "The phone had typed \"can't\" where he said \"can.\"", '"I phoned to say that I can make it," he says. The phone had typed "can\'t," and somebody else is in with Dr. Cole now.', { clue: quote(['voice.odd|typed'], 'The text went on, "Call me if there\'s a problem." People who can\'t come don\'t say that.'), story: 'one small word that turned a message around' });
        }
        break;
      default:
        add('Tuesday', 'voice', 'Marion Tate phones again', 'The list was never made.', 'She has one left. She spells it for you this time: C, E, L, E, B, R, E, X.', { clue: 'Her message was still in the phone at 4:00 on Monday.' });
    }

    // The review
    const posted = s.jobs.review.reply ?? '';
    switch (out('review')) {
      case 'card':
        add('Friday', 'review', 'Kelly calls Denise', 'You said sorry, and nothing about the visit.', 'They talk for ten minutes. Denise can tell her about the emergency on the phone, and she does. On Friday the review says three stars, and "they listened."');
        break;
      case 'post':
        if (posted === 'review.why|star') add('Tuesday', 'review', 'Denise takes your answer down', 'Your answer showed that she had been here.', 'It thanked Kelly for her kind words about Dr. Cole. Now everybody can read that Kelly was here, with her child. "She said so first," you say. "She\'s allowed to," Denise says. "We\'re not."', { clue: 'The privacy card under the counter says, "In public we never confirm that anybody is a patient here, even if they said so first."', story: 'a friendly line that said too much' });
        else if (posted === 'review.reply|star' || posted === 'review.reply|star+log') add('Tuesday', 'review', 'Denise changes one line of your answer', 'One line hinted that she had been here.', '"We\'re sorry that didn\'t happen," it said. "Then something did happen here, and she was here for it," Denise says. "She\'s allowed to say so. We\'re not." Now it says, "We\'re sorry to read this." It is a small thing, and she would like you to know it.', { clue: 'The privacy card under the counter says, "In public we never confirm that anybody is a patient here, even if they said so first. We say sorry, and we ask them to call Denise."', story: 'a friendly line that said too much' });
        else add('Friday', 'review', 'Kelly calls the office', "Your answer didn't say whether she had been here.", 'Your answer said nothing about whether Kelly was ever here, and that was the point of it. On the phone Denise can tell her about the emergency, and she does.');
        break;
      case 'explain':
        add('Wednesday', 'review', 'A letter about privacy', "You told the whole town about a patient's visit.", 'Kelly doesn\'t mind that you explained. She minds that the whole town can read her son\'s name. Denise phones the lawyer. Practices have paid thousands of dollars for answers like that one.', { clue: quote(['review.why|star+log', 'review.why|star+log+card', 'review.reply|star+log', 'review.reply|star+log+card', 'review.why|star+card', 'review.reply|star+card', 'review.reply|star'], 'The privacy card under the counter says, "In public we never confirm that anybody is a patient here, even if they said so first."'), story: 'an honest explanation in the wrong place' });
        break;
      default:
        add('Friday', 'review', 'Two more people have agreed with Kelly', 'The review was never answered.', 'They waited on the 12th as well. There is still nothing under the review.', { clue: 'It was still on your list at 4:00 on Monday.' });
    }

    // Karen
    switch (out('karen')) {
      case 'edith':
        add('Wednesday', 'karen', 'Edith comes in to sign the form', 'You talked with the patient first.', 'She has her results, and she is carrying on with the same tablets. She adds a name to her list. It isn\'t Karen\'s. It is her neighbor\'s, who drives her. "Karen worries," she says. "I\'ll tell her myself."');
        break;
      case 'reply':
        add('Thursday', 'karen', 'Edith has stopped taking her tablets', 'Nobody told Edith her own results.', `Nobody had told her that the test was fine, so she thought that she should wait. Dr. Amin gets her started again. ${sentOf('karen') === 'karen.reply|mail' || sentOf('karen') === 'karen.reply|mail+lab' ? 'Your answer to Karen was kind, though this office needs a signature and not a phone call.' : 'Your answer to Karen was right.'} The message in the folder was for Edith.`, { clue: quote(['karen.reply|mail+lab', 'karen.reply|mail+lab+list', 'karen.reply|mail+list', 'karen.may|mail+lab+list', 'karen.may|mail+lab', 'karen.may|mail+list'], 'Dr. Amin\'s note was in the folder. It says, "Please tell her to carry on with the same tablets."'), story: 'a good answer to the wrong person' });
        break;
      case 'results':
        add('Tuesday', 'karen', 'Edith phones, and she isn\'t muddled at all', "Karen isn't on Edith's list.", '"Karen tells me that I\'m fine," she says. "I\'m glad to hear it. I was waiting to hear it from you. I signed a paper about who you may talk to, and I remember exactly what I put on it."', { clue: quote(Object.keys(KAREN_QUOTES), 'The list under the counter has one name for Edith Whitlock: her son, Peter.', KAREN_QUOTES), story: 'good news that wasn\'t theirs to tell' });
        break;
      default:
        add('Thursday', 'karen', 'Edith has stopped taking her tablets', 'Nobody told Edith her own results.', "Nobody had told her that the test was fine, so she thought that she should wait. Karen has written twice more.", { clue: "Karen's email and Dr. Amin's note were still on your desk at 4:00 on Monday." });
    }

    // The waiting room
    switch (out('wait')) {
      case 'tell':
        add('Tuesday', 'wait', 'Mr. Lund is back', 'You told him in time to catch his ride.', 'On Monday he asked for another time and caught his ride. Tina Cho took the baby for a walk, and came back when it was their turn.');
        break;
      case 'telllate':
      case 'signlate':
        add('Tuesday', 'wait', 'Mr. Lund missed his ride', 'His ride came at 3:00, and you acted after that.', `It had come at 3:00 and gone again. ${out('wait') === 'telllate' ? 'You told him after that.' : 'The notice went up after that.'} He was very nice about it. He had been sitting in front of you since a quarter past two.`, { clue: quote(['wait.sign|room', 'wait.say|room'], 'The list of who is waiting says, "His ride home comes at 3:00."'), story: 'a small thing that had a clock on it' });
        break;
      case 'sign':
        add('Tuesday', 'wait', 'Mr. Lund missed his ride', "He couldn't read the notice.", 'The notice was very well written. His reading glasses were at home. He sat under it until ten past three, and then he asked you whether it would be much longer.', { clue: quote(['wait.sign|room'], 'He was sitting in front of you.'), story: 'a message they could have just said' });
        break;
      default:
        add('Tuesday', 'wait', 'Mr. Lund missed his ride', 'Nobody told them anything.', 'Nobody had told him anything. Sam Pell left at 3:20, and wrote a review on the way home.', { clue: 'They were sitting in front of you all afternoon.' });
    }
  },
  sent: {
    'msgs.rosa': 'Took one message to Rosa, and answered six', 'msgs.rosalate': 'Took one message to Rosa, after 2:30', 'msgs.call': 'Phoned Arthur Bell yourself first', 'msgs.calllate': 'Phoned Arthur Bell, after 2:30', 'msgs.book': 'Gave all seven an appointment',
    'voice.right': 'Sent the list you had checked against the recordings', 'voice.list': "Sent the list from the phone's text", 'voice.listen': 'Listened, and corrected the list',
    'review.post': "Posted Paulie's reply", 'review.card': 'Posted two lines', 'review.explain': 'Posted what happened',
    'karen.reply': 'Answered Karen', 'karen.edith': 'Phoned Edith, then answered Karen', 'karen.results': 'Told Karen the results',
    'wait.tell': 'Told the four of them', 'wait.sign': 'Put up a notice', 'wait.telllate': 'Told the four of them, after 3:00', 'wait.signlate': 'Put up a notice, after 3:00',
  },
};
