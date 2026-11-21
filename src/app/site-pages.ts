import type { Content } from './pages/content.component';

export const pages: Record<string, Content> = {
  product: {
    heading: 'Jeevan Jyoti metal shining powder',
    description: 'A metal cleaning and polishing powder manufactured by Shree Dev Industries in Beawar.',
    details: ['Enquire for brass, copper, silver, steel, aluminium, iron or bronze articles. For coated, antique or delicate items, check suitability and follow the instructions on the pack.', 'Share the quantity and delivery location for a quote.'],
    action: ['Request an order', '/contact?type=order'],
    image: true
  },
  about: {
    heading: 'Shree Dev Industries',
    description: 'Manufacturer of Jeevan Jyoti Shining Powder in Beawar, Rajasthan, India.',
    details: ['Contact our sales team for product information, availability, pricing and delivery.'],
    action: ['Contact sales', '/contact']
  },
  privacy: {
    heading: 'Enquiry privacy',
    description: 'Shree Dev Industries uses the information you submit to respond, prepare quotes and track order follow-up.',
    details: ['Authorized sales staff can review your contact details, requirement and follow-up records. If you contact us through WhatsApp or pay using Razorpay, those services handle information under their own terms.', 'Email shreedevbwr@gmail.com to request a correction or deletion.']
  },
  thanks: {
    heading: 'Enquiry received',
    description: 'Shree Dev Industries will use the contact details you supplied to follow up on your request.',
    action: ['Return home', '/']
  }
};
