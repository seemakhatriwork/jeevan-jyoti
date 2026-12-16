import type { Content } from './pages/content.component';

export const pages: Record<string, Content> = {
  'hi': {
    lang: 'hi',
    heading: 'तांबे और पीतल के बर्तन साफ करने का पाउडर',
    seoTitle: 'तांबा पीतल साफ करने का पाउडर',
    description: 'तांबे और पीतल के बर्तन चमकाने के लिए जीवन ज्योति शाइनिंग पाउडर। 30 ग्राम से 1 किलो तक के पैक का दाम या खुले पाउडर का थोक भाव पूछें।',
  },
  'bulk-orders': {
    heading: 'Wholesale metal shining powder for shops and distributors',
    seoTitle: 'Wholesale Brass & Copper Cleaning Powder',
    description: 'Request wholesale prices for Jeevan Jyoti brass and copper cleaning powder directly from Shree Dev Industries, Beawar, India. Choose retail packs or loose powder.',
    sections: [
      {heading:'What is the wholesale price and minimum order (MOQ)?',text:'Ask for a price per pack for packaged stock or a price per kg for loose powder. Include your quantity and delivery PIN code so we can confirm the minimum order, freight and dispatch date for your location.'},
      {heading:'Choose retail packs or loose powder',text:'Retailers and distributors can enquire about 30 g, 50 g, 100 g, 150 g, 200 g and 1 kg packs. For loose original or white powder, specify the total weight in kilograms. For packaged orders, share the preferred pack size and number of packs.'},
      {heading:'Can I order 100 g and 150 g packs together?',text:'Include the number of 100 g and 150 g packs you want in the same enquiry. Sales can confirm which variants are available, how the packs are supplied and the minimum order for each size.'},
      {heading:'Example enquiry for a puja supply shop',text:'“I run a shop in Jaipur, PIN 302001. Please quote for 24 original 100 g pouches and 12 original 200 g pouches. What is the minimum order for each size, and is delivery included?”'},
      {heading:'Ordering from outside India?',text:'Send the destination country, city, postal code and quantity. Ask our team to confirm whether supply to your location is possible before you place an order.'}
    ],
    links:[['Request a loose powder price per kg','/contact?type=bulk&pack=loose'],['Check the price of one pack','/#packing'],['Meet the metal shining powder manufacturer','/about']],
    action:['Request a wholesale quote','/contact?type=bulk']
  },
  'care/metal-finishes': {
    heading: 'Can I use cleaning powder on this metal finish?',
    seoTitle: 'Metal Cleaning Powder for Brass, Copper & Coated Utensils',
    description: 'Check whether your brass or copper utensil, diya or puja article has bare metal, lacquer, plating or kalai before using polishing powder.',
    sections: [
      {heading:'Plain brass or copper',text:'For an item whose maker allows polishing, follow the Jeevan Jyoti pack directions. Work gently and rinse the treated surface with clean water as directed.'},
      {heading:'Lacquer, paint and plating',text:'A decorative coating or thin plating can change how the article should be cleaned. Use the article maker’s instructions and ask them before applying a polishing powder.'},
      {heading:'Kalai and surfaces that touch food or water',text:'The inside of a copper or brass vessel may have a tin lining or another finish. Follow the vessel maker’s instructions for the inside surface. Check the outside separately.'},
      {heading:'Antique or unknown finishes',text:'If you are unsure about a piece’s finish or want to preserve its patina, ask the maker or a specialist before cleaning it.'}
    ],
    links:[['Brass diya and puja care','/care/brass-diya'],['Copper lota care','/care/copper-lota']],
    action:['Ask about your metal article','/contact?type=question']
  },
  'care/brass-diya': {
    heading: 'How to clean a brass diya and puja utensils',
    description: 'Learn how to clean a brass diya, puja thali, bell or kalash and when to check for plating, lacquer or a painted finish.',
    sections: [
      {heading:'Let the diya cool',text:'Remove the wick and any leftover oil once the diya is cool. Look for a coating, painted decoration or an antique finish before choosing a cleaner.'},
      {heading:'Follow the pack directions',text:'For a suitable uncoated brass surface, apply Jeevan Jyoti as directed on the pouch and rub gently. Check with the maker first if the finish is unfamiliar or delicate.'},
      {heading:'Rinse with clean water',text:'Wash away any remaining powder as directed. Let the diya dry before adding fresh oil and a wick.'}
    ],
    links:[['Check which metal finishes you can clean','/care/metal-finishes'],['See the cleaning powder','/#product']]
  },
  'care/copper-lota': {
    heading: 'How to clean a copper lota',
    description: 'Learn what to check before cleaning a copper lota, how to follow the powder directions, and how to rinse your copper vessel after use.',
    sections: [
      {heading:'Check the surface first',text:'Look for lacquer, plating or a lining. When the vessel is used for drinking or food, follow the vessel maker’s care instructions for the inside surface.'},
      {heading:'Rub gently where suitable',text:'Use Jeevan Jyoti only on surfaces covered by the pack instructions. Apply it as directed and use light pressure. Ask the vessel maker before cleaning a delicate or decorative finish.'},
      {heading:'Rinse thoroughly',text:'Wash the treated surface with clean water as directed on the label so powder residue is removed.'}
    ],
    links:[['Check which metal finishes you can clean','/care/metal-finishes'],['See the cleaning powder','/#product']]
  },
  about: {
    heading: 'Metal shining powder manufacturer in India',
    seoTitle: 'Metal Shining Powder Manufacturer in India',
    description: 'Shree Dev Industries makes Jeevan Jyoti Shining Powder in Beawar, Rajasthan, India. Contact the manufacturer for brass and copper cleaning powder in packs or loose.',
    sections: [
      {heading:'Buying directly from Shree Dev Industries',text:'For a single pouch, tell us your pack size and PIN code so we can check local availability. For a shop or distribution business, send your pack quantities or loose weight for a wholesale quote.'},
      {heading:'Manufacturer address in Beawar',text:'Shree Dev Industries, First Floor, Khasra No. 693/306, Behind Dungari Mata Mandir, Village Mediya, Makreda Road, Beawar, Rajasthan 305901, India.'},
      {heading:'Enquiries for Beawar buyers',text:'Call Shree Dev Industries on +91 99289 37111 to ask about Jeevan Jyoti pack sizes, availability and ordering in Beawar. For shop or distributor orders, share the pack size and quantity you need.'}
    ],
    links: [['See Jeevan Jyoti pack sizes', '/#packing'], ['Request wholesale and bulk pricing', '/bulk-orders']],
    action: ['Contact sales', '/contact']
  },
  privacy: {
    heading: 'Enquiry privacy',
    description: 'Shree Dev Industries uses the information you submit to respond, prepare quotes and track order follow-up.',
    details: ['Authorized sales staff can review your contact details, requirement and follow-up records. If you contact us through WhatsApp or pay using Razorpay, those services handle information under their own terms.', 'Email shreedevbwr@gmail.com to request a correction or deletion.']
  },
  'hi/thanks': {
    lang: 'hi',
    heading: 'आपकी पूछताछ मिल गई है',
    description: 'श्री देव इंडस्ट्रीज़ आपके दिए हुए संपर्क विवरण पर आपसे बात करेगी।',
    action: ['मुख्य पृष्ठ पर लौटें','/hi']
  },
  thanks: {
    heading: 'Enquiry received',
    description: 'Shree Dev Industries will use the contact details you supplied to follow up on your request.',
    action: ['Return home', '/']
  }
};
