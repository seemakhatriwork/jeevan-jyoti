import type { Content } from './pages/content.component';

export const pages: Record<string, Content> = {
  product: {
    heading: 'Brass and copper cleaning powder',
    seoTitle: 'Brass & Copper Cleaning Powder',
    description: 'Jeevan Jyoti Shining Powder is a metal cleaning and polishing powder from Shree Dev Industries for brass, copper and other everyday metal articles.',
    details: ['Ask about use on brass, copper, silver, steel, aluminium, iron or bronze articles. Check the finish and follow the instructions on the pack.', 'To enquire from outside India, share the quantity, city and country. Sales will confirm whether supply is available for your destination.'],
    links: [['How to clean a brass diya', '/care/brass-diya'], ['How to clean a copper lota', '/care/copper-lota']],
    action: ['Ask about Jeevan Jyoti', '/contact?type=order'],
    image: true
  },
  'care/brass-diya': {
    heading: 'How to clean a brass diya',
    description: 'A short Jeevan Jyoti care guide for brass diyas and other brass puja items, with tips for checking the finish and rinsing the piece.',
    sections: [
      {heading:'Let the diya cool',text:'Remove the wick and any leftover oil once the diya is cool. Look for a coating, painted decoration or an antique finish before choosing a cleaner.'},
      {heading:'Follow the pack directions',text:'For a suitable uncoated brass surface, apply Jeevan Jyoti as directed on the pouch and rub gently. Check with the maker first if the finish is unfamiliar or delicate.'},
      {heading:'Rinse with clean water',text:'Wash away any remaining powder as directed. Let the diya dry before adding fresh oil and a wick.'}
    ],
    links:[['Watch the brass puja metalware film','/watch/brass-pooja-metalware'],['See the cleaning powder','/product']]
  },
  'care/copper-lota': {
    heading: 'How to clean a copper lota',
    description: 'Learn what to check before cleaning a copper lota, how to follow the powder directions, and how to rinse your copper vessel after use.',
    sections: [
      {heading:'Check the surface first',text:'Look for lacquer, plating or a lining. When the vessel is used for drinking or food, follow the vessel maker’s care instructions for the inside surface.'},
      {heading:'Rub gently where suitable',text:'Use Jeevan Jyoti only on surfaces covered by the pack instructions. Apply it as directed and use light pressure. Ask the vessel maker before cleaning a delicate or decorative finish.'},
      {heading:'Rinse thoroughly',text:'Wash the treated surface with clean water as directed on the label so powder residue is removed.'}
    ],
    links:[['Watch a copper vessel being shaped','/watch/hammered-copperware'],['See the cleaning powder','/product']]
  },
  'watch/brass-pooja-metalware': {
    heading: 'Brass puja metalware',
    description: 'A short film showing engraved brass-toned puja vessels and spoons arranged on a traditional tray.',
    video: {file:'/assets/media/brass-pooja-metalware.mp4',poster:'/assets/images/brass-pooja-metalware.jpg'},
    links: [['Read the brass diya care guide','/care/brass-diya']]
  },
  'watch/hammered-copperware': {
    heading: 'Hammered copperware',
    description: 'A short close-up film of copper vessels and a metalworker shaping a piece by hand.',
    video: {file:'/assets/media/hammered-copperware.mp4',poster:'/assets/images/hammered-copperware.jpg'},
    links: [['Read the copper lota care guide','/care/copper-lota']]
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
