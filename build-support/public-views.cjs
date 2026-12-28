// Run after next build. Only real, enumerated pages can produce a view.
// Never infer a public path from the visitor's URL or from a route pattern.
const fs = require('node:fs');
const path = require('node:path');
const excluded = new Set([
  '/404', '/500', '/search', '/resources/songs/favorites',
  '/editions/winter/venue/tv.html', // companion screen, not a second visit
]);
function publishable(route) {
  return /^\/[a-zA-Z0-9_./-]*$/.test(route) && !route.includes('//') &&
    !route.split('/').some(s => s.startsWith('.') || s.startsWith('_')) &&
    !/^\/(?:api|admin|internal|private|preview|drafts?|account|auth|login)(?:\/|$)/i.test(route) &&
    !excluded.has(route);
}
function prepare(root, checkOnly = false) {
  // Production may serve the checked-in public assets. Prepare locally,
  // then verify the exact inventory in CI before replacing a working release.
  function update(file, data) {
    if (checkOnly) throw Error('Run a local npm run build and include the updated public files: '+path.relative(root, file));
    fs.writeFileSync(file,data);
  }
  const read = name => JSON.parse(fs.readFileSync(path.join(root, '.next', name), 'utf8'));
  const fixed = Object.keys(read('server/pages-manifest.json'));
  const pre = read('prerender-manifest.json');
  const off = new Set([...read('routes-manifest.json').redirects.map(r => r.source), ...pre.notFoundRoutes]);
  const routes = new Set([...fixed, ...Object.keys(pre.routes)].filter(r => publishable(r) && !off.has(r)));
  const base = path.join(root, 'public');
  const html = [];
  const tag = '<script defer referrerpolicy="no-referrer" src="/nbl-views.js"></script>';
  function walk(dir) {
    for (const ent of fs.readdirSync(dir,{withFileTypes:true})) {
      const file = path.join(dir,ent.name);
      if (ent.isDirectory()) { walk(file); continue; }
      if (!ent.isFile() || !/\.html?$/i.test(file)) continue;
      const route = '/' + path.relative(base,file).split(path.sep).join('/');
      if (!publishable(route) || off.has(route)) continue;
      const source = fs.readFileSync(file,'utf8');
      if (!source.includes(tag)) {
        if (source.includes('/nbl-views.js')) throw Error('Unexpected view tag on '+route);
        const updated = source.replace(/<meta\b[^>]*\bcharset\s*=[^>]+>/i, '$&\n'+tag);
        if (source === updated) throw Error('Missing charset on '+route);
        update(file, updated);
      }
      routes.add(route);
      html.push(route);
    }
  }
  walk(base);
  const sitemap = fs.readFileSync(path.join(base,'sitemap.xml'),'utf8');
  for (const [,value] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(value);
    if (url.origin === 'https://nextbeinglab.org' && !off.has(url.pathname) &&
        !excluded.has(url.pathname) && !routes.has(url.pathname) && !/\.(pdf|mp3|mp4|png|jpg|zip)$/i.test(url.pathname))
      throw Error('Review public route: '+url.pathname);
  }
  const file = path.join(base,'nbl-views.js');
  const src = fs.readFileSync(file,'utf8');
  const paths = [...routes].sort();
  const block = /\/\* PUBLIC_ROUTES \*\/.*?\/\* END_PUBLIC_ROUTES \*\//;
  if (!block.test(src) || !routes.has('/') || !html.length) throw Error('Missing public page inventory');
  const generated = src.replace(block,'/* PUBLIC_ROUTES */'+JSON.stringify(paths)+'/* END_PUBLIC_ROUTES */');
  if (src !== generated) update(file, generated);
  console.log('Public page views:',paths.length,'including',html.length,'standalone HTML documents');
  return {paths,html:html.sort()};
}
if (require.main === module) prepare(process.cwd(), !!process.env.VERCEL || process.argv.includes('--check'));
module.exports = {prepare,publishable};
