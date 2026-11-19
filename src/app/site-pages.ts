import type { Content } from './pages/content.component';

export const pages: Record<string, Content> = {
  product: {
    heading: 'Jeevan Jyoti metal shining powder',
    description: 'A metal cleaning and polishing powder manufactured by Shree Dev Industries in Beawar.',
    details: ['Enquire for brass, copper, silver, steel, aluminium, iron or bronze articles. For coated, antique or delicate items, check suitability and follow the instructions on the pack.', 'Share the quantity and delivery location for a quote.'],
    action: ['Request an order', '/contact?type=order'],
    image: true
  },
  bulk: {
    heading: 'Loose and bulk metal polishing powder',
    description: 'Source Jeevan Jyoti Shining Powder from its manufacturer, Shree Dev Industries. We supply across India and Nepal.',
    details: ['Tell us the weight, destination and intended use. Include expected monthly requirements for repeat supply.', 'The sales team will confirm availability, minimum order quantity, price, freight and dispatch.'],
    action: ['Request a bulk quote', '/contact?type=bulk']
  },
  dealership: {
    heading: 'Jeevan Jyoti dealership enquiries',
    description: 'Discuss branded packs or repeat supply for your market.',
    details: ['Tell us where you operate, your retail or wholesale channels and the estimated requirement. Our team will discuss supply formats, delivery and commercial terms with you.'],
    action: ['Send a dealership enquiry', '/contact?type=dealer']
  },
  nepal: {
    heading: 'Jeevan Jyoti supply in Nepal',
    description: 'Shree Dev Industries supplies Jeevan Jyoti Shining Powder to Nepal.',
    details: ['Share your city or district, buyer type and required weight. Sales will confirm the available ordering route, freight and payment terms for your destination.'],
    action: ['Enquire about Nepal supply', '/contact?type=bulk&country=Nepal']
  },
  about: {
    heading: 'Shree Dev Industries',
    description: 'Manufacturer of Jeevan Jyoti Shining Powder in Beawar, Rajasthan, India.',
    details: ['We handle household order enquiries, loose and bulk sales, and dealership requirements across India and Nepal.'],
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
