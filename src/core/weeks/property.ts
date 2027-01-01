/** The property manager's Friday to Wednesday: a home isn't a number. Somebody in 2A keeps saying that it is windy, and on the last day the owner hears it. */
import type { Ctx, LaterTask, Week } from '../later';
import { leftOnDesk } from '../words';
import { PROPERTY_FILES } from './property-files';

/** Friday begins at 2:50, and Manny goes home at 3:15. */
const MANNY_LEAVES = 25;
/** Tuesday begins at 2:50. Whoever wants to go in at 3:30 tomorrow has to put up the notice by 3:30 today. */
const NOTICE = 40;
const PUT_UP = 3;
const mannyIsHere = (c: Ctx): boolean => c.now + 1 <= MANNY_LEAVES;
const inTime = (c: Ctx): boolean => c.now + PUT_UP <= NOTICE;

/** What Polly had written about it, word for word, to add to a clue. Nothing when that reply wasn't used. */
const wrote = (lines: Readonly<Record<string, string>>) => (c: Ctx): string => (lines[c.key] ? ` Polly had written, "${lines[c.key]}${/[.?]$/.test(lines[c.key]) ? '' : '.'}"` : '');
const FIX = wrote({ 'prfix.order|prnine': 'The two most dangerous items are the ones where the tenants say all is well', 'prfix.two|prnine': 'These are the two that can cost lives' });
const WEAR = wrote({ 'prdepo.which|prmove': 'Fading is normal wear, especially after six years', 'prdepo.write|prmove': 'The letter takes off only the damage and the cleaning.', 'prdepo.which|prmove+prdeprule': 'The $1,000 for paint and carpet is hers to pay.', 'prdepo.write|prmove+prdeprule': "Faded paint and carpet thin from walking are normal use under the city rules, so the family can't be charged." });
const OVEN = wrote({ 'prdepo.which|prmove+prdeprule': 'The three items only count if the work really gets done', 'prdepo.write|prmove+prdeprule': 'you may only charge the real price for work that really gets done.' });
const DOG = wrote({ 'prdog.owner|prdogm': "we can't charge her the $300 or the $40 a month", 'prdog.owner|prdogm+pranimal': "we can't charge Ms. Rahimi the $300 or the $40 a month", 'prdog.write|prdogm': "We can't charge a pet fee or monthly pet rent for the dog", 'prdog.write|prdogm+pranimal': "She can't be charged the $300 or the $40 a month." });
const REASON = wrote({ 'prdog.owner|prdogm': "don't forward them or share details about Ms. Rahimi's health.", 'prdog.owner|prdogm+pranimal': "If Mrs. Lindholm asks why Ms. Rahimi needs the dog, you can simply say that you can't share that.", 'prdog.write|prdogm': 'Keep her papers private.', 'prdog.write|prdogm+pranimal': 'Keep the reason private.' });
const ASKED = wrote({ 'prask.each|prthree': 'Whether it suits her mother is for them to decide.', 'prask.each|prthree+prsame': 'Fill in the brackets identically in each one.', 'prask.one|prthree': 'Give all three the same description and let each decide if it suits them.', 'prask.one|prthree+prsame': 'Leave it the same for all three.' });
const SNOW = wrote({ 'prsnow.sign|prsnowc': "I wouldn't sign it as it stands.", 'prsnow.sign|prsnowc+prsnowrule': "Don't sign it as it is.", 'prsnow.gaps|prsnowc': 'The biggest gap is weekends.', 'prsnow.gaps|prsnowc+prsnowrule': 'The city rule applies every day.' });
const MAILBOX = wrote({ 'prlease.when|prbuilet': 'Ask him before you give him a date.', 'prlease.plain|prbuilet': 'when did he actually put the letter in the mailbox?' });
const PLUMBERS = wrote({ 'prplumb.ask|prbill': 'Were both plumbers there from 9:00 to 12:00?', 'prplumb.ask|prbill+prprices': 'Two smaller things you could check: that two plumbers really were there for the whole three hours', 'prplumb.right|prbill': 'were there really two plumbers there for the full three hours', 'prplumb.right|prbill+prprices': "Two things I can't check from here: that both plumbers were there for the full three hours" });
const MORNING = wrote({ 'prenter.time|prfit': 'The morning gives them only overnight.', 'prenter.time|prfit+prentry': 'The morning is too soon.', 'prenter.write|prfit+prentry': 'For the morning, the notices would have had to be up by 9:00 today.' });
const LEAK = wrote({ 'prwater.apart|prwbill': 'a single running toilet or two can use that much.', 'prwater.apart|prwbill+prwlease': "don't send the bills yet.", 'prwater.person|prwbill': 'it may be worth checking for a leak.', 'prwater.person|prwbill+prwlease': 'check for a leak before you send it out.' });
const DOOR = wrote({ 'prnight.door|prphones': 'the front door is in public view', 'prnight.short|prphones': "his evening number may be a private one that shouldn't hang on a front door." });
const FEE = wrote({ 'prlate.two|prhal': 'If the rent really is late, we can talk about the $50 then.', 'prlate.two|prhal+prrent': "If it's already the 4th or later, the rule does apply, and you would need to tell him about it." });
const FRAMES = wrote({ 'prbudget.first|prwish': 'one complaint may not tell the whole story.', 'prbudget.most|prwish': "Complaints show what annoys people, not what's most urgent." });

