import { EDUBAWARE_FOUNDING_SEATS, EDUBAWARE_PRICE, EDUBAWARE_REFUND_DAYS } from '../consts';

// One source for the visible questions and the search data, so they can never disagree.
export const EDUBAWARE_FAQ = [
  {
    q: 'Do I need to be technical?',
    a: 'No. You click, type and read. The lessons use plain words, and you never have to write code.',
  },
  {
    q: 'Why pay when there are free videos?',
    a: 'Videos can teach you the method. You pay me to look at your own work, sit in the same chat and give you one fix each week.',
  },
  {
    q: 'Can I try it before I pay?',
    a: `Every lesson is in the paid seat, and your first payment is refundable: email me within ${EDUBAWARE_REFUND_DAYS} days and I refund it in full. If you want the method first, Jake Van Clief teaches it free in Clief Notes.`,
  },
  {
    q: 'Are all the lessons ready?',
    a: `Not yet. The first lessons are ready, and I finish the last three with the first group. That is why this is the founding price, ${EDUBAWARE_PRICE} a month, locked for as long as you stay subscribed. The price will rise for later members.`,
  },
  {
    q: 'What kind of weekly task works best?',
    a: 'Something you repeat every week with mostly the same steps, like quotes, invoices, job notes or follow-up emails.',
  },
  {
    q: 'How much of your time do I get?',
    a: `This is a course with a teacher, not private coaching. The AI coach is there whenever you work. I read your work, give you one fix each week and join your chat when you need a person. That is why I am keeping it to ${EDUBAWARE_FOUNDING_SEATS} founding seats.`,
  },
  {
    q: 'Can I learn with someone else?',
    a: 'Yes. Two or more paid seats get one shared room, where you learn in the same chat at the same time with the AI coach and me. If your company wants its team working on projects together, that is AI the vL Way for Teams.',
  },
  {
    q: 'What if it is not for me?',
    a: `Email me within ${EDUBAWARE_REFUND_DAYS} days of your first payment and I refund it in full. When the last three lessons open, founding members get another ${EDUBAWARE_REFUND_DAYS} days to ask for a refund of their latest monthly payment. You can cancel any time.`,
  },
] as const;
