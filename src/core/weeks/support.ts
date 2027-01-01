/** The support rep's Wednesday to Monday: an answer that is right for one person goes out a hundred times, and somebody has to stay responsible for it. */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { SUPPORT_FILES } from './support-files';

/** Friday begins at 2:45, and the website team leaves at 3:30. */
const WEBSITE = 45;
const FIX = 3;
const BY_HAND = 35;
const open = (c: Ctx): boolean => c.now + (c.hand ? BY_HAND : 0) + FIX <= WEBSITE;
/** Nina has seen the 55 hours, so Marisol stays longer from Monday on. */
const longer = (c: Ctx): boolean => c.out('sutime') === 'show';

/** What comes of a saved reply with the two packs that were only for Odile. */
const TWO_PACKS: Result = { day: 'Friday', title: 'The warehouse has run out of filters', why: "Odile's second pack went to everybody.", text: '"Two packs, 38 times? Who decided that?" Nobody did. It was in the saved reply.', clue: "Odile got two because the first pack was lost in the mail. Nobody else had lost one." };

/** A note that says what is first, and says it right. */
const QUIET: Result = { day: 'Monday', title: 'A quiet night', why: 'They knew what came first, and nothing in your note was wrong.', text: "Ruta's parcel went to Cedar Court. Jurek had the tracking number at 8:00, by email. And Owen was glad that somebody called about the kettle." };

