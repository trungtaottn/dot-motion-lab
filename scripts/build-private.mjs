import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);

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
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await buildPrivate();
  console.log('OK: gói Vercel (.vercel/output) · thư viện nằm trong function, chỉ robots.txt công khai');
}
