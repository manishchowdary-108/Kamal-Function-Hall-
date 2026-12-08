import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(projectRoot, 'dist');

function parseDotEnv(contents) {
  const values = {};
  for (const line of contents.split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match) continue;

    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, '').trim();
    }
    values[match[1]] = value;
  }
  return values;
}

let localEnv = {};
try {
  localEnv = parseDotEnv(await readFile(path.join(projectRoot, '.env'), 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const endpoint = (process.env.FORMSPREE_ENDPOINT || localEnv.FORMSPREE_ENDPOINT || '').trim();
if (!endpoint) {
  console.error(
    'Build failed: FORMSPREE_ENDPOINT is not set. Add it to the Netlify project environment variables ' +
      '(with the "Builds" scope) or to your local .env file, then redeploy.',
  );
  process.exit(1);
}
if (!/^https:\/\/formspree\.io\/f\/[\w-]+\/?$/.test(endpoint)) {
  console.error(
    'Build failed: FORMSPREE_ENDPOINT is set but is not a Formspree form URL. ' +
      'Expected a value like https://formspree.io/f/your-form-id.',
  );
  process.exit(1);
}

const publicFiles = [
  'index.html',
  'styles.css',
  'rajasthani-theme.css',
  'script.js',
  'b5695d87-5029-4926-a49b-43e728ffbfa2.png',
];

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
for (const file of publicFiles) {
  await cp(path.join(projectRoot, file), path.join(outputDir, file));
}

const generatedConfig = `// Generated during the build from FORMSPREE_ENDPOINT.\nwindow.KAMAL_CONFIG = ${JSON.stringify({ FORMSPREE_ENDPOINT: endpoint }, null, 2)};\n`;
await writeFile(path.join(outputDir, 'site-config.js'), generatedConfig, 'utf8');
console.log('Static site built in dist/.');
