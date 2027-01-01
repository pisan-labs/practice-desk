/** What is on the dispatcher's desk from Wednesday to Tuesday. Polly is given these, word for word. */
import type { DeskFile } from '../types';

export const DISPATCH_FILES: Readonly<Record<string, DeskFile>> = {
  // Wednesday
  dikent: {
    title: 'Text from Kalani, truck 2', kind: 'email', lines: [
      'Wednesday, December 2, 1:20 PM, from Kent',
      '"My appointment was at 12:30. I was at the gate at 11:45. There are still two trucks before me, and nobody has touched my load. They say that it takes three hours once they start. Do we get paid for this?"',
    ],
  },
  dirate: {
    title: 'The paper for the Kent load', kind: 'rule', lines: [
      'From Halyard Freight. They gave us this load, and they pay us.',
      'Waiting: the first two hours are free. They begin at the time of the appointment, or when the truck arrives, if that is later.',
      'After that, we pay $30 for each half hour, also for one that has only begun.',
      'It ends at the time that the receiver has signed for.',
      'We pay only if you email us before the two free hours are over: waiting@halyard.example. Please don\'t phone about waiting.',
    ],
  },
  ditomorrow: {
    title: 'Loads and drivers for tomorrow', kind: 'form', lines: [
      'Printed today at 11:00 AM. The other seven trucks have their loads already.',
      'Load 1: cans, from Lewiston to our yard. Starts in Spokane at 5:00 AM. 4 hours of driving, 4 hours of other work.',
      'Load 2: coffee, from Kent to Spokane. Starts in Kent at 2:00 AM. 6 hours of driving, 2 hours of other work. The shipper could also do 6:00 AM, if we phone before 4:00 today.',
      'Load 3: paint, from Spokane to Pasco, then on to Yakima. Starts in Spokane at 6:00 AM. 5 hours of driving, 7 hours of other work.',
      'Load 4: seed, from Spokane to Pullman. Starts in Spokane at 7:00 AM. 4 hours of driving, 2 hours of other work.',
    ], head: ['Driver', 'Where', 'Work ends today', 'Hours left in the 70'],
    rows: [['Dagny', 'Spokane', '8:30 PM', '11'], ['Kalani', 'Kent', '2:00 PM', '30'], ['Mirela', 'Spokane', '5:00 PM', '9'], ['Selam', 'Spokane', '8:00 PM', '41']],
  },
  dihos: {
    title: 'Hours', kind: 'rule', lines: [
      'Before work starts: 10 hours off, in one piece. We don\'t split them.',
      'Then at most 11 hours of driving. Nobody drives after the 14th hour from the start of work, whatever they did in between.',
      'After 8 hours of driving: 30 minutes without driving.',
      'At most 70 hours of work in 8 days.',
      'With us, waiting at a dock is work.',
      'Driving the truck back after a load is work, too. It is never private time.',
    ],
  },
  disnake: {
    title: 'Email from Snakebend Packing', kind: 'email', lines: [
      'To: Redfern Haulage',
      '"We have a place for your truck with the boxes on Thursday, December 3, at 1:00 PM. We close the gate at 1:30. After that, the next free place is on Monday."',
      'Snakebend Packing, Ontario, Oregon',
      'Note from our side: Hoang, truck 7. Loaded already. Starts from our yard in Spokane.',
    ],
  },
  dijosefa: {
    title: 'Text from Josefa, truck 4', kind: 'email', lines: [
      'Wednesday, December 2, 1:10 PM',
      '"Truck 4 is dead. I am all right, and I am parked at the truck stop in Ritzville. Zdenek from our shop says that it is a hose. They can be here with a new one around 6:00."',
      '"The trailer is fine. It has the flour for Ostby Bakery in Yakima. They expect me at 5:00. Their dock is open until 8:00."',
    ],
  },
  diwhere: {
    title: 'Where the trucks are', kind: 'form', lines: [
      'Wednesday, December 2, 1:15 PM. Only the trucks that are near.',
      'Another truck can pull the trailer, if it has no load of its own. The change takes 30 minutes.',
      'From Ritzville to Yakima: 2 hours 30 minutes.',
    ], head: ['Driver', 'Where', 'Load', 'May still drive today', 'To Ritzville'],
    rows: [['Dagny', 'Moses Lake', 'empty', '2 h 15 min', '45 min'], ['Oriol', 'Spokane, our yard', 'empty', '7 h', '1 h'], ['Selam', 'Ritzville', 'full', '4 h', 'there now'], ['Yohannes', 'Ellensburg', 'empty', '6 h 30 min', '1 h 45 min']],
  },
  dimill: {
    title: 'Email from Larkspur Seed, Pullman', kind: 'email', lines: [
      '"Our road is closed until Friday. They are working on a water pipe. So your truck can take Mill Street tomorrow, under the railroad. The sign on the bridge says 13 feet 10 inches."',
      '"It is a nice smooth street now. They put new blacktop on top of the old one in October."',
      '"The other way is the Grain Road. There are no bridges on it, but it takes 25 minutes longer."',
    ],
  },
  disize: {
    title: 'How big our trucks are', kind: 'rule', lines: [
      'Height: 13 feet 6 inches, loaded or empty. Length: 72 feet.',
      'Under a bridge, we want at least 3 inches of space.',
      'If nobody knows for certain, we take another road. A truck like ours can\'t turn around in front of a bridge.',
    ],
  },

  // Thursday
  diyohannes: {
    title: 'Yohannes, truck 10', kind: 'note', lines: [
      'Text, 2:31 PM: "I am parked in North Bend. Trucks come down from the pass with ice on their mirrors. I have chains. But one driver says that you can\'t see the lane, and I don\'t want to go up in this."',
      "The state's page for Snoqualmie Pass, from 11:00 AM: Open. Light snow. Chains on all trucks. Next news at 5:00 PM.",
      'The load: heaters for a store in Moses Lake. They expect them tonight at 8:00. From North Bend, it is 2 hours 30 minutes.',
    ],
  },
  diticket: {
    title: 'What truck 6 weighs', kind: 'form', lines: [
      'Scale at the truck stop in Post Falls, Idaho. Thursday, December 3, 2:20 PM.',
      'Note from Oriol: "My tanks are nearly empty. I fill up here now, 120 gallons, and then I go to Missoula. All good?"',
    ], head: ['Axles', 'Pounds'],
    rows: [['Front', '11,900'], ['Drive axles, both', '35,200'], ['Trailer axles, both', '30,700'], ['All together', '77,800']],
  },
  dilimits: {
    title: 'Weight', kind: 'rule', lines: [
      'All together: at most 80,000 pounds. Front: at most 12,000.',
      'The two drive axles: at most 34,000 together. The two trailer axles: the same.',
      "Too much on the drive axles? The driver moves the trailer's wheels forward. Each hole takes about 400 pounds off the drive axles, and puts them on the trailer axles.",
      'A gallon of diesel weighs about 7 pounds. We count all of it on the drive axles.',
      'After every change: weigh again before the truck goes on.',
    ],
  },
  diselam: {
    title: 'Three texts from Selam, truck 1', kind: 'email', lines: [
      '2:35 PM: "MT in Pasco 1410. POD signed, clean."',
      '2:37 PM: "DH to Yak now, 90 mi. PU there Fri 0700. HOS OK."',
      '2:38 PM: "FYI trl 22: 1 brk lt + R rear mkr lt out again. Rolling."',
    ],
  },
  diseals: {
    title: 'Two papers about one load', kind: 'form', lines: ['Cans from Almanor Foods in Lewiston. Mirela brought them to our yard today, in truck 5.'], head: ['', 'Paper from Almanor Foods', 'Paper from our yard'],
    rows: [['Pallets', '24', '22. Two are missing.'], ['Counted by', 'the shipper', 'Farid'], ['Seal on the door', 'No. 0048217', 'No. 30952, not broken'], ['Time', 'left at 9:40 AM', 'arrived at 12:50 PM'], ['Driver', '"I did not see the loading. Mirela"', '"Received as written. Mirela"']],
  },

  // Friday
  dirichmail: {
    title: 'Email from Ternwood Freight', kind: 'email', lines: [
      'From: loads@ternwood-freight.example. Friday, December 4, 1:50 PM',
      '"I have a load that must go today! Spokane to Portland, 350 miles. 11 pallets of phones. I pay $3,600."',
      '"Loading is at 4:30. Send me the name of your driver and the number of the truck, and I send you the address. Fastest is my cell, 555-0119."',
      'Our note: the usual price for Spokane to Portland is about $1,100 this week. We have never worked for Ternwood.',
    ],
  },
  dilist: {
    title: 'The federal list of brokers', kind: 'card', lines: [
      'Ternwood Freight, Tacoma, Washington.',
      'May work as a broker: yes, since 2011.',
      'Phone: 555-0162.',
      'Written on the card by Anatol: "New to us? Then we phone them first, with the number from this list."',
    ],
  },
  dioffers: {
    title: 'Three offers for truck 1', kind: 'form', lines: ['For Monday and Tuesday. It can take only one of them, and there is nothing else for those two days. After each one, it comes back to our yard empty.', 'Diesel today: $5.40 a gallon.'], head: ['To', 'Pays', 'Miles with the load', 'Miles back, empty'],
    rows: [['Boise', '$2,310', '430', '430'], ['Kent', '$1,610', '280', '280'], ['Missoula', '$1,180', '200', '200']],
  },
  dicost: {
    title: 'What a mile costs us', kind: 'rule', lines: [
      'Made in February. Diesel cost $4.20 a gallon then.',
      'One mile costs $2.25, with a load or without.',
      'When diesel goes up by 6 cents a gallon, a mile costs 1 cent more.',
    ],
  },
  ditavita: {
    title: 'Text from Tavita, truck 11', kind: 'email', lines: [
      'Friday, December 4, 2:35 PM, from Pendleton, Oregon',
      '"They are still unloading me. They say that I am empty at 3:45. I started work at 5:00 this morning, and I have driven 3 hours and 30 minutes."',
      '"You said that I would be home tonight. My mother flies back to Samoa at 6:00 tomorrow morning, and I don\'t know when I will see her again."',
      'From Pendleton to our yard: 3 hours 30 minutes. On the way: the truck stop in Ritzville, 1 hour before our yard, and the one in Sprague, 40 minutes before it.',
    ],
  },
  dicold: {
    title: 'Trailer 19, yogurt', kind: 'form', lines: [
      'From Osprey Creek Dairy, for Steelhead Market. On the paper: "Keep it between 34 and 38 degrees."',
      'Text from Kalani, 2:30 PM: "The cooler had stopped. I saw it at 1:00, and started it again. It is fine now, and the cups feel cold. I am at Steelhead Market, and they want to unload at 3:30."',
    ], head: ['Friday', 'Air in the trailer'],
    rows: [['10:00 AM', '35'], ['11:00 AM', '36'], ['12:00 noon', '47'], ['1:00 PM', '51'], ['2:00 PM', '43'], ['2:30 PM', '36']],
  },
  diwarmr: {
    title: 'When food got too warm', kind: 'rule', lines: [
      'Nobody here decides if it is still good. Not us, not the driver, and not the store.',
      'The shipper has somebody who is trained for that. They decide, and we want it in writing.',
      'Tell the shipper at once. Send all the numbers, also the bad ones.',
      'Until then, it stays in the trailer: cold, and with the doors closed.',
    ],
  },

  // Monday
  dihoang: {
    title: 'Text from Hoang, truck 7', kind: 'email', lines: [
      "Monday, December 7, 2:25 PM, from Coeur d'Alene, Idaho",
      '"Nobody is hurt. At 1:45, I turned right from Fourth Street, and my trailer hit a parked pickup. Nobody was in it. Its back wheel is bent, so it was towed away. The police gave me a ticket for the turn. The light on my trailer is broken, too."',
      '"It was all my fault. I am so sorry. I have pictures. I am still here, and I can\'t stop shaking. What do I do now? There is a clinic across the street. They do tests for drivers until 3:30."',
    ],
  },
  diafter: {
    title: 'After an accident', kind: 'rule', lines: [
      'First: is everybody all right?',
      'Was a car so damaged that it was towed, and did our driver get a ticket for it? Then the driver needs a test for alcohol and a test for drugs. That is the law, and no punishment.',
      'Alcohol: within 2 hours. If it is later, we write down why. After 8 hours, it is too late. Drugs: within 32 hours.',
      'Nobody drives after that on the same day. We get the driver and the truck.',
      'The report says what happened, when and where. It doesn\'t say whose fault it was.',
    ],
  },
  dibohdan: {
    title: 'Bohdan, truck 8', kind: 'note', lines: [
      'The load: food for 400 families, for the Copper Street Pantry in Butte.',
      'Text, 1:40 PM: "In Missoula now. Butte tonight, no problem."',
      'Text, 1:42 PM: "In Missoula now. Butte tonight, no problem."',
      'Text, 2:30 PM: "I can make it. Dont worry. Still have that cold, took something for it at lunch. what street was it in Butte"',
      'The log: work began at 6:30 AM. 4 hours of driving so far. May drive until 8:30 PM. From Missoula to Butte: 2 hours.',
      'Perpetua, from the pantry: "We pack on Tuesday at 5:00 in the afternoon. But tonight would be lovely!"',
    ],
  },
  disigned: {
    title: 'Paper from Kent, signed', kind: 'form', lines: [
      'Wednesday, December 2. Truck 2, Kalani.',
      'Appointment: 12:30 PM. Truck at the gate: 11:45 AM.',
      'Unloaded: 4:50 PM. Signed by the receiver.',
      'In pencil, from Kalani: "Drove off at 5:20. I had to look for the person with the stamp."',
    ],
  },
  ditrips: {
    title: 'Truck 9 in November', kind: 'form', lines: [
      'Odometer: 412,310 miles on November 1, and 414,930 miles on November 30.',
      'Diesel: November 6, Ellensburg, Washington. November 12, Missoula, Montana. November 18, Pendleton, Oregon. November 24, Yakima, Washington.',
      'Every trip starts and ends in Spokane. The miles are for both ways.',
    ], head: ['Day', 'To', 'Washington', 'Idaho', 'Montana', 'Oregon'],
    rows: [['Nov 3', 'Missoula', '36', '148', '216', '0'], ['Nov 6', 'Kent', '560', '0', '0', '0'], ['Nov 10', 'Lewiston', '204', '6', '0', '0'], ['Nov 12', 'Butte', '36', '148', '456', '0'], ['Nov 24', 'Yakima', '400', '0', '0', '0']],
  },

  // Tuesday
  disteel: {
    title: 'Email from Steelhead Market', kind: 'email', lines: [
      '"Anatol says that you are on time 90% of the time. We would like to know something else. How often were you at our dock at the time that we had first agreed on? Up to 15 minutes late is fine. We plan our people by it."',
      'Below: our list for November.',
    ], head: ['Day', 'First agreed', 'Then moved to', 'Arrived'],
    rows: [['Nov 3', '8:00 AM', '', '7:50 AM'], ['Nov 5', '8:00 AM', '', '8:10 AM'], ['Nov 9', '9:00 AM', '1:00 PM', '12:45 PM'], ['Nov 12', '8:00 AM', '', '7:55 AM'], ['Nov 13', '8:00 AM', '', '8:50 AM'], ['Nov 16', '9:00 AM', '11:00 AM', '10:50 AM'], ['Nov 18', '8:00 AM', '', '8:05 AM'], ['Nov 20', '8:00 AM', '', '7:40 AM'], ['Nov 24', '9:00 AM', '2:00 PM', '1:55 PM'], ['Nov 30', '8:00 AM', '', '8:15 AM']],
  },
  diyearly: {
    title: 'When each truck was inspected', kind: 'form', lines: ['Printed on Monday, December 7.'], head: ['Truck', 'Last inspected', 'Next trip'],
    rows: [['1', 'Feb 10, 2026', 'Wed, Pasco'], ['2', 'Jan 20, 2026', 'Wed, Kent'], ['3', 'Dec 4, 2025', 'none'], ['4', 'Jun 16, 2026', 'Thu, Yakima'], ['5', 'Jan 14, 2026', 'Wed, Lewiston'], ['6', 'Dec 10, 2025', 'Wed to Fri, Boise'], ['7', 'Mar 3, 2026', 'none'], ['8', 'Jan 27, 2026', 'Wed, home from Butte'], ['9', 'Sep 8, 2026', 'Thu, Missoula'], ['10', 'Jan 8, 2026', 'Wed, Moses Lake'], ['11', 'Apr 21, 2026', 'Wed, Yakima']],
  },
  disticker: {
    title: 'The yearly inspection', kind: 'rule', lines: [
      'Each truck is inspected once a year. We count to the day: inspected on March 5, good through March 4 of the next year.',
      'Without it, a truck doesn\'t leave the yard.',
      'It has to be good for the whole trip, until the truck is back here.',
      'The inspector comes on Tuesdays, and can do two trucks.',
    ],
  },
  disee: {
    title: 'Email from Ostby Bakery', kind: 'email', lines: [
      '"We love how you saved our flour last week. But we don\'t want to sit by the phone again. Could you send us a link, so that we can see truck 11 at any time? Also at night and on the weekend, please. Then we never have to bother you."',
      'Ostby Bakery, Yakima',
    ],
  },
  diboard: {
    title: 'The board, Tuesday, 1:00 PM', kind: 'form', lines: ['Only the trucks that are out, or that leave before 8:00 tomorrow.'], head: ['Truck', 'Who and where', 'What is next', 'Sleeps until'],
    rows: [['2', 'Kalani, on the road to our yard', 'Here around 5:00 PM, then home', 'Wed, 6:00 AM'], ['5', 'Mirela, at home', 'Lewiston, Wed, 7:00 AM', 'Wed, 5:30 AM'], ['6', 'Oriol, at home', 'Boise, Wed, 5:00 AM', 'Wed, 3:30 AM'], ['8', 'Bohdan, in Butte. Empty since 11:40 AM', 'Home to Spokane, Wed', ''], ['10', 'Yohannes, in Kent', 'Loads tonight, 9:00 PM', 'Tue, 8:00 PM'], ['11', 'Tavita, at home', 'Yakima, Wed, 6:00 AM', 'Wed, 4:30 AM']],
  },
  dineeds: {
    title: 'What the night needs to know', kind: 'rule', lines: [
      'For each truck: who, where, and what is next.',
      'For each driver: until when they sleep. Nobody phones them before that. A customer can wait, and sleep can\'t.',
      'Only what is true at 4:00. An old plan is worse than none.',
      'It has to fit on one page.',
    ],
  },
};
