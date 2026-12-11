export const navLinks = [
  { label: 'Search trains', href: '#search' },
  { label: 'Popular routes', href: '#routes' },
  { label: 'How it works', href: '#how' },
  { label: 'Help', href: '#faq' },
];

export const promises = [
  { id: 'overbook', title: 'Never overbooked', text: 'Every seat is reserved atomically, so two people can never buy the last one.' },
  { id: 'secure', title: 'Secure payments', text: 'Card and mobile banking payments go through SSLCommerz and are verified on our server.' },
  { id: 'paperless', title: 'Paperless tickets', text: 'Your PNR ticket lives in your account. Print it or show it on your phone.' },
];

export const popularRoutes = [
  { id: 1, to: 'Chattogram', bn: 'ঢাকা → চট্টগ্রাম', meta: 'Subarna, Sonar Bangla · from 5h 10m', image: '/images/route-chattogram.png', size: 'large' },
  { id: 2, to: "Cox's Bazar", bn: 'ঢাকা → কক্সবাজার', meta: 'Overnight to the sea · 9h 50m', image: '/images/route-coxs-bazar.png', size: 'wide' },
  { id: 3, to: 'Sylhet', bn: 'ঢাকা → সিলেট', meta: 'Through tea country · 6h 40m', image: '/images/route-sylhet.png', size: 'small' },
  { id: 4, to: 'Rajshahi', bn: 'ঢাকা → রাজশাহী', meta: 'Silk City Express · 6h 15m', image: '/images/route-rajshahi.png', size: 'small' },
];

// Fallback used when the API / database is not running
export const fallbackDepartures = [
  { id: 1, time: '06:15', train: 'Parjotak Express', to: "Cox's Bazar", seatsLeft: 212, status: 'available' },
  { id: 2, time: '06:40', train: 'Parabat Express', to: 'Sylhet', seatsLeft: 88, status: 'available' },
  { id: 3, time: '07:00', train: 'Sonar Bangla Express', to: 'Chattogram', seatsLeft: 9, status: 'low' },
  { id: 4, time: '14:45', train: 'Silk City Express', to: 'Rajshahi', seatsLeft: 140, status: 'available' },
  { id: 5, time: '16:30', train: 'Subarna Express', to: 'Chattogram', seatsLeft: 0, status: 'soldout' },
  { id: 6, time: '22:30', train: "Cox's Bazar Express", to: "Cox's Bazar", seatsLeft: 42, status: 'available' },
];

export const boardingTips = [
  { title: 'Arrive 30 minutes early', text: 'Leave time for traffic and the entrance check.' },
  { title: 'Bring ID for every passenger', text: 'Names on the ticket are matched to an NID, passport or birth certificate.' },
  { title: 'Find your coach', text: 'Your ticket shows the coach letter (KA, KHA, GA) and seat. Coach plates are on each carriage.' },
  { title: 'Boarding at the Airport?', text: 'Many trains also stop at Dhaka Airport (Biman Bandar). Your ticket names your boarding station.' },
];

export const faqs = [
  { q: 'Is my seat guaranteed once I pay?', a: 'Yes. Seats are held for you the moment you continue to payment, and we never sell more seats than a class has. If payment fails or you cancel, the seats are released for others.' },
  { q: 'What is a PNR?', a: 'A PNR is the unique booking reference on your ticket. You need it to look up, print or cancel a booking.' },
  { q: 'Which payment methods are supported?', a: 'bKash, Nagad, Rocket, Visa, Mastercard, Amex and net banking from most Bangladeshi banks, all through SSLCommerz.' },
  { q: 'How many seats can I book at once?', a: 'Up to 4 passengers per booking.' },
  { q: 'Can I pick my coach and seat number?', a: 'Yes. After choosing a train and class you can select seats from the live seat map.' },
  { q: 'How can I get real-time help?', a: 'Chat with RailBondhu AI any time, 24/7, or email support@railbondhu.com.' },
];

export const footerColumns = [
  { title: 'Travel', links: ['Search trains', 'My bookings', 'Create an account'] },
  { title: 'Popular routes', links: ['Dhaka → Chattogram', "Dhaka → Cox's Bazar", 'Dhaka → Sylhet', 'Dhaka → Rajshahi'] },
  { title: 'Help', links: ['How it works', 'FAQ', 'Refund policy'] },
  { title: 'Company', links: ['Privacy policy', 'Terms of service'] },
];
