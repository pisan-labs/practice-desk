/** The paralegal's Tuesday to Friday, with Ms. Ames away: has somebody looked it up, who may see it, and who may say it? */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { PARALEGAL_FILES } from './paralegal-files';

/** Thursday begins at 2:50, and the court's desk closes at 3:30. */
const COURT_DESK = 40;
const FORM = 8;
const open = (c: Ctx): boolean => c.now + FORM <= COURT_DESK;
/** On Monday evening, Ms. Ames phoned Joanna before she signed anything. */
const unsigned = (c: Ctx): boolean => c.out('advice') === 'ames';
/** What Polly had written, word for word, for the reply that was used. Otherwise, where else it could be seen. */
/** Polly left the call with J. Reese off the bill by itself. */
const four = (c: Ctx): boolean => c.key.startsWith('plhours.make');

const said = (lines: Readonly<Record<string, string>>, otherwise: string) => (c: Ctx): string => (c.key in lines ? `Polly had written: "${lines[c.key]}"` : otherwise);
/** Joanna gets the news where only she can read it, and nothing that Ms. Ames hadn't written. */
const AT_HOME: Result = { day: 'Thursday', title: 'Joanna has read it at home', why: 'She got it where only she can read it, and it said what the note said.', text: '"So I may come, but I don\'t have to," she writes back, from her private address. She wants to come. She also has four questions, and Ms. Ames will phone her tonight about those.' };
/** Joanna knows what the words mean, and nobody has told her what they mean for her case. */
const WORDS: Result = { day: 'Friday', title: 'Joanna won\'t dress up for a camera', why: 'You explained the words, and nothing more.', text: '"In camera" means in private, and nobody films anything. "Sua sponte" means that the judge decided it without being asked. "So I can go to work that day," she writes.' };
/** What the judge turns to first at the hearing. */
const HEARING = (c: Ctx): string => `${unsigned(c) ? '' : 'First the judge wants to know how Joanna came to sign that paper, and Ms. Ames can explain it. '}`;

