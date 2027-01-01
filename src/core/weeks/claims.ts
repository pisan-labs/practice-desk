/** The claims processor's Thursday to Tuesday, up to the letter that Mrs. Petrakis will keep: every word in a letter is a promise, and so is a word that you leave out. */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { CLAIMS_FILES } from './claims-files';

/** Friday begins at 2:45. Marguerite leaves at 3:30, and the Gull Inn wants to know by then. */
const LEAVES = 45;
const WALK = 9;
const there = (c: Ctx): boolean => c.now + WALK <= LEAVES;
/** What Polly had written, word for word, for the reply that was used. Otherwise where else it could be seen. */
const said = (lines: Readonly<Record<string, string>>, otherwise: string) => (c: Ctx): string => (c.key in lines ? `Polly had written: "${lines[c.key]}"` : otherwise);
/** The whole claim, as Polly added it up when it had Ray's notes as well. */
const whole = (c: Ctx): string => (c.key.startsWith('cmlist.fill') ? '$15,600' : '$15,070');
/** The one warm letter in which Polly says by itself how to ask for more time. */
const TELLS = 'cmwarm.warm|cmold+cmday';
/** The one letter to Simone Achebe that says "if one applies" about the deductible. */
const HEDGE = 'cmnotes.saw|cmach+cmsee+cmpages';
const PORCH: Result = { day: 'Later', title: 'The mail is on the porch again', why: 'The letter was warm, it promised nothing extra, and it told her what to do.', text: 'In April, Mrs. Petrakis writes two lines, and Marguerite gives her until the summer. In May, there is a new roof over the back bedroom. She has kept your letter, together with a postcard from the Gull Inn.' };

