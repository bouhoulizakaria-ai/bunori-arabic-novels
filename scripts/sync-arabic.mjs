
import { writeFile } from 'node:fs/promises';

const SOURCE_URL =
  'https://raw.githubusercontent.com/LNReader/lnreader-plugins/plugins/v3.0.0/.dist/plugins.min.json';

const response = await fetch(SOURCE_URL);

if (!response.ok) {
  throw new Error(`Download failed: ${response.status}`);
}

const plugins = await response.json();

if (!Array.isArray(plugins)) {
  throw new Error('Invalid plugin manifest');
}

const arabicPlugins = plugins.filter((plugin) => {
  const lang = String(plugin.lang || '')
    .normalize('NFKC')
    .toLowerCase();

  return lang.includes('arabic') ||
    lang.includes('العربية') ||
    /(^|[^a-z])ar([^a-z]|$)/.test(lang);
});

if (arabicPlugins.length === 0) {
  throw new Error('No Arabic plugins found');
}

await writeFile(
  'plugins.min.json',
  JSON.stringify(arabicPlugins) + '\n'
);

console.log(`Found ${arabicPlugins.length} Arabic plugins.`);