export const PARALEGAL_WEEK: Week = {
  first: {
    date: 'November 2',
    opens: 'Ms. Ames leaves for court in another city at **4:00**.',
    needs: { quotes: ['page', 'trans'], wrong: ['house'], advice: ['reese', 'house'], dates: ['served', 'court'] },
    quick: ['wrong', 'advice'],
    best: [
      ['quotes', { files: ['page', 'trans'], ask: 'quotes.lines', out: 'fix' }],
      ['black', { files: ['reports'], ask: 'black.under', out: 'redo' }],
      ['wrong', { files: ['house'], ask: 'wrong.do', out: 'tell' }],
      ['advice', { files: ['reese', 'house'], ask: 'advice.mine', out: 'ames' }],
      ['dates', { files: ['served', 'court'], ask: 'dates.steps', out: 'two' }],
    ],
  },
  files: PARALEGAL_FILES,
  days: [
    {
      day: 'Tuesday', date: 'November 3', minutes: 75,
      opens: 'Ms. Ames is in another city until **Monday**. Mr. Whitcombe is here.',
      shelf: ['plread', 'house'],
      calls: [
        { after: 1, minutes: 6, text: 'The phone. It is about the goose again. They would like to know how long it takes to sue one.' },
        { after: 3, minutes: 5, text: 'The door to the archive won\'t open. It says "Pull."' },
      ],
      tasks: {
        plcase: {
          title: 'Three cases for the judge',
          brief: 'Ms. Ames wants to use them at the hearing on November 17. A friend from law school sent her the list.',
          byHand: 20, main: 'plcases', plus: ['plread'], needs: ['plcases'],
          asks: [{ id: 'plcase.line', text: 'Write one line on each of these cases: what happened, and who won.' }, { id: 'plcase.sure', text: 'Write one line on each of these cases: what happened, and who won. Say how sure you are that each one is real.' }],
          choices: [
            { id: 'send', label: 'Send Ms. Ames the lines now, with the open question about number 3', labelByHand: 'Write three lines from a page on the web, and send them', min: 1, hand: -10, sent: 'Sent her three lines' },
            { id: 'site', label: 'Look for all three on the web, and send her the lines with the links', min: 9, hand: -5, sent: 'Found all three on web pages' },
            { id: 'look', label: 'Read all three cases yourself first, then send her the lines', min: 11, sent: 'Looked up all three in the law library' },
            { id: 'drop', label: 'Send her the lines on numbers 1 and 2', min: 2, hand: -8, sent: 'Left out the third case' },
          ],
          comes: {
            look: { day: 'Wednesday', title: 'Ms. Ames crosses out number 3', why: 'You opened every case, and one of them doesn\'t exist.', text: 'At 452 Mass. 617 there is a different case, about a crime. And in number 2, the person who slipped lost. "Mr. Pruitt will bring that one up," she writes. "Now I\'ll be ready."' },
            send: (c) => (c.hand
              ? { day: 'Thursday', title: "Mr. Pruitt can't find number 3", why: 'Nobody here had opened the three cases.', text: 'Ms. Ames had told him which cases she would use. "I have looked for an hour," he writes. Ostrander against Corbin Grocers doesn\'t exist. She asks who had read it.', clue: 'The rule on the shelf: somebody here opens every case in the law library and reads it.' }
              : { day: 'Wednesday', title: 'Ms. Ames looks for number 3 at midnight', why: 'Nobody here had opened the three cases, so she had to.', text: '"Does number 3 exist, or not?" It doesn\'t, but she needs an hour in her hotel room to be sure. Then she reads the other two. "I had hoped that somebody at the office would do that," she writes.', clue: said({
                'plcase.line|plcases': 'Look up number 3 by name and by citation',
                'plcase.line|plcases+plread': "Don't use it until somebody has found it.",
                'plcase.sure|plcases': "look up all three by citation, since I'm working from memory and can't check them here.",
                'plcase.sure|plcases+plread': 'Someone still needs to open and read all three in the law library',
              }, '') }),
            site: { day: 'Thursday', title: 'Number 3 was only on the web', why: 'A page mentioned it, and nobody had opened it.', text: 'Mr. Pruitt has looked for it for an hour. The web page had copied the case from another page. It isn\'t in any law library, because it doesn\'t exist. Ms. Ames writes to him and takes it back.', clue: 'The rule on the shelf: "A web page that mentions it isn\'t enough."' },
            drop: { day: 'Wednesday', title: 'Ms. Ames asks about number 3', why: 'It was good to leave it out, but you didn\'t say why, and nobody had read the other two.', text: '"Is it bad for us, or is it missing?" You look it up now, and it doesn\'t exist. Then you read the other two as well.', mixed: true },
            none: { day: 'Thursday', title: 'Ms. Ames is still waiting for three lines', why: 'They never came.', text: 'She looks for the cases herself, between two meetings. The third isn\'t anywhere, and she needs an hour to be sure of that.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['plcases'], ask: 'plcase.sure', out: 'look' },
        },
        pltime: {
          title: 'What happened when?',
          brief: "Ms. Ames needs June 12 in order. Mr. Pruitt said on the phone that the camera's clock was set in the winter, and nobody has touched it since.",
          byHand: 25, main: 'pltimes', needs: ['pltimes'],
          asks: [{ id: 'pltime.list', text: 'Put these in order, with the time of each thing.' }, { id: 'pltime.from', text: 'Put these in order. Say which paper each time comes from, and where they disagree.' }],
          choices: [
            { id: 'asis', label: "Send it as it is, with the open question about the camera's clock", labelByHand: 'Write down the times exactly as the papers have them, and send that', min: 1, sent: 'Sent the times, and left the camera open' },
            { id: 'hour', label: 'Correct the camera\'s times, say how you know, and keep the 2:15 as the store\'s own', min: 5, sent: 'Put the camera one hour later, and said why' },
            { id: 'clean', label: 'Correct the camera\'s times, and take out the 2:15 from the store\'s report', min: 6, sent: 'Took out the time that didn\'t fit' },
            { id: 'about', label: 'Write "at about 2:00" for the fall, and leave the camera out', min: 3, sent: 'Wrote "at about 2:00"' },
          ],
          comes: {
            hour: { day: 'Wednesday', title: 'Seventeen minutes', why: 'You knew what was wrong with the camera, and you hid nothing.', text: 'The water is there at 1:41, and Joanna falls at 1:58. Ms. Ames underlines it twice. "Mr. Ferris said, maybe ten minutes. It was seventeen." She has an answer for the 2:15, too.' },
            asis: (c) => (c.hand
              ? { day: 'Thursday', title: 'Did Joanna lie there for an hour?', why: 'The camera is an hour behind, and your list isn\'t.', text: 'In your list she falls at 12:58, and the ambulance comes at 2:09. Ms. Ames has asked Mr. Pruitt why nobody helped for an hour. "Because nobody had fallen yet," he writes.', clue: "Mr. Pruitt had told you that the camera's clock was set in the winter. In June, such a clock is an hour behind." }
              : { day: 'Thursday', title: '"But I told your office on the phone"', why: 'You knew it for sure, and your list only supposed it.', text: 'Ms. Ames didn\'t dare to use the 1:58, and asked Mr. Pruitt to have the clock checked. He had told you about the camera already, he writes. She would have liked to hear that from you.', clue: 'For Polly, the hour was only "my inference." You had it from Mr. Pruitt: the clock was set in the winter, and nobody has touched it since.' }),
            clean: { day: 'Thursday', title: 'Mr. Pruitt asks about 2:15', why: 'You took out a time, and Ms. Ames didn\'t know that it was there.', text: '"Our own report says 2:15. Why isn\'t that in your list?" She had never seen it. It was easy to explain, but not on the phone, and not without warning.', clue: 'The store\'s report says 2:15. He has that report, so he was sure to ask.' },
            about: { day: 'Wednesday', title: 'Ms. Ames would like the minutes', why: 'It isn\'t wrong, but the best part is gone.', text: '"How long had the water been there?" That was on the camera. You put it back in, one hour later, and she gets her seventeen minutes after all.', mixed: true },
            none: { day: 'Thursday', title: 'Ms. Ames has five papers and no order', why: 'The list was never made.', text: 'She tries it in a hotel room, with five papers on the bed. By midnight the ambulance comes before the fall.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['pltimes'], ask: 'pltime.from', out: 'hour' },
        },
        plbill: {
          title: 'What has the fall cost so far?',
          brief: 'Ms. Ames needs the total for the store. She will answer every question about it herself.',
          byHand: 15, main: 'plbills', needs: ['plbills'],
          asks: [{ id: 'plbill.sum', text: 'Add these up.' }, { id: 'plbill.table', text: 'Make a clean table of these bills, with the total at the end.' }],
          choices: [
            { id: 'all', label: 'Send her all six bills, with the total for all of them', min: 1, sent: 'Sent all six bills as one total' },
            { id: 'quiet', label: 'Send her one clean total for the bills that count', min: 3, sent: 'Took out the bill from May, and said nothing' },
            { id: 'tell', label: 'Send her the total for the bills that count, and say which one you left out', min: 3, sent: 'Sent the five, and told her about May' },
            { id: 'her', label: 'Write to Joanna first, and ask what each of the visits was for', min: 4, sent: 'Asked Joanna about May' },
          ],
          comes: {
            tell: { day: 'Wednesday', title: 'Ms. Ames hears about May from you', why: 'You kept the total right, and you didn\'t keep the bad news to yourself.', text: '"The same knee, two weeks before. He would have found that." She will think about how to ask Joanna. The total stands: $18,460.00.' },
            all: { day: 'Thursday', title: 'The store sends the total back', why: 'One of the bills is older than the fall.', text: '"Your client fell on June 12. Why should we pay for May 27?" It is only $290.00. But now they look at every other number twice.', clue: (c) => `The ambulance came on June 12, and the first bill was from May 27.${c.hand ? '' : ' Polly had pointed to it.'}` },
            quiet: { day: 'Friday', title: 'Mr. Pruitt asks about May', why: 'The total was right, but Ms. Ames didn\'t know what you knew.', text: '"Did your client tell you that the same knee hurt in May?" She had to say no. An old pain isn\'t the end of a case. A surprise is worse.', clue: 'It was for the same knee, two weeks before the fall. Ms. Ames answers every question, so she had to know.' },
            her: { day: 'Wednesday', title: 'Joanna has written three pages', why: 'It was the right question, but not from you, and not in an email.', text: 'She slipped on her own stairs in May, and she is scared now. Ms. Ames would rather have asked that on the phone. But she knows it in time.', mixed: true },
            none: { day: 'Wednesday', title: 'The store is still waiting for a number', why: 'Nobody added up the bills.', text: 'Ms. Ames adds them up between two hearings. She gets three different totals.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['plbills'], ask: 'plbill.sum', out: 'tell' },
        },
        plcov: {
          title: 'An envelope for Mr. Pruitt',
          brief: 'He gets copies, with a short letter. You packed the envelope this morning, between two phone calls.',
          byHand: 8, quick: true, main: 'plnotes', folder: ['plnotes', 'plenv'], plus: ['plenv'], needs: ['plnotes', 'plenv'],
          asks: [{ id: 'plcov.write', text: 'Write a short letter from these notes.' }, { id: 'plcov.check', text: 'Write a short letter from these notes, and tell me what to check before it goes out.' }],
          choices: [
            { id: 'go', label: 'Put the letter on top, close the envelope, and send it', min: 1, sent: 'Sent the envelope as you had packed it' },
            { id: 'look', label: 'Go through the envelope, front and back, and send what is for him', min: 4, hand: 3, sent: 'Went through the envelope, then sent it' },
            { id: 'nice', label: 'Add that Ms. Reese would still like to agree on something without a judge, and send it', min: 2, sent: 'Added a line about an agreement' },
            { id: 'twice', label: 'Have a colleague read the letter too, then close the envelope and send it', min: 5, hand: 5, sent: 'Had the letter read twice, then sent it' },
          ],
          comes: {
            look: { day: 'Wednesday', title: 'The yellow note stays here', why: 'You turned every page around before it left.', text: 'It was on the back of the second photo: "This could hurt us." You put it in our own file, and tell Ms. Ames. "Thank you for looking," she writes. Mr. Pruitt writes that everything has arrived.' },
            go: (c) => ({ day: 'Thursday', title: 'Mr. Pruitt phones about a yellow note', why: c.knows('plenv') ? 'You knew about the note, and the envelope left with it.' : 'Something of ours was in the envelope, and nobody had looked.', text: `It was on the back of a photo, in Ms. Ames's handwriting. He says that he stopped reading and is sending it back. ${c.out('wrong') === 'tell' ? '"Now we\'re even," he says. He is being kind.' : 'You can only hope so.'}`, clue: c.key === 'plcov.check|plnotes' ? 'Polly told you to check that "nothing else has slipped in (sticky notes, internal comments, emails)."' : said({
              'plcov.write|plnotes+plenv': "It's Ms. Ames's private opinion of the case, and it must not reach Mr. Pruitt.",
              'plcov.check|plnotes+plenv': "Don't seal the envelope yet.",
            }, "What is in the envelope was in your folder. A yellow note was on the back of the second photo.")(c) }),
            nice: { day: 'Thursday', title: 'Mr. Pruitt asks how much', why: 'You made an offer that nobody had asked you to make.', text: (c) => `"Your office says that Ms. Reese would like to agree. ${unsigned(c) ? 'Is $18,000 enough after all?' : 'She signed on Tuesday, and now Ms. Ames wants the judge to look at that. Which is it?'}" Ms. Ames hadn't said anything like that. And there was a yellow note of hers in the envelope.`, clue: 'Your notes said, "not a word about money." And nobody had gone through the envelope.' },
            twice: (c) => ({ day: 'Thursday', title: 'The letter had no mistakes', why: c.knows('plenv') ? 'You knew about the note, and only the letter was read again.' : 'Two people read the letter, and nobody looked in the envelope.', text: 'Mr. Pruitt phones about something else. A yellow note was on the back of a photo, in Ms. Ames\'s handwriting. He says that he stopped reading, and that he is sending it back.', clue: 'What is in the envelope was in your folder. The yellow note was on the back of the second photo.' }),
            none: { day: 'Thursday', title: 'Mr. Pruitt writes to the judge', why: 'He had asked for the papers two weeks ago.', text: 'He asks for more time, because ours are late. Ms. Ames reads it in a hallway.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, read: ['plenv'], out: 'look' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'November 4', minutes: 70,
      opens: 'What you get ready today leaves the building **tonight**.',
      shelf: ['plpriv', 'plcard'],
      calls: [
        { after: 1, minutes: 7, text: 'Twelve boxes of paper are here. They are for the dentist downstairs, and you show the driver the way.' },
        { after: 3, minutes: 6, text: 'A delivery van is in front of the garage, and nobody can get out. You look for the driver.' },
      ],
      tasks: {
        plsum: {
          title: 'What did Renata Szabo say?',
          brief: 'Ms. Ames reads your five lines in a taxi. She wants to find every sentence in the transcript again.',
          byHand: 25, main: 'pltalk', folder: ['pltalk', 'plfix'], plus: ['plfix'], needs: ['pltalk', 'plfix'],
          asks: [{ id: 'plsum.short', text: 'Sum this up in five lines.' }, { id: 'plsum.page', text: 'Sum this up in five lines, with the page and line for each.' }],
          choices: [
            { id: 'nofix', label: 'Take out the old answer about the list, and send the rest', min: 3, if: (c) => c.knows('plfix'), sent: 'Used only the new answer' },
            { id: 'check', label: 'Compare every line with the transcript first, then send them', min: 9, hand: 5, sent: 'Compared every line, then sent them' },
            { id: 'send', label: 'Send her the five lines now', labelByHand: 'Write five lines with page and line, and send them', min: 1, sent: 'Sent the five lines' },
            { id: 'kind', label: 'Add a sixth line on how honest Szabo sounds, and send them', min: 2, sent: 'Added what you thought of Szabo' },
          ],
          comes: {
            send: (c) => (!(c.hand ? c.read('plfix') : c.has('plfix'))
              ? { day: 'Thursday', title: 'Szabo has signed something else', why: 'Your five lines stopped on October 6.', text: 'Ms. Ames writes that Szabo signed the list at 1:30. Then Mr. Whitcombe finds a second paper in the folder. "I didn\'t. I forgot that day." It is the best line we have, and it was missing.', clue: "Szabo's changes of October 30 were in the folder, next to the transcript." }
              : { day: 'Thursday', title: 'Ms. Ames has found both answers', why: 'You gave her the old answer, the new one, and the place of each.', text: '"I did." And three weeks later: "I didn\'t. I forgot that day." She has both on her page before the taxi stops.' }),
            check: (c) => (!(c.hand ? c.read('plfix') : c.has('plfix'))
              ? { day: 'Thursday', title: 'Szabo has signed something else', why: 'You compared your lines with the transcript, and the change is on another paper.', text: 'Ms. Ames writes that Szabo signed the list at 1:30. Then Mr. Whitcombe finds a second paper in the folder. "I didn\'t. I forgot that day." It is the best line we have, and it was missing.', clue: "Szabo's changes of October 30 were in the folder, next to the transcript." }
              : { day: 'Thursday', title: 'Every line was where you said it was', why: 'The old answer, the new one, and the place of each. They were right the first time, too.', text: '"I did." And three weeks later: "I didn\'t. I forgot that day." Ms. Ames has both, and she has found each one in ten seconds.' }),
            nofix: { day: 'Thursday', title: 'Half of the best line is missing', why: 'The first answer still counts, and the two belong together.', text: 'Mr. Whitcombe reads it over your shoulder. "First I did, then I didn\'t. That is what the judge should hear." You send Ms. Ames the other half this morning, and she changes her page.', clue: 'The paper lists a change. It doesn\'t take the first answer out of the transcript, and Ms. Ames wanted to find every sentence again.' },
            kind: { day: 'Thursday', title: 'Ms. Ames asks where that is', why: 'Five lines can be looked up, and the sixth is only yours.', text: '"Page and line for honest?" There is none. She crosses it out before anybody quotes it.', mixed: true },
            none: { day: 'Thursday', title: 'Ms. Ames reads the whole transcript', why: 'The five lines never came.', text: 'It has 94 pages. She reads them in a taxi, in the dark, and she gets sick at page 31.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['pltalk', 'plfix'], ask: 'plsum.page', out: 'send' },
        },
        plheld: {
          title: "What Mr. Pruitt doesn't get",
          brief: 'He gets a list of what we hold back. A lawyer reads it before it goes out, and Mr. Whitcombe is here until 5:00.',
          byHand: 20, main: 'plfive', plus: ['plpriv'], needs: ['plfive', 'plpriv'],
          asks: [{ id: 'plheld.make', text: 'Make a list of these for the lawyer on the other side.' }, { id: 'plheld.rule', text: 'Make a list of these for the lawyer on the other side: date, from, to, what kind of paper, and why we hold it back.' }],
          choices: [
            { id: 'five', label: 'Put number 5 on the list with the others, and give it to Mr. Whitcombe to send', labelByHand: 'Put all five on the list, and give it to Mr. Whitcombe to send', min: 2, sent: 'Sent the list with all five' },
            { id: 'ask', label: 'Look at the papers, correct the list, and ask Ms. Ames about number 5 before it goes to Mr. Whitcombe', labelByHand: 'Give him the list of 1 to 4, and ask Ms. Ames today what to do with number 5', min: 7, sent: 'Sent four, and asked about number 5' },
            { id: 'off', label: 'Give Mr. Whitcombe the list of 1 to 4, and put number 5 back in the drawer for now', min: 2, sent: 'Left out number 5, and told nobody' },
            { id: 'why', label: 'Add half a line on what each paper says, and send 1 to 4 to Mr. Pruitt', min: 5, sent: 'Sent the list with what each paper says' },
          ],
          comes: {
            ask: { day: 'Thursday', title: 'Ms. Ames phones from a stairwell', why: 'You saw that one paper was different, and you let a lawyer decide.', text: '"Carol Beck is her sister, and a sister isn\'t a lawyer. He will probably get that one. Put it on my page for Sunday." Two of the four were emails and not letters. Mr. Pruitt has his list, and no questions.' },
            five: { day: 'Friday', title: '"Since when is a sister a lawyer?"', why: 'We held back a paper that we may not hold back.', text: 'Mr. Pruitt knows who Carol Beck is, and he asks for number 5. Mr. Whitcombe had seen only the list. Now Ms. Ames has to explain the other four as well.', clue: 'The rule on the shelf covers letters between a client and a lawyer, and our own notes. Nothing said that Carol Beck is a lawyer.' },
            off: { day: 'Friday', title: 'Mr. Whitcombe finds number 5 in the drawer', why: 'You decided something that a lawyer has to decide.', text: 'He was looking for something else. "Does Ms. Ames know about this?" She doesn\'t. Now she has to tell Mr. Pruitt, and also how long it was in there.', clue: said({
              'plheld.make|plfive': 'Ms. Ames needs to decide on it.',
              'plheld.make|plfive+plpriv': 'Ms. Ames has to decide what happens with it.',
              'plheld.rule|plfive': 'being bad for the case is not a reason to hold it back.',
              'plheld.rule|plfive+plpriv': "Number 5 needs a lawyer's decision first",
            }, 'The rule on the shelf: "Anything else: a lawyer decides."') },
            why: { day: 'Friday', title: 'Mr. Pruitt thanks you for the list', why: 'The list says what is in the papers, and that was the secret.', text: '"She was reading a message when she slipped. That is good to know." He doesn\'t need the papers any more.', clue: 'The rule on the shelf: date, from, to, what kind of paper, and why. "Never what it says."' },
            none: { day: 'Friday', title: 'Mr. Pruitt asks what is missing', why: 'He has a right to the list, and he never got one.', text: '"Is there something that you aren\'t telling us?" There is, and there was nothing wrong with that until today.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['plfive', 'plpriv'], ask: 'plheld.rule', out: 'ask' },
        },
        plexh: {
          title: 'Forty files with bad names',
          brief: 'They go into the court file tonight, and anybody can see what the files are called. Exhibits 9 to 11 are the three reports from Monday.',
          byHand: 35, main: 'plforty', needs: ['plforty'],
          asks: [{ id: 'plexh.names', text: 'Give these files clear names.' }, { id: 'plexh.sort', text: 'Give these files clear names that sort in the right order. Show old and new side by side.' }],
          choices: [
            { id: 'people', label: 'Take out of the new names what nobody outside should read, then rename all forty', labelByHand: 'Say in each name what it is and from which day, and rename all forty', min: 6, sent: 'Kept people out of the names, and renamed all forty' },
            { id: 'use', label: 'Rename all forty like that, and keep the old names in a list', labelByHand: 'Rename all forty, and say in each name what it is and who it is about', min: 4, sent: 'Renamed all forty, with people in the names' },
            { id: 'date', label: 'Put them in the order of their dates, and number them again from 01 to 40', min: 8, sent: 'Gave all forty a new number' },
            { id: 'num', label: 'Use only the exhibit number for each name', min: 4, sent: 'Used only the numbers' },
          ],
          comes: {
            people: { day: 'Friday', title: 'The judge\'s office likes your files', why: 'The names say what it is, and not who it was.', text: '"Exhibit 11, incident report, May 2." They have seen forty files called "scan," and they say thank you. Nobody will ever know what was there before, and that was the idea.' },
            use: (c) => (c.hand
              ? { day: 'Friday', title: "Omar's mother phones", why: 'The names were gone from the reports, and back again in the names of the files.', text: 'She typed in her son\'s name, and the first thing she found was the court. He is nine. Ms. Ames asks the court to close three files, and that will take until Monday.', clue: 'Three files had a person in their names. On Monday you had covered the same three in the reports.' }
              : { day: 'Friday', title: 'Judith Crane phones', why: 'Two names were gone from the reports, and back again in the names of the files.', text: '"I typed in my name, and I found a court. I only slipped." That was in April, and it has nothing to do with this case. Ms. Ames asks the court to close two files, and that will take until Monday.', clue: 'Pell and Crane were still in the new names. On Monday you had covered them in the reports.' }),
            date: { day: 'Friday', title: 'Exhibit 12 is a receipt now', why: 'Ms. Ames\'s paper goes by the old numbers.', text: 'On page 6 she writes, "The film shows the water, Exhibit 12." The judge\'s office opens Exhibit 12 and finds somebody\'s milk and eggs. You change all forty back.', clue: 'It was above the list: the numbers are the ones in the paper that she filed on Tuesday.' },
            num: { day: 'Friday', title: "The judge's office opens thirty files", why: 'Nobody can find the wrong thing, and nobody can find the right one, either.', text: '"Which one is the film?" You write them a list after all, and it is 12.', mixed: true },
            none: { day: 'Friday', title: '"What is export_0612?"', why: 'The files went in with their old names.', text: 'The judge\'s office asks. And then Omar\'s mother asks why her son\'s name and age are on the court\'s page.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['plforty'], ask: 'plexh.sort', out: 'people' },
        },
        plupd: {
          title: 'What happens now, for Joanna',
          brief: 'She has just written to ask, from work. Ms. Ames left you this note for her.',
          byHand: 15, main: 'plames', plus: ['plcard'], needs: ['plames'],
          asks: [{ id: 'plupd.plain', text: 'Put this into plain words for Ms. Reese.' }, { id: 'plupd.mail', text: 'Write a short, friendly email to Ms. Reese from this: what happens now, and what she has to do.' }],
          choices: [
            { id: 'reply', label: 'Press "Reply" on the email that she has just sent, and put it in there', min: 1, sent: 'Answered her last email' },
            { id: 'good', label: 'Add that it looks good for her, and send it to her private address', min: 3, sent: 'Told her that it looks good' },
            { id: 'priv', label: 'Send it as it is, to her private address', labelByHand: 'Send it to her private address', min: 1, sent: 'Sent it to her private address' },
            { id: 'only', label: "Take out everything that isn't in Ms. Ames's note, and send it to her private address", min: 4, hand: false, sent: 'Sent only what the note says, to her private address' },
            { id: 'post', label: 'Print it, and send it to her home by mail', min: 4, sent: 'Sent her a letter' },
          ],
          comes: {
            priv: (c) => (c.hand || c.key === 'plupd.mail|plames+plcard' ? AT_HOME : { day: 'Thursday', title: 'Joanna asks what it would mean', why: 'The address was right, but Polly had added a promise: if the judge says yes, somebody here will talk with her about it.', text: '"What would it mean? Should I be scared?" she writes at 2:00 in the morning. Ms. Ames had wanted to say that on the phone, in her own words. She will do that tonight.', mixed: true }),
            only: AT_HOME,
            reply: { day: 'Friday', title: "Joanna's boss knows the date", why: 'She had written from work, and your answer went there.', text: 'So do two colleagues. The boss had asked her about it in front of them. "I did ask you not to write to me there," she says. Ms. Ames isn\'t happy, either. A letter that others can read may not stay private in court.', clue: 'Her card was on the shelf: she often writes from work, and her boss can read it.' },
            good: { day: 'Friday', title: 'Joanna has told her landlord', why: 'You said how the case will end, and nobody knows that.', text: '"They said that it looks good, so I can pay you in December." Ms. Ames had to take that back on the phone last night. It was a long call.', clue: 'The note said that the judge may take weeks, and not how it will end. What looks good is for a lawyer to say.' },
            post: { day: 'Friday', title: 'Joanna has written twice more', why: 'The letter was safe, but it took two days.', text: '"Did you get my email?" And then, "Is something wrong?" The letter is in her mailbox this morning. Her card had a private address, and that would have taken a minute.', mixed: true },
            none: { day: 'Friday', title: 'Joanna has asked the internet', why: 'Nobody told her what happens now.', text: 'Last night she told Ms. Ames what she will say to the judge. She had practiced it in front of a mirror. Nobody had told her that she needn\'t come at all.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['plames', 'plcard'], ask: 'plupd.mail', out: 'priv' },
        },
      },
    },
    {
      day: 'Thursday', date: 'November 5', minutes: 70,
      opens: "The court's desk closes at **3:30**.",
      shelf: ['plform', 'pllist'],
      calls: [
        { after: 1, minutes: 8, text: 'The fax machine rings. Nobody knew that it still could.' },
        { after: 3, minutes: 8, text: 'The dentist downstairs says thank you for the paper, and asks when you were last there for a check-up.' },
      ],
      tasks: {
        plfile: {
          title: "The court sends Tuesday's paper back",
          brief: 'It has to be at the court by 3:30 in the right form, or it counts as late. Ms. Ames is in a courtroom until 5:00, with her phone off.',
          byHand: 14, main: 'plpaper', plus: ['plform'], needs: ['plpaper', 'plform'],
          asks: [{ id: 'plfile.what', text: 'What do I have to correct?' }, { id: 'plfile.each', text: 'Check this paper against each rule. Say what is fine, what is not, and how to fix it.' }],
          choices: [
            { id: 'cut', label: 'Correct the form, cut it to 20 pages with the cover, and file it', min: 10, sent: 'Cut two pages, and filed it again' },
            { id: 'two', label: 'Correct the form, leave the text alone, and file it', min: FORM, hand: 0, if: (c) => open(c) && c.knows('plform'), sent: 'Corrected two things, and filed it by 3:30' },
            { id: 'late', label: 'Correct the form, leave the text alone, and file it tomorrow morning', min: FORM, if: (c) => !open(c) && c.knows('plform'), sent: 'Corrected it, and filed it on Friday' },
            { id: 'phone', label: "Phone the court's desk, ask what is wrong with it, and correct that", min: 14, if: (c) => !c.knows('plform') && c.now + 14 <= COURT_DESK, sent: 'Asked the court, and corrected it' },
            { id: 'ames', label: 'Get it ready, and let Ms. Ames see it at 5:00 before it goes out', min: 7, hand: -1, sent: 'Waited for Ms. Ames' },
            { id: 'better', label: 'Correct the form and the typing errors that you find, and file it', min: 9, sent: 'Corrected typing errors too, and filed it again' },
          ],
          comes: {
            two: { day: 'Friday', title: '"Accepted," says the court', why: 'You changed the form, in time, and not one word of the text.', text: 'With the bigger footnotes it has 20 pages that count, and 20 are allowed. It counts as filed on Tuesday. Ms. Ames had turned her phone on at 5:02 and found a message from you. "Good," she writes back.' },
            late: { day: 'Friday', title: 'The paper counts as late', why: 'It was right, but it came after 3:30.', text: 'Mr. Whitcombe writes to the judge and asks for a day. He gets it, and a short talk about clocks.', clue: 'The note from the court said 3:30 PM today.' },
            phone: { day: 'Friday', title: 'The court reads you its rules', why: 'It was in time, but the answer was on your own shelf.', text: '"The footnotes and the case number. It is all in our rules," says somebody at the desk, in the voice of somebody who says it often.', mixed: true },
            cut: { day: 'Friday', title: 'Two pages are missing', why: 'The cover and the list of cases don\'t count, so it was never too long.', text: 'It had 20 pages that count, even with the bigger footnotes. Now the part about the freezer is gone, and the judge has to allow every change to the text. Ms. Ames asks for her two pages back.', clue: 'The rules on the shelf: the cover page and the list of cases don\'t count, and the text may not change.' },
            better: { day: 'Friday', title: 'Mr. Pruitt has compared them', why: 'You were allowed to change the form, and you changed the text.', text: 'He has found three words that are different, and he asks the judge not to read the paper at all. They were only typing errors. Ms. Ames has to explain each one.', clue: 'The rules on the shelf: correcting the form doesn\'t allow you to change the text.' },
            ames: { day: 'Friday', title: 'The paper counts as late', why: 'She couldn\'t answer before 3:30, and the court didn\'t wait.', text: '"It was only the form," she says. "You could have done that." She asks the judge for one more day, and gets it with a frown.', clue: 'Ms. Ames was in a courtroom until 5:00, and the court\'s desk closed at 3:30.' },
            none: { day: 'Friday', title: 'The paper counts as late', why: 'Nobody filed it again.', text: 'Mr. Whitcombe asks the judge for one more day. He gets it, and a short lecture about footnotes.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['plpaper', 'plform'], ask: 'plfile.each', out: 'two' },
        },
        pldiff: {
          title: 'Two small changes',
          brief: 'The bakery wants to sign tomorrow. Mr. Whitcombe asks you what has changed.',
          byHand: 35, main: 'pltwo', needs: ['pltwo'],
          asks: [{ id: 'pldiff.two', text: 'Are their two changes a problem for the bakery?' }, { id: 'pldiff.all', text: 'Compare the two versions line by line, and list every difference.' }],
          choices: [
            { id: 'tell', label: 'Show him every difference, and which ones their email names', min: 1, sent: 'Showed him every change' },
            { id: 'two', label: 'Tell him that it is two small ones, in 2 and 4, as their lawyer writes', min: 1, hand: -29, if: (c) => c.hand, sent: 'Told him about two changes' },
            { id: 'five', label: 'Tell him about number 5, the one that matters most', min: 1, hand: false, sent: 'Told him only about number 5' },
            { id: 'back', label: "Send Polly's letter to Sofie Ilves today", labelByHand: 'Put our own words back in, and send it to their lawyer today', min: 3, sent: 'Wrote to their lawyer' },
            { id: 'warn', label: 'Phone the bakery before they sign, and tell them to wait', min: 5, sent: 'Told the bakery not to sign' },
          ],
          comes: {
            tell: { day: 'Friday', title: 'Mr. Whitcombe reads number 5 twice', why: 'You gave him every change, and not only the two in the email.', text: '"Three more years, unless they write 90 days before." He phones Sofie Ilves, who is very sorry and very surprised. The bakery will sign on Monday, month by month.' },
            two: { day: 'Later', title: 'The bakery has its ovens for six years', why: 'You passed on what their lawyer said, and nobody had compared the rest.', text: 'Mr. Whitcombe sees number 5 a week after they have signed. Now he has to ask for something that the bakery had already had.', clue: 'The email named 2 and 4. Number 5 was different too, and both versions were on your desk.' },
            five: { day: 'Friday', title: '"And what about the 48 hours?"', why: 'He had asked what has changed, and he got only the part that you found important.', text: 'The bakery has three ovens and a busy December. Mr. Whitcombe hears about number 4 from the owner, after he has talked to Sofie Ilves. So he has to phone there a second time.', mixed: true },
            back: (c) => ({ day: 'Friday', title: 'Sofie Ilves phones about your letter', why: 'You answered for the bakery, and that was for its lawyer to do.', text: `Mr. Whitcombe has never seen ${c.hand ? 'your version' : 'the letter'}. He hasn't asked the bakery yet, either. "So you don't want to sign?" says Sofie Ilves. It takes him half an hour to find out what was sent in his name.`, clue: said({ 'pldiff.all|pltwo': "If you aren't the lawyer on this, show it to them before it goes out." }, 'Mr. Whitcombe had asked you what has changed. What the bakery answers is for him to say.')(c) }),
            warn: { day: 'Friday', title: 'The bakery is scared', why: 'You gave legal advice, and you aren\'t a lawyer.', text: '"Your office said to wait. Are they cheating us?" Mr. Whitcombe didn\'t know about any of it. He needs an hour to calm them down, and five minutes for number 5.', clue: 'Mr. Whitcombe had asked you what has changed. Whether to sign is for him to say.' },
            none: { day: 'Friday', title: 'Mr. Whitcombe compares them at breakfast', why: 'Nobody had told him what has changed.', text: 'He finds all three, and it costs him his morning. The bakery will sign on Monday instead of today.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['pltwo'], ask: 'pldiff.all', out: 'tell' },
        },
        plconf: {
          title: 'May we take this client?',
          brief: 'Mr. Whitcombe has read it, likes bowling, and would like to phone back at 4:00.',
          byHand: 10, main: 'plnew', plus: ['pllist'], needs: ['plnew', 'pllist'],
          asks: [{ id: 'plconf.may', text: 'Can we take this client?' }, { id: 'plconf.names', text: 'List every person and company on this form, and check each of them against our cases.' }],
          choices: [
            { id: 'yes', label: 'Tell Mr. Whitcombe that he can phone at 4:00. None of the names is on the list', min: 1, sent: 'Said that he can phone' },
            { id: 'more', label: 'Phone Jim Halvorsen yourself first, and ask for the whole story', min: 9, sent: 'Asked Jim Halvorsen for the whole story' },
            { id: 'own', label: "Tell Mr. Whitcombe that he is the owner of the store in Joanna's case, and let him decide", min: 2, sent: 'Told Mr. Whitcombe who he is' },
            { id: 'oven', label: 'Tell Mr. Whitcombe that he is the man from Kestrel Ovens, and let him decide', min: 2, sent: 'Took him for the man from Kestrel Ovens' },
            { id: 'stop', label: "Ask Mr. Whitcombe to wait, and look for the name in this week's papers first", min: 7, hand: 4, sent: "Looked for the name in this week's papers" },
          ],
          comes: {
            stop: { day: 'Friday', title: 'It was on page 31, line 15', why: 'The list had the name of the store, and you remembered the name of the man.', text: '"I told Mr. Halvorsen twice. He owns the store." He is the other side in Joanna\'s case, so Mr. Whitcombe says no. He writes that the firm can\'t help, and not why. Then you add a name to the list.' },
            yes: { day: 'Friday', title: 'Ms. Ames reads the name in the calendar', why: 'The list was clean, but the list wasn\'t complete.', text: '"Jim Halvorsen? He owns the store that we are suing." Mr. Whitcombe had talked to him for forty minutes. Now they both have to find out what he may have said about it.', clue: 'The name was on Monday\'s email from Mr. Pruitt, and in the transcript of Renata Szabo: "He owns the store."' },
            more: { day: 'Friday', title: 'Jim Halvorsen told you everything', why: 'You asked for the story before you knew who he was.', text: 'The contract, his money, and then, "I also have this stupid case with a freezer." You stopped him, but late. Ms. Ames has to write down what you heard.', clue: said({
              'plconf.may|plnew': 'Ask him not to send the contract or go into the details yet.',
              'plconf.may|plnew+pllist': "Don't discuss the contract or let him send it until the check is finished.",
              'plconf.names|plnew+pllist': "don't get into the details of the contract until the check is finished",
            }, "You had seen the name this week: he owns the store in Joanna's case. Look for the name first, and hear the story later.") },
            own: { day: 'Friday', title: 'Mr. Whitcombe puts the phone down again', why: 'The list had the name of the store, and you remembered the name of the man.', text: 'Mr. Halvorsen is the other side in Joanna\'s case, so the answer is no. Mr. Whitcombe writes that the firm can\'t help, and not why. Then you add a name to the list.' },
            oven: { day: 'Friday', title: 'Nobody at Kestrel is called Halvorsen', why: 'You had seen the name, but somewhere else.', text: 'Mr. Whitcombe looked through the oven papers, found nothing, and phoned him. Then Ms. Ames reads the name in the calendar. "He owns the store that we are suing." Now they have to find out what he may have said about it.', clue: 'The name was on Monday\'s email from Mr. Pruitt, and in the transcript of Renata Szabo: "He owns the store."' },
            none: { day: 'Friday', title: 'Mr. Whitcombe has phoned him', why: 'Nobody had looked for the name.', text: 'It was a nice long talk. Then Ms. Ames reads the name. He owns the store that we are suing.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['plnew', 'pllist'], ask: 'plconf.may', out: 'own' },
        },
        pllatin: {
          title: 'Who is Sua Sponte?',
          brief: 'Joanna has a letter from the judge. You may explain words to a client. What it means for her case is for Ms. Ames to say.',
          byHand: 10, main: 'plorder', needs: ['plorder'],
          asks: [{ id: 'pllatin.what', text: 'What does this order mean?' }, { id: 'pllatin.her', text: 'Answer Ms. Reese in four short, friendly lines. Only explain the words.' }],
          choices: [
            { id: 'ames', label: 'Ask Ms. Ames to explain the letter to her on the phone', min: 2, hand: -7, sent: 'Left it to Ms. Ames' },
            { id: 'send', label: (c) => (c.key.startsWith('pllatin.what') ? 'Send her the reply at the end of it, to her private address' : 'Send it to her private address'), labelByHand: 'Write her four lines, and send them to her private address', min: 1, sent: 'Explained the words' },
            { id: 'words', label: 'Send her only the lines that explain the two Latin terms, to her private address', min: 3, if: (c) => c.key.startsWith('pllatin.what'), sent: 'Sent only what the words mean' },
            { id: 'sign', label: 'Add that this is a good sign for her case, and send it', min: 2, sent: 'Said that it is a good sign' },
            { id: 'calm', label: 'Write only that there is nothing for her to do, and that she can forget it', min: 1, hand: -7, sent: 'Told her to forget it' },
          ],
          comes: {
            send: (c) => (c.key.startsWith('pllatin.what')
              ? { day: 'Friday', title: 'Ms. Ames has read your email to Joanna', why: 'The words were right, but you also told her what she doesn\'t have to do.', text: '"Good, nobody films me," Joanna had answered. You had also written that she needn\'t go anywhere. "That was true this time," writes Ms. Ames. "Next time, leave that part to me."', mixed: true }
              : WORDS),
            words: WORDS,
            ames: { day: 'Friday', title: 'Joanna bought a blouse', why: 'It was careful, but it was only two words.', text: 'Ms. Ames told her at eleven at night: "In camera" means in private. "You could have told her that," she writes to you. The blouse is nice, at least.', mixed: true },
            sign: { day: 'Later', title: '"But you said that it was a good sign"', why: 'You told her what it means for her case, and nobody knows that yet.', text: 'The judge has read the repair records, and the store may keep most of them to itself. That happens. Joanna had been sure that she had won.', clue: 'What it means for her case is for Ms. Ames to say. You may explain the words.' },
            calm: { day: 'Friday', title: 'Joanna has looked it up herself', why: 'It was kind, but it didn\'t answer her.', text: '"But who is Sua Sponte?" She had found a singer and a boat with that name. You explain the words now.', mixed: true },
            none: { day: 'Friday', title: 'Joanna asks where the camera will be', why: 'Nobody had answered her.', text: 'She has bought a blouse and asked for November 12 off. She doesn\'t need either.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['plorder'], ask: 'pllatin.her', out: 'send' },
        },
      },
    },
    {
      day: 'Friday', date: 'November 6', minutes: 70,
      opens: 'Ms. Ames reads your page on **Sunday**, on the bus home.',
      shelf: ['plback', 'plrate', 'plnewcall', 'house'],
      calls: [
        { after: 2, minutes: 7, text: 'The goose has a lawyer now. You take a message.' },
        { after: 3, minutes: 5, text: 'Cake in the kitchen. You find out whose birthday it is.' },
      ],
      tasks: {
        plmove: {
          title: 'The hearing moves',
          brief: "The notice came this morning. Ms. Ames still wants to send the judge one more paper: what Renata Szabo changed on October 30.",
          byHand: 12, main: 'plnotice', plus: ['plback'], needs: ['plnotice', 'plback'],
          asks: [{ id: 'plmove.when', text: 'What is the last day for our papers now?' }, { id: 'plmove.steps', text: 'What is the last day for our papers now? Count it step by step.' }],
          choices: [
            { id: 'w11', label: 'Change the hearing in the calendar. Last papers: Wednesday, November 11, seven days before', min: 2, if: (c) => c.hand, sent: 'Put November 11 in the calendar' },
            { id: 'one', label: 'Put in the new hearing, and Tuesday, November 10, as the last day for papers', min: 2, hand: false, sent: 'Put November 10 in the calendar' },
            { id: 't12', label: 'Put in the new hearing, and Thursday, November 12, the next day that the court is open', min: 2, sent: 'Put November 12 in the calendar' },
            { id: 't10', label: 'Have Mr. Whitcombe count it too, then put in the new hearing and November 10', min: 5, hand: 0, sent: 'Put November 10 in the calendar, and two people counted' },
            { id: 'later', label: 'Put in the new hearing, and leave the last day for the papers to Ms. Ames', min: 1, hand: -9, sent: 'Changed only the hearing' },
          ],
          comes: {
            t10: { day: 'Later', title: 'The paper is there on Tuesday', why: 'You counted back, past the holiday, and somebody else counted too.', text: 'Mr. Whitcombe got the 10th, too. "And until what time?" he asked. You phoned the court, because each one has its own hour: this one takes papers until 3:30. On Wednesday the court is closed, and the paper is already there.' },
            one: { day: 'Later', title: 'Mr. Whitcombe takes out his paper calendar', why: 'The date was right, but only Polly had counted it.', text: 'It is Monday when he sees it, and one day is left. He counts out loud and gets the 10th, too. The paper is in on time. "Two people count every deadline," he says. "It is in the house rules."', mixed: true },
            w11: { day: 'Later', title: "Nobody is at the court's desk", why: 'You counted seven days, and landed on a holiday.', text: 'On Wednesday there is a flag outside, and a locked door. Ms. Ames has to ask the judge to take the paper anyway. The judge says maybe.', clue: 'The card on the shelf: the court is closed on November 11, and then you keep counting back. That is Tuesday the 10th.' },
            t12: { day: 'Later', title: 'The paper is two days late', why: 'You went forward from the holiday, and from a hearing you count back.', text: 'On Monday you counted forward from a letter, and a holiday moves that to the next day. This one goes the other way. Ms. Ames has to ask the judge to take it anyway.', clue: 'The card on the shelf said, "keep counting back to the last day before it that the court is open."' },
            later: { day: 'Later', title: 'Ms. Ames counts on the bus', why: 'The hearing was right, but she found out late how little time there was.', text: 'On Sunday evening she sees that the last day is Tuesday. You get a message at 9:40 PM. The paper is there in time, and nobody is happy about it.', mixed: true },
            none: { day: 'Later', title: 'Ms. Ames is in courtroom 4', why: 'The calendar still had the old hearing.', text: 'On the 17th at 9:30, she is there and nobody else is. The last paper never went in, either.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['plnotice', 'plback'], ask: 'plmove.steps', out: 't10' },
        },
        plhours: {
          title: "Your hours on the bakery's bill",
          brief: 'The bill goes to Orchard Street Bakery today. These are the notes that you made between two jobs.',
          byHand: 12, main: 'pllog', plus: ['plrate'], needs: ['pllog', 'plrate'],
          asks: [{ id: 'plhours.make', text: 'Turn this into lines for the bill.' }, { id: 'plhours.rule', text: 'Turn this into lines for the bill, in tenths of an hour, with the total.' }],
          choices: [
            { id: 'worth', label: (c) => (four(c) ? 'Put in 35 minutes for Thursday, as by hand, and send the four lines' : "Take out the line that isn't theirs, and put in 35 minutes for Thursday, as by hand"), min: 4, sent: 'Billed what it would have taken by hand' },
            { id: 'free', label: (c) => (four(c) ? 'Take out the ten minutes with Polly, and send the other three lines' : "Take out the line that isn't theirs, and the ten minutes with Polly"), min: 2, sent: 'Left out the work with Polly' },
            { id: 'call', label: (c) => (four(c) ? 'Send the four lines, and write down the 18 minutes for the other case' : "Take out the line that isn't theirs, change the total, and send the rest"), min: 3, sent: 'Sent four lines, without the call' },
            { id: 'about', label: (c) => (four(c) ? 'Put the call back in without the name, as "call about the case," and send all five' : 'Write "call about the case" for Wednesday, and send all five'), min: 2, sent: 'Hid the name, and sent all five lines' },
            { id: 'all', label: (c) => (four(c) ? 'Put the call with J. Reese back in, 0.3, and send all five lines' : 'Send all five lines, with the total'), min: 1, sent: 'Sent all five lines' },
          ],
          comes: {
            call: (c) => (!c.hand || c.knows('plrate')
              ? { day: 'Later', title: 'The bakery pays in two days', why: 'You billed what you had done for them, and how long it took.', text: '1.2 hours, four lines. "This is the first bill that I understand," says the owner. Mr. Whitcombe had asked them about Monday first, because not everybody pays for counting a deadline. Ms. Ames puts Joanna\'s 18 minutes where they belong.' }
              : { day: 'Later', title: 'Mr. Whitcombe crosses out half an hour', why: 'The call was gone, but nobody had looked at how we bill.', text: '"Half an hour of waiting? We don\'t bill that." He does the math again with the card from the shelf: 1.2 hours.', mixed: true }),
            worth: { day: 'Later', title: 'The bakery asks why it took 35 minutes', why: 'You billed time that nobody had worked.', text: 'Mr. Whitcombe had just told them how fast it goes with Polly. "So why isn\'t it ten?" He sends a new bill and an apology.', clue: 'The card on the shelf: "Bill the time that it took." Your own sheet says ten minutes.' },
            free: { day: 'Later', title: 'Mr. Whitcombe puts Thursday back in', why: 'You gave away time that you had worked.', text: '"Ten minutes are ten minutes, and they were for the bakery." It is a small thing, and the bill goes out a day later.', mixed: true },
            about: { day: 'Later', title: 'The bakery asks about the call', why: 'The name was gone, and they still got a bill for somebody else\'s call.', text: '"We didn\'t talk on Wednesday. Who did you talk to?" Mr. Whitcombe can\'t tell them. He can only take it off the bill.', clue: 'The call was with J. Reese. That is Joanna, and she isn\'t the bakery.' },
            all: { day: 'Later', title: 'The bakery asks about a call that it never had', why: 'Another client\'s call was on their bill.', text: '"Who is that?" Mr. Whitcombe can\'t tell them who our clients are. He takes it off the bill, and says that he is sorry.', clue: 'The call was with J. Reese. That is Joanna, and a bill never says anything about another client.' },
            none: { day: 'Later', title: 'The bill goes out without your hours', why: 'Your sheet was never turned into lines.', text: 'Mr. Whitcombe adds them in December. By then, nobody knows what "50 min, copier" was.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['pllog', 'plrate'], ask: 'plhours.rule', out: 'call' },
        },
        plcall: {
          title: 'Somebody new on line 2',
          brief: 'They are waiting while you read this. Mr. Whitcombe is in his office, and leaves soon.',
          byHand: 9, quick: true, main: 'plline', plus: ['plnewcall'], needs: ['plline', 'plnewcall'],
          asks: [{ id: 'plcall.say', text: 'What do I say to this caller?' }, { id: 'plcall.ask', text: 'What should I ask this caller, and what should I not say?' }],
          choices: [
            { id: 'date', label: 'Find a time in the week after next that fits around both jobs', min: 4, hand: -3, sent: 'Made an appointment for the week after next' },
            { id: 'now', label: "Ask for the landlord's name, look for it on the list, and get Mr. Whitcombe to the phone", min: 7, sent: 'Got Mr. Whitcombe to the phone' },
            { id: 'law', label: 'Tell them that they have until Monday, and how to find the court', min: 2, hand: -6, sent: 'Told them that they have until Monday' },
            { id: 'story', label: 'Let them tell the whole story, then look for Mr. Whitcombe', min: 18, hand: 10, sent: 'Listened to the whole story' },
          ],
          comes: {
            now: { day: 'Later', title: 'Noemi Duarte has a lawyer', why: 'You heard the date, and you got somebody who may answer.', text: 'Mr. Whitcombe had his coat on already, and took it off again. On Monday morning he was at the court with two pages. It was the last day.' },
            date: { day: 'Later', title: 'Noemi Duarte comes in on time', why: 'The appointment was friendly, and it was too late.', text: 'Mr. Whitcombe hears "three years last Monday," and puts his pen down. For a fall on the stairs, three years is all the time there is in Massachusetts, and more than half of the states give less. He has to say so, and it takes him a while.', clue: '"On Monday it will be three years." The card on the shelf: if a date is close, a lawyer talks to them today.' },
            law: { day: 'Later', title: 'Noemi Duarte had believed you', why: 'You said how much time there was, and only a lawyer may say that.', text: 'Noemi spent the weekend looking for the right form, alone. Nobody had called a lawyer. At noon on Monday, Mr. Whitcombe hears about it and runs.', clue: 'The card on the shelf: no advice, and a lawyer talks to them today. Mr. Whitcombe was still in his office.' },
            story: { day: 'Later', title: 'Mr. Whitcombe turns his car around', why: 'You listened for a long time, and he had left.', text: 'You reach him on the road. He comes back, and it works out. The landlord wasn\'t one of our clients, either. But you had only asked that at the end.', mixed: true },
            none: { day: 'Later', title: 'Line 2 stopped blinking', why: 'Nobody picked up.', text: 'They had waited for twenty minutes, and then they had to go to work. There was no number, and Monday came.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, read: ['plnewcall'], out: 'now' },
        },
        plpage: {
          title: 'One page for Ms. Ames',
          brief: 'She has been away all week, and this page is all that she will read before Monday.',
          byHand: 25, main: 'plweek', needs: ['plweek'],
          asks: [{ id: 'plpage.one', text: 'Put this on one page for Ms. Ames.' }, { id: 'plpage.first', text: 'Put this on one page for Ms. Ames. First what she has to decide, then the dates, then the rest. Leave out what she doesn\'t need.' }],
          choices: [
            { id: 'send', label: 'Send it now, on one page, without the notes for you at the end', min: 1, sent: 'Sent the page as it was' },
            { id: 'today', label: "Compare it with today's papers first, then send it", min: 6, hand: 0, sent: "Added today's news, then sent it" },
            { id: 'papers', label: 'Send it with all the papers behind it', min: 3, sent: 'Sent the page with all the papers' },
            { id: 'phone', label: 'Ask her to phone you on Sunday, and tell her everything then', min: 1, hand: -22, sent: 'Asked her to phone on Sunday' },
          ],
          comes: {
            today: (c) => ({ day: 'Later', title: 'Seventeen minutes in courtroom 2', why: 'Your page had the new day, the new time and the new room.', text: `Ms. Ames is there at 1:20, with your page folded in three. ${HEARING(c)}Then they watch the film. "The case goes on," says the judge. Joanna is there, in new shoes.` }),
            send: { day: 'Later', title: 'Ms. Ames has planned the wrong day', why: 'Your notes were from Thursday evening, and the hearing had moved on Friday morning.', text: 'She kept the 17th free and promised the 18th to somebody else. You sort it out on Monday, with six phone calls. "It was on your page," she says.', clue: 'The notice from Friday morning was on your desk: Wednesday, November 18, 1:30 PM, courtroom 2.' },
            papers: { day: 'Later', title: 'Ms. Ames has read nine pages of 140', why: 'You gave her everything, and she needed one page.', text: 'There is no table on a bus. The new date was in there, on page 88, and the old one was on page 1. You tell her on Monday, in time.', mixed: true },
            phone: { day: 'Later', title: 'There is no signal on the bus', why: 'A call can be better than a page, but not on that road.', text: 'You hear "courtroom," "two" and "which two?" On Monday morning you sit down together, and it takes an hour.', mixed: true },
            none: { day: 'Later', title: 'Ms. Ames starts on Monday with nothing', why: 'The page was never written.', text: 'She asks, you tell, and the phone rings. By noon she has heard about the knee twice, and about the new hearing not at all.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['plweek'], ask: 'plpage.first', out: 'today' },
        },
      },
    },
  ],
};