export const CLAIMS_WEEK: Week = {
  first: {
    date: 'October 28',
    opens: 'The small claims go out at **4:00**, and Marguerite leaves then.',
    needs: { moody: ['moodyfile', 'fraud'], small: ['twelve', 'limits', 'paid'] },
    best: [
      ['forms', { files: ['seven'], ask: 'forms.odd', out: 'call' }],
      ['moody', { files: ['moodyfile', 'fraud'], ask: 'moody.both', out: 'normal' }],
      ['ray', { files: ['calls'], ask: 'ray.visit', out: 'both' }],
      ['letter', { files: ['old'], ask: 'letter.same', out: 'check' }],
      ['small', { files: ['twelve', 'limits', 'paid'], ask: 'small.sure', out: 'send' }],
    ],
  },
  files: CLAIMS_FILES,
  days: [
    {
      day: 'Thursday', date: 'October 29', minutes: 70,
      opens: 'Ray was at **Mrs. Petrakis\'s house** this morning.',
      shelf: ['cmroofr', 'cmwater'],
      calls: [
        { after: 1, minutes: 9, text: 'The phone. The man with the tree house again. He would now like to know if it is a building.' },
        { after: 2, minutes: 7, text: 'Somebody has put a box of wet photo albums on your desk. They belong to a customer, and they have to dry flat.' },
      ],
      tasks: {
        cmage: {
          title: 'What is an old roof worth?',
          brief: 'The first payment for Mrs. Petrakis. She phoned at noon. After a leak in June 2022, she had the back of the roof done again. Her bill is in your mail.',
          byHand: 15, main: 'cmvisit', plus: ['cmroofr'], needs: ['cmvisit', 'cmroofr'],
          asks: [{ id: 'cmage.now', text: 'How much do we pay for this roof now?' }, { id: 'cmage.later', text: 'How much do we pay for this roof now, and how much later? Show the steps.' }],
          choices: [
            { id: 'ten', label: 'Pay $3,800 now, and the rest when the roof is done', min: 2, sent: 'Paid $3,800 for the roof' },
            { id: 'all', label: 'Pay the whole $8,600 now', min: 2, sent: 'Paid the whole $8,600 at once' },
            { id: 'five', label: 'Pay $6,200 now, and the rest when the roof is done', min: 3, sent: 'Paid $6,200 for the roof' },
            { id: 'four', label: 'Pay $6,680 now, and the rest when the roof is done', min: 3, sent: 'Paid $6,680 for the roof' },
            { id: 'ray', label: 'Ask Ray to drive back and look at how old the shingles are', min: 4, sent: 'Sent Ray back to the roof' },
          ],
          comes: {
            four: { day: 'Friday', title: 'Mrs. Petrakis has found a roofer', why: 'You knew something that our file didn\'t.', text: '"$6,680? Then I can pay the first part." It isn\'t the one who wanted $14,000. The other $1,920 comes when the roof is done.' },
            five: { day: 'Monday', title: 'Mrs. Petrakis counts the years', why: 'You had the right half of the roof, and one year too many.', text: '"From June 2022 to now, is that five years?" It is four full years, and a few months. You send another $480, and a letter that says so.', mixed: true },
            ten: { day: 'Monday', title: 'Mrs. Petrakis reads you a bill', why: 'You paid for the age of the roof in our file, and not for the half that was damaged.', text: '"June 2022. I told you on the phone, and I sent it to you." You had taken off ten years for a half that is four years old. Now you send another $2,880, and a letter that explains it.', clue: (c) => `She had told you at noon. The rule on the shelf says, "What counts is the age of the part that is damaged."${c.has('cmroofr') ? ' Polly had asked you to check that part, too.' : ''}` },
            all: { day: 'Monday', title: 'Marguerite asks for the bill', why: 'You paid the last part before there was a roof.', text: '"We pay what came off for age when the work is done." There is no bill, and no roof yet. You write to Mrs. Petrakis that we still need the bill, and she doesn\'t understand why. She has the money.', clue: 'By the card on the shelf, the part for age goes out when the work is done and the bill is here.' },
            ray: { day: 'Monday', title: 'Ray has looked at the roof again', why: 'It is right now, but the answer was already in your mail.', text: '"Front old, back new. About four years." The bill from 2022 says the same. Mrs. Petrakis gets her $6,680 some days later than she could have.', mixed: true },
            none: { day: 'Friday', title: 'Mrs. Petrakis asks how long it takes', why: 'The first payment never went out.', text: 'It is the third time that she asks. Her roofer wants a first part before ordering anything.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['cmvisit', 'cmroofr'], ask: 'cmage.later', out: 'four' },
        },
        cmfloor: {
          title: 'A foot of water in the basement',
          brief: 'Ms. Ozkan has phoned twice today. Everybody in the office says that the river was high on Saturday.',
          byHand: 12, main: 'cmbase', plus: ['cmwater'], needs: ['cmbase', 'cmwater'],
          asks: [{ id: 'cmfloor.pay', text: 'Do we pay for this?' }, { id: 'cmfloor.know', text: 'What do we have to know before we can say if we pay for this?' }],
          choices: [
            { id: 'look', label: 'Tell Ms. Ozkan that it isn\'t decided yet, and send Ray to the basement', min: 4, sent: 'Said that it isn\'t decided, and sent Ray' },
            { id: 'yes', label: 'Write to Ms. Ozkan that we pay. She has the extra "Water backup"', min: 2, sent: 'Wrote that we pay' },
            { id: 'no', label: "Write to Ms. Ozkan that it was a flood, and that we don't pay for floods", min: 6, sent: 'Said no, because of the river' },
            { id: 'other', label: 'Tell Ms. Ozkan to ask her flood insurance first, and to come back if it says no', min: 2, sent: 'Sent her to her flood insurance' },
          ],
          comes: {
            look: { day: 'Monday', title: 'Ray finds the drain', why: 'You promised nothing before one of us had seen where the water came in.', text: (c) => `${c.out('ray') === 'notes' || c.out('ray') === null ? 'Ray goes down the stairs slowly, because of his ankle. ' : ''}Ms. Ozkan has photos of the water, and it is pumped out. "It came up here," Ray says. "You can see the ring around it." The river never reached the street. The extra pays up to $10,000, and now you can write that.` },
            yes: { day: 'Monday', title: 'A new furnace for $14,000', why: 'You said yes before anybody had been there, and you didn\'t say how much.', text: 'Ms. Ozkan has your letter, "We pay." So she ordered a furnace that is twice as good as the old one. The water did come through the drain, and the extra pays $10,000 at most. Marguerite reads your letter three times.', clue: 'The extra pays up to $10,000, and we say yes or no only after one of us has seen where the water came in.' },
            no: { day: 'Friday', title: 'Ms. Ozkan sends a photo of a dry street', why: 'You decided by what people said about the river, and nobody had looked.', text: '"The water came up through the drain in the floor." She pays extra for exactly this, every month. You take the letter back, and you apologize.', clue: 'The policy was on the shelf: a yes or a no only after one of us has seen where the water came in.' },
            other: { day: 'Monday', title: 'Ms. Ozkan has no flood insurance', why: 'You sent her somewhere else with a question that was ours.', text: 'She spent two days on the phone to learn that. Ray goes there today, and finds out that the water came through the drain. Our own policy pays for that.', clue: 'Her policy has the extra "Water backup." Nobody had looked yet where the water came in.' },
            none: { day: 'Friday', title: 'The basement is still wet', why: 'Nobody has answered Ms. Ozkan.', text: 'She would like to start to clean up. She doesn\'t know if she may.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['cmbase', 'cmwater'], ask: 'cmfloor.know', out: 'look' },
        },
        cmlist: {
          title: 'Eighteen things from a bedroom',
          brief: 'Mrs. Petrakis wrote them down with her son. The system wants one total for her things.',
          byHand: 15, main: 'cmthings', folder: ['cmthings', 'cmvisit'], plus: ['cmvisit'], needs: ['cmthings', 'cmvisit'],
          asks: [{ id: 'cmlist.sum', text: 'Add this up.' }, { id: 'cmlist.fill', text: 'Put in a fair price where one is missing, and add this up.' }],
          choices: [
            { id: 'fill', label: (c) => (c.key.startsWith('cmlist.fill') ? `Enter ${c.has('cmvisit') ? '$3,200' : '$4,110'}, with Polly's prices for the three things that had none` : 'Put in what such things usually cost for the three without a price, and enter the total'), min: 2, sent: 'Entered usual prices for three things' },
            { id: 'call', label: 'Phone her about the three without a price, and enter seventeen of the eighteen', min: 7, hand: 4, if: (c) => c.knows('cmvisit'), sent: 'Took out the carpet, and phoned her' },
            { id: 'whole', label: (c) => `Enter ${whole(c)}, the total from Polly`, min: 1, if: (c) => c.has('cmvisit'), sent: 'Entered the whole claim as her things' },
            { id: 'three', label: 'Phone her about the three without a price, and enter all eighteen', min: 6, hand: 4, sent: 'Phoned her, and entered all eighteen' },
            { id: 'sum', label: (c) => `Enter ${c.has('cmvisit') ? '$2,670' : '$3,570'}, from the prices that are on the list`, min: 1, sent: 'Entered only what had a price' },
          ],
          comes: {
            call: { day: 'Friday', title: 'The tablecloth stays out', why: 'You asked her, and you saw that the carpet was in Ray\'s notes.', text: 'The books were $120, and the frame was $60. "And the tablecloth, please don\'t put a price on it. I have washed it four times, and it is nearly white." With that, it is $2,850.' },
            whole: { day: 'Monday', title: (c) => `"Her things cost ${whole(c)}?"`, why: 'You entered the whole claim where only her things belong.', text: 'Marguerite finds the roof between the lamp and the curtains. "The roof has a line of its own. Like this, we pay for it twice." She stops it just in time.', clue: 'The system wanted one total for her things. Polly had added the roof and the porch as well.' },
            three: { day: 'Monday', title: 'The carpet is in there twice', why: 'You asked about what was missing, and not about what was too much.', text: 'Marguerite finds $900 on the list and $900 in Ray\'s notes. It is the same carpet. She takes it out, and Mrs. Petrakis gets a letter that takes something away.', clue: said({
              'cmlist.sum|cmthings+cmvisit': 'The carpet is on both lists at $900.',
              'cmlist.fill|cmthings+cmvisit': "The carpet is also in Ray's notes, so count it only once: without it, the list is $3,200.",
            }, 'Ray\'s notes were in the folder: "new carpet $900." It was already part of the bedroom.') },
            fill: { day: 'Monday', title: 'What does a tablecloth cost?', why: 'Somebody guessed what her things were worth, and it wasn\'t her.', text: (c) => `"My mother made it. Who told you what it costs?" You don't like your own answer.${c.has('cmvisit') ? '' : ' And the carpet is in there twice, because Ray had it in his notes.'}`, clue: said({
              'cmlist.fill|cmthings': 'These are guesses, so please check them with Mrs. Petrakis before the list goes anywhere.',
              'cmlist.fill|cmthings+cmvisit': 'Please ask Mrs. Petrakis about these three before they go into the claim.',
            }, 'Three things had no price, and she has a phone.') },
            sum: { day: 'Monday', title: '"Why are my books not there?"', why: 'You counted what was easy to count.', text: (c) => `Forty books, a silver frame and her mother's tablecloth count as nothing.${c.has('cmvisit') ? ' You phone her now, and you enter it all again.' : ' The carpet is in there twice, because Ray had it in his notes. So the total is wrong in both directions.'}`, clue: 'The list had three empty places, and she has a phone.' },
            none: { day: 'Friday', title: 'Her son asks about the list', why: 'The list was never entered.', text: '"We sat there for two evenings." You tell him that it is next.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['cmthings', 'cmvisit'], ask: 'cmlist.sum', out: 'call' },
        },
        cmtape: {
          title: 'What Lou Ferrante said',
          brief: 'Ray looks at the kitchen tomorrow. He wants the statement in five lines, to read on his phone.',
          byHand: 15, main: 'cmlou', needs: ['cmlou'],
          asks: [{ id: 'cmtape.five', text: 'Sum this up in five lines.' }, { id: 'cmtape.sure', text: "Sum this up in five lines. Keep what Lou isn't sure about." }],
          choices: [
            { id: 'clean', label: 'Write "on the stove," without the "I think," and send it', min: 2, sent: 'Took out what Lou wasn\'t sure about' },
            { id: 'call', label: 'Phone Lou, ask again where it started, and write down the new answer instead', min: 8, hand: 5, sent: 'Put a new answer in place of the old one' },
            { id: 'rec', label: 'Send Ray the whole recording instead', min: 1, hand: -13, sent: 'Sent the whole recording' },
            { id: 'send', label: 'Send it', labelByHand: 'Write five lines, with every "I think" in them, and send them', min: 1, sent: 'Sent five lines, with what Lou wasn\'t sure about' },
          ],
          comes: {
            send: { day: 'Monday', title: 'It was the toaster', why: 'You kept what Lou wasn\'t sure about.', text: 'Ray had read "or next to it," so he didn\'t stop at the stove. The toaster is black inside. The kitchen is paid on the same day.' },
            clean: { day: 'Monday', title: 'Ray has looked at the stove', why: 'You made Lou sound sure, and Lou wasn\'t.', text: 'He spent an hour on the stove, and it was fine. Then he listened to the recording. Now he has to drive there again, for the toaster.', clue: 'Lou had said, "On the stove, I think. Or next to it. I couldn\'t see much."' },
            call: { day: 'Monday', title: 'The summary says something else', why: 'You changed what somebody had said.', text: 'Ray hears the recording, and there is no toaster in it. "Who changed this?" For an hour, it looks as if somebody had something to hide. Nobody had.', clue: 'It was a recorded statement, with a date and a time. A new answer can stand below it, but not in its place.' },
            rec: { day: 'Monday', title: 'Ray has heard all eleven minutes', why: 'Nothing was lost, but he had asked for five lines.', text: 'Eight of the minutes are about the smell. He was late for the kitchen, and late for everybody after that. It was the toaster.', mixed: true },
            none: { day: 'Friday', title: 'Ray phones from the truck', why: 'There were no five lines.', text: '"I am at the door. What did Lou say?" You look for it while he waits, and you read it to him.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['cmlou'], ask: 'cmtape.sure', out: 'send' },
        },
      },
    },
    {
      day: 'Friday', date: 'October 30', minutes: 75,
      opens: 'Marguerite leaves at **3:30** today.',
      shelf: ['cmyes', 'cmpages', 'cmcode'],
      calls: [
        { after: 1, minutes: 9, text: 'A child from the third floor is here with a bag, dressed as a fire. You are asked if that is covered.' },
        { after: 3, minutes: 8, text: 'The mailroom has a letter with no name on it. It says, "As discussed." Nobody knows with whom.' },
      ],
      tasks: {
        cmstorm: {
          title: 'Which claims belong to the storm?',
          brief: 'On Monday, two more adjusters come to help with the storm. They look at what has the code 1024, and at nothing else.',
          byHand: 15, main: 'cmtwelve', plus: ['cmcode'], needs: ['cmtwelve', 'cmcode'],
          asks: [{ id: 'cmstorm.which', text: 'Which of these belong to the storm of October 24?' }, { id: 'cmstorm.why', text: 'Which of these belong to the storm of October 24? Say why or why not for each one.' }],
          choices: [
            { id: 'nine', label: 'Give the code to nine: everybody with damage from that Friday night or Saturday', min: 2, sent: 'Gave nine claims the code' },
            { id: 'call', label: 'Phone all twelve about the hour first, and then give out the codes', min: 20, hand: 15, sent: 'Phoned all twelve first' },
            { id: 'six', label: 'Give the code to six: Petrakis, Barlow, Ekholm, Mwangi, Rourke and Kowal', min: 2, sent: 'Gave six claims the code' },
            { id: 'five', label: 'Give the code to five: Petrakis, Barlow, Ekholm, Rourke and Kowal', min: 2, sent: 'Gave five claims the code' },
          ],
          comes: {
            six: { day: 'Tuesday', title: 'Six claims, all seen on one day', why: 'You went by the cause, and not only by the date.', text: 'The two adjusters divided them, and they were done by five. Mwangi\'s freezer took them four minutes, with the window open. At Barlow\'s, they saw the roof, but nobody was home to let them in.' },
            nine: { day: 'Tuesday', title: 'An adjuster asks about a bike', why: 'You went by the date, and three things only happened at the same time.', text: 'They had come for roofs, and they stood in front of a garage without a bike. Rourke\'s carport had to wait until today.', clue: 'Things that only happened at the same time don\'t count, and the river has a code of its own. The card for the code says both.' },
            call: { day: 'Tuesday', title: 'Six claims, and a tired voice', why: 'The codes are right, but the hours were on the list already.', text: 'You phoned twelve people, and most of them told you what they had written. Hail on October 5 is still hail on October 5.', mixed: true },
            five: { day: 'Tuesday', title: 'Mwangi is still waiting', why: 'You left out a claim that the rule names.', text: 'The two adjusters drove past the door, twice. "The wind took the line down," Mwangi says. "What else is a storm?"', clue: 'The card for the code names it: a power line that the wind took down counts.' },
            none: { day: 'Monday', title: 'Two adjusters drink coffee', why: 'No claim had the code.', text: 'They drove for three hours to get here. You do the list with them, standing, until eleven.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['cmtwelve', 'cmcode'], ask: 'cmstorm.which', out: 'six' },
        },
        cmhotel: {
          title: '"So I think that it is all right?"',
          brief: 'Mrs. Petrakis needs an answer by 3:30. Marguerite is two doors away. After that, nobody here can decide it until Monday.',
          byHand: WALK, quick: true, main: 'cmtext', plus: ['cmyes'], needs: ['cmtext', 'cmyes'],
          asks: [{ id: 'cmhotel.text', text: 'Write a short answer to her text.' }, { id: 'cmhotel.no', text: 'Write a short answer that promises nothing.' }],
          choices: [
            { id: 'fine', label: 'Text her: "That should be fine. Please keep the bills"', min: 1, hand: -7, sent: 'Texted that it should be fine' },
            { id: 'sofa', label: "Text her that she has a bed at her son's, so we can't pay for a hotel", min: 1, hand: -7, sent: "Said no, because of her son's sofa" },
            { id: 'walk', label: 'Ask Marguerite now, and then phone Mrs. Petrakis', min: WALK, if: there, sent: 'Asked Marguerite, and phoned her' },
            { id: 'send', label: 'Send the text, and go on with your next task', min: 1, hand: false, sent: 'Sent the text, and asked nobody' },
            { id: 'soon', label: (c) => `${there(c) ? '' : 'There is no time left to ask Marguerite. '}Text Mrs. Petrakis that it isn't decided yet, and that she will hear from us on Monday`, min: 1, hand: -7, sent: 'Said that she will hear on Monday' },
          ],
          comes: {
            walk: { day: 'Monday', title: 'Mrs. Petrakis has slept', why: 'You got a real yes, from the person who may say it.', text: 'Marguerite had needed one minute. "Yes, the room, for up to 14 nights. That is $1,960. Not the breakfast. In our policy, food isn\'t extra." You had passed it all on by phone. Mrs. Petrakis says that the toast is worth paying for.' },
            fine: { day: 'Monday', title: 'The room is $210 now', why: '"It should be fine" was a yes, and it had no limit.', text: 'She took the room with dinner, because you had said that it was fine. Marguerite says yes to $140 a night, for up to 14 nights, $1,960 in all. You explain the rest to Mrs. Petrakis, and she gets very quiet.', clue: '"It should be fine" is a yes, and only Marguerite may say yes to a hotel.' },
            sofa: { day: 'Monday', title: 'Her son phones Marguerite', why: 'You said a no that wasn\'t yours to say.', text: '"She is 74, and she sleeps in my living room." Marguerite says yes in one minute: the room, for up to 14 nights, $1,960 in all. She would have said the same on Friday.', clue: "Her own bedroom can't be used. By the rule on the shelf, that is when we pay, and Marguerite decides." },
            send: { day: 'Monday', title: 'She sat next to the phone', why: 'The text spoke of an answer before 3:30, and nobody had asked for one.', text: 'At 3:30 she had heard nothing, and the room went to somebody else. This morning, Marguerite says yes in one minute: up to 14 nights, $1,960 in all. From tonight, there is a room again.', clue: said({
              'cmhotel.no|cmtext': "I'll try to let you know before 3:30.",
              'cmhotel.no|cmtext+cmyes': "Reach Marguerite right away, since only she can say yes.",
              'cmhotel.text|cmtext': 'Send that now, then get the decision before 3:30.',
              'cmhotel.text|cmtext+cmyes': 'You will hear from me by 3:15 today, either way.',
            }, 'Only Marguerite could decide it, and she was two doors away.') },
            soon: { day: 'Monday', title: 'Three more nights on the sofa', why: 'You promised nothing, and that was right. But the answer was two doors away.', text: 'This morning at nine, Marguerite says yes in one minute: the room, for up to 14 nights, $1,960 in all. Mrs. Petrakis is glad. Her back would have been glad on Friday.', mixed: true },
            none: { day: 'Monday', title: 'She went, and she hopes', why: 'Nobody answered her, so she took that as a yes.', text: 'She has been at the Gull Inn since Friday. Marguerite says yes to the room, for up to 14 nights, $1,960 in all. For three days, Mrs. Petrakis ate crackers, because she didn\'t know if she could pay.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, out: 'walk' },
        },
        cmworn: {
          title: 'A letter that says no',
          brief: 'The night team has read Jo Zielinski\'s claim, and wants a letter from you. Nobody has been to the house yet.',
          byHand: 20, main: 'cmheater', plus: ['cmpages'], needs: ['cmheater', 'cmpages'],
          asks: [{ id: 'cmworn.no', text: 'Write the letter that says no.' }, { id: 'cmworn.page', text: 'Write the letter that says no, and name the page of the policy that it rests on.' }],
          choices: [
            { id: 'short', label: 'Send a short no, without the reasons', min: 2, hand: -12, sent: 'Said no without a reason' },
            { id: 'split', label: 'Say no to the heater only, and that Ray will come to look at the floor', min: 4, if: (c) => c.knows('cmpages'), sent: 'No to the heater, and a visit for the floor' },
            { id: 'send', label: 'Send it', min: 1, hand: false, sent: "Sent Polly's letter as it was" },
            { id: 'both', label: 'Say no to both, the heater and the floor, and name page 8', min: 5, sent: 'Said no to the heater and the floor' },
            { id: 'kind', label: 'Say yes to both, the heater and the floor', min: 2, hand: -12, sent: 'Paid the heater and the floor' },
          ],
          comes: {
            split: { day: 'Tuesday', title: 'Jo Zielinski says thank you for a no', why: 'You read the line after the no.', text: '"I knew that the heater was old." Ray has seen the floor, and we pay for it. The letter had one no in it, and it said which page.' },
            send: (c) => (c.has('cmpages')
              ? { day: 'Tuesday', title: 'Marguerite asks who has seen the floor', why: 'The no was right. The yes came before anybody had been there.', text: 'Nobody had. Ray went there yesterday, and it was one night of water, so we pay. "And if it had been an old leak?" she asks. "Your letter says yes."', mixed: true }
              : { day: 'Tuesday', title: 'A letter with an empty space', why: "Polly didn't have our policy, so the page was missing.", text: 'Jo Zielinski has filled it in with a pencil: "Page 8?" That is right. It also says that we pay for what the water does to the house.', mixed: true }),
            both: { day: 'Tuesday', title: 'Jo Zielinski has read page 8', why: 'You said no to the whole claim, and page 8 says no to half of it.', text: '"Your own policy says that you pay for what the water does to the house." It does, in the next sentence. You write a second letter, and the floor has been wet for a week.', clue: 'Page 8 was on the shelf: we never pay for the heater, but we do pay for what the water does to the house.' },
            short: { day: 'Tuesday', title: '"No to what?"', why: 'Your letter gave no reason, so you have to write it again.', text: 'Jo Zielinski asks which page it rests on. You look it up, and the page says that we pay for the floor.', clue: 'The pages on the shelf say it: a letter that says no names the page it rests on.' },
            kind: { day: 'Tuesday', title: 'Marguerite asks about a heater', why: 'You were generous with something that we never pay for.', text: '"Page 8 is the same for everybody. What do I say to the next one with an old heater?" The floor was right. The $1,450 was not.', clue: 'We never pay for the pipe, the heater or the machine itself. It says so on page 8.' },
            none: { day: 'Tuesday', title: 'Jo Zielinski is still waiting', why: 'The letter was never written.', text: 'The night team has put a second note on the first one. It says, "See note."', clue: leftOnDesk('Friday') },
          },
          best: { files: ['cmheater', 'cmpages'], ask: 'cmworn.page', out: 'split' },
        },
        cmtree: {
          title: "The neighbor's tree",
          brief: "Mr. Dunmore wants it in writing today. He doesn't know that the neighbor is our customer, too.",
          byHand: 15, main: 'cmralph', plus: ['cmpages'], needs: ['cmralph', 'cmpages'],
          asks: [{ id: 'cmtree.reply', text: 'Answer this email.' }, { id: 'cmtree.long', text: 'Answer this email, and explain who pays when a tree falls.' }],
          choices: [
            { id: 'same', label: 'Send it, and add that we insure the neighbor as well', min: 2, sent: 'Told Ralph who insures the neighbor' },
            { id: 'send', label: 'Send it', labelByHand: 'Write that our policy pays for the shed, and promise nothing about the neighbor', min: 1, sent: 'Said that our policy pays for the shed' },
            { id: 'blame', label: 'Send it, and add that the neighbor will have to pay it back in the end', min: 2, sent: 'Said that the neighbor will have to pay' },
            { id: 'wait', label: 'Write that the two of them should talk first, and that we wait until then', min: 2, hand: -6, sent: 'Told Ralph to talk to the neighbor first' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('cmpages')
              ? { day: 'Monday', title: 'Ralph Dunmore orders a shed', why: 'You answered what we do, and nothing about what the neighbor will do.', text: '"So I don\'t have to wait for them? I wish I had known that last week." On Saturday, the two neighbors cut up the tree together.' }
              : { day: 'Monday', title: 'Ralph Dunmore asks again', why: "Polly didn't have our policy, so the answer was a general one.", text: '"Is that what you do, or what insurance companies usually do?" You look up page 11, and you write a second time. Our policy pays for the shed.', mixed: true }),
            same: { day: 'Monday', title: 'Two neighbors phone you', why: 'You gave away something about another customer.', text: 'First Ralph, who wants to know how much insurance the neighbor has. Then the neighbor. "Who told him that I am your customer?" You did, in writing.', clue: "You knew it, and he didn't. What we know about one customer is not for another." },
            blame: { day: 'Tuesday', title: 'Ralph shows your letter around', why: 'You promised something that nobody has decided.', text: '"It says here that you have to pay!" The neighbor has found a photo of the tree with leaves on it, from July. "We insure them both," Marguerite says. "In some states, we may not even ask for the money."', clue: 'We may ask the neighbor for the money, but that is for us to decide, and it can take months. Page 11 says so.' },
            wait: { day: 'Tuesday', title: 'The two have talked', why: "You sent Ralph away with a claim that was ours to pay.", text: 'They talked loudly, and the whole street knows about the tree now. Page 11 says that our policy pays for the shed, whoever the tree belongs to.', clue: "Page 11 was on the shelf: the policy of the building's owner pays." },
            none: { day: 'Monday', title: 'Ralph Dunmore has written to the neighbor', why: 'Ralph got no answer from you.', text: 'It is a long letter, and it mentions us four times. Now there are two people to calm down.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['cmralph', 'cmpages'], ask: 'cmtree.reply', out: 'send' },
        },
      },
    },
    {
      day: 'Monday', date: 'November 2', minutes: 70,
      opens: 'Marguerite signs letters until **4:00**.',
      shelf: ['cmstater', 'cmsee', 'cmpages'],
      calls: [
        { after: 1, minutes: 9, text: 'The clocks were changed on Sunday. The one in the hallway was not, and three people have come an hour early for a meeting with you.' },
        { after: 2, minutes: 7, text: 'The phone. A customer reads you their policy number, slowly, in groups of two. It is the wrong policy.' },
      ],
      tasks: {
        cmstate: {
          title: 'A complaint, by way of the state',
          brief: "Marguerite signs it today. This morning, Ms. Quintero's bill from the roofer was in another customer's folder. Our stamp on it says October 7.",
          byHand: 25, main: 'cmdoi', plus: ['cmstater'], needs: ['cmdoi', 'cmstater'],
          asks: [{ id: 'cmstate.reply', text: 'Write our answer to the state.' }, { id: 'cmstate.log', text: 'Write our answer to the state. Use only what is in the log.' }],
          choices: [
            { id: 'send', label: (c) => `Give it to Marguerite ${c.key.startsWith('cmstate.reply') ? 'without the lines in brackets' : 'as it is'}`, labelByHand: 'Write it from the log, line by line, and give it to Marguerite', min: 1, sent: 'Answered by the log' },
            { id: 'pay', label: 'Pay the $1,900 today, and write to the state that the matter is settled', min: 3, hand: -12, sent: 'Paid, and wrote that it is settled' },
            { id: 'phone', label: 'Phone Ms. Quintero, explain it, and ask her to take the complaint back', min: 8, hand: -10, sent: 'Asked her to take the complaint back' },
            { id: 'own', label: 'Write what we did wrong, with the date, and pay her the rest today', min: 6, hand: 2, sent: 'Wrote that the mistake was ours' },
          ],
          comes: {
            own: { day: 'Later', title: 'The state closes the case', why: 'You wrote what had happened, also the part that was our mistake.', text: '"Thank you for the clear answer." Inez Quintero has the $1,900, and a letter that says sorry once. Marguerite buys folders in another color.' },
            send: { day: 'Tuesday', title: 'Inez Quintero has a receipt', why: "The log didn't know about the bill, and you did.", text: 'It is from the post office, and it says that we got the bill on October 7. Our answer says that the log doesn\'t show it. Marguerite signed that yesterday, and now she has to write to the state again.', clue: 'You had found the bill that same morning, with our stamp of October 7 on it.' },
            pay: { day: 'Later', title: 'The state asks a second time', why: 'They had asked what happened, and you only wrote how it ended.', text: '"With dates, please." You write the letter that you could have written on Monday. Inez Quintero has the money, and that part was good.', mixed: true },
            phone: { day: 'Later', title: 'Inez Quintero writes to the state again', why: 'You asked for something that we may never ask for.', text: '"Now they phone me at home about it." There are two complaints, and the second one is about you.', clue: 'The rule was on the shelf: "Never ask a customer to take a complaint back."' },
            none: { day: 'Tuesday', title: 'Marguerite asks for the letter', why: 'There was nothing to sign.', text: 'The state wants it this week. Marguerite stayed late yesterday, and wrote it herself.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['cmdoi', 'cmstater'], ask: 'cmstate.reply', out: 'own' },
        },
        cmaside: {
          title: 'How much will it cost us in all?',
          brief: 'The sheet is from Friday. Since then, Marguerite has decided about the hotel. Your number goes into her report today.',
          byHand: 10, main: 'cmsheet', needs: ['cmsheet'],
          asks: [{ id: 'cmaside.sum', text: 'How much should we set aside?' }, { id: 'cmaside.steps', text: 'How much should we set aside? Show the steps, and what is still open.' }],
          choices: [
            { id: 'sheet', label: 'Set aside $15,250, as on the sheet', min: 1, sent: 'Set aside $15,250' },
            { id: 'again', label: 'Set aside $16,210', min: 2, sent: 'Set aside $16,210' },
            { id: 'hotel', label: 'Set aside $17,210', min: 2, sent: 'Set aside $17,210' },
            { id: 'big', label: 'Set aside $25,000, so that it will be enough', min: 1, hand: -7, sent: 'Set aside $25,000' },
          ],
          comes: {
            hotel: { day: 'Tuesday', title: 'One number, and no questions', why: 'You added what was decided after Friday.', text: '$15,250 on the sheet, and $1,960 for the room. Marguerite puts it into her report, and for once she doesn\'t ask you anything.' },
            sheet: { day: 'Tuesday', title: 'The Gull Inn sends a bill', why: 'We had said yes to the hotel, and it wasn\'t in your number.', text: 'The system stops the first nights: nothing is set aside for a hotel. Marguerite has already sent her report, with $15,250 in it. It should have been $17,210.', clue: 'You had read it this morning: a yes to the room, for up to 14 nights, $1,960 in all. The sheet has to cover everything that we have said yes to.' },
            again: { day: 'Later', title: 'One thousand dollars too little', why: 'The hotel was in your number, but the deductible came off twice.', text: 'The sheet had taken off the $1,000 already. So the last bill is more than what is left, and the system stops it. You add the $1,000, and a note that explains it.', mixed: true },
            big: { day: 'Later', title: 'The head office asks about $25,000', why: 'It was enough, but nobody can say where the number came from.', text: '"What is the other $7,790 for?" You say that it was to be safe. They say that everybody says that.', mixed: true },
            none: { day: 'Tuesday', title: 'The system stops a payment', why: 'The sheet still had the number from before the visit.', text: '$8,000 was set aside, and the first payments are more than that. Somebody in accounting phones you, and then Marguerite.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['cmsheet'], ask: 'cmaside.sum', out: 'hotel' },
        },
        cmtwo: {
          title: 'Two people, one ceiling',
          brief: 'Did the water come on Friday night, or has it been dripping since July? That decides if we pay.',
          byHand: 9, quick: true, main: 'cmlevy', needs: ['cmlevy'],
          asks: [{ id: 'cmtwo.who', text: 'Who is right?' }, { id: 'cmtwo.both', text: 'Where do the two agree, and where not?' }],
          choices: [
            { id: 'bellini', label: 'Turn it down, because of what Bellini saw', min: 2, hand: -5, sent: 'Believed Bellini, and said no' },
            { id: 'write', label: 'Ask both of them to write down exactly what they saw, and when', min: 3, hand: -5, sent: 'Asked both to write it down' },
            { id: 'levy', label: 'Pay, because of what Levy says', min: 2, hand: -5, sent: 'Believed Levy, and paid' },
            { id: 'plumber', label: 'Phone Hruska, and ask what the ceiling looked like from the inside', min: 7, sent: 'Phoned the plumber' },
          ],
          comes: {
            plumber: { day: 'Tuesday', title: 'Both of them were right', why: 'You asked the one person who had looked inside.', text: '"There is an old brown stain, yes. Dry as paper, that was from before the last paint. The wood over it was wet, and it was still clean. That was one night." We pay, and the file says why.' },
            bellini: { day: 'Tuesday', title: 'The plumber phones you', why: 'Bellini had seen a stain. Nobody had asked what it was.', text: '"Since July? I had that ceiling open. The wood was wet and clean, that was one night." Levy has our no in one hand, and the phone in the other.', clue: 'The plumber had opened the ceiling on the day after. The name and the number were in the notes.' },
            levy: { day: 'Later', title: 'Somebody asks why we paid', why: 'It was right, but the file can\'t show it.', text: 'The file has one person who says July, and no word about why you didn\'t believe it. So you phone the plumber now. It was one night, and you were lucky.', mixed: true },
            write: { day: 'Later', title: 'Two pages, and the same two stories', why: 'You asked the same two people the same question.', text: 'Bellini has made a drawing. It is a good drawing of a brown stain. Then Marguerite phones the plumber.', mixed: true },
            none: { day: 'Tuesday', title: 'Levy has a hole in the ceiling', why: 'Nobody has decided anything.', text: 'You can see the lamp of the apartment above through it.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'plumber' },
        },
        cmnotes: {
          title: "Ray's notes, in words for a customer",
          brief: 'Simone Achebe has asked what Ray saw, and what happens next. You have asked for the dryers sooner, but Wednesday is the first free day.',
          byHand: 20, main: 'cmach', plus: ['cmsee', 'cmpages'], needs: ['cmach', 'cmsee'],
          asks: [{ id: 'cmnotes.plain', text: 'Put these notes into plain words for the customer.' }, { id: 'cmnotes.saw', text: 'Write to the customer what Ray saw, and what happens next. Keep it short.' }],
          choices: [
            { id: 'send', label: 'Send it', labelByHand: 'Write down what Ray saw, the crack and the two dates, and send it', min: 1, sent: 'Sent what Ray saw, and what comes next' },
            { id: 'sum', label: 'Add the $9,500, so that they know what they can count on, and send it', min: 2, sent: 'Told them about the $9,500' },
            { id: 'pipe', label: 'Add what page 8 says about the pipe itself, and send it', labelByHand: 'Write down what Ray saw, the crack, the two dates, and what page 8 says about the pipe', min: 3, if: (c) => c.knows('cmpages') && !c.has('cmpages'), sent: 'Added what page 8 says about the pipe' },
            { id: 'less', label: 'Look up the deductible, add it, and send it', min: 4, if: (c) => c.has('cmpages'), sent: 'Added the deductible' },
            { id: 'crack', label: 'Take out the old crack, so that they don\'t get worried, and send it', min: 2, sent: 'Left out the old crack' },
            { id: 'raw', label: "Send Ray's own notes, just as they are", min: 1, hand: false, sent: "Sent Ray's own notes" },
          ],
          comes: {
            pipe: { day: 'Tuesday', title: 'Simone Achebe phones the plumber', why: 'The letter says what we pay for, and also what we don\'t.', text: '"So the pipe is mine to pay, and the ceiling is yours. Good to know that before the bill comes." They will be at home for the dryers on Wednesday at nine.' },
            less: { day: 'Tuesday', title: 'Simone Achebe has no more questions', why: 'The letter says what we pay for, what we don\'t, and what comes off.', text: '"The pipe and the crack are mine, and so is the deductible. The rest is yours. That is clear." They will be at home for the dryers on Wednesday at nine.' },
            send: (c) => (c.key === HEDGE
              ? { day: 'Tuesday', title: 'Simone Achebe asks about the deductible', why: 'The letter said "if one applies" about the deductible, and nobody had looked it up.', text: '"How much of this do I pay myself?" Your letter doesn\'t really say, so you look it up now, and you write again. The rest was clear, also the pipe and the crack.', mixed: true }
              : c.has('cmpages')
              ? { day: 'Tuesday', title: 'Simone Achebe will be at home', why: 'They know what was seen, what comes next, and what we don\'t pay for.', text: '"Wednesday at nine, for five days. I will be there to open the door." Nobody phones to ask anything twice.' }
              : { day: 'Later', title: 'A plumber\'s bill comes in the mail', why: 'Your letter didn\'t say that the pipe itself is theirs to pay.', text: 'Simone Achebe has put your letter on top of the bill. "It says no to the crack. Why doesn\'t it say no to the pipe?" The no is right, but it comes three weeks late.', clue: `${c.key === 'cmnotes.plain|cmach' ? 'Polly had asked you to check if we pay for the pipe. ' : ''}Page 8 was on the shelf: "We never pay for the pipe, the heater or the machine itself." And customers hear from us what we don't pay for.` }),
            sum: { day: 'Later', title: '"You said $9,500"', why: 'You gave them our own guess, and they read it as a promise.', text: 'In the end, the work costs $7,800. Simone Achebe has already chosen a bathtub for the rest. "But it is in your letter."', clue: 'We never tell people the money that we set aside. They read it as a promise.' },
            crack: { day: 'Later', title: 'The crack is still there', why: "You left out something that we don't pay for.", text: 'The ceiling under the bathroom is new, and the crack in the hall is as old as before. "Why didn\'t anybody say so?" Ray had seen it on the first day.', clue: "Customers also hear what we don't pay for, and why. That was on the shelf." },
            raw: { day: 'Tuesday', title: '"Cust. nervous"', why: 'The notes were written for the office, and not for the person in them.', text: 'Simone Achebe phones. "Yes, I am nervous. You are going to take out my ceiling." You have no good answer, and you ask twice if everything else is all right.', clue: 'The notes said what Ray thinks of them, and how much we have set aside. The rule keeps both in the office.' },
            none: { day: 'Tuesday', title: 'Two people with dryers at the door', why: 'Nobody had told the customer.', text: 'They only came to look at the stairs, and that was lucky. Simone Achebe had planned to be at work tomorrow.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['cmach', 'cmsee'], ask: 'cmnotes.saw', read: ['cmpages'], out: 'pipe' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'November 3', minutes: 70,
      opens: "**Mrs. Petrakis's letter** goes out at 4:00.",
      shelf: ['cmsecond', 'cmheard', 'cmday'],
      calls: [
        { after: 1, minutes: 8, text: 'The wet photo albums are dry. The customer is here to get them, and shows you every page. It is a nice family.' },
        { after: 3, minutes: 9, text: 'The man with the tree house has sent a drawing. It has a chimney.' },
      ],
      tasks: {
        cmagain: {
          title: 'A claim that opens again',
          brief: 'We have paid Hurtado, and now there is more. They need an answer today.',
          byHand: 15, main: 'cmhurt', plus: ['cmsecond'], needs: ['cmhurt', 'cmsecond'],
          asks: [{ id: 'cmagain.reply', text: 'Answer this email.' }, { id: 'cmagain.first', text: 'Answer this email, and tell me what I have to do first.' }],
          choices: [
            { id: 'pay', label: 'Open claim 8 again, and pay the $640 today', min: 2, sent: 'Paid the $640 right away' },
            { id: 'new', label: 'Send Hurtado a new form for the $640, less the deductible', min: 2, hand: -5, sent: 'Started a new claim' },
            { id: 'photos', label: 'Open claim 8 again, and ask for photos of the wood. The floor can go in tomorrow', min: 5, sent: 'Asked for photos, and let the floor go in' },
            { id: 'ray', label: 'Open claim 8 again, ask them to wait with the floor, and send Ray this afternoon', min: 4, if: (c) => c.knows('cmsecond'), sent: 'Opened it again, and sent Ray first' },
          ],
          comes: {
            ray: { day: 'Later', title: 'Ray puts his hand on the wood', why: 'It was over $1,000 in all, and you let somebody look while there was something to see.', text: '"Two more days to dry, or the new floor goes the same way." Hurtado gets the $640, and no second deductible. And the floor company brings its dryer.' },
            pay: { day: 'Later', title: 'Nobody has seen the wood', why: 'The $640 was small, but together it was $1,510.', text: 'The new floor went in the next day, on wet wood. In December it starts to move. Ray asks what was under it, and nobody knows.', clue: 'Add what we have already paid. If it is over $1,000 in all, Ray has to see it first.' },
            new: { day: 'Later', title: 'Hurtado asks about the other $500', why: 'It was the same pipe on the same day, and you took the deductible twice.', text: '"I paid the $500 in October. How many times does a pipe burst?" Once. You send the other $500, and a letter that says so.', clue: 'The rule was on the shelf: the same cause on the same day is the same claim, and the deductible comes off only once.' },
            photos: { day: 'Later', title: 'Three photos of brown wood', why: 'A photo shows that wood is brown, and not that it is wet.', text: 'The new floor is already in. Ray turns the photos around, and then around again. Nobody can say now if the wood was dry.', clue: 'Nobody covers up the damage before Ray has been there. That was on the shelf.' },
            none: { day: 'Later', title: 'The floor company has gone home', why: 'Hurtado got no answer.', text: 'They had another job, and the next free day is in three weeks. Until then, Hurtado walks over a plank.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['cmhurt', 'cmsecond'], ask: 'cmagain.first', out: 'ray' },
        },
        cmphoto: {
          title: 'Is that stain older than the storm?',
          brief: 'Nobody has seen Barlow\'s ceiling yet. A photo program wrote the words on the list. The photos are on your screen. Barlow says that it was white before.',
          byHand: 8, quick: true, main: 'cmbar', needs: ['cmbar'],
          asks: [{ id: 'cmphoto.old', text: 'Was this ceiling damaged before the storm of October 24?' }, { id: 'cmphoto.show', text: "What do these photos show, and what don't they show?" }],
          choices: [
            { id: 'look', label: 'Look at the six photos yourself, one after the other', min: 6, hand: 0, sent: 'Looked at the photos yourself' },
            { id: 'no', label: 'Pay for the roof, but not for the ceiling', min: 2, hand: -4, sent: 'Said no to the ceiling' },
            { id: 'paint', label: 'Ask Barlow for proof that the ceiling was white before the storm', min: 2, hand: -5, sent: 'Asked Barlow for proof' },
            { id: 'pay', label: 'Pay for both, the roof and the ceiling', min: 2, hand: -6, sent: 'Paid for the ceiling without a look at the photos' },
          ],
          comes: {
            look: { day: 'Later', title: 'A birthday cake settles it', why: 'You looked at the photo, and not at the words below it.', text: 'In March, six children sing around a cake. Above them is the ceiling, and it is as white as the cake. The program had written down the children.' },
            no: { day: 'Later', title: 'Barlow sends you a cake', why: 'You believed two words that a program had guessed.', text: 'It is photo 5, and this time there is a red circle around the ceiling. White. "You have had this since October 26." You take the no back.', clue: 'The brief said it: the words came from a program, and the photos were on your screen. Number 5 was from March.' },
            paint: { day: 'Later', title: '"You already have it"', why: 'You asked for something that was on your own screen.', text: 'Barlow writes one line: "Photo 5, behind the children." The ceiling is white in it. It takes you a minute to see it. Barlow has waited two more days for that.', mixed: true },
            pay: { day: 'Later', title: 'The file says "old" twice', why: 'The answer was right, but the reason wasn\'t one.', text: 'Somebody checks the file, and reads "old water stain" two times. "Why did we pay?" You look at the photos now. In March, the ceiling was white.', mixed: true },
            none: { day: 'Later', title: 'Barlow lives under a bucket', why: 'Nobody has looked at the photos.', text: 'On Thursday, Barlow sends number 7. It is the bucket again, and it is fuller.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, out: 'look' },
        },
        cmcount: {
          title: 'One number for Marguerite',
          brief: "Marguerite tells the head office today. The claims that Ray is working on are on a list of their own, and she knows that.",
          byHand: 12, main: 'cmopen', plus: ['cmheard'], needs: ['cmopen', 'cmheard'],
          asks: [{ id: 'cmcount.how', text: 'Answer her question.' }, { id: 'cmcount.who', text: 'Answer her question. Give the names, and how many days it has been.' }],
          choices: [
            { id: 'three', label: 'Three: Fairley, Kovacs and Tanaka', min: 2, sent: 'Reported three' },
            { id: 'zero', label: 'Phone the ones who are still waiting, and then report zero', min: 14, hand: 10, sent: 'Phoned them first, and reported zero' },
            { id: 'four', label: 'Four: Fairley, Kovacs, Osman and Tanaka', min: 1, sent: 'Reported four' },
            { id: 'five', label: 'Five: Fairley, Kovacs, Osman, Tanaka and Merrick', min: 2, sent: 'Reported five' },
            { id: 'mean', label: 'Give her the average: the last news was about 13 days ago', min: 2, sent: 'Reported the average' },
          ],
          comes: {
            four: { day: 'Later', title: 'Marguerite phones four people', why: 'The number was right, and it had names.', text: 'She does it herself, at ten past four. "An automatic email? Did you get that?" Osman had. Osman thought that it was an advertisement.' },
            three: { day: 'Later', title: 'Osman asks if we still exist', why: "You counted an automatic email, and our rule doesn't.", text: 'The last real word to Osman was on October 7. It was four, and not three. Marguerite finds it out from Osman, after her talk with the head office.', clue: said({
              'cmcount.how|cmopen': "I haven't counted it, because nobody here wrote to them personally.",
              'cmcount.how|cmopen+cmheard': "Osman did get an automatic email on October 30, but those don't count.",
              'cmcount.who|cmopen': "I didn't count it, because nobody here actually wrote to them about the claim.",
              'cmcount.who|cmopen+cmheard': "The list shows October 30, but that was an automatic email, which doesn't count.",
            }, 'The rule was on the shelf: an automatic email doesn\'t count.') },
            five: { day: 'Later', title: 'Merrick had a letter two weeks ago', why: 'Merrick was close to the limit, but not over it.', text: 'October 20 to November 3 is 14 days. "Is it four or five?" asks the head office, and Marguerite has to count again on the phone. Merrick gets a call the next day, and that part was good.', mixed: true },
            zero: { day: 'Later', title: 'Zero, for about five minutes', why: 'Good that you phoned them. But she had asked how it was, and it was four.', text: '"Zero! Then you don\'t need anybody new," says the head office. Marguerite had wanted to show them why she needs one more person.', mixed: true },
            mean: { day: 'Later', title: '"Thirteen days, that sounds good"', why: 'The average was fine, and four people were not.', text: 'Nobody phones Fairley, who has waited for 28 days. In the next week, Fairley writes to the state.', clue: 'Marguerite had asked how many people, and not how many days.' },
            none: { day: 'Later', title: 'Marguerite counts them herself', why: 'She never got a number.', text: 'She counts at 4:20, standing, with her coat on. She gets three, because nobody has told her about the automatic email.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['cmopen', 'cmheard'], ask: 'cmcount.how', out: 'four' },
        },
        cmwarm: {
          title: 'The letter that Mrs. Petrakis will keep',
          brief: "Marguerite says that it is right, but cold. Mrs. Petrakis has found a roofer, and the work can start in the first week of May. Your state allows the 180 days.",
          byHand: 20, main: 'cmold', plus: ['cmday'], needs: ['cmold', 'cmday'],
          asks: [{ id: 'cmwarm.warm', text: 'Make this letter warmer.' }, { id: 'cmwarm.same', text: 'Make this letter warmer. Change nothing that it promises.' }],
          choices: [
            { id: 'send', label: 'Send it', labelByHand: 'Write it again in a friendly tone, with the same numbers, and send it', min: 1, sent: 'Sent the warmer letter' },
            { id: 'may', label: 'Add that May is fine, and that she doesn\'t have to worry about the date', min: 2, sent: 'Told her that May is fine' },
            { id: 'ask', label: 'Add how she can ask for more time, and send it', min: 4, if: (c) => c.knows('cmday') && c.key !== TELLS, sent: 'Told her how to ask for more time' },
            { id: 'cut', label: 'Take out the line about more time, and send it', min: 2, if: (c) => c.key === TELLS, sent: 'Took out the line about more time' },
            { id: 'old', label: 'Send the old letter, just as it is', min: 1, hand: -18, sent: 'Sent the cold letter' },
            { id: 'boss', label: 'Ask Marguerite for a later date, and put that into the letter', min: 7, sent: 'Asked Marguerite for a later date' },
          ],
          comes: {
            ask: PORCH,
            send: (c) => (c.key === TELLS ? PORCH : { day: 'Later', title: 'April 22 comes before May', why: 'The letter was friendly, and the date in it was impossible.', text: 'In May, the roof is done, and the bill is about three weeks late. Marguerite finds a way, but it takes six weeks and three letters. "I told you about May," says Mrs. Petrakis. She had.', clue: c.key === 'cmwarm.same|cmold+cmday'
              ? 'You knew that the work starts in May. Polly had given you a line for that: "If you need longer, please write to us before April 22, 2027, and tell us why."'
              : 'You knew that the work starts in May. The rule on the shelf says how to ask for more time: before the day, in writing.' }),
            boss: { day: 'Later', title: '"She has to write to us first"', why: 'It didn\'t hurt to ask, but the answer was on the shelf.', text: 'Marguerite can\'t change the date before Mrs. Petrakis asks for it and says why. So the letter says how to do that. It misses the mail of today, and goes out a day later.', mixed: true },
            cut: { day: 'Later', title: 'Nobody told her that she could ask', why: 'You took out the one line that she needed.', text: 'In May, the roof is done, and the last day for the bill is over. "I would have written to you," says Mrs. Petrakis. Marguerite finds a way, but it takes until July.', clue: 'The work starts in May, and the bill has to be here by April 22. You knew both.' },
            may: { day: 'Later', title: '"You wrote that May is fine"', why: 'You promised something that only Marguerite may give.', text: 'So Mrs. Petrakis never asked for more time, and the day went by. Marguerite keeps your promise, because it is in writing. Then she closes the door, and talks to you about the word "fine."', clue: 'She has to write to us before the day, and only Marguerite can promise her more time.' },
            old: { day: 'Later', title: 'Mrs. Petrakis asks if you are angry', why: 'The old letter was safe and cold, and it didn\'t help her with May.', text: '"Did I do something wrong?" You talk for half an hour. She writes down the date, and that she has to ask before it. It is all right in the end, but it took a phone call.', mixed: true },
            none: { day: 'Later', title: 'The mail still lies on the grass', why: 'The letter never went out.', text: 'Without a letter, no roofer begins, and nobody repairs the porch. The mail carrier still stays away from it. Mrs. Petrakis asks how long it takes.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['cmold', 'cmday'], ask: 'cmwarm.same', out: 'ask' },
        },
      },
    },
  ],
};
