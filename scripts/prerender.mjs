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
const origin = process.env.JJ_PUBLIC_ORIGIN ? new URL(process.env.JJ_PUBLIC_ORIGIN).origin : '';
if (origin && !origin.startsWith('https:')) throw new Error('JJ_PUBLIC_ORIGIN must use HTTPS.');
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const paths = ['', 'contact', ...Object.keys(contentPages), '404'];
const indexable = path => !['thanks','404'].includes(path);
const homeDescription = 'Jeevan Jyoti metal shining powder from Shree Dev Industries, Beawar. Metal care for brass, copper and everyday metal articles. Contact the manufacturer for product and order enquiries.';
const videoPublicationDates = {
  'watch/brass-pooja-metalware': process.env.JJ_BRASS_VIDEO_UPLOAD_DATE,
  'watch/hammered-copperware': process.env.JJ_COPPER_VIDEO_UPLOAD_DATE
};
for (const date of Object.values(videoPublicationDates).filter(Boolean)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10) !== date || Date.parse(date) > Date.now()) {
    throw new Error('Use the actual first video publication date in YYYY-MM-DD format.');
  }
}
const organization = { '@type':'Organization', name:'Shree Dev Industries', url:origin+'/', telephone:'+919928937111', email:'shreedevbwr@gmail.com', address:{'@type':'PostalAddress',streetAddress:'First Floor, Khasra No. 693/306, Behind Dungari Mata Mandir, Village Mediya, Makreda Road', addressLocality:'Beawar',addressRegion:'Rajasthan',postalCode:'305901',addressCountry:'IN'} };
for (const path of paths) {
  const url = '/' + path;
  const absolute = origin + url;
  const description = contentPages[path]?.description ?? (path === 'contact' ? 'Contact Shree Dev Industries for Jeevan Jyoti Shining Powder orders and product enquiries.' : homeDescription);
  const page = contentPages[path];
  const video = page?.video;
  const uploadDate = videoPublicationDates[path];
  const schema = origin && (video && uploadDate ? {
    '@type':'VideoObject', name:page.heading, description, thumbnailUrl:origin+video.poster,
    contentUrl:origin+video.file, uploadDate
  } : path === '' ? organization : path === 'product' ? {
    '@type':'Product', name:'Jeevan Jyoti Shining Powder', description, image:origin+'/assets/images/pouch-hero.png',
    brand:{'@type':'Brand',name:'Jeevan Jyoti'}, manufacturer:organization
  } : null);
  const title = page ? (page.seoTitle || page.heading) + ' | Jeevan Jyoti' :
    path === 'contact' ? 'Order and Product Enquiries | Jeevan Jyoti' : 'Jeevan Jyoti Shining Powder | Shree Dev Industries';
  const tags = (origin && indexable(path) ? `<link rel="canonical" href="${escape(absolute)}"><meta property="og:url" content="${escape(absolute)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${escape(origin+(video?.poster || '/assets/images/pouch-hero.png'))}">` : '<meta name="robots" content="noindex,nofollow">') +
    (schema ? '<script type="application/ld+json">' + JSON.stringify({'@context':'https://schema.org', ...schema}).replaceAll('<','\\u003c') + '</script>' : '');
  const document = template.replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(description)}">${tags}`);
  const rendered = await renderPage(document,url);
  if (!/<h1[ >]/.test(rendered)) throw new Error('Page failed to render ' + url);
  const directory = resolve(root,path === '404' ? '' : path);
  await mkdir(directory,{recursive:true});
  await writeFile(resolve(directory,path === '404' ? '404.html' : 'index.html'),rendered);
}
const sitemap = origin ? paths.filter(indexable).map(path => {
  const page = contentPages[path];
  const video = page?.video;
  const tags = video ? `<video:video><video:thumbnail_loc>${escape(origin+video.poster)}</video:thumbnail_loc><video:title>${escape(page.heading)}</video:title><video:description>${escape(page.description)}</video:description><video:content_loc>${escape(origin+video.file)}</video:content_loc></video:video>` : '';
  return `<url><loc>${escape(origin+'/'+path)}</loc>${tags}</url>`;
}).join('\n') : '';
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${sitemap}</urlset>\n`);
await writeFile(resolve(root,'robots.txt'),origin ? `User-agent: *\nDisallow: /admin\nDisallow: /api\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
