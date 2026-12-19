import fs from 'fs';
import path from 'path';
import { buildSitemapXml, getSitemapEntries } from '../src/utils/sitemap';

const SITE_ORIGIN = 'https://dialspecs.com';
const outputPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');

const entries = getSitemapEntries();
const uniquePaths = new Set(entries.map((entry) => entry.path));

if (uniquePaths.size !== entries.length) {
  throw new Error(
    `Duplicate sitemap paths detected: ${entries.length} entries vs ${uniquePaths.size} unique.`
  );
}

const xml = buildSitemapXml(SITE_ORIGIN);
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, xml, 'utf8');

console.log(`Generated ${outputPath} with ${entries.length} unique URLs.`);