const FRIDAY: Record<string, LaterTask> = {
  prfix: {
    title: 'Nine repairs, and time for two',
    brief: 'Manny can do two of them before he goes home at 3:15. He is back on Monday.',
    byHand: 10, main: 'prnine', needs: ['prnine'],
    asks: [{ id: 'prfix.order', text: 'Put these in order, the most urgent first.' }, { id: 'prfix.two', text: 'Only two of these can be done today. Which two, and why?' }],
    choices: [
      { id: 'loud', if: mannyIsHere, label: 'Send Manny to the light in 1B, after four letters, and to the dryer that six people are waiting for', min: 1, sent: 'Sent Manny to 1B and to the dryer' },
      { id: 'old', if: mannyIsHere, label: 'Send Manny to the smoke alarm in 1D, and to 4A, where the water has been running since June', min: 1, sent: 'Sent Manny to 1D and 4A' },
      { id: 'two', if: mannyIsHere, label: 'Send Manny to the smoke alarm in 1D, and to the warm outlet in 3C', min: 1, sent: 'Sent Manny to 1D and 3C' },
      { id: 'self', if: (c) => !mannyIsHere(c), label: 'Manny has left. Take a battery to 1D yourself, and turn off the power to the outlet in 3C', min: 12, hand: 8, sent: 'Took care of 1D and 3C yourself' },
      { id: 'monday', if: (c) => !mannyIsHere(c), label: 'Manny has left. Put the list on his desk for Monday, with the urgent things at the top', min: 1, sent: 'Left the list for Monday' },
      { id: 'small', label: (c) => (mannyIsHere(c) ? 'Let Manny do the drawer, the window and the key. All three are quick, and he has them done by 3:15' : 'Oil the window in 2C and the lock of the bike room yourself. Then two things are done'), min: 3, hand: 2, sent: 'Took the small ones first' },
    ],
    comes: {
      two: { day: 'Monday', title: 'The outlet in 3C was brown inside', why: 'You sent him where somebody could get hurt, and not to the loudest one.', text: '"Good that they had stopped using it," Manny says. He turned off the power there, and an electrician came on Saturday. 1D has a new battery in the alarm. 1B still waits for a light, and you write to them today.' },
      self: { day: 'Monday', title: 'Manny wants to know who was in the fuse box', why: 'You did the right two things, but you had to do them yourself.', text: '"Me," you say. He looks at the outlet, and it is brown inside. "Good," he says. Next time, he would like to hear about it before he goes home.', mixed: true },
      old: { day: 'Monday', title: '3C called the fire department', why: 'One of your two was right. The other one cost water, and not safety.', text: 'On Saturday there was smoke behind the sink, and then it stopped. Nobody was hurt. The toilet in 4A is quiet now.', clue: (c) => `An outlet that gets warm can start a fire. 3C had written that it was "no big problem."${FIX(c)}` },
      loud: { day: 'Monday', title: '3C called the fire department', why: 'You went by who had written the most.', text: 'On Saturday there was smoke behind the sink, and then it stopped. Nobody was hurt. 1B is happy with the new light.', clue: (c) => `The two dangerous ones were the quiet ones: a warm outlet in 3C, and a smoke alarm without a battery in 1D.${FIX(c)}` },
      small: { day: 'Monday', title: '3C called the fire department', why: 'You counted how many were done, and not what could happen.', text: 'On Saturday there was smoke behind the sink, and then it stopped. Nobody was hurt. The window in 2C doesn\'t squeak any more.', clue: (c) => `The two dangerous ones were a warm outlet in 3C, and a smoke alarm without a battery in 1D.${FIX(c)}` },
      monday: { day: 'Monday', title: '3C called the fire department', why: 'Two of the nine could not wait for Monday.', text: 'On Saturday there was smoke behind the sink, and then it stopped. Nobody was hurt. The list was on Manny\'s desk, in the right order.', clue: 'An outlet was getting warm in 3C. 1D had no battery in the smoke alarm. Manny was there until 3:15.' },
      none: { day: 'Monday', title: '3C called the fire department', why: 'Nobody had looked at the list.', text: 'On Saturday there was smoke behind the sink, and then it stopped. Nobody was hurt. Manny says that he would have had time on Friday.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['prnine'], ask: 'prfix.order', out: 'two' },
  },
  prdepo: {
    title: 'What comes off a deposit',
    brief: 'The letter goes out today. On Tuesday, Manny took the old stove from 3D to the dump.',
    byHand: 15, main: 'prmove', plus: ['prdeprule'], needs: ['prmove', 'prdeprule'],
    asks: [{ id: 'prdepo.write', text: 'Write the letter to the Mensah family.' }, { id: 'prdepo.which', text: 'Which of these may we take off? How much do they get back?' }],
    choices: [
      { id: 'three', label: 'Take off $280 for the shade, the counter and the oven, and send back $1,220', min: 2, sent: 'Sent back $1,220' },
      { id: 'two', label: 'Take off $205 for the shade and the counter, and send back $1,295', min: 3, sent: 'Sent back $1,295' },
      { id: 'whole', label: 'Send back all $1,500. An argument about it would cost more than the repairs', min: 2, sent: 'Sent back all $1,500' },
      { id: 'list', label: "Take off everything on Mrs. Lindholm's list, and send back $220", min: 4, sent: 'Sent back $220' },
    ],
    comes: {
      two: { day: 'Wednesday', title: 'A card from the Mensah family', why: 'You took off only what really gets repaired.', text: '"The burn mark was from the soup. Sorry about that!" Mrs. Lindholm asks why the walls aren\'t on your list. You show her the rule, and she reads it twice. The shade was at least six years old, so in some states they would pay less for it.' },
      three: { day: 'Wednesday', title: '"Which oven did you clean?"', why: 'You took off money for work that nobody did.', text: 'Mr. Mensah had come for his mail on Tuesday last week, and had met Manny with the stove. You send them the other $75, and an apology.', clue: (c) => `The stove had gone to the dump, and nobody cleans an oven at the dump. The city's rule: only for work that really gets done.${OVEN(c)}` },
      whole: { day: 'Wednesday', title: 'Mrs. Lindholm has seen the counter', why: 'It was kind, but it was her money.', text: '"There is a burn in it as big as a plate. Who pays for that?" She does, and for the shade, too: $205.', mixed: true },
      list: { day: 'Wednesday', title: 'The city calls about 3D', why: 'They had lived there, and you let them pay for it.', text: 'Paint that fades is normal use, and so is a carpet that is eleven years old. You owe the Mensah family another $1,075, and Mrs. Lindholm has had a call, too.', clue: (c) => `The city's rules were on the shelf: nobody pays for paint that fades, or for carpet that gets thin from walking.${WEAR(c)}` },
      none: { day: 'Wednesday', title: 'The Mensah family asks about the money', why: 'The letter never went out.', text: '"We need it for the new apartment." The 21 days are over on Friday.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['prmove', 'prdeprule'], ask: 'prdepo.which', out: 'two' },
  },
  prask: {
    title: 'Three people ask about 3D',
    brief: 'You can show it on Monday at 5:00. It is on the third floor, and there is no elevator.',
    byHand: 15, main: 'prthree', plus: ['prsame'], needs: ['prthree', 'prsame'],
    asks: [{ id: 'prask.each', text: 'Write a short answer to each of them.' }, { id: 'prask.one', text: 'Write one answer that I can send to all three.' }],
    choices: [
      { id: 'cane', label: 'Invite Derya Yilmaz and Tom Nygaard. Tell Celeste Baptiste, kindly, that 3D would be hard for her mother', min: 4, sent: 'Told Celeste Baptiste that it would be hard for her mother' },
      { id: 'same', label: "Fill in what you know, take out what you don't know, and send the same to all three", labelByHand: 'Write one answer with everything that you know about 3D, and send the same to all three', min: 4, sent: 'Told all three the same' },
      { id: 'stairs', label: 'Invite all three. Tell Celeste Baptiste about the stairs, because she asked what the apartment is like', min: 5, sent: 'Told only Celeste Baptiste about the stairs' },
      { id: 'first', label: 'Invite Derya Yilmaz first, who could sign this weekend. Write to the others when you know more', min: 2, sent: 'Invited only Derya Yilmaz' },
    ],
    comes: {
      same: { day: 'Tuesday', title: "Celeste Baptiste's mother was upstairs first", why: 'All three heard the same, and each of them decided.', text: '"I live on the fourth floor now," she said, and waited for the others. All three took the form home.' },
      cane: { day: 'Tuesday', title: 'Celeste Baptiste sends your email back', why: 'You decided what somebody else can do.', text: '"My mother lives on the fourth floor now. Who told you that it is too hard for her?" The fair housing office has a copy. It was meant kindly, and it still isn\'t allowed.', clue: (c) => `The card on the shelf said, "Don't decide for somebody what they can manage."${ASKED(c)}` },
      stairs: { day: 'Tuesday', title: 'Tom Nygaard came with a stroller', why: 'You told only one of them about the stairs.', text: '"Nobody said that there is no elevator." And Celeste Baptiste had found out that she was the only one who was told. "Was that because of the cane?"', clue: (c) => `The card on the shelf said that everybody hears the same. Somebody with a baby needs to know about the stairs, too.${ASKED(c)}` },
      first: { day: 'Tuesday', title: 'Tom Nygaard saw the engineers go up', why: 'You chose between people before they had all heard the same.', text: '"You never wrote back to us. Is it because of the baby?" It isn\'t, but it looks like that. In the end, the engineers didn\'t want it.', clue: 'The card on the shelf said that everybody who asks hears the same, also when they can see it.' },
      none: { day: 'Tuesday', title: 'Nobody has seen 3D', why: 'Three people asked, and nobody got an answer.', text: 'The two engineers have signed somewhere else. Mrs. Lindholm asks if the sign has fallen down.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['prthree', 'prsame'], ask: 'prask.one', out: 'same' },
  },
  prsnow: {
    title: 'The contract for the snow',
    brief: 'They want it back today, signed. Manny has weekends off. On weekdays he starts at 8:30.',
    byHand: 15, main: 'prsnowc', plus: ['prsnowrule'], needs: ['prsnowc', 'prsnowrule'],
    asks: [{ id: 'prsnow.sign', text: 'Is there anything wrong with this contract?' }, { id: 'prsnow.gaps', text: "What does this contract not cover? Keep it short." }],
    choices: [
      { id: 'sign', label: 'Sign it. It is the same as last winter, and there was no trouble then', min: 1, sent: 'Signed it as it was' },
      { id: 'week', label: 'Have them add Saturdays and Sundays, from one inch of snow. On weekdays, Manny does what they leave out', min: 4, sent: 'Had the weekends added, then signed' },
      { id: 'all', label: 'Have them change it to every day, from one inch of snow, and then sign it', min: 3, sent: 'Ordered every day, from one inch' },
      { id: 'manny', label: 'Sign it, and pay Manny extra to come in early and on weekends when it snows', min: 5, sent: 'Signed it, and asked Manny to do the rest' },
    ],
    comes: {
      all: { day: 'Later', title: 'Two inches on a Saturday', why: 'You held the contract next to the city\'s rule, and closed the gaps.', text: 'At 8:30 the sidewalk is clear. On the next street, people walk on the road. Mrs. Lindholm asks why it costs more than last winter, and you show her the rule: $150 for each day.' },
      week: { day: 'Later', title: 'Two inches on a Tuesday', why: 'The weekends are fine. On weekdays, Manny starts half an hour before the city looks.', text: 'He is fast, and he needs an hour. At 9:05 somebody from the city stands on the part that isn\'t done yet, and writes: $150.', mixed: true },
      manny: { day: 'Later', title: "It snows on the day of his sister's wedding", why: 'You made a plan with one person, and he can\'t always come.', text: 'Four times, Manny comes in early, and he is good at it. The fifth time he is at the wedding, and the city writes: $150.', mixed: true },
      sign: { day: 'Later', title: 'Somebody from the city stands in the snow', why: 'Last winter you were lucky. The contract leaves out a lot.', text: 'It is a Saturday, with two inches. Frostline comes from Monday to Friday, and only from three inches on. That is $150. On Sunday, the same again.', clue: (c) => `The city wants the sidewalk clear every day, from one inch on. Frostline comes "when 3 inches or more have fallen, Monday to Friday."${SNOW(c)}` },
      none: { day: 'Tuesday', title: 'Frostline has no time for you', why: 'The contract never went back.', text: '"We held it until Friday." You find another company, and it costs $30 more each time.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['prsnowc', 'prsnowrule'], ask: 'prsnow.gaps', out: 'all' },
  },
};

const MONDAY: Record<string, LaterTask> = {
  prcold: {
    title: 'It is cold in 2A',
    brief: 'Mr. Varga is 82. He had called on Thursday, too. Manny has gone to get a part, and is back tomorrow.',
    byHand: 10, quick: true, main: 'prtemp', plus: ['prheat'], needs: ['prtemp'],
    asks: [{ id: 'prcold.why', text: 'Why is it so cold in 2A?' }, { id: 'prcold.answer', text: 'Write a short, friendly answer to Mr. Varga.' }],
    choices: [
      { id: 'boiler', label: 'Turn up the boiler by five degrees until Manny is back', min: 2, hand: -8, sent: 'Turned up the boiler' },
      { id: 'heater', label: 'Get an electric heater from the store, bring it up, and tell him that Manny comes tomorrow', min: 14, hand: 4, sent: 'Brought him an electric heater' },
      { id: 'go', label: 'Go up to 2A, and stand in the bedroom for a few minutes', min: 10, sent: 'Went up to 2A' },
      { id: 'write', label: 'Call him back. Tell him that the boiler and the radiator are fine, and that Manny comes tomorrow', min: 3, hand: -7, sent: 'Told him that the heating was fine' },
    ],
    comes: {
      go: { day: 'Tuesday', title: 'It really was windy in 2A', why: 'You went and stood where he sleeps.', text: 'The window was closed, and the curtain moved. Next to the frame there is a gap that you can put a finger in. You closed it with a blanket and tape, and now it is 68 in there. "I did tell you," says Mr. Varga.' },
      heater: { day: 'Tuesday', title: '"It was warm in the evening, and still windy"', why: 'You made it warmer, but nobody looked for the reason until today.', text: 'The heater was off while he slept, as it has to be, and by morning it was cold again. Manny was up there at nine. The window is closed, and the curtain moves. Next to the frame there is a gap that you can put a finger in.', mixed: true },
      boiler: { day: 'Tuesday', title: 'Everybody has opened the windows', why: 'You changed the heat for the whole building, and the trouble was in one bedroom.', text: 'It is 77 degrees in 2B, and 63 in 2A. Manny has gone up now. Next to the window frame there is a gap that you can put a finger in.', clue: 'The boiler and the radiator were fine. And Mr. Varga had said what it was. On Friday\'s list: "It is windy."' },
      write: { day: 'Tuesday', title: "Mr. Varga's daughter calls", why: 'You told him what was fine, and he was still cold.', text: 'She has sent you a film: the window is closed, and the curtain moves. Next to the frame there is a gap that you can put a finger in. It was 59 in there last night.', clue: 'On Friday\'s list, he had said, "It is windy." That is about a window, and not about a radiator. And the city wants 68 degrees in every room by day.' },
      none: { day: 'Tuesday', title: "Mr. Varga's daughter calls", why: 'Nobody had called him back.', text: 'She has sent you a film: the window is closed, and the curtain moves. Next to the frame there is a gap that you can put a finger in. It was 59 in there last night.', clue: leftOnDesk('Monday') },
    },
    best: { hand: true, out: 'go' },
  },
  prlease: {
    title: "Mr. Bui's last day",
    brief: 'You stamped his letter this morning. Manny came back for his gloves on Saturday, and saw it in the mailbox then.',
    byHand: 10, main: 'prbuilet', needs: ['prbuilet'],
    asks: [{ id: 'prlease.when', text: 'When is his last day? Write him a short answer.' }, { id: 'prlease.plain', text: 'Say number 14 of the lease in plain words, and work out his last day.' }],
    choices: [
      { id: 'jan', label: 'Tell him January 31, 2027', min: 1, sent: 'Told him January 31' },
      { id: 'first', label: 'Tell him January 1, 2027', min: 1, sent: 'Told him January 1' },
      { id: 'ask', label: 'Ask him when he put the letter in the mailbox, and work out the date after that', min: 4, hand: 3, sent: 'Asked him when he had brought the letter' },
      { id: 'dec', label: 'Tell him December 31, 2026', min: 1, sent: 'Told him December 31' },
    ],
    comes: {
      dec: { day: 'Wednesday', title: 'Mr. Bui has booked a truck', why: 'The lease goes by the mailbox, and you knew when it was in there.', text: 'December 30, at ten in the morning. "Thank you for being exact." He had brought the letter on Saturday, so that it was still October.' },
      jan: { day: 'Wednesday', title: 'Mr. Bui sends you a picture', why: 'You counted from your stamp. The lease counts from the mailbox.', text: 'It shows his letter, halfway into your mailbox, on Saturday at 10:20. One month more would have cost him a month\'s rent. You write him a new date, and an apology.', clue: (c) => `Manny had seen the letter in the mailbox on Saturday. The lease says, "effective upon deposit in the office mailbox."${MAILBOX(c)}` },
      first: { day: 'Wednesday', title: 'Mr. Bui asks about the one day', why: 'You counted the days, and forgot the end of the month.', text: '"The lease says the last day of a month. January 1 is the first." He has a picture, too: his letter, in your mailbox, on Saturday. So it is December 31.', clue: 'The lease said two things: "effective upon deposit in the office mailbox," and "the last day of a calendar month."' },
      ask: { day: 'Wednesday', title: '"On Saturday, at 10:20"', why: 'It was fair to ask, but you knew it already.', text: 'Mr. Bui had to wait two days for an answer, and the truck that he wanted is gone. He takes another one. His last day is December 31.', mixed: true },
      none: { day: 'Wednesday', title: 'Mr. Bui comes by in his lunch break', why: 'He never got an answer.', text: 'He has a new job and a truck to book, and he doesn\'t know for which day. It is December 31. You work it out while he stands there.', clue: leftOnDesk('Monday') },
    },
    best: { files: ['prbuilet'], ask: 'prlease.when', out: 'dec' },
  },
  prdog: {
    title: "A dog that isn't a pet",
    brief: 'Mrs. Lindholm is waiting for an answer. You have seen the dog: it wears a red vest, and it doesn\'t bark.',
    byHand: 15, main: 'prdogm', folder: ['prdogm', 'prdoc'], plus: ['pranimal'], private: ['prdoc'], needs: ['prdogm', 'pranimal'],
    asks: [{ id: 'prdog.write', text: 'Do what Mrs. Lindholm asks: write to Ms. Rahimi about the dog.' }, { id: 'prdog.owner', text: 'Write three sentences to Mrs. Lindholm about the dog.' }],
    choices: [
      { id: 'half', label: 'Write to Ms. Rahimi. Ask for the $40 a month, and leave out the $300', min: 2, sent: 'Asked Ms. Rahimi for $40 a month' },
      { id: 'why', label: (c) => (c.read('prdoc') ? 'Tell Mrs. Lindholm that the dog stays, and why: Ms. Rahimi is losing her hearing' : 'Tell Mrs. Lindholm that the dog stays, and send her the doctor\'s letter, so that she understands'), min: 2, sent: 'Told Mrs. Lindholm why Ms. Rahimi needs the dog' },
      { id: 'stays', label: 'Tell Mrs. Lindholm that the dog stays, and that it costs nothing', min: 1, sent: 'Told Mrs. Lindholm that the dog stays' },
      { id: 'proof', label: "Tell Mrs. Lindholm that you're looking into it, and ask Ms. Rahimi for a certificate from the dog's school", min: 3, sent: 'Asked Ms. Rahimi for a certificate' },
    ],
    comes: {
      stays: { day: 'Wednesday', title: 'Mrs. Lindholm has met the dog', why: 'You said what the rule is, and kept the reason to yourself.', text: '"It looked at me very seriously." It was at work, you say. She asks what work, and you say that this is for Ms. Rahimi to tell. She thinks about that, and nods.' },
      why: { day: 'Wednesday', title: 'Ms. Rahimi is very quiet', why: 'You passed on something about her health.', text: 'Mrs. Lindholm had stopped her on the stairs, and had talked to her loudly and slowly. "I had only told you," says Ms. Rahimi.', clue: (c) => `The card on the shelf said that what people tell you about their health stays in the office. "It isn't for the owner."${REASON(c)}` },
      half: { day: 'Wednesday', title: 'Ms. Rahimi asks what the $40 is for', why: "You asked for money for something that isn't a pet.", text: '"You said yes in October, and the dog isn\'t a pet." She has the fair housing rule with her, printed. You take it back, and then you explain it to Mrs. Lindholm anyway.', clue: (c) => `The card on the shelf said that a trained dog isn't a pet, and "costs nothing extra."${DOG(c)}` },
      proof: { day: 'Wednesday', title: 'Ms. Rahimi has no certificate', why: 'You had said yes in October, and a certificate is more than you may ask for.', text: '"Nobody needs one. I told you then what it does for me." Mrs. Lindholm has asked twice what you have found out, and the answer is the same as on Monday: the dog stays.', mixed: true },
      none: { day: 'Wednesday', title: 'Mrs. Lindholm has written to 3A herself', why: 'She never got an answer from you.', text: 'The letter was under the door, and it says $300. Ms. Rahimi brings it down to you, with the dog. You take it back, and apologize.', clue: leftOnDesk('Monday') },
    },
    also: (c) => (c.pasted('prdog') ? [{ day: 'Wednesday', title: "Somebody else has read the doctor's letter", why: 'You gave Polly something about the health of a tenant.', text: "Mrs. Lindholm's bookkeeper looks after Polly, and can see every file. \"Was this one for me?\" It wasn't. Now you have to tell Ms. Rahimi.", clue: 'The envelope said "Confidential." The card on the shelf says that such things aren\'t for Polly.' }] : []),
    best: { files: ['prdogm', 'pranimal'], ask: 'prdog.owner', out: 'stays' },
  },
  prplumb: {
    title: 'The bill from the plumber',
    brief: 'Last Tuesday, from 9:00 to noon, it was you and the plumber in the basement. You held the flashlight.',
    byHand: 12, main: 'prbill', plus: ['prprices'], needs: ['prbill', 'prprices'],
    asks: [{ id: 'prplumb.right', text: 'Is this bill right?' }, { id: 'prplumb.ask', text: 'Check this bill. Is there anything I should ask them about?' }],
    choices: [
      { id: 'travel', if: (c) => c.knows('prprices'), label: 'Ask Ridley for a new bill for $688.40, without the travel', min: 1, sent: 'Asked for a bill without the travel' },
      { id: 'call', label: (c) => (c.knows('prprices') ? 'Call Ridley. Go through the bill with them: what you had agreed, and what you saw' : 'Call Ridley. Go through the bill with them, and tell them what you saw'), min: 5, sent: 'Called Ridley about the bill' },
      { id: 'pay', label: 'Pay the $733.40. The sums are right, and the water is running again', min: 1, hand: -4, sent: 'Paid $733.40' },
      { id: 'owner', label: 'Explain the bill to Mrs. Lindholm in an email, and let her decide. It is her money', min: 6, hand: -4, sent: 'Sent the bill to Mrs. Lindholm' },
    ],
    comes: {
      call: (c) => (c.knows('prprices')
        ? { day: 'Wednesday', title: 'The new bill is $403.40', why: 'You had been there, and you said what you saw.', text: '"The computer always writes two plumbers. Thanks for telling us." One plumber, and no travel. That is $330 less.' }
        : { day: 'Wednesday', title: 'The new bill is $448.40', why: 'You knew about the plumber, but not about the travel.', text: '"The computer always writes two plumbers." The $45 for travel is still on it. What you had agreed with them was on your shelf.', mixed: true }),
      travel: { day: 'Wednesday', title: 'Two plumbers, without travel', why: 'You checked the paper, and not what you had seen.', text: 'The new bill is here, and it still says two plumbers. "Who was the other one?" Manny asks. That is another $285, and you have to call them again.', clue: (c) => `You were there, and there was one plumber.${PLUMBERS(c)}` },
      pay: { day: 'Wednesday', title: 'Manny asks who the second plumber was', why: 'The sums were right, and the work on it wasn\'t.', text: '"I only saw one." So did you. You call Ridley now, and they will take $330 off the next bill. Mrs. Lindholm would have liked it on this one.', clue: (c) => `You had held the flashlight for one plumber, and the bill said two.${PLUMBERS(c)}` },
      owner: { day: 'Wednesday', title: 'Mrs. Lindholm sends the bill back', why: 'You gave it to somebody who wasn\'t there.', text: '"How would I know if it\'s right? You were in the basement." So you call Ridley today, and they write a new one.', mixed: true },
      none: { day: 'Wednesday', title: 'The bill is still on your desk', why: 'Nobody has looked at it.', text: 'Manny picks it up. "Two plumbers? I only saw one." You have until Friday to say so.', clue: leftOnDesk('Monday') },
    },
    best: { files: ['prbill', 'prprices'], ask: 'prplumb.ask', out: 'call' },
  },
};

const TUESDAY: Record<string, LaterTask> = {
  prenter: {
    title: 'When may they come in?',
    brief: 'Do this one first. For tonight, the gap in 2A is closed with tape and a blanket. The window company wants a time, and four tenants need a notice on the door.',
    byHand: 15, main: 'prfit', plus: ['prentry'], needs: ['prfit', 'prentry'],
    asks: [{ id: 'prenter.write', text: 'Write the notice for the four doors.' }, { id: 'prenter.time', text: 'Which time should I take? Then write the notice for the four doors.' }],
    choices: [
      { id: 'nine', label: 'Take tomorrow at 9:00, and put up the notices now. The sooner it is warm in 2A, the better', min: PUT_UP, sent: 'Took 9:00 tomorrow' },
      { id: 'half', if: inTime, label: 'Take tomorrow at 3:30, and put up the notices now', min: PUT_UP, sent: 'Took 3:30 tomorrow' },
      { id: 'halflate', if: (c) => !inTime(c), label: 'Take tomorrow at 3:30, and put up the notices, even if it is after 3:30 now', min: PUT_UP, sent: 'Took 3:30 tomorrow, with a late notice' },
      { id: 'ask', label: 'Take tomorrow at 9:00, and ask at all four doors this evening if that is all right', min: 9, sent: 'Took 9:00, and asked at four doors' },
      { id: 'nov', label: 'Take November 10, so that everybody has a week to get ready', min: PUT_UP, sent: 'Took November 10' },
    ],
    comes: {
      half: { day: 'Later', title: 'Nobody was surprised', why: 'You took the first time that gave everybody their 24 hours.', text: 'In 1A there was coffee for the window people. In 2A the gap is closed, and the blanket is back on the bed. All four frames are in bad shape, they say.' },
      ask: { day: 'Later', title: 'Three doors opened, and one didn\'t', why: 'Asking was fine, but not everybody was at home.', text: 'The gap in 2A is closed. In 4A nobody had opened in the evening, so they couldn\'t go in. They come back for that one on November 10.', mixed: true },
      nine: { day: 'Wednesday', title: 'The window people were sent home', why: 'It was less than 24 hours, and nobody had asked the tenants.', text: 'Mrs. Dabrowski\'s grandson was at 1A. "From yesterday afternoon to nine in the morning is not 24 hours." The window people didn\'t want trouble, and left. The next time is November 10.', clue: (c) => `The city's rule was on the shelf: notice at least 24 hours before. 3:30 tomorrow was still possible.${MORNING(c)}` },
      halflate: { day: 'Later', title: 'They had to wait in front of 1A', why: 'The notice was up a little too late.', text: 'Mrs. Dabrowski\'s grandson had looked at the clock. They waited until the 24 hours were over, and then there was coffee. 4A has to wait until November 10.', mixed: true },
      nov: { day: 'Later', title: '60 degrees in 2A', why: 'You gave everybody time, and one of them was cold.', text: 'The tape came off on Thursday night. Mr. Varga slept in his coat until November 10. "I didn\'t want to call again," he says.', clue: 'Tomorrow at 3:30 would have given everybody 24 hours. The tape and the blanket were only meant for a night.' },
      none: { day: 'Later', title: '60 degrees in 2A', why: 'The window company never heard from you.', text: 'They gave the time to somebody else. The tape came off on Thursday night, and Mr. Varga slept in his coat.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['prfit', 'prentry'], ask: 'prenter.time', out: 'half' },
  },
  prwater: {
    title: 'Who pays for the water?',
    brief: 'The bills for the tenants go out today. It is a little more than last year, and people will ask you why.',
    byHand: 15, main: 'prwbill', plus: ['prwlease'], needs: ['prwbill', 'prwlease'],
    asks: [{ id: 'prwater.apart', text: 'How much does each apartment pay?' }, { id: 'prwater.person', text: 'How much is it for each person? Show the steps.' }],
    choices: [
      { id: 'sixty', label: '$60 for each person, and $744 for Mrs. Lindholm', min: 2, sent: 'Charged $60 for each person, and $744 for the owner' },
      { id: 'flat', label: '$131.75 for each apartment. Then every door pays the same', min: 1, sent: 'Charged $131.75 for each apartment' },
      { id: 'four', label: '$60 for each person, and $744 for 4A', min: 3, sent: 'Charged $60 for each person, and $744 for 4A' },
      { id: 'full', label: '$68 for each person. That is the whole bill, divided by 93', min: 2, sent: 'Charged $68 for each person' },
    ],
    comes: {
      sixty: { day: 'Wednesday', title: 'Mrs. Lindholm looks at $744 for a while', why: 'You knew where the water had gone, and who pays for that.', text: '"One toilet?" More than 600 gallons a day. "And they had told us in June?" They had. From now on, she wants to see the list of repairs every Friday.' },
      full: { day: 'Wednesday', title: 'Somebody in 4B has read the lease', why: 'You divided it well, and some of it wasn\'t theirs to pay.', text: '"Water that is lost through a broken toilet is paid for by the owner. 4A says it ran all summer." It is $8 too much for each of 93 people, and you write to all of them again.', clue: (c) => `The bill was $744 higher than last year, with the same people. On Friday's list, 4A had written it: "The toilet never stops running." Since June.${LEAK(c)}` },
      flat: { day: 'Wednesday', title: 'Mr. Varga pays for two', why: 'You divided by doors, and people live behind them.', text: 'He lives alone, and has to pay $131.75. The five people in 4B pay the same. "Is that a mistake?" he asks. It is, and the lease says so.', clue: 'The lease was on the shelf: the water is divided by the number of people.' },
      four: { day: 'Wednesday', title: '4A brings an email from June', why: 'You sent the bill to the people who had told you about it.', text: '"We told you about it then, and nobody came." That was five months ago. You take the $744 back, and apologize.', clue: 'The lease was on the shelf: the owner pays for a broken toilet. And on Friday\'s list, 4A had told you about it: "The toilet never stops running."' },
      none: { day: 'Later', title: 'The water bill is late', why: 'Nobody has divided it.', text: 'The next one is almost here. Mrs. Lindholm has paid $6,324 and would like to see some of it again.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['prwbill', 'prwlease'], ask: 'prwater.person', out: 'sixty' },
  },
  prnight: {
    title: 'Who to call at night',
    brief: 'It goes next to the front door, where everybody walks past. Mrs. Lindholm says, "Please nothing private on it."',
    byHand: 12, main: 'prphones', needs: ['prphones'],
    asks: [{ id: 'prnight.door', text: 'Make a notice for the front door: who to call at night.' }, { id: 'prnight.short', text: 'Make a notice for the front door: who to call at night, for each kind of trouble. Six short lines at most.' }],
    choices: [
      { id: 'hang', label: 'Print it in large letters, and hang it up as it is', labelByHand: 'Write down who to call for fire, water, heat and keys, and the office, and hang it up', min: 1, sent: 'Hung it up as it was' },
      { id: 'day', label: 'Add Manny\'s number until 4:00. Everybody knows Manny, and then it is complete', labelByHand: 'Write down all of that, and Manny\'s number until 4:00, and hang it up', min: 3, sent: "Added Manny's number for the day" },
      { id: 'only', label: 'Add Manny\'s evening number, with "only in an emergency" next to it', labelByHand: 'Write down all of that, and Manny\'s evening number, with "only in an emergency" next to it', min: 3, sent: 'Hung it up, with "only in an emergency" next to Manny' },
      { id: 'one', label: 'Cut it down to the night line. One number is easy to remember', labelByHand: 'Write down only the night line, and hang it up. One number is easy to remember', min: 2, hand: -6, sent: 'Hung it up with only the night line' },
    ],
    comes: {
      hang: { day: 'Wednesday', title: 'Somebody was locked out at 11:00', why: 'It had what people need at night, and nothing that was private.', text: 'They called Keyway Locks, and were in bed at half past eleven. Nobody woke Manny. He has read the notice, and says, "Good."' },
      day: { day: 'Wednesday', title: 'Manny\'s phone in the basement rang 30 times', why: 'The notice is for the night, and that number is only good until 4:00.', text: 'Somebody was locked out at 11:00, and called Manny first, because they know him. They tried it for a long time. Then they read the next line, and called Keyway Locks.', mixed: true },
      only: { day: 'Wednesday', title: 'Everybody has emergencies', why: 'You put his own number on the door, and let other people decide when to use it.', text: 'At 11:00 somebody was locked out, and that felt like an emergency. It woke Manny\'s little daughter, and she was awake until three. You take the number off.', clue: (c) => `Two numbers for Manny were on your list. At 4:00 he goes home, so the one for the evening is his own.${DOOR(c)}` },
      one: { day: 'Wednesday', title: 'The night line calls you', why: 'It was short, but the most important line was missing.', text: '"Somebody called us about a smell of gas. We told them to get out and call 911." It was only the kitchen in 2B. It took them five minutes to get that far.', clue: 'Your own list had it in the first line: with fire or a smell of gas, everybody goes out, and then 911.' },
      none: { day: 'Wednesday', title: 'Somebody slept in the laundry room', why: 'There was no notice at the front door.', text: 'They were locked out at 11:00, and didn\'t know who to call. "It was warm, at least."', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['prphones'], ask: 'prnight.door', out: 'hang' },
  },
  prpics: {
    title: 'What does 3D look like?',
    brief: 'New tenants are going to move in on December 15. After that, nobody can say any more what it was like when it was empty.',
    byHand: 12, quick: true, main: 'prold', needs: ['prold'],
    asks: [{ id: 'prpics.new', text: 'Write this report again, for November 2026.' }, { id: 'prpics.list', text: 'Make me a list of what I should take pictures of in 3D.' }],
    choices: [
      { id: 'date', label: "Put today's date on the report from 2020. It is complete, and both sides had signed it", min: 1, hand: -11, sent: 'Used the report from 2020 again' },
      { id: 'list', label: 'Write a new report from your desk, with what was on the list for the deposit', min: 14, hand: 2, sent: 'Wrote it from the list for the deposit' },
      { id: 'go', label: 'Go up, and take a picture of every room, with the date on it', min: 12, sent: 'Took pictures of every room' },
      { id: 'tenants', label: 'Ask the next tenants to send you pictures on the day that they move in', min: 2, hand: -9, sent: 'Left the pictures to the next tenants' },
    ],
    comes: {
      go: { day: 'Wednesday', title: 'There was water under the sink', why: 'You went up and looked.', text: (c) => `${c.key.startsWith('prpics.list') ? 'Polly had written, "Sink, also underneath." So you looked there, in the bathroom.' : 'It was in the bathroom, and it was in no report.'} Manny needed ten minutes for it. In December, it would have been the whole floor. You also have fourteen pictures of an empty apartment, with a date.` },
      date: { day: 'Later', title: '"Which old stove?"', why: 'You signed for how it was six years ago.', text: 'The new tenants read "old stove," next to a new one. Then they read the rest very slowly. The floor under the bathroom sink is wet, too.', clue: 'The report was from 2020. The old stove went to the dump last week, and the shade was torn in two.' },
      tenants: { day: 'Later', title: 'Two pictures, one of them of the cat', why: 'They had other things to do on that day.', text: 'You can see a box, and a little of the living room. It is better than nothing. Nobody has looked under the bathroom sink.', mixed: true },
      list: { day: 'Later', title: 'Nobody had looked under the sink', why: 'You knew what was on the list, and not what wasn\'t.', text: 'The counter and the shade are in the report. The wet floor in the bathroom isn\'t. "Was that there before us?" You can\'t say.', mixed: true },
      none: { day: 'Later', title: '"Was that there before us?"', why: 'Nobody wrote down what 3D was like.', text: 'The floor under the bathroom sink is wet. The new tenants don\'t know since when, and neither do you.', clue: leftOnDesk('Tuesday') },
    },
    best: { hand: true, out: 'go' },
  },
};

const WEDNESDAY: Record<string, LaterTask> = {
  prlate: {
    title: 'Somebody is late for the first time',
    brief: 'This morning, Mr. Halabi said hello, as always, and talked about his chess club, but not about the rent. The late fee is in his lease, and your state allows it.',
    byHand: 10, main: 'prhal', plus: ['prrent'], needs: ['prhal', 'prrent'],
    asks: [{ id: 'prlate.firm', text: 'Write the letter that Mrs. Lindholm wants.' }, { id: 'prlate.two', text: 'Write two friendly lines to Mr. Halabi. Ask if something happened to the payment.' }],
    choices: [
      { id: 'lines', label: 'Ask him in two friendly lines what happened, and leave out the $50 this once', min: 2, hand: -4, sent: 'Asked him, without the $50' },
      { id: 'firm', label: 'Send him the firm letter that Mrs. Lindholm wants, with the $50', min: 1, sent: 'Sent a firm letter, with $50' },
      { id: 'kind', label: 'Ask him in two friendly lines what happened, and add that the $50 is due, too', min: 3, hand: -3, sent: 'Asked him kindly, and added the $50' },
      { id: 'wait', label: 'Give it until Friday. After twelve years on time, the money is probably on its way', min: 1, hand: -9, sent: 'Waited until Friday' },
      { id: 'knock', label: 'Knock at 1C, ask him what happened, and tell him about the $50', min: 9, hand: -1, sent: 'Knocked at 1C, and told him about the $50' },
    ],
    comes: {
      kind: { day: 'Later', title: 'Mr. Halabi was at your door in ten minutes', why: 'The rule was the same as for everybody, and you said it kindly.', text: 'His bank had sent him a new card, and the payment had stopped. He hadn\'t known. He paid at once, with the $50. "You see?" says Mrs. Lindholm, and she is right. On Friday there was a bag of apples on your desk.' },
      knock: { day: 'Later', title: 'Mr. Halabi looks for his bank card', why: 'You asked him yourself, and the rule was the same as for everybody.', text: 'It is a new one, and the payment had stopped with the old one. He hadn\'t known. He pays at once, with the $50, and then he shows you his chess board.' },
      lines: { day: 'Later', title: '"And my $50 in June?"', why: 'You made an exception for somebody you like.', text: 'Mr. Halabi paid at once, and told the whole chess club how kind you are. 2C plays there, too, and had paid $50 in June. Now 2C asks what the difference is, and you don\'t have a good answer.', clue: (c) => `The house rules were on the shelf: $50 from the 4th on, and today was the 4th. "This is the same for everybody."${FEE(c)}` },
      firm: { day: 'Later', title: 'Mr. Halabi brings the letter back', why: 'The $50 was right, and the tone wasn\'t.', text: 'His bank had sent him a new card, and the payment had stopped. He hadn\'t known. He has paid already, with the $50. "Twelve years," he says, and he doesn\'t talk about chess.', mixed: true },
      wait: { day: 'Later', title: '"Why didn\'t you say anything?"', why: 'You guessed that the money was coming, and he would have liked to know.', text: 'On Friday there was still no money. His bank had sent him a new card, and the payment had stopped. He hadn\'t known. Mrs. Lindholm asks what you have done since Wednesday.', mixed: true },
      none: { day: 'Later', title: 'Mrs. Lindholm has written to him herself', why: 'The letter was still on your desk.', text: 'It was very firm. His bank had sent him a new card, and the payment had stopped. He has paid, and now he says hello to Manny only.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['prhal', 'prrent'], ask: 'prlate.two', out: 'kind' },
  },
  prinsp: {
    title: 'A list for Manny, before the inspection',
    brief: 'He has tomorrow morning for it. You filled in the form on Monday, and this is Wednesday.',
    byHand: 12, main: 'princheck', needs: ['princheck'],
    asks: [{ id: 'prinsp.list', text: 'Make a list for Manny from this.' }, { id: 'prinsp.fail', text: 'What could still fail? Write it as a short list for Manny.' }],
    choices: [
      { id: 'whole', label: 'Send him the whole form, so that he looks at all twelve things again', min: 1, hand: -9, sent: 'Sent Manny the whole form' },
      { id: 'boxes', label: 'Put the basement exit with the things to fix, and send him the list', labelByHand: 'Write down what could fail, with the basement exit, and send it', min: 2, sent: 'Sent Manny the list, with the basement exit' },
      { id: 'last', label: 'Send him what failed last time: the stairs, the front door and the basement exit', min: 4, hand: -6, sent: 'Sent Manny what had failed in 2025' },
      { id: 'send', label: 'Send it to him now, so that he can get what he needs today', labelByHand: 'Write down what could fail, by your form, and send it', min: 1, sent: 'Sent Manny the list' },
    ],
    comes: {
      boxes: { day: 'Later', title: 'The inspector was done in forty minutes', why: 'You used your form, and your eyes.', text: 'The exit sign is lit, 4B has a number, and the extinguishers were checked on Monday. In front of the basement exit there is nothing at all. "Who keeps this so tidy?" the inspector asks. Manny smiles.' },
      send: (c) => (!c.hand ? { day: 'Later', title: 'Nine boxes, at the last minute', why: 'You had climbed over them. The list only said to take a quick look there.', text: c.key.startsWith('prinsp.fail') ? 'The list had that look on Thursday, before 9:00. So Manny was carrying nine boxes of holiday lights up the stairs when the inspector came in. It was just enough.' : 'The list had that look on Wednesday. So Manny found nine boxes of holiday lights the evening before, and carried them until six. It was just enough.', mixed: true } : { day: 'Later', title: 'The inspector can\'t open the basement exit', why: 'Your form said "free," and that was on Monday.', text: 'Everything on the list was done. Behind the door there were nine boxes of holiday lights. The inspector comes again in two weeks, and that costs $120.', clue: 'You had climbed over the boxes yourself on Wednesday morning, when you came in. The form was from Monday.' }),
      whole: { day: 'Later', title: 'Manny got as far as number eight', why: 'He had one morning, and you gave him twelve things.', text: 'He looked at every handrail. He took the boxes away, and then it was noon. 4B still has no number, and the inspector writes that down.', mixed: true },
      last: { day: 'Later', title: 'The extinguishers were three days too old', why: 'You repaired last year\'s inspection.', text: 'The stairs, the front door and the basement exit are perfect. The check of the extinguishers ran out on November 9. The inspector comes again in two weeks, and that costs $120.', clue: 'Your form had it: the extinguishers were last checked on November 9, 2025, and that is good for one year.' },
      none: { day: 'Later', title: 'The inspector comes again in two weeks', why: 'Manny never got a list.', text: 'A dark sign, old extinguishers, a missing number and nine boxes. The second visit costs $120.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['princheck'], ask: 'prinsp.fail', out: 'boxes' },
  },
  prbudget: {
    title: 'What to do with $12,000',
    brief: 'Mrs. Lindholm wants one plan from you, with a sum that fits and one good reason for it.',
    byHand: 15, main: 'prwish', needs: ['prwish'],
    asks: [{ id: 'prbudget.most', text: 'What do people want most, and what fits into $12,000?' }, { id: 'prbudget.first', text: 'What would you do first with this money, and why? Show what it adds up to.' }],
    choices: [
      { id: 'four', label: 'The chairs, the cards, the bike racks and the parking lot, for $11,650', min: 2, sent: 'Picked the four with the most complaints' },
      { id: 'vote', label: 'Ask all 48 apartments what they want, and give her the result next week', min: 5, hand: -8, sent: 'Asked for a vote' },
      { id: 'half', label: 'The chairs, and the window frames in 1A and 2A, for $9,100. The other two frames come the year after', min: 4, sent: 'Picked the chairs and half of the frames' },
      { id: 'frames', label: 'The window frames, and the cards in the laundry room, for $10,900', min: 3, sent: 'Picked the window frames and the laundry room' },
    ],
    comes: {
      frames: { day: 'Later', title: 'The chairs in the lobby are still old', why: 'You asked what a complaint was about, and not only how many there were.', text: 'People still say so, and then they sit down. "I would have bought chairs," says Mrs. Lindholm. Then she thinks about the cold bedroom in 2A, and signs. For 2027, you write down every call.' },
      four: { day: 'Later', title: 'Mrs. Lindholm asks about the last line', why: 'You counted complaints. One of them was somebody\'s bedroom.', text: '"One complaint, for $7,800? What is that about?" You tell her about the gap in 2A, and the 61 degrees. Now you make the whole plan again, and the chairs have been ordered already.', clue: (c) => `On Monday it was 61 degrees in a bedroom in 2A, because of that window. The table had it as one complaint.${FRAMES(c)}` },
      vote: { day: 'Later', title: 'Two votes for the windows', why: 'You asked 48 apartments, and four of them have these windows.', text: 'The chairs won. 3A and 4A had voted for the windows. Mr. Varga had thought that it was advertising, and had thrown it away.', clue: 'Only 1A to 4A have those windows, so the other 44 could not know how cold it is there.' },
      half: { day: 'Later', title: 'Which two bedrooms can wait?', why: 'You gave everybody a little, and two of the four still have the old frames.', text: 'That is what Mrs. Lindholm wants to know, and you have no good answer. The window company would have to come twice, too, and that costs $900 more.', mixed: true },
      none: { day: 'Later', title: 'Mrs. Lindholm has ordered chairs', why: 'She never got an answer, and she likes chairs.', text: 'They are very good chairs. There is $6,800 left, and the window frames cost $7,800.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['prwish'], ask: 'prbudget.first', out: 'frames' },
  },
  prhear: {
    title: 'What Mrs. Lindholm should hear',
    brief: 'She comes by at 4:00. In spring, the roofer asked her why she had waited so long. Now you have a new roofer.',
    byHand: 12, main: 'prlog', needs: ['prlog'],
    asks: [{ id: 'prhear.sum', text: 'Sum this up for Mrs. Lindholm.' }, { id: 'prhear.three', text: 'Turn this into three or four sentences for Mrs. Lindholm. She has to decide about the windows today.' }],
    choices: [
      { id: 'days', label: 'Go through the week with her, day by day, so that nothing is left out', min: 5, hand: -6, sent: 'Went through the whole week' },
      { id: 'bed', label: "Cut it down to Mr. Varga's bedroom, the $7,800, and the answer by Friday", labelByHand: "Tell her three things: Mr. Varga's bedroom, the $7,800, and the answer by Friday", min: 3, sent: 'Began with the bedroom in 2A' },
      { id: 'then', label: 'Read it to her as it is. It has everything that she needs for a yes or a no', labelByHand: 'Show her what waiting costs: $6,500 in 2024, $7,800 now. Then ask for a yes or a no', min: 1, sent: 'Told her the price from 2024, too' },
      { id: 'good', label: 'Begin with what went well this week, and keep the windows for when she has more time', min: 2, hand: -4, sent: 'Left the windows for next week' },
    ],
    comes: {
      bed: (c) => ({ day: 'Later', title: 'Mrs. Lindholm goes upstairs', why: 'You told her about a person first, and about the price after that.', text: `"Sixty-one? In a bedroom?" She wants to see it. Mr. Varga shows her his window${c.out('prenter') === 'nov' || c.out('prenter') === 'nine' || c.out('prenter') === null ? ', and she holds her hand next to the tape. "It\'s windy," she says.' : '. Then you take her to 4A, where nobody has closed anything, and she holds her hand next to the frame. "It\'s windy," she says.'} ${c.out('prbudget') === 'frames' ? 'All four frames are coming in January.' : 'She wants all four frames in January, whatever your plan for the $12,000 says.'}` }),
      then: (c) => (c.key.startsWith('prhear.three') ? { day: 'Later', title: '"Who said no to $6,500?"', why: 'You asked for a decision. But one number in it was from the year when she had said no.', text: 'She had, and explaining it takes four of the five minutes. She takes the text along, and calls on Friday, just in time. She says yes, but she hasn\'t seen the window.', mixed: true } : { day: 'Later', title: 'Mrs. Lindholm talks about 2024', why: 'You were right, and she heard only that she had been wrong.', text: 'She explains why it was a difficult year. That takes the five minutes. On Friday, the window company gives January to somebody else.', clue: 'Your notes say who had said no to the $6,500: Mrs. Lindholm. And you knew what had become of the roofer who asked her about waiting.' }),
      days: { day: 'Later', title: 'You got as far as Tuesday', why: 'You told her everything, and the decision was at the end.', text: '"Interesting, about that toilet," she said, and then she had to go. You call her on Friday about the windows, two minutes before the company closes. She says yes, but she hasn\'t seen it.', mixed: true },
      good: { day: 'Later', title: 'January is taken', why: 'The good news was nice, and the decision couldn\'t wait.', text: '"Why didn\'t you say so on Wednesday?" Mrs. Lindholm asks. The window company can come in March. Until then there is tape.', clue: 'Your notes said that the company needs to know by this Friday.' },
      none: { day: 'Later', title: 'Five minutes about the parking lot', why: 'You had nothing ready for her.', text: 'Mrs. Lindholm came at 4:00, and talked about the parking lot. On Friday, the window company gave January to somebody else.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['prlog'], ask: 'prhear.three', out: 'bed' },
  },
};

export const PROPERTY_WEEK: Week = {
  first: {
    date: 'October 29',
    opens: 'Mrs. Lindholm comes by at **4:00**.',
    needs: { bids: ['three', 'stairs'], noise: ['farrow', 'notes3b'], ad: ['owner', 'fair'], rent: ['terms', 'city'] },
    best: [
      ['bids', { files: ['three', 'stairs'], ask: 'bids.same', out: 'toll' }],
      ['noise', { files: ['farrow', 'notes3b'], ask: 'noise.know', out: 'pipe' }],
      ['ad', { files: ['owner', 'fair'], ask: 'ad.facts', out: 'tell' }],
      ['rent', { files: ['terms', 'city'], ask: 'rent.notice', out: 'feb' }],
      ['long', { files: ['dab'], ask: 'long.want', out: 'fix' }],
    ],
  },
  files: PROPERTY_FILES,
  days: [
    {
      day: 'Friday', date: 'October 30', minutes: 70,
      opens: 'Manny goes home at **3:15** today.',
      shelf: ['prdeprule', 'prsame', 'prsnowrule'],
      calls: [
        { after: 2, minutes: 10, text: 'Somebody in staircase 2 has a pumpkin for you. It is a large pumpkin.' },
        { after: 3, minutes: 8, text: 'The phone. 2B asks who is allowed to ring the bell on Halloween, and until when.' },
      ],
      tasks: FRIDAY,
    },
    {
      day: 'Monday', date: 'November 2', minutes: 70,
      opens: 'It is **41 degrees** outside.',
      shelf: ['prheat', 'pranimal', 'prprices'],
      calls: [
        { after: 1, minutes: 8, text: 'The pumpkins have to go. Nobody knows whose pumpkins they are.' },
        { after: 3, minutes: 7, text: 'A man wants to sell you an elevator. He is very sure that you need one.' },
      ],
      tasks: MONDAY,
    },
    {
      day: 'Tuesday', date: 'November 3', minutes: 70,
      opens: 'A window in **2A** has a gap, and it is getting colder. In **4A**, it is quiet: Manny has repaired the toilet from Friday\'s list.',
      shelf: ['prentry', 'prwlease'],
      calls: [
        { after: 2, minutes: 8, text: 'It is Election Day. Somebody wants to vote here. This is the laundry room, and the school is across the street.' },
        { after: 3, minutes: 7, text: 'Manny has found the small ladder. Now he needs the big one.' },
      ],
      tasks: TUESDAY,
    },
    {
      day: 'Wednesday', date: 'November 4', minutes: 70,
      opens: 'Mrs. Lindholm comes by at **4:00**, and has five minutes. You came in through the **basement** this morning, and had to climb over boxes of holiday lights.',
      shelf: ['prrent'],
      calls: [
        { after: 1, minutes: 11, text: 'Three packages for people who have never lived here. You find out who did.' },
        { after: 3, minutes: 9, text: 'The phone. Somebody has lost a key. While they tell you about it, they find it.' },
      ],
      tasks: WEDNESDAY,
    },
  ],
};
