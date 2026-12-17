import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { contentPages, renderPage } = require('../dist/server/main.js');
const root = resolve('dist/jeevan-jyoti');
const shell = resolve('dist/server/index.shell.html');
let template;
try {
  template = await readFile(shell, 'utf8');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  template = await readFile(resolve(root,'index.html'), 'utf8');
  if (!template.includes('<app-root></app-root>')) throw new Error('Run npm run build to generate a fresh browser shell.');
  await writeFile(shell, template);
}
const productionOrigin = process.env.VERCEL_ENV === 'production' ? 'https://www.jeevanjyotishining.com' : '';
const configuredOrigin = process.env.JJ_PUBLIC_ORIGIN || productionOrigin;
const origin = configuredOrigin ? new URL(configuredOrigin).origin : '';
if (origin && !origin.startsWith('https:')) throw new Error('JJ_PUBLIC_ORIGIN must use HTTPS.');
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const paths = ['', 'product', 'contact', 'hi/contact', ...Object.keys(contentPages), '404'];
const indexable = path => !['thanks','hi/thanks','404'].includes(path);
const homeTitle = 'Jeevan Jyoti Shining Powder | Brass & Copper Cleaning Powder';
const homeDescription = 'Choose Jeevan Jyoti brass and copper cleaning powder for utensils and puja items. Ask about the price of one pack, from 30 g to 1 kg, or request a bulk quote.';
const organization = { '@type':'Organization', '@id':origin+'/#manufacturer', name:'Shree Dev Industries', url:origin+'/about', logo:origin+'/assets/images/SDI-LOGO.png', telephone:'+919928937111', email:'shreedevbwr@gmail.com', address:{'@type':'PostalAddress',streetAddress:'First Floor, Khasra No. 693/306, Behind Dungari Mata Mandir, Village Mediya, Makreda Road', addressLocality:'Beawar',addressRegion:'Rajasthan',postalCode:'305901',addressCountry:'IN'} };
const productImages = ['pouch-hero.png','premium-1kg.jpg','loose-powder.jpg']
  .map(file => origin+'/assets/images/'+file);
const pouchImage = {
  '@type':'ImageObject', '@id':origin+'/#pouch-image', contentUrl:productImages[0],
  width:446, height:510, caption:'Jeevan Jyoti Metal Shining Powder, original 200 g pouch'
};
const website = {
  '@type':'WebSite', '@id':origin+'/#website', url:origin+'/',
  name:'Jeevan Jyoti Shining Powder', alternateName:'Jeevan Jyoti',
  publisher:{'@id':organization['@id']}
};
for (const path of paths) {
  const url = '/' + path;
  const absolute = origin + (path === 'product' ? '/' : url);
  const description = path === 'hi/contact' ? 'जीवन ज्योति पाउडर, थोक खरीद, पैक के आकार या किसी और ज़रूरत के बारे में श्री देव इंडस्ट्रीज़ से पूछें।' : contentPages[path]?.description ?? (path === 'contact' ? 'Contact Shree Dev Industries for Jeevan Jyoti Shining Powder orders and product enquiries.' : homeDescription);
  const page = contentPages[path];
  const productPage = ['', 'product', 'hi'].includes(path);
  const lang = path.startsWith('hi') ? 'hi' : 'en';
  // Buyers request quotes. Google Product snippets require a published offer, review or rating.
  const productInformation = {
    '@type':'WebPage', '@id':absolute+'#webpage', name:page?.heading || 'Jeevan Jyoti Shining Powder',
    url:absolute, description, inLanguage:lang, image:productImages,
    isPartOf:{'@id':website['@id']},
    primaryImageOfPage:{'@id':pouchImage['@id']},
    publisher:{'@id':organization['@id']}
  };
  const schema = origin && (
    page?.comparison ? {'@graph':[website,{
      '@type':'WebPage', '@id':absolute+'#webpage', url:absolute, name:page.heading,
      description, inLanguage:lang, isPartOf:{'@id':website['@id']},
      publisher:{'@id':organization['@id']},
      citation:'https://www.pitambari.com/shop/product/pitambari-shining-powder/'
    },organization]} :
    productPage || path === 'bulk-orders' ? {'@graph':[website,productInformation,pouchImage,organization]} : path === 'about' ? organization : null
  );
  const title = page ? (page.seoTitle || page.heading) + ' | Jeevan Jyoti' :
    path === 'hi/contact' ? 'उत्पाद और ऑर्डर संबंधी पूछताछ | जीवन ज्योति' :
    path === 'contact' ? 'Order and Product Enquiries | Jeevan Jyoti' : homeTitle;
  const alternates = page?.comparison ? [['en','/pitambari-alternative'],['hi','/hi/pitambari-alternative'],['x-default','/pitambari-alternative']] :
    productPage ? [['en', '/'], ['hi', '/hi'], ['x-default', '/']] :
    ['contact', 'hi/contact'].includes(path) ? [['en', '/contact'], ['hi', '/hi/contact'], ['x-default', '/contact']] : [];
  const alternateTags = alternates.map(([language, href]) => `<link rel="alternate" hreflang="${language}" href="${escape(origin+href)}">`).join('');
  const tags = (origin && indexable(path)
    ? `<link rel="canonical" href="${escape(absolute)}">${alternateTags}<meta property="og:url" content="${escape(absolute)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${escape(productImages[0])}"><meta name="twitter:card" content="summary_large_image">`
    : '<meta name="robots" content="noindex,nofollow">') +
    (schema ? '<script type="application/ld+json">' + JSON.stringify({'@context':'https://schema.org', ...schema}).replaceAll('<','\\u003c') + '</script>' : '');
  const document = template.replace(/(<html\b[^>]*\blang=)"en"/, `$1"${lang}"`)
    .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(description)}">${tags}`);
  const rendered = await renderPage(document,url);
  if (!/<h1[ >]/.test(rendered)) throw new Error('Page failed to render ' + url);
  const directory = resolve(root,path === '404' ? '' : path);
  await mkdir(directory,{recursive:true});
  await writeFile(resolve(directory,path === '404' ? '404.html' : 'index.html'),rendered);
}
const sitemap = origin ? paths.filter(path => indexable(path) && path !== 'product').map(path => {
  const images = path === '' ? productImages.map(url =>
    `<image:image><image:loc>${escape(url)}</image:loc></image:image>`
  ).join('') : '';
  return `<url><loc>${escape(origin+'/'+path)}</loc>${images}</url>`;
}).join('\n') : '';
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${sitemap}</urlset>\n`);
await writeFile(resolve(root,'robots.txt'),origin ? `User-agent: *\nDisallow: /admin\nDisallow: /api\n\nUser-agent: OAI-SearchBot\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
