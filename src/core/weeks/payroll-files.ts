/** What is on the payroll desk from Wednesday to Monday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const PAYROLL_FILES: Readonly<Record<string, DeskFile>> = {
  // Wednesday
  pawfour: {
    title: "Tevita's tax form", kind: 'form', lines: ['Form W-4 for 2026, from Tevita Moala, started Monday, November 9.', 'With it, a note: "I have never filled in one of these. My wife works, too. Could you just put in what is right? Thank you! Tevita"'], head: ['Step', 'What Tevita wrote'],
    rows: [['1. Filing status', 'Married filing jointly'], ['2. Two jobs, or a spouse who works', 'Empty'], ['3. Children', 'One child under 17: $2,200'], ['4. Other changes', 'Empty'], ['5. Signature and date', 'Empty']],
  },
  pawfive: { title: 'How we handle tax forms', kind: 'rule', lines: ['The employee fills it in, and the employee signs. Without a signature it isn\'t valid.', "We never add or change anything on it. We may explain what a step asks, but not what to write there.", 'Not valid? Tell them, and ask for a new one. Until it comes, they are taxed as single, with nothing else filled in.', 'The tax office has a page that helps: irs.gov/W4app. It takes about 25 minutes.'] },
  pawrit: {
    title: 'The court order for Milo Vance', kind: 'form', lines: ['An order to take money from Milo\'s pay, until $1,900.00 is paid to Hartwell Furniture Credit. It came in the mail on Tuesday, November 10.', "Below: Milo's last payslip."], head: ['October 30', ''],
    rows: [['Pay, 80 hours at $21.00', '$1,680.00'], ['Federal tax', '-$107.48'], ['Social Security and Medicare', '-$128.52'], ['State tax', '-$60.00'], ['Health plan', '-$71.00'], ['Child support, by court order since 2024', '-$210.00'], ['Paid to Milo', '$1,103.00']],
  },
  pacourt: {
    title: 'How we handle court orders', kind: 'rule', lines: [
      'Start with the first full pay period after the order came. The one that is already running doesn\'t count.',
      'Count from the pay after taxes. The health plan isn\'t a tax.',
      'All orders together: 25% of that at most. Child support comes first, and it is part of the 25%.',
      'Tell the person yourself, and give them their copy within 7 days after the order came. Nobody else hears about it, only Lorna.',
      'The court gets our answer within 14 days. Lorna sends it.',
      'Pay periods: November 9 to 22, paid on November 27. November 23 to December 6, paid on December 11.',
    ],
  },
  paholq: { title: 'Three messages from the stores', kind: 'email', lines: ['Route 9: "Abel is full-time and works 8 hours today. What do I write down? Is it double?"', 'Lake Street: "Gil is part-time and works 4 hours today. Is there anything extra?"', 'Nursery: "Emeka is full-time, has today off, and works 10 hours on each of the other four days. With the holiday that\'s 48. So 8 hours of overtime?"'] },
  pahand: { title: 'Our rule for holidays', kind: 'rule', lines: ['November 11 is a paid holiday. Full-time people get 8 hours of holiday pay, whether they work that day or not.', 'Whoever works gets the normal pay for those hours as well. Part-time people get only the hours that they work.', 'Overtime counts only hours that somebody has worked. Holiday hours don\'t count.', 'On the timesheet, worked hours and holiday hours go into two different columns.'] },
  parhea: { title: 'Email from Patrice, Route 9 store', kind: 'email', lines: ['"Rhea Dunlop has quit, and Saturday is the last day. Rhea still has two of our jackets and the key to the gate. Please hold the last paycheck until we have them back. Or just take off $90 for the jackets."', 'Below: our rule for people who leave.', 'The last pay comes on the normal payday for those days, and all of it. We never hold it back. Something can be taken off only if the person has signed for it.', 'Vacation hours that are left are paid out with it. Rhea has 11.'] },

  // Thursday
  paten: {
    title: "Ten lines from tomorrow's pay", kind: 'form', lines: ['Pay for October 26 to November 8, before tax. Overtime is included.'], head: ['Name', 'Hours', 'Rate', 'Last time', 'Tomorrow'],
    rows: [
      ['Bogdan Ilic', '90', '$20.00', '$1,600.00', '$1,900.00'], ['Bram Kuiper', '80', '$14.25', '$1,140.00', '$1,140.00'], ['Hanne Vogt', '160', '$18.50', '$1,480.00', '$2,960.00'], ['Idris Bello', '80', '$20.00', '$1,600.00', '$2,100.00'], ['Junie Park', '78', '$20.75', '$1,660.00', '$1,618.50'],
      ['Lupe Arroyo', '60', '$14.50', '$870.00', '$870.00'], ['Milo Vance', '80', '$21.00', '$1,680.00', '$1,680.00'], ['Ozan Demir', '52', '$13.90', '$667.20', '$722.80'], ['Rafe Colby', '86', '$22.00', '$1,760.00', '$1,958.00'], ['Stellan Moe', '90', '$23.00', '$1,840.00', '$2,185.00'],
    ],
  },
  paitzel: { title: "Itzel's name", kind: 'email', lines: ['Social Security\'s online check, November 12: "Name and number don\'t match."', 'Our system: Itzel Novotny. It was Itzel Zamora until September 21.', 'Itzel\'s email from September: "I got married! Could you please change my name everywhere? I still have to get the new Social Security card, but that can wait, right?"'] },
  passa: { title: 'What Social Security says about names', kind: 'rule', lines: ["Use the name that is on the employee's Social Security card, also on the yearly W-2 form.", 'After a wedding: the employee asks Social Security for a new card. It costs nothing.', 'Change your payroll only when the new card is there. Until then, the old name stays.', "With the wrong name, a year's pay may not be counted for that person's Social Security."] },
  pawes: { title: 'Email from Wes Nolan', kind: 'email', lines: ['"Hi, I\'d like to be away from Monday, December 14, to Friday, January 1, and work again on January 4. Do I have enough vacation?"', 'Wes works Monday to Friday, 8 hours a day.', 'On his payslip of October 30: 76.00 hours of vacation. He earns 4.62 more on each payday.', 'Paydays until then: November 13, November 27, December 11 and December 24.'] },
  pavacr: { title: 'Our rule for vacation', kind: 'rule', lines: ['You can take a vacation day only with hours that you have on that day. Nothing in advance.', 'Christmas Day, December 25, and New Year\'s Day, January 1, are paid holidays. They don\'t cost any vacation.', 'Without enough hours, a day off is unpaid, and the manager has to say yes.'] },
  panews: { title: 'Note from Lorna', kind: 'note', lines: ['"For tomorrow\'s payslips, please. Thank you all for a very busy fall, you were wonderful. The next payday is Friday, November 27, the day after Thanksgiving. Because of the holiday, I need the timesheets for November 9 to 22 early: by noon on Friday, November 20, and not on the Monday after. Also, the coffee machine at Lake Street works again. Lorna"'] },

  // Friday
  pabog: { title: 'Message from Bogdan Ilic, warehouse', kind: 'email', lines: ['"I worked ten hours of overtime, and you took tax from all of it! On the news they said that there is no tax on overtime anymore. So who has my money?"', "Bogdan's normal rate is $20.00. On today's payslip: overtime, 10 hours at $30.00, $300.00."] },
  paot: { title: 'The tax office on overtime, 2026', kind: 'rule', lines: ['"No tax on overtime" is a deduction. People claim it once a year, on their own tax return.', 'Employers still take tax out of overtime pay, the same as before.', 'Only the extra half counts. Of time and a half, that is the half.', 'What somebody saves depends on their whole tax return. There is a limit of $12,500 a year, or $25,000 for a couple who file together, and less for high incomes.', 'The W-2 form for 2026 shows the amount, in box 12.', 'Somebody who wants less tax taken out during the year can hand in a new W-4.'] },
  padriv: { title: "Curtis's list for the drivers", kind: 'form', lines: ['"$200 for each driver, because there was no late delivery from October 26 to November 8. I had promised it to them in September. Curtis"', 'Below: hours, printed on Tuesday morning.'], head: ['Driver', 'Week 1', 'Week 2'], rows: [['Junie Park', '40', '38'], ['Owen Tate', '40', '40'], ['Rafe Colby', '46', '40'], ['Stellan Moe', '50', '40']] },
  pabon: { title: 'Our rule for bonuses', kind: 'rule', lines: ['A bonus that was promised for good work is part of the pay. So the overtime in those weeks becomes worth a little more.', 'Split the bonus evenly over the weeks. Divide each part by all the hours worked that week. Pay half of that for each overtime hour.', 'Overtime is everything over 40 hours in one week.'] },
  pacons: { title: 'Email from Constance Bird', kind: 'email', lines: ['"Next year I\'d like to put the most that I\'m allowed to into my 401(k), the same amount each payday. How much is that? And the money on January 8 is for work in December, so that one still counts for 2026, right?"', 'Constance runs the five stores.', 'Paydays in 2027: 26, from January 8 to December 24.'] },
  pairs: { title: 'News from the tax office, November 12', kind: 'card', lines: ['The most that an employee may put into a 401(k): $24,500 in 2026, and $25,500 in 2027.', 'Anybody who is 50 or older at the end of 2027 may add $8,500 more.', 'The payday decides which year it is, and not the days that somebody worked.'] },
  patev: { title: 'Tevita and our paydays', kind: 'form', lines: ['Tevita Moala, started on Monday, November 9. Five days of 8 hours, and 8 hours of holiday pay, at $17.50.', 'November 9 to 22 is paid on Friday, November 27. We always pay on the Friday after the two weeks end.', 'An advance: up to half of what somebody has earned so far, by check, on the same day. Lorna signs it, and so does the person. It comes off the next pay.'] },

  // Monday
  paunder: {
    title: 'Everybody under $15.50 an hour', kind: 'form', lines: ['"Who needs a raise for January, to how much, and from when? Lorna"', 'The pay period from December 21 to January 3 is paid on January 8. The next one begins on January 4.'], head: ['Name', 'Rate now', 'Remark'],
    rows: [['Bram Kuiper', '$14.25', ''], ['Lupe Arroyo', '$14.50', ''], ['Nia Clarke', '$12.00', 'Born January 1, 2009'], ['Ozan Demir', '$13.90', ''], ['Sunniva Dahl', '$15.25', ''], ['Teo Rossi', '$14.75', 'Until December 24 only']],
  },
  pastate: { title: 'Notice from the State of Michigan', kind: 'card', lines: ['From January 1, 2027, the lowest pay allowed is $15.00 an hour.', 'For people aged 16 and 17, it is $12.75 an hour.', 'It counts for every hour that is worked from that day on.'] },
  palast: {
    title: "Last year's page for the stores", kind: 'flyer', lines: [
      'THE END OF THE YEAR 2025',
      'Timesheets: as always, by noon on the Monday after the two weeks.',
      'Friday, December 26: the last payday of 2025, for December 8 to 21.',
      'Friday, January 9: the first payday of 2026, for December 22 to January 4. It counts for 2026, because that is when it is paid.',
      'Monday, February 2: the W-2 forms for 2025 are out.',
    ],
  },
  padates: { title: 'Our paydays', kind: 'form', lines: ['In pencil, from Lorna: "Christmas payday: this time I need the timesheets earlier, not on the Monday!"', 'When the banks are closed on a payday, we pay on the last banking day before it.', 'W-2 forms are out by January 31. When that is a Saturday or a Sunday, by the Monday after it.', 'In 2027, January 31 is a Sunday.'], head: ['Two weeks', 'Friday after'], rows: [['November 23 to December 6', 'December 11'], ['December 7 to 20', 'December 25, banks closed'], ['December 21 to January 3', 'January 8'], ['January 4 to 17', 'January 22']] },
  pacurt: {
    title: 'Email from Curtis, deliveries', kind: 'email', lines: ['"Owen has asked me for more money. Could you send me what everybody in the building earns? You can take the names out. I only want to be fair to my four drivers. Curtis"', 'Below: from the system.'], head: ['Name', 'Job', 'Rate'],
    rows: [
      ['Junie Park', 'Driver', '$20.75'], ['Owen Tate', 'Driver', '$21.50'], ['Rafe Colby', 'Driver', '$22.00'], ['Stellan Moe', 'Driver', '$23.00'], ['Bogdan Ilic', 'Warehouse', '$20.00'], ['Cem Aydin', 'Warehouse', '$19.25'], ['Idris Bello', 'Warehouse', '$20.00'], ['Milo Vance', 'Warehouse', '$21.00'], ['Petra Lunde', 'Warehouse', '$20.50'],
      ['Agnes Ruud', 'Mechanic', '$31.00'], ['Felix Amadi', 'Buyer', '$29.50'],
    ],
  },
  paown: { title: 'Who may see what', kind: 'rule', lines: ['A manager may see the pay of their own team, with names. Nobody else\'s.', 'An average of another team is fine if there are at least five people in it. With fewer, everybody can guess who it is.', 'Everything else, and every raise, goes to Lorna.'] },
  padol: {
    title: "Dolores Pike's pay", kind: 'form', lines: ['60 hours on each payday. The right rate is $20.40. Since September, the system has had $21.40.', 'Too much so far: $300.00.'], head: ['Payday', 'Hours', 'Paid', 'Right'],
    rows: [['September 18', '60', '$1,284.00', '$1,224.00'], ['October 2', '60', '$1,284.00', '$1,224.00'], ['October 16', '60', '$1,284.00', '$1,224.00'], ['October 30', '60', '$1,284.00', '$1,224.00'], ['November 13', '60', '$1,284.00', '$1,224.00']],
  },
  pataken: { title: 'When somebody was paid too much', kind: 'rule', lines: ['If it was a mistake in payroll, we may take it back. That is the law in Michigan, and these are the limits:', 'The person gets a letter that explains it, at least one full pay period before the first time.', 'Each time 15% of that day\'s pay at most, before tax.', 'Finish it in the same year if you can. After New Year, the tax becomes complicated.', 'We have six months for it. After we take it, nobody may be left with less than the lowest pay allowed.', 'Only Lorna can decide that somebody may keep it.', 'The next paydays are November 27, December 11 and December 24.'] },
};
