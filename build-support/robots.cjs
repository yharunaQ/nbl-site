const fs = require('node:fs');
const production = process.env.VERCEL_ENV === 'production';
fs.writeFileSync('public/robots.txt', production ? 'User-agent: *\nAllow: /\nSitemap: https://nextbeinglab.org/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n');