export const SUPPORT_WEEK: Week = {
  first: {
    date: 'October 13',
    opens: 'Nina leaves at **4:00**.',
    needs: { person: ['chat', 'order'], late: ['truck', 'courier'], queue: ['nine', 'rules'] },
    quick: ['person'],
    best: [
      ['person', { files: ['chat', 'order'], ask: 'person.true', out: 'send' }],
      ['queue', { files: ['nine', 'rules'], ask: 'queue.first', out: 'amira' }],
      ['span', { files: ['lucia', 'rules', 'team'], ask: 'span.both', out: 'marisol' }],
      ['mail', { files: ['craig', 'rules'], ask: 'mail.reply', out: 'nina' }],
      ['late', { files: ['truck', 'courier'], ask: 'late.short', out: 'filter' }],
    ],
  },
  files: SUPPORT_FILES,
  days: [
    {
      day: 'Wednesday', date: 'October 14', minutes: 70,
      opens: 'Nina wants **saved replies**: one answer that goes out again and again.',
      shelf: ['rules', 'team'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. Somebody would like to know how long a toaster lives. Theirs is from 1979, and it is fine.' },
        { after: 3, minutes: 6, text: 'The page that counts your closed tickets is back. It says that you have closed minus four.' },
      ],
      tasks: {
        sutemp: {
          title: 'One good answer, for everybody',
          brief: 'Nina likes what you wrote to Odile, and the night team should use it, too. Odile got two packs only because the first one was lost in the mail.',
          byHand: 10, main: 'suodile', needs: ['suodile'],
          asks: [{ id: 'sutemp.make', text: 'Turn this into a saved reply for everybody.' }, { id: 'sutemp.mark', text: 'Turn this into a saved reply for everybody. Put what changes into brackets, and tell me what to check each time.' }],
          choices: [
            { id: 'save', label: 'Save it with the brackets, for every part that can be missing', labelByHand: 'Save your answer to Odile, only without the name', min: 1, sent: 'Saved the reply as it was' },
            { id: 'two', label: 'Write "two packs" into it, as in your answer to Odile, and save it for the filters', min: 2, hand: false, sent: 'Saved the reply with two packs' },
            { id: 'one', label: 'Write "one pack" into it, and save it for the filters', min: 2, sent: 'Saved the reply with one pack' },
            { id: 'parts', label: 'Write seven saved replies, one for each part that can be missing', min: 12, hand: 12, sent: 'Saved seven replies for missing parts' },
          ],
          comes: {
            one: { day: 'Friday', title: 'Thirty-eight people get one pack each', why: 'You took out what was true only for Odile.', text: 'The reply has gone out 38 times in two days, and nobody had to think about it. The warehouse has noticed nothing, and that is how it should be.' },
            save: (c) => (c.hand ? TWO_PACKS : c.key.startsWith('sutemp.mark')
              ? { day: 'Friday', title: 'Everybody has copied the example', why: 'The number in the reply was the one that was only for Odile.', text: 'In the brackets, it said, "two packs." So that is what people typed, 38 times. The warehouse has run out of filters.', clue: 'Odile got two because the first pack was lost. Polly had put "two packs" into the brackets as an example.' }
              : { day: 'Friday', title: 'One pack, two packs, five packs', why: 'The reply had a blank, and only you knew what goes into it.', text: 'You send one pack, the night team sends two, and somebody has sent five. "Who decides that?" asks the warehouse.', clue: 'The saved reply only said, "[what you sent]." Polly couldn\'t know what that is, and nobody else could, either.' }),
            two: TWO_PACKS,
            parts: { day: 'Friday', title: 'Six saved replies that nobody has used', why: 'You wrote six answers before anybody had asked.', text: 'The filters were missing 38 times, and the lid never. The reply about the filters says "one pack," and it works. The other six took you ten minutes.', mixed: true },
            none: { day: 'Friday', title: 'The same answer, written 38 times', why: 'There was no saved reply.', text: 'The night team wrote it again and again, each time a little differently. One of them promised a new coffee maker.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['suodile'], ask: 'sutemp.make', out: 'one' },
        },
        sutags: {
          title: 'What did people write about last night?',
          brief: 'The night team gives each message one tag. With your report, Nina decides which saved replies come next.',
          byHand: 15, main: 'sutally', needs: ['sutally'],
          asks: [{ id: 'sutags.big', text: 'What do most people write about?' }, { id: 'sutags.report', text: 'Write a short report for Nina, with the share of each group.' }],
          choices: [
            { id: 'send', label: 'Send it to Nina now, with the 6 that have no tag in a line of their own', labelByHand: 'Send Nina the five groups, and a line that says, "No tag: 6"', min: 1, sent: 'Sent it with 6 messages that nobody had read' },
            { id: 'look', label: 'Read the 6 messages without a tag, and add what they are about', min: 9, sent: 'Read the 6 without a tag first' },
            { id: 'five', label: 'Make a clear chart of the five groups for Nina', min: 10, hand: 7, sent: 'Sent Nina a chart of the five groups' },
            { id: 'again', label: 'Ask the night team to count again, and send it tomorrow', min: 2, hand: -10, sent: 'Asked the night team to count again' },
          ],
          comes: {
            look: { day: 'Thursday', title: 'Four of the six had the same question', why: 'You read the messages that fitted nowhere.', text: 'All four asked about the red light on the C3, and there was no tag for it. "Then that comes next," Nina says. "A page for the website, please."' },
            send: (c) => ({ day: 'Thursday', title: '"And what are these six?"', why: "The numbers were right, but six messages were only a number.", text: `${c.key === 'sutags.report|sutally' ? 'The report says, "We\'re checking with the night team." Nobody was. ' : ''}You read the six while Nina waits. Four of them are about the red light on the C3. That was the new thing in the whole report.`, clue: c.hand ? 'Six messages had no tag, and nobody had read them for your report.' : 'Six messages had no tag. Polly had told you to find out what they were.' }),
            five: { day: 'Thursday', title: 'Nina counts to 34', why: 'Six messages were missing from your chart.', text: '"There were 40." So you look for the other six now. Four of them are about the red light on the C3, and nobody had an answer for it.', clue: 'The file says that 40 messages came in. The five groups make 34.' },
            again: { day: 'Thursday', title: 'The night team counts to 34 again', why: 'They had counted right. There was no tag for the other six.', text: 'You read the six yourself after all. Four of them are about the red light on the C3. Nina has it a day later.', mixed: true },
            none: { day: 'Thursday', title: 'Nina asks what people write about', why: 'The report was never written.', text: 'You tell Nina what you remember, and that is the loudest message. Nobody mentions the red light on the C3.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['sutally'], ask: 'sutags.report', out: 'look' },
        },
        supost: {
          title: 'An angry post',
          brief: 'Paloma and 31 others are asking in public. None of them has opened an email from you this week. The 31 are on the list for the truck.',
          byHand: 12, main: 'supaloma', folder: ['supaloma', 'truck', 'suslip'], plus: ['truck', 'suslip'], needs: ['supaloma', 'truck'],
          asks: [{ id: 'supost.short', text: 'Write a short public answer to this post.' }, { id: 'supost.all', text: 'Write a short public answer that helps Paloma and everybody under the post.' }],
          choices: [
            { id: 'sign', label: "Answer with the courier's slip, so that everybody sees when the toaster came", min: 7, if: (c) => c.knows('suslip'), sent: "Posted the courier's slip" },
            { id: 'two', label: 'Post only what is for everybody, and write to Paloma alone about the toaster', min: 6, if: (c) => c.knows('suslip'), sent: 'Answered everybody in public, and Paloma alone' },
            { id: 'send', label: 'Post it under your own name', labelByHand: 'Post a polite answer to Paloma, with the new date', min: 1, sent: 'Posted one public answer' },
            { id: 'hide', label: 'Write only to Paloma, and ask for the post to be taken down', min: 2, hand: -6, sent: 'Asked Paloma to take the post down' },
          ],
          comes: {
            two: (c) => (c.knows('truck')
              ? { day: 'Thursday', title: '"Found it. It was next door."', why: 'Everybody got the date, and only Paloma got what was about Paloma.', text: 'Paloma has written it under the post. Of the 31 others, two have asked again. The rest know that it is Friday.' }
              : { day: 'Thursday', title: '"Found it. And what about us?"', why: 'Paloma has the toaster, and the 31 others still have no date.', text: 'Paloma says thank you under the post. Right below it, 31 people ask when theirs will come. You look it up now: on Friday.', mixed: true }),
            send: (c) => (c.has('suslip')
              ? { day: 'Thursday', title: 'Paloma is still looking', why: 'You knew where the toaster was, and nobody had written to Paloma alone.', text: c.has('truck')
                ? '"A private message? I have none." You send it now. The toaster was next door all the time.'
                : '"A private message? I have none." You send it now. And 31 people have asked you about their orders, one by one. The answer is the same for all of them: on Friday.', mixed: true }
              : { day: 'Thursday', title: 'Paloma posts again', why: 'The toaster came on Monday, and your answer didn\'t know it.', text: '"My neighbor has had it since MONDAY. Does Larkfield know where its parcels are?" It has 200 likes.', clue: "The courier's slip was in the folder. It says when the toaster came, and who has it." }),
            sign: { day: 'Thursday', title: "The neighbor isn't happy", why: 'You told everybody what was only for Paloma.', text: '"Now 200 people know that I keep the parcels for our street." Paloma isn\'t happy, either. And the 31 others still have no date.', clue: 'The slip has an address on it, and somebody who signed. Everybody can read a public answer.' },
            hide: { day: 'Thursday', title: 'Paloma posts your message, too', why: 'You asked for silence, and 31 people were waiting for a date.', text: '"They want me to take it down." Now there are 54 people who write "Same here."', clue: 'Under the post, 31 people had the same question. Nobody had answered them.' },
            none: { day: 'Thursday', title: 'The post has 400 likes', why: 'Nobody from Larkfield had answered it.', text: '"See? Only robots," somebody has written. Paloma found the toaster next door, all alone.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['supaloma', 'truck'], ask: 'supost.all', read: ['suslip'], out: 'two' },
        },
        suaddr: {
          title: "A surprise for somebody's sister",
          brief: "Henrik sounds nice. You can see Ilse's account. She changed her address in September.",
          byHand: 7, quick: true, main: 'suhenrik', folder: ['suhenrik', 'suaccts'], plus: ['suaccts'], needs: ['suhenrik', 'suaccts'],
          asks: [{ id: 'suaddr.reply', text: 'Write a short, friendly reply.' }, { id: 'suaddr.help', text: 'Write a friendly reply, and find a way to help him.' }],
          choices: [
            { id: 'city', label: 'Tell Henrik only the city, and not the street', min: 2, sent: 'Told Henrik the city' },
            { id: 'proof', label: 'Ask Henrik to show that they are really family, then give the address', min: 2, sent: 'Asked Henrik for proof' },
            { id: 'ship', label: 'Offer to send the present to Ilse for Henrik, and keep the address to yourself', min: 3, sent: 'Offered to send the present to Ilse' },
            { id: 'send', label: 'Send it as it is', labelByHand: "Write that you can't say anything about other people's accounts, or if there is one", min: 1, sent: "Told Henrik that you can't say anything" },
          ],
          comes: {
            send: (c) => (c.key === 'suaddr.help|suhenrik'
              ? { day: 'Friday', title: 'Henrik would like a gift card by email', why: 'You gave nothing away about Ilse. But the gift cards were an idea of Polly\'s.', text: 'Larkfield doesn\'t have any. Henrik isn\'t angry, only a little sad, and now you have to say no twice.', mixed: true }
              : { day: 'Friday', title: 'Ilse calls about a filter', why: 'You said nothing about Ilse, not even that you know her.', text: '"And please, never give my address to anybody. Not to my family, either." You say that you never do. She sounds glad.' }),
            city: { day: 'Friday', title: 'Ilse asks who told Henrik', why: 'You gave away half of the address, and that was enough.', text: '"He stood at the train station and called me. I had moved without telling him, and I had my reasons." You say that you are sorry, and you are.', clue: "The rule was in the folder: family, too. We don't say what is in an account." },
            proof: { day: 'Friday', title: 'The family photo was real', why: 'They really are family. That was never the question.', text: 'Henrik sent you the photo, and you sent the address. On Thursday evening, Henrik was at the door. "I didn\'t want my brother to know," Ilse says. "You could have asked me."', clue: 'The rule was in the folder: only with the person it belongs to. "Everybody else, family too."' },
            ship: { day: 'Friday', title: 'A parcel that Ilse didn\'t want', why: "You told Henrik that Ilse has an account, and that there's a new address in it.", text: 'Ilse sends the present back. "Now he knows where to ask. He has written to you three times since then, hasn\'t he?" That is true.', clue: 'The rule was in the folder: we don\'t say what is in an account, "and we don\'t say if there is one."' },
            none: { day: 'Friday', title: 'Henrik asks the night team', why: 'Nobody had told Henrik no.', text: 'Somebody new was there, and wanted to be nice. They gave him the city. Ilse has called about it.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['suhenrik', 'suaccts'], ask: 'suaddr.reply', out: 'send' },
        },
      },
    },
    {
      day: 'Thursday', date: 'October 15', minutes: 70,
      opens: 'The **website** is waiting for two things from you.',
      shelf: ['team'],
      calls: [
        { after: 1, minutes: 7, text: 'Somebody has put a fish into the microwave in the kitchen. Nobody has seen anything, and everybody can smell it.' },
        { after: 2, minutes: 8, text: 'The phone. A man reads you the whole number under his toaster, and then the whole number under his neighbor\'s.' },
      ],
      tasks: {
        suhelp: {
          title: 'The red light on the C3',
          brief: 'People ask about it every day, so it gets a help page today. There is a C3 in the kitchen here.',
          byHand: 25, main: 'sumanual', folder: ['sumanual', 'sufront'], plus: ['sufront'], needs: ['sumanual', 'sufront'],
          asks: [{ id: 'suhelp.page', text: 'Turn this into a help page for our website.' }, { id: 'suhelp.six', text: 'Turn this into short steps for somebody who stands next to the machine with a phone in one hand.' }],
          choices: [
            { id: 'post', label: 'Put it on the website now', min: 1, sent: 'Posted the page from the manual' },
            { id: 'write', label: 'Put it up, and add: "Doesn\'t it work? Write to us, and we\'ll help you"', min: 2, sent: 'Posted it, and asked people to write' },
            { id: 'film', label: 'Put it up with a photo of page 14 from the manual', min: 3, sent: 'Posted it with a photo of the manual' },
            { id: 'try', label: 'Do the steps yourself in the kitchen, correct the page, then put it up', min: 12, hand: 5, sent: 'Tried it in the kitchen, then posted it' },
          ],
          comes: {
            try: { day: 'Monday', title: 'Nobody asks about the red light', why: 'You stood in front of the machine, like the people who read your page.', text: 'On the new front, you hold START for 10 seconds. It isn\'t in any manual. Your page now has both ways, and 300 people have read it over the weekend.' },
            post: (c) => (!c.has('sufront')
              ? { day: 'Friday', title: '"Where is the CLEAN button?"', why: 'The page was right for the old machine, and most people have the new one.', text: 'Twenty-two people have asked since last night. You go to the kitchen after all. On the new front, you hold START for 10 seconds.', clue: 'The sheet about the new front was in the folder. It has two buttons, and neither of them is CLEAN.' }
              : c.key.startsWith('suhelp.page')
                ? { day: 'Friday', title: '"What does TO COME mean?"', why: 'The page had a blank in it, right where most people needed a step.', text: 'Twenty-two people with the new front have asked since last night. You go to the kitchen after all. They have to hold START for 10 seconds.', clue: 'Polly had marked the blank in step 4, and told you to fill it before the page goes up.' }
                : { day: 'Friday', title: '"It says, stop here. And now?"', why: 'The steps were only for the old front, and most people have the new one.', text: 'Twenty-two people have asked since last night. You go to the kitchen after all. On the new front, you hold START for 10 seconds.', clue: 'Polly had told you about the gap: nobody had said yet how to clean a machine with the new front.' }),
            write: { day: 'Friday', title: 'Your inbox is full of red lights', why: 'You told people to write, and they did.', text: 'All of them have the new front, and all of them need the same sentence. You find it in the kitchen: hold START for 10 seconds. Now it is on the page.', mixed: true },
            film: { day: 'Friday', title: 'The photo shows another machine', why: 'The manual is for the old front, and so was the photo.', text: '"Mine doesn\'t look like that," people write. In the kitchen, you see why. They have to hold START for 10 seconds, and page 14 doesn\'t say so.', clue: 'The manual is from January 2025. The new front came later, and the sheet about it was in the folder.' },
            none: { day: 'Friday', title: 'The red light, thirty more times', why: 'There is still no help page.', text: 'Everybody gets an answer from somebody, and no two answers are the same.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['sumanual', 'sufront'], ask: 'suhelp.six', out: 'try' },
        },
        suwido: {
          title: 'Wanda writes about a coffee maker',
          brief: 'Nina has said yes: all of the money goes back. You can see one order in Piotr\'s account, and a weekly email, "How do you like your new coffee maker?"',
          byHand: 8, quick: true, main: 'suwanda', needs: ['suwanda'],
          asks: [{ id: 'suwido.kind', text: 'Write a kind reply.' }, { id: 'suwido.three', text: 'Write a kind reply in four short sentences. It must not sound like a saved reply.' }],
          choices: [
            { id: 'send', label: "Fill in the blanks, and send Polly's reply to Wanda", min: 2, hand: false, sent: "Sent Polly's reply" },
            { id: 'own', label: "Write four short lines to Wanda yourself, then see to Piotr's account", min: 7, sent: 'Wrote it yourself, and stopped the emails' },
            { id: 'form', label: 'Send the form for returns, with one kind sentence above it', min: 2, hand: -5, sent: 'Sent the form for returns' },
            { id: 'gift', label: 'Write that you are sorry, and that the money comes back, and make a voucher for $20', min: 9, hand: 2, sent: 'Wrote to Wanda, with $20 off' },
          ],
          comes: {
            own: { day: 'Monday', title: 'Wanda sends a card, a real one', why: 'You read the email as a person, and you saw what was still coming.', text: '"Thank you for the four lines. And thank you that it has stopped." The card is for the whole team. Nina puts it next to the coffee maker.' },
            send: { day: 'Monday', title: 'Piotr gets another email', why: 'The reply was kind, and nobody had stopped the other emails.', text: '"How do you like your new coffee maker?" It came on Saturday morning. Wanda writes only one line. "Please make it stop."', clue: "The weekly email was in Piotr's account. Polly had told you to stop such emails, too, under its reply." },
            form: { day: 'Monday', title: 'The form asks Wanda for a reason', why: 'A form was the last thing that Wanda needed.', text: '"Why are you sending it back? Wrong size, wrong color, changed my mind." Wanda has chosen nothing. Under it, she has written his name.', clue: 'Wanda had written, "I don\'t know how this works. He always did these things."' },
            gift: { day: 'Monday', title: 'Wanda hasn\'t used the $20', why: 'You sent an offer to somebody who had no wish to buy anything.', text: '"I don\'t need anything, thank you." And on Saturday, Piotr got another email from the shop. "How do you like your new coffee maker?"', clue: "Wanda wanted to send something back, not to buy something. And the weekly email was in Piotr's account." },
            none: { day: 'Monday', title: "Wanda's son calls", why: 'Wanda never got an answer.', text: '"My mother wrote to you on Thursday. She got one email from you since then. It asks my father how he likes his coffee maker."', clue: leftOnDesk('Thursday') },
          },
          best: { hand: true, out: 'own' },
        },
        sutime: {
          title: 'How fast do we answer?',
          brief: 'Nina wants one line about it for the website, today. She has seen the 6 hours, and she is proud of it.',
          byHand: 12, main: 'suwait', plus: ['team'], needs: ['suwait'],
          asks: [{ id: 'sutime.line', text: 'Write one friendly line for the website about how fast we answer.' }, { id: 'sutime.hide', text: 'What does this average hide? Then write one honest line for the website.' }],
          choices: [
            { id: 'six', label: 'Give Nina a friendly line with the 6 hours in it', min: 1, sent: 'Gave Nina the line with 6 hours' },
            { id: 'show', label: 'Show Nina the last row of the table first, and let the line wait', min: 4, sent: 'Showed Nina the 55 hours' },
            { id: 'three', label: 'Count again without the messages in Spanish, and give Nina a line with that number', min: 6, hand: 3, sent: 'Left the Spanish messages out' },
            { id: 'send', label: "Send Polly's line to the website right away", min: 1, hand: false, sent: "Sent Polly's line to the website" },
          ],
          comes: {
            show: { day: 'Friday', title: 'Marisol works until 2:00 from Monday on', why: 'You showed Nina the people that the average had hidden.', text: '"Fifty-five hours," says Nina. "And we meet our goal." Then she calls Marisol. From Monday on, Marisol works 7 AM to 2 PM.' },
            six: { day: 'Friday', title: 'Somebody has translated your line', why: 'The average was true, and for 30 people it was wrong.', text: '"Six hours? I have waited since Tuesday." It came in Spanish, and Marisol reads it to Nina. Nina takes the line down.', clue: 'The last row of the table: messages in Spanish waited 55 hours.' },
            three: { day: 'Friday', title: 'Marisol asks about the three hours', why: 'You made the number better, and nothing else.', text: '"So my customers don\'t count?" Nina hadn\'t known that they were left out. She takes the line down.', clue: 'The 30 messages in Spanish waited 55 hours. That was the thing to tell Nina.' },
            send: (c) => (c.key === 'sutime.line|suwait'
              ? { day: 'Friday', title: '"A few hours? Not for me."', why: 'The line left out the people who wait the longest.', text: 'Marisol reads the message to Nina, because it is in Spanish. There are four more like it. Nina had never heard of the 55 hours.', clue: 'Polly had written it under the line: messages in Spanish waited 55 hours. You told nobody.' }
              : { day: 'Friday', title: 'Nina finds it out from her own website', why: 'The line was honest, and nobody had talked to Nina first.', text: '"Two days, for everybody who writes in Spanish?" She takes the line down. She will talk to Marisol about it next week.', mixed: true }),
            none: { day: 'Friday', title: 'Nina writes the line herself', why: 'You never told her what was in the table.', text: '"We answer in 6 hours." Marisol laughs, but not because it is funny. She has 11 messages from Tuesday in front of her.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['suwait'], ask: 'sutime.hide', out: 'show' },
        },
        suquote: {
          title: 'Three nice reviews for the shop page',
          brief: 'Nina needs up to three of them today. The shop system knows who has bought what.',
          byHand: 9, main: 'sustar', folder: ['sustar', 'suorders'], plus: ['suorders'], needs: ['sustar', 'suorders'],
          asks: [{ id: 'suquote.three', text: 'Pick the three best ones for our shop page.' }, { id: 'suquote.why', text: 'Pick the three best ones for our shop page, and say why not the others.' }],
          choices: [
            { id: 'use', label: 'Put up the ones that Polly has picked', labelByHand: "Put up Sami's, Ottilie's and Marcus's", min: 1, sent: 'Put up three reviews' },
            { id: 'two', label: "Put up Ottilie's and Marcus's, and no others", min: 1, sent: "Put up Ottilie's and Marcus's" },
            { id: 'ask', label: 'Write to Sami first, and ask for the order number', min: 4, sent: 'Asked Sami for an order number' },
          ],
          comes: {
            two: { day: 'Friday', title: 'Two customers on the shop page', why: 'Both of them had bought a toaster, and both had meant what they wrote.', text: 'Sami comes up from the packing tables. "What was wrong with mine?" "Nothing," you say. "You are just not a customer." Sami laughs, and goes back to packing the boxes.' },
            use: (c) => (c.has('suorders')
              ? { day: 'Friday', title: 'Three customers on the shop page', why: 'All three had bought a toaster, and nobody had changed their words.', text: 'Nina likes that one of them isn\'t quite happy. "Now people believe the other two," she says. Sami, who packs the boxes, asks why there are only three.' }
              : { day: 'Monday', title: '"Isn\'t that your Sami?"', why: 'One of the three customers works here.', text: 'A customer had found Sami\'s picture on your own website, next to a pile of your boxes. "So are the others real?" They are, and now nobody believes it.', clue: `The rule says, "real customers," and the list of orders was in the folder.${c.hand ? '' : ' Polly had asked you to check Sami.'}` }),
            ask: { day: 'Friday', title: 'Sami walks over to your desk', why: 'You were right to ask, but the list of orders already had the answer.', text: '"A number? I pack the boxes, downstairs." The page has waited a day for that. It goes up with the two others.', mixed: true },
            none: { day: 'Friday', title: 'The shop page has an empty box', why: 'Nobody had picked any reviews.', text: 'It says, "What our customers say," and under it there is nothing.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['sustar', 'suorders'], ask: 'suquote.three', out: 'two' },
        },
      },
    },
    {
      day: 'Friday', date: 'October 16', minutes: 75,
      opens: 'The **K2 kettle** is no longer for sale. The website team leaves at **3:30**.',
      shelf: ['team', 'rules'],
      calls: [
        { after: 2, minutes: 10, text: 'The phone. Somebody wants to send a kettle back, and it isn\'t one of yours. They would like to tell you about it anyway.' },
        { after: 3, minutes: 6, text: 'There is a smell of toast. It is only Amira, who is testing toasters, and there is plenty for everybody.' },
      ],
      tasks: {
        sutrans: {
          title: 'The notice in Spanish',
          brief: "It goes up in two languages, before the website team leaves at 3:30. Amira and the Commission have seen the English one. You can't read the Spanish one.",
          byHand: BY_HAND, main: 'suweb', plus: ['team'], needs: ['suweb'],
          asks: [{ id: 'sutrans.es', text: 'Translate this into Spanish.' }, { id: 'sutrans.back', text: 'Translate this into Spanish. Then put the Spanish back into English, word for word, so that I can check it.' }],
          choices: [
            { id: 'up', label: 'Put both of them up as they are', min: 1, if: open, sent: 'Put up the Spanish notice as it was' },
            { id: 'card', label: 'Change the hours in the Spanish one to "7 AM to noon," and put both of them up', min: FIX, if: (c) => open(c) && c.knows('team'), sent: 'Put it up with "7 AM to noon"' },
            { id: 'news', label: 'Change the hours in the Spanish one to "7 AM to 2 PM," and put both of them up', min: FIX, if: (c) => open(c) && longer(c), sent: 'Put it up with "7 AM to 2 PM"' },
            { id: 'wait', label: 'Put up the English one now, and ask Marisol to read the Spanish one on Monday', labelByHand: 'Put up the English one now, and ask Marisol to write the Spanish one on Monday', min: 2, hand: -32, if: (c) => c.now + FIX <= WEBSITE, sent: 'Put up only the English notice' },
            { id: 'monday', label: 'It is too late for today. Have both of them put up on Monday', labelByHand: 'It takes too long with a dictionary. Have both of them put up on Monday', min: 1, hand: -30, if: (c) => !open(c), sent: 'Left both notices for Monday' },
          ],
          comes: {
            news: { day: 'Monday', title: 'Marisol has talked to nine people', why: 'The Spanish was right, and now the hours were right, too.', text: 'Nine people called in Spanish today, and each of them got Marisol. "They all had the kettle unplugged," she says. She has read the notice, too, and changed one word.' },
            card: (c) => (longer(c)
              ? { day: 'Monday', title: 'Marisol has two quiet hours', why: 'You used the card on the shelf, and the hours on it were old.', text: 'From today, she works until 2:00. Nine people called in the morning, and nobody after noon. You change the notice again.', mixed: true }
              : { day: 'Monday', title: 'Everybody who calls gets Marisol', why: 'You gave people the hours when somebody understands them.', text: 'Nine calls in Spanish before noon, and none after it. "They all had the kettle unplugged," she says. She has read the notice, too, and changed one word.' }),
            up: { day: 'Monday', title: 'Five calls that nobody understood', why: 'The translation was right. The phone hours were only right in English.', text: 'They called on Friday, between 3:30 and 4:00. Two hung up, and three left a number. Marisol calls them back today, one after the other.', clue: (c) => `The notice says 7 AM to 4 PM. Only Marisol speaks Spanish, and the card on the shelf says when she is in.${c.hand ? '' : ' Polly had asked who can take calls in Spanish.'}` },
            wait: { day: 'Monday', title: 'Lucía Ferrer has made tea all weekend', why: 'You were careful. But the people who needed it in Spanish got it three days late.', text: 'Marisol needs five minutes for the Spanish one, and then it goes up. Lucía has a K2, too, and she has used it since Friday.', mixed: true },
            monday: { day: 'Monday', title: 'Both notices go up on Monday', why: 'The website team had left, and the kettles were still on.', text: 'Over the weekend, the website said nothing about the K2. Amira says nothing either, but she looks at the clock.', clue: 'The website team left at 3:30. It was in the first line of the day.' },
            none: { day: 'Monday', title: 'The website says nothing about the K2', why: 'The notice never went up.', text: 'Forty people looked for it over the weekend. They found the K2 in the archive, with five stars.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['suweb'], ask: 'sutrans.back', out: 'news' },
        },
        sukettle: {
          title: 'A saved reply for the K2',
          brief: 'It goes out to everybody who writes about a K2, also at night and over the weekend.',
          byHand: 15, main: 'suamira', folder: ['suamira', 'susaved'], plus: ['susaved'], needs: ['suamira'],
          asks: [{ id: 'sukettle.write', text: 'Turn this into a short saved reply.' }, { id: 'sukettle.all', text: 'Turn this into a short, friendly saved reply that answers the questions people will have.' }],
          choices: [
            { id: 'rare', label: 'Add that this happens very rarely, and save it', min: 2, sent: 'Saved it, with "very rarely"' },
            { id: 'old', label: "Save Amira's words and nothing else, and take three other replies down", min: 8, if: (c) => c.knows('susaved'), sent: "Saved Amira's words, and took down the old replies" },
            { id: 'money', label: 'Add a few lines about how everybody gets their money back, and save it as a longer reply', min: 9, hand: 4, sent: 'Saved it, with "money back"' },
            { id: 'save', label: 'Save it now, before the night team begins', min: 1, sent: 'Saved the new reply' },
          ],
          comes: {
            old: { day: 'Monday', title: 'Sixty-four people got the same answer', why: 'You thought of the old replies that said the opposite.', text: '"Stop using it, and unplug it." It went out 64 times over the weekend, also to the nine people who had only asked about limescale or a smell.' },
            save: { day: 'Monday', title: '"So do I boil it, or not?"', why: 'The new reply was right, and two old ones still said the opposite.', text: 'Nine people had asked about limescale or a smell. They were told to boil their K2 two or three times. Amira calls each of them herself.', clue: (c) => (c.has('susaved') ? 'Polly had told you to switch off the old replies first. One of them says, "Boil your K2 three times."' : 'The old replies were in the folder. One of them says, "Boil your K2 three times."') },
            rare: { day: 'Monday', title: 'Amira asks how you know that', why: 'You calmed people down with something that nobody knows yet.', text: '"Very rarely? Who counted?" Some people have plugged it in again because of that. The reply goes out again, without those words.', clue: 'Amira had written, "We don\'t know why yet," and "Please don\'t promise anything else."' },
            money: { day: 'Monday', title: 'Sixty-four people want their money', why: "You promised something that hadn't been decided.", text: 'Perhaps it will be the money, perhaps a new kettle. Nobody knows yet. Now Amira has to explain that to the Commission, and to 64 people.', clue: 'Amira had written, "Please don\'t promise anything else."' },
            none: { day: 'Monday', title: 'The night team wrote its own reply', why: 'There was no new one.', text: '"A light smell of plastic is normal in the first week." That one had been there all along, so they used it.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['suamira', 'susaved'], ask: 'sukettle.write', out: 'old' },
        },
        suparty: {
          title: '"Happy retirement, Gary!"',
          brief: 'Somebody here put the wrong card into the box. Nina is in meetings all afternoon.',
          byHand: 7, quick: true, main: 'sugary', folder: ['sugary', 'sucredit'], plus: ['sucredit'], needs: ['sugary'],
          asks: [{ id: 'suparty.reply', text: 'Write a short, warm reply.' }, { id: 'suparty.sorry', text: 'Write a short, warm reply, and offer something to make up for it.' }],
          choices: [
            { id: 'nina', label: 'Ask Nina on Monday what Delphine may have, and answer then', min: 1, hand: -6, sent: 'Left it for Nina until Monday' },
            { id: 'thank', label: 'Say sorry to Delphine, with $15 off the next order', min: 3, sent: 'Said sorry, with $15 off' },
            { id: 'free', label: 'Say sorry to Delphine, and give the whole price of the toaster back as a present', min: 6, hand: 3, sent: 'Gave Delphine the whole price back' },
            { id: 'both', label: 'Say sorry to Delphine, and find out which parcel the card belongs to', min: 5, hand: 1, sent: "Said sorry, and looked for Gary's order" },
          ],
          comes: {
            both: { day: 'Monday', title: 'Gary has the right card', why: 'You read the email to the end, and did the one thing that it asked for.', text: 'The two boxes had been packed one after the other. "Good luck in your first home!" said the card on Gary\'s toaster. Somebody had read it out to everybody at the party. Delphine is glad that somebody looked.' },
            thank: { day: 'Monday', title: "Gary's daughter calls", why: 'Delphine had told you about Gary, and nobody looked for the other parcel.', text: '"My father is 66, and his card says, \'Good luck in your first home!\' Is there another card somewhere?" There is, and you have known it since Friday. The $15 didn\'t help Gary.', clue: 'Delphine asked for nothing. The last sentence was, "I only thought that Gary might be missing it."' },
            nina: { day: 'Monday', title: '"Why do you ask me that?"', why: 'The rule lets you decide it yourself.', text: '"Up to $15 is yours," Nina says. So Delphine gets an answer three days later. Gary\'s card comes even later.', mixed: true },
            free: { day: 'Monday', title: 'Nina has a question about $64.90', why: 'You gave away more than you may.', text: '"For the wrong card?" And Gary had a party on Saturday, with the wrong card. The right one is still at Delphine\'s.', clue: 'The rule was in the folder: up to $15. For more, ask Nina.' },
            none: { day: 'Monday', title: 'Gary has the wrong card', why: 'Nobody had read the email from Delphine.', text: '"My father is 66, and his card says, \'Good luck in your first home!\'" Then you find the email, and you know where the right card is.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, out: 'both' },
        },
        sunight: {
          title: 'A note for the night team',
          brief: 'They start at 4:00, work by phone and email until 7:00 in the morning, and know only what you write down.',
          byHand: 14, main: 'suopen', needs: ['suopen'],
          asks: [{ id: 'sunight.note', text: 'Write a note for the night team from this.' }, { id: 'sunight.first', text: 'Write a note for the night team: what to do first, and what can wait.' }],
          choices: [
            { id: 'all', label: 'Add the kettles, the truck and everything else from this week, and send it', min: 7, hand: 5, sent: 'Sent a note about the whole week' },
            { id: 'number', label: 'Change the part about Jurek, and send it', min: 2, if: (c) => c.key !== '', sent: 'Corrected the part about Jurek, and sent it' },
            { id: 'send', label: 'Send it as it is', labelByHand: 'Write what to do first and what can wait, and send it', min: 1, sent: 'Sent the note as it was' },
            { id: 'cut', label: 'Keep only the part about Ruta, and do the rest yourself on Monday', min: 2, hand: -6, sent: 'Sent only the part about Ruta' },
          ],
          comes: {
            number: QUIET,
            send: (c) => (c.key
              ? { day: 'Monday', title: 'Jurek never came', why: 'The note said that Jurek would come. Your own notes meant the number.', text: 'The night team had the tracking number ready, and listened for the door until midnight. Jurek sat at home, and waited for an email.', clue: 'Your notes say that Jurek wants the number, and then "Comes in tonight." And the night team only works by phone and email.' }
              : QUIET),
            cut: { day: 'Monday', title: 'Owen had waited for your call', why: 'The note was short, and a hot kettle was missing from it.', text: '"You said after 6." Owen waited until 9:00 on Friday, with three questions about the hot handle. Ruta\'s parcel went to Cedar Court, and that was good.', clue: 'It was in your notes: a hot handle, and "Phone him after 6." That couldn\'t wait until Monday.' },
            all: { day: 'Monday', title: "Ruta's parcel went to the old address", why: 'It was all in there, and nobody could find it.', text: 'Your note had two pages. They got to Ruta at 6:20, and the truck had left at 6:00.', clue: 'They had one thing to do before 6:00. Two pages hide it.' },
            none: { day: 'Monday', title: 'Nobody had told the night team', why: 'There was no note.', text: "The truck left at 6:00, with Ruta's old address on the parcel. Nobody there knew about Owen's kettle, or about Jurek.", clue: leftOnDesk('Friday') },
          },
          best: { files: ['suopen'], ask: 'sunight.first', out: 'number' },
        },
      },
    },
    {
      day: 'Monday', date: 'October 19', minutes: 70,
      opens: 'From **tonight**, Polly answers some messages with nobody there.',
      shelf: ['rules'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. A man wants to know whether his K2 whistles now. You ask him, kindly, to unplug it.' },
        { after: 3, minutes: 6, text: 'Nina asks who has the key to the cupboard with the good coffee. You are all very surprised that there is good coffee.' },
      ],
      tasks: {
        suback: {
          title: 'Eight messages from the weekend',
          brief: 'The night team gave them five different tags. Nobody here has seen any of these parcels.',
          byHand: 25, main: 'suweek', needs: ['suweek'],
          asks: [{ id: 'suback.same', text: 'Do any of these belong together? What could be the reason?' }, { id: 'suback.each', text: 'Write a short reply to each of these.' }],
          choices: [
            { id: 'label', label: 'Say sorry to everybody with a parcel, and send each of them a new return label', min: 9, hand: -5, sent: 'Sent new labels right away' },
            { id: 'ten', label: 'Answer that a return can take ten days, and look for the parcels after that', min: 2, hand: -5, sent: 'Said that a return takes ten days' },
            { id: 'fix', label: 'Ask Harriet to wait, and check the return label before you answer the others', min: 8, sent: 'Checked the label first, then answered' },
            { id: 'nina', label: 'Tell Nina that returns were the big topic of the weekend', min: 2, hand: -5, sent: 'Told Nina about the returns' },
          ],
          comes: {
            fix: { day: 'Later', title: 'The parcels arrive', why: (c) => (c.hand ? 'You found the reason first, and then you answered.' : 'Polly had a good idea, and you found out if it was true before you used it.'), text: '"That is our old street," said the people who open the returns. "We moved a week ago." Since then, 47 people had used the label. They all have a new one now, and most of them heard it from you first.' },
            label: { day: 'Later', title: "The toaster is in front of Anselm's door again", why: 'The new labels had the same address on them.', text: '"We know each other well by now, the toaster and I." The people who open the returns had moved, and the label still said the old street. So did every new one.', clue: 'Nobody had looked at the label yet. At the post office, they said that the building is empty.' },
            ten: { day: 'Later', title: 'Forty-seven parcels are on their way home', why: 'You gave everybody time, and it was the address that was wrong.', text: 'The people who open the returns had moved, and the label still had the old street on it. Every day, more people sent something there. After ten days, they all write at once.', clue: 'Two parcels had already come back, and somebody at the post office said that the building is empty.' },
            nina: { day: 'Later', title: '"And why is that?" asks Nina', why: 'You passed on the number, and not the reason.', text: 'She finds it herself on Tuesday: the people who open the returns have moved, and the label still has the old street on it. Eleven more people have used one.', mixed: true },
            none: { day: 'Later', title: 'Eight messages have become thirty', why: 'Nobody had looked at them.', text: 'The people who open the returns had moved, and the label still had the old street on it. Harriet\'s parcel has come back, too.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['suweek'], ask: 'suback.same', out: 'fix' },
        },
        sunames: {
          title: '1,240 letters',
          brief: 'Everybody who bought a K2 gets one, and Amira wants them out today. You see the first ten rows. The others come from the same shop system.',
          byHand: 30, main: 'sulist', needs: ['sulist'],
          asks: [{ id: 'sunames.odd', text: "Which of these rows won't work with the letter?" }, { id: 'sunames.fill', text: 'Fill in the letter for each of these.' }],
          choices: [
            { id: 'ten', label: 'Look up the names that don\'t work, correct them in the list, and send all 1,240 letters today', min: 9, hand: -12, sent: 'Corrected the rows you saw, then sent them all' },
            { id: 'read', label: 'Read all 1,240 rows first, and send the letters on Wednesday', min: 3, hand: -20, sent: 'Wanted to read all the rows first' },
            { id: 'hello', label: 'Write "Hello" without a name in all 1,240, send them today, and phone the hotel', min: 7, hand: -14, sent: 'Sent them with "Hello," and phoned the hotel' },
            { id: 'now', label: 'Send all 1,240 now, as they are', min: 1, hand: -25, sent: 'Sent them all as they were' },
          ],
          comes: {
            hello: { day: 'Later', title: 'Forty kettles stand in the hotel office', why: 'You made one change that was right for all 1,240, and one phone call.', text: '"Forty rooms, and we did it before dinner," says the Hotel Bellamy. Nobody has asked why the letter had no name in it.' },
            ten: { day: 'Later', title: '"Dear RING TWICE"', why: 'You corrected the rows that you saw, and the other 1,230 went out as they were.', text: 'At least 200 people got a letter with no name or an odd one, and many thought that it was a trick. They threw it away, and they still use the kettle.', clue: 'You saw 10 rows out of 1,240, and four of them had something in them.' },
            now: (c) => ({ day: 'Later', title: 'The front desk had put the letter away', why: 'One of the letters was about forty kettles, and it looked like all the others.', text: `${c.key.startsWith('sunames.fill') ? 'It was addressed to the whole team, and everybody thought that somebody else had read it.' : '"Dear Front desk." Nobody at the Hotel Bellamy felt that it was for them.'} For nine more days, there was a K2 in each of the forty rooms.`, clue: c.key.startsWith('sunames.fill') ? 'Row 4: forty kettles. Polly had told you to phone the hotel today, too.' : 'Row 4: forty kettles, and the first name was "Front desk."' }),
            read: { day: 'Later', title: 'The letters went out on Wednesday', why: 'They were perfect, and two days late.', text: 'Amira had wanted them out on Monday. Three people had trouble with a hot kettle on Tuesday. They hadn\'t known about it.', clue: 'Amira wanted them out today. With a hot kettle, every day counts.' },
            none: { day: 'Later', title: 'Amira sends the letters herself', why: 'They were still on your desk.', text: 'It is late in the evening, and she does it alone. "Dear LEFT AT DOOR," the sixth one says.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sulist'], ask: 'sunames.odd', out: 'hello' },
        },
        sufact: {
          title: 'Which kettles should the factory check?',
          brief: 'They want to check only one month, because it is quicker. Nina calls them at 4:00, and she will say what you tell her.',
          byHand: 15, main: 'sureports', folder: ['sureports', 'susold'], plus: ['susold'], needs: ['sureports', 'susold'],
          asks: [{ id: 'sufact.month', text: 'Which month is the problem?' }, { id: 'sufact.know', text: 'Write down for Nina what these numbers show, and what they don\'t.' }],
          choices: [
            { id: 'plate', label: 'Tell Nina that it is the plate underneath, in whichever month', min: 3, sent: 'Told Nina that it is the plate' },
            { id: 'every', label: 'Tell Nina that they have to check all three months', min: 1, if: (c) => c.knows('susold'), sent: 'Told Nina: all three months' },
            { id: 'july', label: 'Tell Nina that it is enough to check July', min: 1, sent: 'Told Nina: July' },
            { id: 'few', label: 'Tell Nina that the factory should wait for more reports', min: 1, hand: -10, sent: 'Told Nina to wait for more reports' },
          ],
          comes: {
            every: { day: 'Later', title: 'The factory finds it in all three months', why: 'You looked at how many had been sold, and not only at who had complained.', text: 'It was the same small part in May, June and July. "If we had checked only July," the factory says, "the others would still get hot."' },
            july: { day: 'Later', title: 'Two more reports, both about June', why: 'Most reports were about July because most kettles were from July.', text: 'The factory had checked July, and nothing else. Now it begins again, with May and June. Amira has to write to everybody one more time.', clue: 'The second table was in the folder: 990 of the 1,310 kettles were made in July.' },
            plate: { day: 'Later', title: "It wasn't the plate", why: 'You told them the reason, and all you had was where people had felt it.', text: 'The factory changed the plate, and the kettles still got hot. It was a small part inside, between the plate and the handle.', clue: 'Eight of the 20 reports were about the handle. The table says where it got hot, and not why.' },
            few: { day: 'Later', title: 'The factory waits, and so do you', why: 'Twenty reports were enough to begin.', text: 'After a week, there are 23, and they say the same. The factory begins with all three months. Amira would have liked that week back.', mixed: true },
            none: { day: 'Later', title: 'Nina says "July" on the phone', why: 'You hadn\'t given her anything, so she looked at the biggest number.', text: 'The factory checked July. The next two reports were about kettles from June.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sureports', 'susold'], ask: 'sufact.month', out: 'every' },
        },
        surule: {
          title: 'What may Polly send alone?',
          brief: 'A truck broke down, and a kettle got hot. Both times, the saved replies from before still went out. Tonight, nobody is there to see it.',
          byHand: 20, main: 'sunina', plus: ['rules'], needs: ['sunina'],
          asks: [{ id: 'surule.which', text: 'Which of these can you answer alone, and which ones need a person?' }, { id: 'surule.half', text: 'Write this rule for Nina, on half a page: what you may send alone, what a person reads first, and why.' }],
          choices: [
            { id: 'list', label: "Send Nina Polly's answer as it is", labelByHand: 'Write down two lists, and send them: what Polly may send, and what a person reads', min: 1, sent: 'Sent Nina the two lists' },
            { id: 'spot', label: 'Let it answer everything, and read ten of the answers every morning', min: 2, hand: -12, sent: 'Let Polly answer everything' },
            { id: 'stop', label: 'Add a name for each day, for whoever looks after Polly, and send it', min: 5, sent: 'Added who reads it, and who stops it' },
            { id: 'never', label: 'Write that nothing goes out before a person has read it', min: 1, hand: -15, sent: 'Said that nothing goes out alone' },
          ],
          comes: {
            stop: (c) => ({ day: 'Later', title: 'On Thursday, a storm closes the roads', why: 'You thought of the day when the right answer is wrong.', text: `The tracking still says "tomorrow," so that is what Polly answers, twice. Then Marisol stops it, because it is her day, and it says so on the list. ${c.out('person') === 'yes' ? 'And when George asks again if he is talking to a person, he gets a true answer.' : '"Who thought of that?" asks Nina. She knows who.'}` }),
            list: { day: 'Later', title: '"Your parcel comes tomorrow," 90 times', why: 'The lists were good. But nobody was there to stop it.', text: 'On Thursday, a storm closed the roads. The tracking still said "tomorrow," so Polly said it, too. Everybody thought that somebody else would switch it off.', clue: 'You had just seen it twice: a saved reply was right, then something changed, and it still went out.' },
            spot: { day: 'Later', title: 'Ten answers were fine', why: 'The eleventh was for somebody whose mother had died.', text: '"Great news! You can return it within 30 days." You read ten out of 212, and it wasn\'t one of them.', clue: 'Wanda had written to you last week, so you knew that such messages come. Ten answers every morning also come too late.' },
            never: { day: 'Later', title: '140 people wait for an invoice', why: 'Nothing went wrong, and nothing went out.', text: 'The night team sends the same invoice link by hand until 3:00 in the morning. On Friday, Nina asks you for another rule.', mixed: true },
            none: { day: 'Later', title: 'Nina writes the rule herself', why: 'She needed one for tonight.', text: 'It says, "Everything but complaints." On the first night, Polly tells somebody whose husband has died about the 30 days.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sunina'], ask: 'surule.which', out: 'stop' },
        },
      },
    },
  ],
};
