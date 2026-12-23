const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

function validateDeploymentAssets(root, aliases) {
  const seen = new Set();
  for (const entry of aliases) {
    for (const value of [entry.source, entry.destination]) {
      if (!/^\/images\/[A-Za-z0-9_./-]+$/.test(value) || value.split('/').includes('..')) {
        throw new Error(`Unsafe deployment asset path: ${value}`);
      }
    }
    if (seen.has(entry.source) || entry.source === entry.destination) throw new Error(`Duplicate or circular alias: ${entry.source}`);
    seen.add(entry.source);
    const target = path.join(root, 'public', entry.destination);
    const bytes = fs.readFileSync(target);
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (hash !== entry.destinationSha256) throw new Error(`Deployment derivative changed: ${entry.destination}`);
    // Sources remain local/in Git, but are intentionally absent from the Vercel upload.
    const source = path.join(root, 'public', entry.source);
    if (fs.existsSync(source) && createHash('sha256').update(fs.readFileSync(source)).digest('hex') !== entry.sourceSha256) {
      throw new Error(`Source changed; regenerate/review derivative: ${entry.source}`);
    }
  }
  return aliases.length;
}
module.exports = { validateDeploymentAssets };
if (require.main === module) {
  const root = process.cwd();
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'config/deployment-asset-aliases.json'), 'utf8'));
  console.log(`Deployment assets verified: ${validateDeploymentAssets(root, manifest.aliases)} image aliases`);
}
