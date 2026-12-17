import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { expandScripts } from './lib/vm-lib.mjs';

const root = new URL('../', import.meta.url);

// Keep the offline source tree intact. Two deferred scripts replace hundreds of
// authenticated requests; app.js must run before the later fdColor declaration.
async function bundleGallery(fn) {
  const page = new URL('index.html', fn);
  const html = await readFile(page, 'utf8');
  const scripts = html.match(/<!-- build:scripts[\s\S]*?<!-- \/build:scripts -->/)[0];
  const manifest = JSON.parse(await readFile(new URL('manifest.json', root), 'utf8'));
  const files = expandScripts(fileURLToPath(root), manifest.scripts);
  const split = files.indexOf('lib/app.js') + 1;
  const boot = 'bootPage(' + JSON.stringify(manifest.init) + ')';
  if (!split || files.at(-1) !== 'lib/boot.js') throw Error('Unexpected gallery script order');
  const source = await Promise.all(files.map(file => readFile(new URL(file, fn), 'utf8')));
  const bundles = [source.slice(0, split), [...source.slice(split), boot]];
  const tags = [];
  for (const [i, parts] of bundles.entries()) {
    const name = 'site/gallery-' + i + '.js';
    const bundle = parts.join('\n;\n');
    await writeFile(new URL(name, fn), bundle);
    await writeFile(new URL(name + '.gz', fn), gzipSync(bundle, { level: 9 }));
    tags.push('<script defer src="' + name + '"></script>');
  }
  await writeFile(page, html.replace(scripts, '').replace('</head>', tags.join('\n') + '\n</head>'));
}

export async function buildPrivate(output = new URL('.vercel/output/', root)) {
  const fn = new URL('functions/library.func/', output);
  const config = {
    version: 3,
    routes: [
      { handle: 'filesystem' },
      { src: '/(.*)', dest: '/library?asset=$1' },
    ],
  };

  const inlineIcon = async name => {
    const svg = await readFile(new URL('site/' + name + '.svg', root));
    return 'data:image/svg+xml;base64,' + svg.toString('base64');
  };
  await rm(output, { recursive: true, force: true });
  await mkdir(fn, { recursive: true });
  await mkdir(new URL('static/', output));
  await Promise.all([
    ...['landing.html', 'index.html', 'llms.txt', 'data', 'lib', 'docs', 'site'].map(asset =>
      cp(new URL(asset, root), new URL(asset, fn), { recursive: true })),
    cp(new URL('lib/private-gateway.cjs', import.meta.url), new URL('serve.cjs', fn)),
    writeFile(new URL('gate.html', fn),
      (await readFile(new URL('lib/private-gate.html', import.meta.url), 'utf8'))
        .replace('site/logo.svg', await inlineIcon('logo'))
        .replace('/* brand */', await readFile(new URL('lib/spiro-logo.js', root), 'utf8'))
        .replace('site/favicon.svg', await inlineIcon('favicon'))
        .replace('/* bloom */', await readFile(new URL('site/bloom.js', root), 'utf8'))),
    writeFile(new URL('static/robots.txt', output), 'User-agent: *\nDisallow: /\n'),
    writeFile(new URL('config.json', output), JSON.stringify(config, null, 2)),
    writeFile(new URL('.vc-config.json', fn), JSON.stringify({
      runtime: 'nodejs22.x',
      handler: 'serve.cjs',
      launcherType: 'Nodejs',
    }, null, 2)),
  ]);
  await bundleGallery(fn);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await buildPrivate();
  console.log('OK: gói Vercel (.vercel/output) · thư viện nằm trong function, chỉ robots.txt công khai');
}
