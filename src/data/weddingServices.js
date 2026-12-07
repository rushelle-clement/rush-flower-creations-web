// Wedding Services — other businesses we recommend for the rest of the wedding day.
// To add one: put its logo and photos in /public/images/services/ and add an entry below.
// A business links to its website (url) or, without one, to a WhatsApp chat
// (whatsapp, international format without "+"). The number opens in the chat; it isn't printed on the page.

export const weddingServices = [
  {
    id: 'eventinvito',
    name: 'EventInvito',
    kind: 'Digital wedding invitations',
    place: 'Online · Sri Lanka',
    url: 'https://eventinvito.vercel.app/',
    logo: '/images/services/eventinvito-logo.png',
    about:
      'Beautiful animated digital invitations for weddings, engagements, homecomings and birthdays — with a personal link for every guest and all your RSVPs counted in one place.',
    offers: ['Animated invitations', 'Personal guest links', 'Online RSVP', 'Guest list & stats', 'Printed cards with QR'],
    photos: [
      { src: '/images/services/ei-cards.webp', alt: 'EventInvito wedding, birthday and corporate invitation designs' },
      { src: '/images/services/ei-card-phone.webp', alt: 'A wedding invitation open on a phone' },
      { src: '/images/services/ei-guest-links.webp', alt: 'Personal invitation links for each guest' },
      { src: '/images/services/ei-rsvp.webp', alt: 'Live RSVP dashboard showing who is attending' },
    ],
    cta: 'Create your invitation',
  },
  {
    id: 'drone',
    name: 'Drone Photography & Videography',
    kind: 'By Praveen Manukulasooriya',
    whatsapp: '94719954214',
    about:
      'Aerial photos and video of your wedding day — the venue, the arrival, the whole celebration from above — captured with a DJI drone. Also available for events and properties.',
    offers: ['Aerial views', 'Events', 'Properties', 'Special moments'],
    photos: [{ src: '/images/services/drone-flyer.webp', alt: 'Drone Photography & Videography flyer by Praveen Manukulasooriya' }],
  },
]
