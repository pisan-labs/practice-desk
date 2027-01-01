/** The marketing assistant's Tuesday to Monday: Polly's first idea is everybody's first idea, and a number that went up doesn't say why. */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { MARKETING_FILES } from './marketing-files';

/** Thursday begins at 2:45. Rashida's video goes online at 3:30. */
const ONLINE = 45;
const WRITE = 5;
const before = (c: Ctx): boolean => c.now + WRITE <= ONLINE;
/** Somebody knew how the buckle is locked: Polly from the page about the Burr, or the learner. */
const knewLock = (c: Ctx): boolean => c.hand || c.knows('mkburr');

/** The one text from Polly that says already what came out of the shower test. */
const hasTest = (c: Ctx): boolean => c.key === 'mktext.short|mkburr+mksaid';
/** Polly saw no agreement and left the stroke out of the story, to be careful. */
const noStroke = (c: Ctx): boolean => c.key === 'mkstory.agreed|mkimara';

export const MARKETING_WEEK: Week = {
  files: MARKETING_FILES,
  days: [
    {
      day: 'Tuesday', date: 'June 9', minutes: 140,
      opens: 'The newsletter goes out at **4:00**.',
      shelf: ['mkburr', 'mkship', 'mkrights'],
      calls: [
        { after: 1, minutes: 11, text: 'A parcel for you, as tall as a child. Somebody wants a zipper mended, because "you mend every bag." It is the bag of a tuba. The tuba is still in it.' },
        { after: 2, minutes: 9, text: 'The phone. Somebody would like to know if a cat fits into a Thistle. You hear the cat. It doesn\'t think so.' },
        { after: 3, minutes: 13, text: 'Somebody stands at the door and would like to buy the chair that you are sitting on. They have seen it in one of our photos. You look for the shop that it came from.' },
        { after: 4, minutes: 12, text: 'Bertha, the new sewing machine, is so loud that the pens walk off your desk. You pick them up, and then you pick them up again.' },
      ],
      tasks: {
        mkslog: {
          title: 'One line for the Burr',
          brief: 'Tove needs one line today. It goes on the box, on the website and on the poster, and it stays there for years.',
          byHand: 30, main: 'mkburr', folder: ['mkburr', 'mkothers'], plus: ['mkothers'], needs: ['mkburr', 'mkothers'],
          asks: [{ id: 'mkslog.ten', text: 'Write ten slogans for this bag.' }, { id: 'mkslog.only', text: 'Write ten short lines for this bag that none of the other makers could use.' }],
          choices: [
            { id: 'mend', label: 'Give Tove a line about the free mending. People love that about us', min: 18, sent: 'Gave Tove a line about the free mending' },
            { id: 'ten', label: 'Give Tove all ten, without saying which one you would take', labelByHand: 'Give Tove ten lines, without saying which one you would take', min: 1, sent: 'Gave Tove ten lines to choose from' },
            { id: 'hand', label: 'Give Tove a line about how the bag opens', min: 18, sent: 'Gave Tove a line about opening it with one hand' },
            { id: 'rain', label: 'Give Tove a line about the weather, because everybody knows that problem', min: 18, sent: 'Gave Tove a line about any weather' },
          ],
          comes: {
            hand: { day: 'Wednesday', title: 'Tove opens a bag with one thumb', why: 'It is true, you can show it, and nobody else says it.', text: 'You have cut it down to four words: "Opens with one hand." Tove says it out loud, and does it, with a cup of coffee in the other hand. Then they do it eleven more times. The line goes on the box.' },
            mend: { day: 'Wednesday', title: 'Fennimore has that line already', why: 'The mending is true, and it isn\'t only ours.', text: 'Tove reads your line, and then Fennimore\'s. "With this one, people will look for the bag on their page." You begin again, and by noon it says, "Opens with one hand."', clue: 'It was on the page with the other makers: "Mended for free, for life." And Tove had written, "If it fits under their bag too, it isn\'t ours."' },
            rain: { day: 'Wednesday', title: 'Ilmari holds the line under the shower', why: 'We can\'t show that it is true.', text: 'After an hour, there is water in the bag. "Which weather did you mean?" asks Ilmari. At noon, the line says, "Opens with one hand."', clue: 'Nothing on the page about the Burr says how it does in the rain. Tove had written, "We have to be able to show that it is true."' },
            ten: { day: 'Wednesday', title: 'Everybody has a favorite', why: 'You handed on the ten, and with them the work.', text: 'Tove puts the ten lines up in the kitchen. Fourteen people vote, and six lines win. At noon, Tove asks you, "What can only this bag do?" Then it is easy. It says, "Opens with one hand."', mixed: true },
            none: { day: 'Wednesday', title: 'The box has no line', why: 'Nobody has written one.', text: 'The people who print the box have phoned Tove. Tove writes, "Opens with one hand," standing, on the back of a receipt. It is good. It was still your job.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mkburr', 'mkothers'], ask: 'mkslog.only', out: 'hand' },
        },
        mknews: {
          title: 'Six stories, and ten seconds',
          brief: 'It goes to 6,200 people at 4:00. In May, 340 of them clicked on the first story, and 12 on the other five together.',
          byHand: 20, main: 'mkdraft', plus: ['mkship'], needs: ['mkdraft', 'mkship'],
          asks: [{ id: 'mknews.short', text: 'Make this shorter.' }, { id: 'mknews.one', text: 'Cut this to the one story that can\'t wait. Under 60 words, with a subject line.' }],
          choices: [
            { id: 'six', label: 'Send all six stories, one line each. Somebody has worked on every one of them', min: 9, sent: 'Sent six stories, one line each' },
            { id: 'sixteen', label: "Send only the story about Father's Day, with June 16, the day in the draft", min: 7, sent: 'Sent one story, with June 16' },
            { id: 'soon', label: "Send only the story about Father's Day, and write \"order soon\" in place of a day", min: 7, sent: 'Sent one story, without a day' },
            { id: 'fifteen', label: "Send only the story about Father's Day, with June 15 as the last day", min: 7, sent: 'Sent one story, with June 15' },
          ],
          comes: {
            fifteen: { day: 'Later', title: 'Every parcel is there on Saturday', why: 'Only one story had a last day, and the day was right.', text: 'The 58 orders from Monday were packed on Tuesday. They arrived on Saturday, one day before Father\'s Day. One father has written back: "I wear it in the house now."' },
            sixteen: { day: 'Later', title: '23 fathers get a card in place of a bag', why: 'One holiday lay between the order and the door.', text: 'The orders from Tuesday were packed on Wednesday. Then came Thursday, a day without mail, Saturday, and Monday. You write 23 emails, and each one begins with "sorry."', clue: 'The card on the shelf says three mail days after the packing, and no mail on Friday, June 19.' },
            six: { day: 'Thursday', title: 'Most people clicked on the zipper', why: 'The story with a last day stood between five that had time.', text: 'The pencil trick is a success. Only nine people have ordered for Father\'s Day. "I saw it too late, it was below the sewing machine," one of them writes.', clue: 'In May, hardly anybody had clicked on anything after the first story. And only one of these six had a last day.' },
            soon: { day: 'Thursday', title: '"When is soon?"', why: 'It was short and true, and it left out what people needed.', text: '31 people write back with the same question. You answer all of them: Monday, June 15. It would have fit in the subject line.', mixed: true },
            none: { day: 'Wednesday', title: 'The draft went out as it was', why: 'At 4:00, the program sent what was there.', text: 'Six stories, and June 16. Odalys counts the days on the wall, and then counts them again. You send a second email: the last day is June 15.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mkdraft', 'mkship'], ask: 'mknews.one', out: 'fifteen' },
        },
        mkpost: {
          title: 'Did the post work?',
          brief: 'We sold 74 Thistles in that week, and 39 in the week before. Tove would like to pay $600 for three more posts like that.',
          byHand: 15, main: 'mksold', folder: ['mksold', 'mkbig'], plus: ['mkbig'], needs: ['mksold', 'mkbig'],
          asks: [{ id: 'mkpost.line', text: 'Write one line for Tove about how well the post worked.' }, { id: 'mkpost.what', text: 'What do these numbers show about the post, and what not? Write one line for Tove.' }],
          choices: [
            { id: 'up', label: 'Write that we sold 90% more in the week of the post', min: 2, sent: 'Wrote "90% more"' },
            { id: 'few', label: 'Write how many we sold from Friday to Sunday, next to the same days of the week before', min: 4, sent: 'Compared the days after the post with the week before' },
            { id: 'nothing', label: "Write that the post didn't work, and that nobody should make another one", min: 5, sent: "Wrote that the post didn't work" },
            { id: 'views', label: 'Write that 41,000 people have seen it, and leave out the sales', min: 1, sent: 'Wrote about the 41,000 views' },
          ],
          comes: {
            few: { day: 'Thursday', title: 'Tove pays for one post, and not for three', why: 'You looked at the days after the post, and you said what you don\'t know.', text: '"Three bags. Good that you counted." Tove tries one more, on a quiet week, and will look at the days again. The other $400 stays where it is.' },
            up: { day: 'Thursday', title: 'Odalys remembers a very big box', why: 'The week was good, and it had begun before the post.', text: '"That was the camp. 30 bags, on Wednesday." The post was from Thursday evening. Tove looks at the contract for three more posts, which is signed.', clue: '36 of the 74 bags were sold on Wednesday, a day before the post. The list of large orders says to whom.' },
            nothing: { day: 'Friday', title: 'Someone comes in because of the photo', why: 'The numbers didn\'t say that it had worked. They didn\'t say the opposite, either.', text: '"I have seen it in the rain. Do you have it in navy?" Tove had just told the photographer that we have stopped. They phone again, and it is a short talk.', clue: 'From Friday to Sunday, it was 24 bags, and 21 in the week before. That is a little more, and nobody can say why.' },
            views: { day: 'Thursday', title: '"And how many bags is that?"', why: 'You gave the largest number, and not the one that Tove had asked about.', text: 'Tove had asked if it worked. You look at the days together now. It is three bags more, and maybe luck. "41,000 people," says Tove, and thinks about it.', mixed: true },
            none: { day: 'Wednesday', title: 'Tove has signed for three posts', why: 'There was no line from you, so Tove went by the 74.', text: 'It is $600. Odalys asks why nobody says anything about the camp.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mksold', 'mkbig'], ask: 'mkpost.what', out: 'few' },
        },
        mkphoto: {
          title: 'The most beautiful picture of our bag',
          brief: "Tove has seen it, and would like to have it at the top of the website tonight. Dov's face is in the middle.",
          byHand: 12, main: 'mkpic', plus: ['mkrights'], needs: ['mkpic', 'mkrights'],
          asks: [{ id: 'mkphoto.thanks', text: 'Write a short message to Stavros. We want to use the photo.' }, { id: 'mkphoto.who', text: 'Who still has to say yes here? Write a short message to each of them.' }],
          choices: [
            { id: 'two', label: 'Ask both Thalia and Dov, and put up one of our own photos for tonight', min: 13, sent: 'Asked Thalia and Dov, and waited' },
            { id: 'crop', label: 'Cut the picture so that Dov isn\'t in it, and put it up with "Photo: Thalia"', min: 15, sent: 'Cut Dov out, and put the photo up' },
            { id: 'up', label: 'Thank Stavros, and put it up tonight, with a link to the post', min: 2, sent: 'Put the photo up, with a link to Stavros' },
            { id: 'thalia', label: 'Ask Thalia, offer the $75, and put it up as soon as they say yes', min: 6, sent: 'Asked Thalia, and put it up' },
          ],
          comes: {
            two: { day: 'Friday', title: 'Two kinds of yes', why: 'You asked the person who took it, and the person who is in it.', text: 'Thalia says yes, and is happy about the $75. Dov says yes, too: "But please take another one. In this one, I am asleep." Thalia has eleven more. Now one of them is at the top.' },
            up: { day: 'Thursday', title: 'Thalia writes to us', why: 'The yes came from somebody who didn\'t own the photo.', text: '"I take photos for a living. I am glad that you like it. Did anybody think of asking me?" The photo comes down. It costs $300 now, and Tove pays it without a word.', clue: 'Stavros had said who took it: "My cousin Thalia." By the card on the shelf, a photo belongs to the person who took it.' },
            thalia: { day: 'Friday', title: 'The people at Dov\'s work have seen it', why: 'You asked about the photo, and not about the face.', text: 'The yes from Thalia came in an hour. But Dov had told them at work that they were sick that day. You take the picture down. Dov isn\'t angry, only very quiet.', clue: 'The card on the shelf says that everybody who can be recognized has to say yes, too.' },
            crop: { day: 'Thursday', title: 'Half a mountain, and an email', why: 'Without Dov, it is still Thalia\'s photo.', text: '"Who cut my picture?" asks Thalia. Their name is on it, and they had heard nothing about it. It comes down, and you ask now what you should have asked first.', clue: 'By the card on the shelf, we need the yes in writing from the person who took the photo.' },
            none: { day: 'Wednesday', title: 'Tove looks for the photo', why: 'Nobody has asked anybody.', text: 'At the top of the website, it is still winter. Tove says, "Good morning," to the snow.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mkpic', 'mkrights'], ask: 'mkphoto.who', out: 'two' },
        },
        mkbutt: {
          title: 'What does the button say?',
          brief: 'At the moment, it says "Submit." Tove thinks that it could sound a little nicer.',
          byHand: 8, quick: true, main: 'mkform', needs: ['mkform'],
          asks: [{ id: 'mkbutt.say', text: 'What should this button say?' }, { id: 'mkbutt.ten', text: 'Give me ten texts for this button.' }],
          choices: [
            { id: 'mine', label: '"Reserve my Burr"', min: 1, hand: 0, sent: 'Wrote "Reserve my Burr"' },
            { id: 'here', label: '"Email me when it\'s here"', labelByHand: '"Tell me when it\'s here"', min: 1, hand: 0, sent: "Wrote that an email comes when it's here" },
            { id: 'join', label: '"Join the Burdock family"', min: 1, hand: 0, sent: 'Wrote "Join the Burdock family"' },
            { id: 'get', label: '"Get the Burr now"', min: 1, hand: 0, sent: 'Wrote "Get the Burr now"' },
          ],
          comes: {
            here: { day: 'Thursday', title: '140 people would like to know', why: 'The button says what happens when you press it.', text: 'They have left their address, and nobody has written to ask what it was for. Tove reads the button out loud to Ilmari. "That is how I would say it."' },
            mine: { day: 'Friday', title: '"Which one is mine?"', why: 'You promised a bag, and there was only a list.', text: 'Nineteen people ask for the number of the bag that we have put aside for them. There is no bag. Odalys would like to know who said so.', clue: 'The page about the box says it: "No bag is put aside, and nobody pays anything yet."' },
            get: { day: 'Thursday', title: '"I have pressed it. Where do I pay?"', why: 'You can\'t get the bag now, so the button wasn\'t true.', text: 'Eleven people have looked for the next page, and there is none. Two of them press the button four times.', clue: 'The Burr isn\'t here yet. Whoever presses the button only gets on a list.' },
            join: { day: 'Thursday', title: 'Six people have joined the family', why: 'It sounds nice, and nobody knows what will happen.', text: '"Is that a newsletter?" somebody asks. Most people don\'t ask. They just don\'t press it.', mixed: true },
            none: { day: 'Wednesday', title: 'It still says "Submit"', why: 'Nobody has changed it.', text: 'Tove presses it, to see how it feels. "Like a tax form," they say.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, out: 'here' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'June 10', minutes: 70,
      opens: 'What you put on the website today goes online at **4:00**.',
      shelf: ['mkburr', 'mksaid', 'mkmay'],
      calls: [
        { after: 1, minutes: 8, text: 'Ilmari has taken the tuba out of its bag, and has tried it. Somebody from the bakery next door comes over to ask about the cow.' },
        { after: 3, minutes: 9, text: 'The phone. Somebody has found a Thistle from 2009 in a lake. They would like to tell you that the zipper still works. So does the sandwich box.' },
      ],
      tasks: {
        mktext: {
          title: 'Three sentences for the Burr',
          brief: 'It goes under the picture on the website. Tove has seen that many people search for "waterproof," and hardly anybody for "dry for a while."',
          byHand: 20, main: 'mkburr', folder: ['mkburr', 'mksaid'], plus: ['mksaid'], needs: ['mkburr', 'mksaid'],
          asks: [{ id: 'mktext.short', text: 'Write a short text about this bag for our website.' }, { id: 'mktext.three', text: 'Write three sentences about this bag for our website. Use only what is in these papers.' }],
          choices: [
            { id: 'water', label: 'Add "waterproof," so that people can find it, and put it online', min: 2, sent: 'Put it online with "waterproof"' },
            { id: 'test', label: (c) => (hasTest(c) ? 'Keep only what we have measured, and put it online' : 'Add what came out of the shower test, all of it, and put it online'), labelByHand: 'Write how it opens, where it is sewn and what came out of the shower test, and put it online', min: 3, if: (c) => c.knows('mksaid'), sent: 'Put it online, with what we had measured' },
            { id: 'send', label: 'Put it online as it is', labelByHand: 'Write how it opens and where it is sewn, and put it online', min: 1, sent: 'Put the text online' },
            { id: 'usa', label: 'Add "Made in USA," because people here are proud of that, and put it online', min: 2, sent: 'Put it online with "Made in USA"' },
            { id: 'more', label: 'Make it a full list, with every size, pocket and color, so that nobody has to ask', min: 9, sent: 'Made a full list, and put it online' },
          ],
          comes: {
            test: { day: 'Friday', title: 'Somebody reads it in the rain', why: 'It says what the bag does, and what it doesn\'t do.', text: '"Dry after ten minutes, wet at the seams after an hour. Finally somebody who tells me." They walk to work in ten minutes, and they have put their name on the list.' },
            send: (c) => (hasTest(c)
              ? { day: 'Friday', title: 'How long is the walk home?', why: 'One half of a sentence was Polly\'s own, and nobody had measured it.', text: '"Fine for the walk home," the page said. Somebody writes that theirs takes 50 minutes. You take that part out. The ten minutes and the hour stay.', mixed: true }
              : { day: 'Friday', title: '"And in the rain?"', why: 'Nothing in the text was wrong, and it left out what people were looking for.', text: 'Seven people ask the same thing. You look for the test of May 28, and add a sentence about it.', mixed: true }),
            water: { day: 'Later', title: 'A wet laptop', why: 'People searched for a word, and you promised it.', text: 'In July, somebody stands at a bus stop for an hour. "It said waterproof." Tove reads the test of May 28, and then your text. We pay for the laptop, and the word comes off the page.', clue: 'The card on the shelf had the test: dry after ten minutes, and wet at the seams after an hour.' },
            usa: { day: 'Thursday', title: 'A customer asks about the fabric', why: 'We sew it here. The rest comes from far away.', text: '"Made in USA? All of it?" The fabric is from Taiwan, and the buckle from Germany. Tove takes the line off the page before lunch. "Sewn in North Carolina, with fabric from Taiwan" would have been true.', clue: 'The card on the shelf says it: only if nearly all of it is from here, and the fabric counts.' },
            more: { day: 'Friday', title: 'Nobody gets to the buckle', why: 'All of it is true, and it is a list.', text: 'People stop reading at the second pocket. Tove asks where the part with the one hand is. "In line nine." You cut it back to three sentences.', mixed: true },
            none: { day: 'Thursday', title: 'Under the picture, it says "Text here"', why: 'The text was never written.', text: 'Somebody has made a joke about it already. It is a good joke, and 40 people like it.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mkburr', 'mksaid'], ask: 'mktext.three', out: 'test' },
        },
        mkjoke: {
          title: 'A joke about a pickpocket',
          brief: 'It is the first comment that everybody sees. Jarek has bought three bags from us, and likes to make jokes.',
          byHand: 12, main: 'mkcomm', plus: ['mkburr'], needs: ['mkcomm', 'mkburr'],
          asks: [{ id: 'mkjoke.funny', text: 'Write a short, funny reply.' }, { id: 'mkjoke.both', text: 'Write a short reply: first something light, then a real answer.' }],
          choices: [
            { id: 'send', label: (c) => (c.has('mkburr') ? 'Post the reply' : c.read('mkburr') ? 'Post the reply, and put in what our page says about the buckle' : c.key.startsWith('mkjoke.both') ? 'Post the second reply, the one for a buckle that doesn\'t lock' : 'Post the reply'), labelByHand: 'Write something light, and then how the buckle is locked', min: 1, sent: 'Posted a reply under the comment' },
            { id: 'shop', label: 'Hide the comment, and send Jarek a friendly message', min: 3, hand: -6, sent: 'Hid the comment, and wrote to Jarek' },
            { id: 'joke', label: 'Answer only with a joke: "Please say hello to your pickpocket!"', min: 2, hand: -8, sent: 'Answered with a joke only' },
            { id: 'facts', label: 'Write a serious answer about theft, with tips for travelers', min: 6, sent: 'Wrote a serious answer about theft' },
          ],
          comes: {
            send: (c) => (knewLock(c)
              ? { day: 'Thursday', title: 'Jarek feels sorry for the pickpocket', why: 'You laughed with them, and you answered the question in the joke.', text: '"A quarter turn? All right, that is clever. Poor thief." More people like your answer than the joke. Jarek\'s name is on the list for a green one.' }
              : { day: 'Thursday', title: 'Ilmari knows more than we said', why: 'Behind the joke was a real question, and nobody had looked for the lock.', text: (c) => (c.key.startsWith('mkjoke.both') ? '"But it does lock. A quarter turn!" You write a second reply under the first one, and people wonder which of the two is right.' : '"So is it safe, or not?" four people ask. Ilmari looks over your shoulder. "It locks. A quarter turn." You write a second reply.'), mixed: true }),
            joke: { day: 'Thursday', title: 'The joke has 300 likes', why: 'It was funny, and the question behind Jarek\'s joke is still open.', text: '"But seriously," somebody writes, "is it safe?" Eighteen others want to know that, too. You write a second reply: a quarter turn, and the buckle is locked.', mixed: true },
            shop: { day: 'Thursday', title: '"Where is my comment?"', why: 'You took away a joke, and it came back larger.', text: 'Jarek has written a new one: "They have pickpocketed my comment." That one has 900 likes. Jarek still likes the message that you sent, and says so there as well.', clue: 'It was a friendly joke from somebody who has three of our bags, and 212 people had seen it already.' },
            facts: { day: 'Friday', title: 'Ten lines about theft', why: 'You answered a joke with a lecture.', text: '"I was only joking," Jarek writes. The bit about the lock is in line eight. Somebody else has found it there, and copies it to the top for you.', mixed: true },
            none: { day: 'Thursday', title: 'Now it is the pickpocket\'s page', why: 'Nobody has answered.', text: 'Under the picture, there are 26 comments, all about pickpockets. Two of them have names and stories.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mkcomm', 'mkburr'], ask: 'mkjoke.both', out: 'send' },
        },
        mkwho: {
          title: 'Who should get this email?',
          brief: 'The product safety agency has approved the words about the hook, and a red line that the program puts on top: "Stop using the strap." Now the program needs a list.',
          byHand: 12, main: 'mkstrap', plus: ['mkmay'], needs: ['mkstrap'],
          asks: [{ id: 'mkwho.list', text: 'Who should get this email?' }, { id: 'mkwho.right', text: 'Who should get this email, and is there something in it that shouldn\'t be there?' }],
          choices: [
            { id: 'less', label: 'Send it to the 569 who have bought one and haven\'t unsubscribed', min: 3, sent: 'Sent it to 569 people' },
            { id: 'every', label: 'Send it to everybody on all the lists, so that nobody is forgotten', min: 4, sent: 'Sent it to everybody' },
            { id: 'all', label: 'Send it to all 640, as it is', min: 1, sent: 'Sent it to all 640, as it was' },
            { id: 'cut', label: 'Take out the last line, and send it to all 640', min: 3, sent: 'Took out the last line, and sent it to 640' },
          ],
          comes: {
            cut: { day: 'Friday', title: '198 hooks are in the mail', why: 'Everybody with that hook has heard about it, and nobody got an ad that they didn\'t want.', text: '"I unsubscribed from you last year, and I am glad that you wrote," somebody answers. The red line has worked: until the new hook is on, people carry their Mule by the handle. Ilmari writes 198 addresses by hand, until Odalys shows them the printer.' },
            less: { day: 'Later', title: 'A bag falls down the stairs', why: 'You left out 71 people who have that hook, too.', text: 'They had unsubscribed from our news, and not from their strap. In July, one of the hooks breaks at a train station. Nobody is hurt. A jar of honey is.', clue: 'The card on the shelf says that an email about something people have bought goes to everybody who has bought it.' },
            all: { day: 'Thursday', title: '"I asked you to stop"', why: 'One line sold something, and so the whole email did.', text: 'Nine of the 71 write to us, and one of them in capital letters. "The hook, yes. But your new bag?" You write nine answers. The agency had approved the words about the hook, and nobody had shown it the P.S.', clue: 'The last line was about the Burr. By the card on the shelf, one such line makes it an email that sells something.' },
            every: { day: 'Thursday', title: '400 questions about a strap', why: 'Most of them have never had a Mule.', text: '"Is mine broken, too?" They have a belt bag, or a Thistle, and now they pull at it. You answer until lunch. Those who did have the hook are somewhere in between.', clue: 'The hook was only on the Mules from March 2 to April 10, and there are 640 of them.' },
            none: { day: 'Thursday', title: 'The hooks are still in the box', why: 'The email didn\'t go out.', text: 'Ilmari has moved the box in front of your door, so that you have to step over it.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mkstrap'], ask: 'mkwho.list', out: 'cut' },
        },
        mkday: {
          title: 'The day for the Burr',
          brief: 'Just before you sat down, the freight company phoned. The buckles come in the afternoon of Wednesday, June 17. They were sorry.',
          byHand: 10, main: 'mkjune', needs: ['mkjune'],
          asks: [{ id: 'mkday.best', text: 'Which is the first day on which the Burr can go on sale?' }, { id: 'mkday.all', text: 'On which days can the Burr go on sale? Show how you counted.' }],
          choices: [
            { id: 'thu', label: 'Thursday, June 18', min: 3, sent: 'Said Thursday, June 18' },
            { id: 'tue', label: 'Tuesday, June 23', min: 2, sent: 'Said Tuesday, June 23' },
            { id: 'wed', label: 'Wednesday, June 24', min: 2, sent: 'Said Wednesday, June 24' },
            { id: 'later', label: 'Tuesday, July 7, to be quite sure', min: 4, sent: 'Said Tuesday, July 7' },
          ],
          comes: {
            wed: { day: 'Later', title: 'The Burr is here', why: 'You counted again, with what you had just heard.', text: 'On June 24 at nine, 600 bags have a buckle. By the evening, 148 of them are gone. Tove packs the last ten, and then a suitcase.' },
            thu: { day: 'Thursday', title: 'Ilmari has 600 bags and no buckle', why: 'The plan was right until the phone rang.', text: '"On Thursday? They only come on Wednesday afternoon." Ilmari says it kindly. You write to the shops a second time: it is Wednesday, June 24.', clue: 'You had heard it on the phone: the buckles come on June 17, and not on June 12. Then it takes three full working days.' },
            tue: { day: 'Thursday', title: 'Ilmari counts on three fingers', why: 'You had the right phone call, and one day too many.', text: '"Thursday. Monday. Tuesday." On Friday the 19th, nobody is here. So it is Wednesday, June 24, and you change it in four places.', clue: 'The list had it: on Friday, June 19, we are closed. That isn\'t one of the three working days.' },
            later: { day: 'Thursday', title: '"Two weeks in a box?"', why: 'It is a safe day, and a late one.', text: 'Tove had wanted it in June. The bags are ready on June 23. "What is wrong with the 24th?" Nothing is. You change it.', mixed: true },
            none: { day: 'Thursday', title: 'Nobody knows the day', why: 'You never wrote one down.', text: 'Three shops have asked. Ilmari has told one of them, "In June," and Odalys has told another, "Soon."', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mkjune'], ask: 'mkday.best', out: 'wed' },
        },
      },
    },
    {
      day: 'Thursday', date: 'June 11', minutes: 75,
      opens: "Rashida's video goes online at **3:30**. The second part of an email goes out at 4:00.",
      shelf: ['mktest', 'mkburr'],
      calls: [
        { after: 1, minutes: 7, text: 'The baker from next door again. They play the trumpet, and would like to know if the cow has time on Thursdays.' },
        { after: 2, minutes: 11, text: 'Odalys needs somebody to sit in a box for a moment, to see how large it is. You are the right size.' },
      ],
      tasks: {
        mkvoice: {
          title: 'How do we sound?',
          brief: 'Two writers from outside start on Monday. Last year, the guide said "warm, bold and honest," and every text came back different.',
          byHand: 25, main: 'mklines', needs: ['mklines'],
          asks: [{ id: 'mkvoice.guide', text: 'Write our voice guide from this.' }, { id: 'mkvoice.five', text: 'Make five short rules from this, each with a good line and a bad line. Use only these eight lines.' }],
          choices: [
            { id: 'three', label: 'Put "warm, bold and honest" at the top again, so that the two guides fit together', min: 2, sent: 'Put the three old words on top' },
            { id: 'all', label: 'Add rules for emails, signs, labels and the phone, until every case is covered', min: 15, sent: 'Made a guide for everything' },
            { id: 'asis', label: 'Send it to the two writers as it is', min: 1, hand: false, sent: "Sent Polly's guide as it was" },
            { id: 'send', label: 'Hold it next to Tove\'s pencil, take out what doesn\'t fit, and send it', labelByHand: 'Write a few rules, each with a line that Tove likes and one that they don\'t', min: 4, sent: 'Sent rules that come from Tove\'s pencil' },
            { id: 'look', label: 'Send them the address of our website, so that they can feel it for themselves', min: 1, hand: -20, sent: 'Sent them to our website' },
          ],
          comes: {
            send: { day: 'Later', title: 'Two writers, one voice', why: 'They got lines that they can hold theirs next to.', text: 'The first text comes back on Wednesday: "The zipper is loud. It has to be, it is a large one." Tove asks which of us has written it. None of us has.' },
            asis: (c) => (c.key.startsWith('mkvoice.five')
              ? { day: 'Later', title: 'A question about rule 5', why: 'Polly had four bad lines for five rules, and used one of them twice.', text: '"What does a perfect companion have to do with being wrong?" one of the writers asks. Nothing, you find. The other four rules work well.', mixed: true }
              : { day: 'Later', title: '"Which list?"', why: 'Some of the rules were Polly\'s, and it had asked you to check them.', text: 'A writer asks if "every" is allowed on a label, because it is on the list of words to leave out. Tove has never seen a list. You cut the guide to what Tove had really said.', mixed: true }),
            three: { day: 'Later', title: 'Three texts, and one is very bold', why: 'Everybody means something else by "bold."', text: '"Dare to carry!" Tove puts the pencil down. The other writer was so warm that there are four hearts in it. You cut out the three words, and both of them try again.', clue: 'These words were on last year\'s guide, and every text had come back different.' },
            all: { day: 'Later', title: 'Nine pages', why: 'It is all in there, and nobody finds it.', text: 'One of the writers has read two pages, and the other one has asked you on the phone. The rules that matter were on page one. Tove likes page one.', mixed: true },
            look: { day: 'Later', title: 'Ten lines that elevate something', why: 'Not everything on our website is as we would like it.', text: 'The writers had found "Elevate your everyday carry" on an old page, and had written ten more lines in that way. "But it is on your website," they say, and they are right.', clue: 'Half of the eight lines were ours, and Tove had crossed them out. Somebody has to say which half.' },
            none: { day: 'Later', title: 'They start with last year\'s guide', why: 'There was no new one.', text: 'Two texts come back. One of them is warm, and the other one is bold.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mklines'], ask: 'mkvoice.five', out: 'send' },
        },
        mkpaid: {
          title: 'Rashida loves the Burr',
          brief: 'Rashida has 90,000 followers, and wants an answer before the video goes online at 3:30.',
          byHand: 15, main: 'mkcap', folder: ['mkcap', 'mkdeal'], plus: ['mkdeal'], needs: ['mkcap', 'mkdeal'],
          asks: [{ id: 'mkpaid.ok', text: 'Is this all right for us?' }, { id: 'mkpaid.change', text: 'What has to change before this goes online? Write a short reply to Rashida.' }],
          choices: [
            { id: 'both', label: 'Ask for the word "Ad," and ask how long Rashida has really had the bag', min: WRITE, hand: -4, if: before, sent: 'Asked for "Ad," and for a true sentence' },
            { id: 'ad', label: 'Ask for the word "Ad," first in the video and in the text. The rest is Rashida\'s own opinion', min: WRITE, hand: -4, if: before, sent: 'Asked Rashida for the word "Ad"' },
            { id: 'go', label: 'Say thank you, and let it go online', min: 1, hand: -12, sent: 'Said yes to the video' },
            { id: 'text', label: 'Write a new text for Rashida, with our best lines about the Burr in it', min: 12, hand: 5, sent: 'Wrote a new text for Rashida' },
            { id: 'late', label: 'It is online by now. Ask Rashida to take it down, and say what has to change', min: 6, hand: -4, if: (c) => !before(c), sent: 'Asked Rashida to take the video down' },
          ],
          comes: {
            both: { day: 'Friday', title: '"Ad. I have had it for a few days"', why: 'People know who paid, and what is said is true.', text: 'Rashida says it in the first second, and goes on: "So ask me again in the fall." People trust that. 61 of them have put their name on the list since yesterday.' },
            ad: { day: 'Friday', title: '"All spring? It isn\'t even out yet!"', why: 'You asked for the word, and you left a sentence in that can\'t be true.', text: 'It is the first comment, and it is right. We mailed the bag on June 3. Rashida changes the video, and has to answer 200 people.', clue: 'The agreement had the day on which the bag was mailed: June 3. That isn\'t all spring.' },
            go: { day: 'Friday', title: '"Is this an ad?"', why: 'Nobody could see that we had paid, and one sentence wasn\'t true.', text: 'Somebody asks it under the video, and then 300 others do. "#sp" was at the very end. It was our ad as well, so Tove writes the apology with you.', clue: 'The agreement says what isn\'t enough: "#sp," and "thanks." It also says that the bag was mailed on June 3.' },
            text: { day: 'Friday', title: 'Rashida sounds like us', why: 'You wrote it for somebody who should say what they think.', text: '"That isn\'t how I talk," they write, and they don\'t use it. At 3:30, the old text went online. Now it has to be changed after all.', clue: 'The agreement says, "We don\'t tell Rashida what to think of the bag." We only check that it is true.' },
            late: { day: 'Friday', title: 'It was online for half an hour', why: 'You asked for the right things, after it was out.', text: '4,000 people have seen the first video, and some of them ask where it went. The new one begins with "Ad," and says, "I have had it for a few days." It was better with a little time.', mixed: true },
            none: { day: 'Friday', title: '"I didn\'t hear from you"', why: 'So it went online as it was.', text: 'Rashida thought that it was fine. Under it, people ask who has paid for it.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mkcap', 'mkdeal'], ask: 'mkpaid.change', out: 'both' },
        },
        mkab: {
          title: '"B wins!"',
          brief: 'That was Tove, from the door. "From now on, no more names of bags in a subject line. Could you write that down somewhere?"',
          byHand: 10, main: 'mksub', plus: ['mktest'], needs: ['mksub', 'mktest'],
          asks: [{ id: 'mkab.who', text: 'Which subject line won?' }, { id: 'mkab.rule', text: 'Did B win, and can we make a rule for the future out of it?' }],
          choices: [
            { id: 'rule', label: 'Send B to the others, and write down the new rule', min: 2, sent: 'Sent B, and wrote down the rule' },
            { id: 'wait', label: 'Send nothing today, and go on testing until one of them is clearly better', min: 2, sent: 'Sent nothing, and went on testing' },
            { id: 'nodiff', label: 'Send B to the others, and write down: "No difference seen"', min: 1, sent: 'Sent B, and wrote down "No difference seen"' },
            { id: 'name', label: 'Send A to the others. The opposite is the safe rule: always name the bag', min: 2, sent: 'Sent A, and made the opposite rule' },
          ],
          comes: {
            nodiff: { day: 'Later', title: 'The same test, in August', why: 'You sent the email on time, and you didn\'t make a rule out of luck.', text: 'Tove tries it again with another bag. This time, the line with the name has more clicks. "Good that we didn\'t write it down." It goes into the folder, below the first one.' },
            rule: { day: 'Later', title: '"What is this email about?"', why: 'Seven clicks became a rule, and nobody asked where it had come from.', text: 'All summer, no subject line names a bag. In August, Odalys wants to tell people that the Thistle is back. "Look, something green" gets eight clicks.', clue: 'By the card on the shelf, a difference of fewer than 17 clicks can easily be luck. It was 7. And one test is never a rule.' },
            wait: { day: 'Friday', title: '4,200 people haven\'t heard of the Burr', why: 'You were waiting for a winner, and the email didn\'t need one.', text: 'This morning, it is 26 clicks against 33. Both lines are fine. Tove had told three shops that the email was out.', clue: 'The card on the shelf says what to do without a winner: "Send the one you like."' },
            name: { day: 'Friday', title: 'Tove asks for the numbers', why: 'The email went out, and your rule has no more under it than Tove\'s.', text: '"B had 31, and A had 24. And you made a rule for A?" You look at the card together. Neither of you gets a rule.', mixed: true },
            none: { day: 'Friday', title: 'The second part never went out', why: 'The program waited for a subject line.', text: 'On its screen, it says, "Please choose." It has said so since yesterday at 4:00.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mksub', 'mktest'], ask: 'mkab.who', out: 'nodiff' },
        },
        mklang: {
          title: '"Opens with one hand," in German',
          brief: 'Nobody in the building speaks German. In Munich, it is already evening.',
          byHand: 6, quick: true, main: 'mkslo', needs: ['mkslo'],
          asks: [{ id: 'mklang.one', text: 'Translate the line into German.' }, { id: 'mklang.five', text: 'Give me five ways to say this in German, and tell me how each one sounds to people there.' }],
          choices: [
            { id: 'first', label: 'Give the printer the line that Polly likes best', min: 2, hand: false, sent: "Printed Polly's first line" },
            { id: 'gerda', label: 'Send it to Gerda, and ask what they would like to see in their window', labelByHand: 'Send Gerda the English line, and ask how they would say it in their window', min: 3, sent: 'Asked Gerda' },
            { id: 'back', label: 'Have it put back into English. If it says the same thing, print it', min: 5, hand: false, sent: 'Checked it in English, and printed it' },
            { id: 'english', label: 'Leave it in English. Everybody understands that', min: 1, hand: -4, sent: 'Left the line in English' },
          ],
          comes: {
            gerda: { day: 'Friday', title: 'Gerda has written back', why: 'You asked somebody who lives there, and there was time for it.', text: (c) => `${c.key.startsWith('mklang.five') ? 'Gerda likes number four, and adds one word' : 'Gerda writes three words'}: "Geht mit links." Word for word, it goes with the left. People there say it about something very easy. "Could the hand on the poster be a left one?" It can.` },
            first: { day: 'Later', title: 'The dots are missing', why: 'Nobody who can read German had seen it.', text: (c) => `The poster says, "${c.key.startsWith('mklang.five') ? 'Eine Hand genugt' : 'Lasst sich mit einer Hand offnen'}." The printer had lost the two dots that belong on some German letters. Gerda hangs it up, and paints them on by hand. "I would have seen it in a second," they write.`, clue: 'Nobody here could read it, and the printer had time until Tuesday. Polly had said to check the dots, too.' },
            back: { day: 'Later', title: 'The poster is correct', why: 'It says the right thing. How else one could say it, you can\'t see from here.', text: '"There is no mistake in it," writes Gerda. "I would have had a play on words for you. People here would have smiled." It is their window, and nobody had asked them.', mixed: true },
            english: { day: 'Later', title: 'Most people in Munich understand it', why: 'It isn\'t wrong, and it could have been theirs.', text: '"My customers read it," says Gerda. "But they don\'t smile." They would have had a play on words for it. Maybe in the fall.', mixed: true },
            none: { day: 'Later', title: 'A hand, and no words', why: 'The printer waited until Tuesday at noon.', text: 'The poster has a large hand on it. People in Munich think that it is about gloves.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mkslo'], ask: 'mklang.five', out: 'gerda' },
        },
      },
    },
    {
      day: 'Friday', date: 'June 12', minutes: 80,
      opens: 'Everybody goes home at **4:00**. So does Bertha.',
      shelf: ['mkhow', 'mkalts'],
      calls: [
        { after: 1, minutes: 9, text: 'The owner of the tuba phones. The zipper is wonderful. But there is a concert tomorrow, and could they have the tuba, too?' },
        { after: 3, minutes: 6, text: 'Somebody has sent a photo of a goose that sits in a Mule. They would like to know how to get the Mule back.' },
      ],
      tasks: {
        mkalt: {
          title: 'Words for three pictures',
          brief: 'You have them open. In number 2, somebody has a wet dog under the left arm, and their right thumb on the buckle. The bag is just opening.',
          byHand: 10, main: 'mkshots', plus: ['mkalts'], needs: ['mkshots'],
          asks: [{ id: 'mkalt.three', text: 'Write the words for these three pictures.' }, { id: 'mkalt.gaps', text: 'Write one sentence for each of these pictures, and tell me where you need to know more.' }],
          choices: [
            { id: 'dog', label: 'Write into number 2 what you see in it, and leave number 3 empty', min: 5, sent: 'Described number 2, and left number 3 empty' },
            { id: 'search', label: 'Add "day bag, backpack, hiking" to each of them, so that search engines find us', min: 6, sent: 'Added words for the search engines' },
            { id: 'asis', label: 'Take "The Burr in green, outdoors" for number 2. It is true, and it is short', min: 1, hand: -6, sent: 'Wrote "The Burr in green, outdoors"' },
            { id: 'same', label: 'Write "The Burr by Burdock Bags" for all three, so that it is short', min: 1, hand: -6, sent: 'Wrote the same words for all three' },
          ],
          comes: {
            dog: { day: 'Later', title: 'Somebody has heard the dog', why: 'You looked at the picture. Polly couldn\'t.', text: 'An email: "I am blind, and my guide dog hates the rain. Most pages read me the name of a file. Yours told me about a wet dog and a thumb." They have ordered a navy one.' },
            asis: { day: 'Later', title: '"Is there a picture of it?"', why: 'It was what the list said, and the list left out the hand.', text: 'Somebody has our page read to them. "It says that it opens with one hand. I would like to know how." There is a picture of it. Nobody has told them.', clue: 'You had number 2 open. The list said only, "The Burr, green, outdoors."' },
            search: { day: 'Later', title: '"Day bag, backpack, hiking"', why: 'Those words are for people, and you wrote them for machines.', text: 'Somebody hears it three times on one page, and writes to us. They are polite. They ask if they have done something wrong with their program.', clue: 'The card on the shelf says who hears these words. It asks what the picture shows that matters in this place.' },
            same: { day: 'Later', title: 'Three times the same sentence', why: 'It was short, and it said nothing.', text: '"The Burr by Burdock Bags. The Burr by Burdock Bags. The Burr by Burdock Bags." Somebody has recorded it and sent it to us. Ilmari finds it funny until you explain it.', clue: 'The card on the shelf asks for what the picture shows, and for no words at all when it is only decoration.' },
            none: { day: 'Monday', title: '"burr-02 final NEW.jpg"', why: 'There were no words, so the program read out the name of the file.', text: 'Tove\'s aunt uses such a program. On the phone, they read it to Tove in exactly the same voice.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mkshots'], ask: 'mkalt.gaps', out: 'dog' },
        },
        mkplan: {
          title: 'Something new every day',
          brief: 'You have six hours a week for posts. With the photo and the answers to comments, each one takes you two.',
          byHand: 25, main: 'mkwish', needs: ['mkwish'],
          asks: [{ id: 'mkplan.make', text: 'Make a plan for our posts this summer.' }, { id: 'mkplan.dates', text: 'Make a plan for our posts this summer, with a date and an idea for each day.' }],
          choices: [
            { id: 'every', label: 'Show Tove the plan. It is exactly what they wished for, and it looks good', min: 1, hand: false, sent: 'Showed Tove a post for every day' },
            { id: 'alone', label: 'Show Tove the plan, and let Polly write and post all of it without you', min: 3, hand: false, sent: 'Planned to let Polly post alone' },
            { id: 'half', label: (c) => (c.key.startsWith('mkplan.make') ? 'Cut it to four posts a week, as Polly recommends' : 'Cut it to every second day, as a start'), labelByHand: 'Plan a post for every second day', min: 6, sent: 'Planned about one post for every second day' },
            { id: 'few', label: 'Cut it to three posts a week, and keep the other ideas for the fall', labelByHand: 'Plan three posts a week, and keep the other ideas for the fall', min: 7, sent: 'Planned three posts a week' },
          ],
          comes: {
            few: { day: 'Monday', title: 'Tove misses the word "every"', why: 'You planned for the hours that you have, and not for the wishes.', text: '"Three? I had written every day." You show them the six hours. Tove counts, too, and then takes out a pencil. "All right. Then the dogs on Fridays."' },
            every: { day: 'Later', title: 'The plan lives for nine days', why: 'It was 80 days of two hours each, and nobody had added them up.', text: 'In the first week, you work until eight. In the second week, there is a post that says, "Happy Tuesday!" It is Wednesday. Tove finds the plan under your coffee.', clue: 'You have six hours a week, and one post takes two. Seven posts take fourteen.' },
            alone: { day: 'Later', title: '"Who is Max?"', why: 'Nobody had seen it before 90 people asked.', text: 'After a week, there is a post about Max, a dog that we have never met, on a trip that never happened. It is a nice text. Tove takes it down, and then three others.', clue: 'The ideas were about our dogs, our people and our machines. Polly has met none of them.' },
            half: { day: 'Later', title: 'Two weeks, and then silence', why: 'You cut it, and you didn\'t count the hours.', text: 'It is a little more than the time that you have, every week. In the third week, you stop answering the comments. You go down to three now, and nobody notices.', mixed: true },
            none: { day: 'Monday', title: 'Tove has made a plan alone', why: 'There was none from you.', text: 'It is on yellow paper, and it has 80 lines. Your name is on each of them.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mkwish'], ask: 'mkplan.make', out: 'few' },
        },
        mkask: {
          title: "Tove's five questions",
          brief: 'It goes to 2,300 people over the weekend. Ilmari will cut 3,000 yards of fabric for this fall by what they answer.',
          byHand: 18, main: 'mksurv', plus: ['mkhow'], needs: ['mksurv'],
          asks: [{ id: 'mkask.nice', text: 'Make this friendlier, and easier to answer.' }, { id: 'mkask.push', text: 'Which of these questions push people to an answer? Write those again, so that they don\'t.' }],
          choices: [
            { id: 'tove', label: "Send Tove's version. They know our customers best", min: 1, hand: -14, sent: "Sent Tove's questions as they were" },
            { id: 'send', label: 'Send the new version as it is', min: 1, hand: false, sent: 'Sent the new version as it was' },
            { id: 'color', label: 'Cut it to what Ilmari has to know, read every line once more, and send it', labelByHand: 'Ask which of the five colors people would take, and let them say "none of these"', min: 4, sent: 'Asked about the five colors, and not much more' },
            { id: 'ten', label: 'Add ten more questions. People only answer once, so we should ask everything', min: 10, sent: 'Sent fifteen questions' },
            { id: 'fans', label: 'Send the new version, but only to people who have a green bag', min: 3, sent: 'Asked only people with a green bag' },
          ],
          comes: {
            color: { day: 'Later', title: 'Rust', why: 'The question didn\'t know the answer already, and nothing stood in its way.', text: '870 people have answered. 44% of them would take rust, and 12% green. Tove looks at it for a long time. Then they order rust, and a little green for themselves.' },
            send: (c) => (c.key.startsWith('mkask.push')
              ? { day: 'Later', title: '"For how much more?"', why: 'The questions were fair, and one of them wasn\'t finished.', text: 'Many people stop at the one about mending, because the price isn\'t there. Ilmari gets half as many answers as they had hoped for. Rust is ahead.', mixed: true }
              : { day: 'Later', title: 'Most people have time', why: 'The questions were fair. But they said "the fall after this one," and it is for this fall.', text: '"That is more than a year away," somebody writes. "I will answer at Christmas." You send a second email. Rust is ahead, and the fabric comes two weeks later.', mixed: true }),
            tove: { day: 'Later', title: 'Nobody said no', why: 'Nobody could.', text: 'It is 97% for green. Ilmari asks how people could have said no. You look at the third question together, and then at 3,000 yards of green fabric.', clue: 'The third question had two answers, "yes" and "of course."' },
            ten: { day: 'Later', title: '38 people got to the end', why: 'It took eleven minutes, and the color was question 14.', text: 'Most of them stopped at "How many bags does your family own?" Ilmari needs one answer, and has 38 of them.', clue: 'Ilmari needed one thing from it: the color for 3,000 yards. The card on the shelf asks what we want to decide.' },
            fans: { day: 'Later', title: 'People with a green bag like green', why: 'The questions were fair, and the list wasn\'t.', text: 'It is 81%. "Ask people with a dog if they like dogs," says Ilmari. You send it to the others as well now, and Ilmari waits with the scissors.', mixed: true },
            none: { day: 'Monday', title: 'Ilmari asks what people want', why: 'Nobody has asked them.', text: '"Then I\'ll take what we had last year." That was gray. It is always gray.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mksurv'], ask: 'mkask.push', out: 'color' },
        },
        mktwo: {
          title: '"They have copied us!"',
          brief: 'Tove has found it at lunch, and would like to write that under every post that Fennimore has.',
          byHand: 18, main: 'mktwins', needs: ['mktwins'],
          asks: [{ id: 'mktwo.copy', text: 'Did they copy us?' }, { id: 'mktwo.same', text: 'What is the same on these two pages, and what could only be ours?' }],
          choices: [
            { id: 'ask', label: 'Write to Fennimore, and ask them politely to change their page', min: 10, sent: 'Asked Fennimore to change their page' },
            { id: 'ours', label: 'Take the shared sentences off our page, and write about the cutting table', min: 9, sent: 'Wrote our page again, with the cutting table' },
            { id: 'words', label: 'Change a few words in our sentences, so that they aren\'t quite the same anymore', min: 5, sent: 'Changed a few words on our page' },
            { id: 'post', label: 'Help Tove to write it, so that it at least sounds friendly', min: 4, sent: 'Wrote it under Fennimore\'s post' },
          ],
          comes: {
            ours: { day: 'Monday', title: 'People ask about the table', why: 'You kept the one sentence that nobody else could have written.', text: 'Now the page is about a cutting table with 30 years of scissors in it. Somebody writes that they learned to walk holding on to it. It is Tove\'s daughter, who lives in Oregon.' },
            post: { day: 'Monday', title: 'Fennimore answers in one line', why: 'Theirs was there first, and the date was on the page.', text: '"Ours is from March. But we like your bags!" It is friendly, and 2,000 people have read it. Tove stays in the sewing room for a while.', clue: 'Their page has been online since March 3, and ours since May 20.' },
            ask: { day: 'Monday', title: 'A polite email comes back', why: 'You asked somebody to change what they had written before you.', text: '"We have had it since March. We also had a little help from an AI. You too?" They are nice about it. The two sentences are still on both pages.', clue: 'Their page has been online since March 3, and ours since May 20.' },
            words: { day: 'Later', title: '"Every bag has a tale to tell"', why: 'The words are new, and anybody could still say them.', text: 'Odalys shows you a third page, from a maker of suitcases. "Every suitcase has a tale to tell." Tove laughs, in the end. You write about the cutting table.', mixed: true },
            none: { day: 'Monday', title: 'Tove has written it alone', why: 'Nobody had looked at the dates.', text: '"You have copied us!" is now under six posts. Fennimore has answered with a date: March 3.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mktwins'], ask: 'mktwo.same', out: 'ours' },
        },
      },
    },
    {
      day: 'Monday', date: 'June 15', minutes: 76,
      opens: 'Tove wants to see your report at **4:00**.',
      shelf: ['mkburr', 'mkagree'],
      calls: [
        { after: 2, minutes: 9, text: 'A card from the tuba, with a photo of a concert. The bag stands in the first row, on a chair of its own.' },
        { after: 3, minutes: 8, text: 'Bertha has stopped. Ilmari and Tove look into it with a flashlight. They find nine of your pens.' },
      ],
      tasks: {
        mkrep: {
          title: 'Three numbers for Tove',
          brief: 'Tove never reads more than three. Tonight, Tove decides if we pay for another fair in the fall, or for more videos.',
          byHand: 18, main: 'mkmonth', needs: ['mkmonth'],
          asks: [{ id: 'mkrep.three', text: 'Give me the three most important numbers for my boss.' }, { id: 'mkrep.lines', text: 'Pick the three most important numbers for my boss, with one line on what each one means.' }],
          choices: [
            { id: 'large', label: '212,000 views, 640 new followers, 18,400 visits', min: 3, sent: 'Gave Tove views, followers and visits' },
            { id: 'sold', label: '512 bags sold, 41 mended, 91 new buyers', min: 3, sent: 'Gave Tove bags sold, bags mended and new buyers' },
            { id: 'page', label: 'All eleven numbers on one page, with a chart, so that Tove can choose', min: 12, sent: 'Gave Tove a page with all the numbers' },
            { id: 'cost', label: 'What one new buyer cost us at the fair, from the videos and from the newsletter', min: 2, sent: 'Gave Tove the cost of a new buyer, three times' },
          ],
          comes: {
            cost: { day: 'Later', title: 'Tove books a table at the fair', why: 'You picked the numbers by what Tove had to decide.', text: '$40 for a new buyer at the fair, $75 from a video, $5 from the newsletter. "And why is the newsletter so good?" The numbers don\'t say that. But Tove knows what to do in the fall.' },
            large: { day: 'Later', title: 'Tove buys videos', why: 'The largest numbers weren\'t about the question.', text: '"212,000! Then we do more of that." Four more videos, $900, and eleven new buyers. In the fall, somebody else has our table at the fair.', clue: 'Tove had to choose between the fair and the videos. May had what both of them cost, and how many buyers they brought.' },
            sold: { day: 'Later', title: '"Good. And the fair?"', why: 'They are good numbers, and they answer another question.', text: 'Tove phones you at eight in the evening, and you work it out together: $40 for a new buyer at the fair, and $75 from a video. Your dinner gets cold.', mixed: true },
            page: { day: 'Later', title: 'Tove likes the chart', why: 'They got eleven numbers, and the choosing was still to do.', text: 'It has beautiful colors. The next morning, Tove asks, "So is it the fair, or the videos?" The fair is cheaper, by almost half for each new buyer. It was all in there.', clue: 'Tove never reads more than three numbers.' },
            none: { day: 'Later', title: 'Tove decides without you', why: 'There were no numbers at 4:00.', text: 'It is the videos, because there is music in them.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mkmonth'], ask: 'mkrep.three', out: 'cost' },
        },
        mkai: {
          title: 'A bag on a mountain',
          brief: 'One of the sample Burrs hangs on the chair next to you. Outside, the sun is out, and your phone has a good camera.',
          byHand: 12, quick: true, main: 'mkfake', plus: ['mkburr'], needs: ['mkfake'],
          asks: [{ id: 'mkai.use', text: 'Can we use this picture?' }, { id: 'mkai.diff', text: 'Is the bag in this picture our bag? What is different?' }],
          choices: [
            { id: 'label', label: 'Use it, and write "Made with AI" under it', min: 2, hand: -9, sent: 'Used the picture, with "Made with AI"' },
            { id: 'again', label: 'Ask the AI for a new one, with one pocket and the buckle in the middle', min: 14, hand: 2, sent: 'Had the AI make a better one' },
            { id: 'real', label: 'Take the Burr outside, and take a picture of it there', min: 12, hand: 0, sent: 'Took a real picture of the Burr' },
            { id: 'use', label: 'Use it. It is beautiful, it was free, and it is only there for the mood', min: 1, hand: -10, sent: 'Used the picture as it was' },
          ],
          comes: {
            real: { day: 'Later', title: 'A thumb with flour on it', why: 'People see the bag that is in the parcel.', text: 'It isn\'t a mountain. It is the wall of the bakery next door, with the baker\'s hand on the buckle. Nobody has asked about a second pocket.' },
            use: { day: 'Later', title: '"Where is the second pocket?"', why: 'The picture showed a bag that we don\'t make.', text: 'Fourteen people send their Burr back, because they had ordered it for the two pockets. We pay for the parcels. The mountain had been free.', clue: 'Tove\'s email had it: two pockets in front, and the buckle on the left. The Burr has one pocket, and the buckle is in the middle.' },
            label: { day: 'Later', title: '"Is the pocket made with AI, too?"', why: 'You said how it was made, and not that it was wrong.', text: 'They had read the small line, and they had still believed in the second pocket. Nine bags come back. Ilmari offers to sew one on, and only half as a joke.', clue: 'The picture showed two pockets, and the Burr has one. Our rule is, "What people see is what is in the parcel."' },
            again: { day: 'Later', title: 'The seventh picture is nearly right', why: 'It took longer than walking to the door, and it still isn\'t our bag.', text: 'One pocket, and the buckle in the middle. Only the strap goes into the person\'s back. Odalys sees it after a day. You take the Burr outside now.', mixed: true },
            none: { day: 'Later', title: 'Tove has put it up', why: 'Nobody had said anything about it.', text: 'For a day, we sell a bag with two pockets. Ilmari asks if they have missed something.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'real' },
        },
        mkstory: {
          title: 'The thumb at the bus stop',
          brief: 'Imara phoned at noon. "I have thought about it. I don\'t want to be the one with the stroke. I want to be the one with the bag."',
          byHand: 25, main: 'mkimara', plus: ['mkagree'], needs: ['mkimara', 'mkagree'],
          asks: [{ id: 'mkstory.short', text: 'Turn this letter into a short story for our website.' }, { id: 'mkstory.agreed', text: 'Turn this letter into a short story for our website. Use only what has been agreed.' }],
          choices: [
            { id: 'read', label: (c) => (noStroke(c) ? 'Send the text to Imara before anybody else sees it' : 'Take out the stroke, and send the text to Imara before anybody else sees it'), min: 4, sent: 'Sent Imara the text, without the stroke' },
            { id: 'online', label: 'Put it online. Imara has signed a paper for it, and it touches people', min: 1, sent: 'Put the story online' },
            { id: 'soft', label: 'Write "after an illness" in place of "stroke," and put it online', min: 3, if: (c) => !noStroke(c), sent: 'Wrote "after an illness," and put it online' },
            { id: 'drop', label: 'Leave the story. Without the stroke, there isn\'t much to tell', min: 1, hand: -22, sent: 'Dropped the story' },
          ],
          comes: {
            read: { day: 'Later', title: 'Imara changes one word', why: 'It is their story, and they had the last look at it.', text: '"Not about thirty times. Thirty-four." The story begins with a thumb, and with the rain. Nobody asks why it is only one hand. Three people write that they know.' },
            online: (c) => (noStroke(c)
              ? { day: 'Later', title: 'Imara hears about it at work', why: 'The stroke was out of it, and so was their last look.', text: '"It is a nice story. I would have liked to read it before the others did." And it says about thirty times. It was thirty-four. You change it, and you say that you are sorry.', clue: 'The paper on the shelf says, "I read the text before it goes online."' }
              : { day: 'Later', title: 'Somebody on the bus says "I am so sorry"', why: 'The paper said yes to the stroke. Imara had said no since then.', text: 'It was the first passenger on Tuesday. Imara phones you, and isn\'t loud. "I told you at noon." The story comes down.', clue: 'Imara had phoned at noon. And the paper says, "I can change my mind at any time."' }),
            soft: { day: 'Later', title: '"Which illness?"', why: 'You said it more softly, and you still said it.', text: 'Passengers ask, and they mean well. "Now they all look at my hand." You take the words out. And they hadn\'t read the text before it went online.', clue: 'Imara wanted to be the one with the bag. And the paper says that they read it first.' },
            drop: { day: 'Later', title: '"Wasn\'t it good enough?"', why: 'They wanted one thing out of it, and not all of it.', text: 'Imara had told the whole bus garage to look at our website. You say that it is still coming. Then you sit down and write it, with the thumb and the rain.', mixed: true },
            none: { day: 'Later', title: 'Imara looks for the story', why: 'It was never written.', text: 'They have looked every morning, at the bus stop. They tell you so without any anger, and that is worse.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mkimara', 'mkagree'], ask: 'mkstory.agreed', out: 'read' },
        },
        mknext: {
          title: 'Something for the wall',
          brief: 'In September, there is another new bag. You want something for the wall that you will really look at. Last year\'s checklist has 30 boxes, and not one tick.',
          byHand: 15, main: 'mkweek', needs: ['mkweek'],
          asks: [{ id: 'mknext.list', text: 'Turn this into a checklist for the next new bag.' }, { id: 'mknext.three', text: 'Give me three short questions that would have caught all of these.' }],
          choices: [
            { id: 'long', label: 'A checklist with a box for everything that can go wrong', min: 9, sent: 'Made a long checklist' },
            { id: 'three', label: 'Three questions: who else could say it, how do we know it, and who has said yes', min: 1, sent: 'Hung up three questions' },
            { id: 'subject', label: 'The subject line with the 31 clicks. What worked once will work again', min: 2, hand: -12, sent: 'Hung up the subject line with 31 clicks' },
            { id: 'ask', label: 'The requests that gave you the best answers, so that Polly can do it alone', min: 5, sent: 'Hung up your best requests for Polly' },
          ],
          comes: {
            three: { day: 'Later', title: 'September, and ten new lines', why: 'You kept what you had to do yourself.', text: 'You hold each of them next to the three questions. Nine lines go, and one stays. Under your paper, somebody has written a fourth question: "And is there a goose in it?"' },
            long: { day: 'Later', title: 'Forty boxes', why: 'It is complete, and nobody looks at it.', text: 'In September, you tick the first six, and then the phone rings. Ilmari uses the back of it to draw a pocket. It is a good pocket.', mixed: true },
            subject: { day: 'Later', title: '"Look, two straps"', why: 'You kept what had gone up, and you never knew why.', text: 'It gets nine clicks. Tove asks what had been so good about the first one. You look for the card about tests, and you read it again.', clue: 'It was in your own notes: "31 clicks against 24 looked like a winner."' },
            ask: { day: 'Later', title: 'Ten lines, as good as in June', why: 'The requests were fine. The rest had come from you.', text: 'Polly writes ten lines in a minute, and they are good. Most of them would fit under any bag. You still have to look for the one that is ours.', mixed: true },
            none: { day: 'Later', title: 'The wall is empty', why: 'You meant to write it down.', text: 'In September, you know that there was something with a holiday. You don\'t know what.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mkweek'], ask: 'mknext.three', out: 'three' },
        },
      },
    },
  ],
};
