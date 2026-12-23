// Builds a static showing of the site for GitHub Pages into ./demo-out. It works on a copy: what needs a server (the
// dashboard, the APIs, a booking's own page, the assistant) is left out of the copy, and search engines are kept out.
// Usage: node scripts/build-demo.mjs   Then publish ./demo-out on the gh-pages branch.
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';

const BASE = '/tourism';
const ORIGIN = 'https://mohamede9am.github.io';
const root = process.cwd();
const copy = mkdtempSync(join(tmpdir(), 'demo-'));
const run = (command, cwd, env = {}) =>
  execSync(command, { cwd, stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', ...env } });

run(`git archive HEAD | tar -x -C ${copy}`, root);
const web = join(copy, 'web');
for (const path of ['middleware.ts', 'app/api', 'app/dashboard', 'app/[section]/booking', 'app/indexnow-key.txt']) {
  rmSync(join(web, path), { recursive: true, force: true });
}
writeFileSync(
  join(web, 'next.config.ts'),
  `export default { transpilePackages: ['@siyaha/seo-core'], output: 'export', trailingSlash: true, basePath: '${BASE}' };\n`,
);
// The assistant answers from the server, so its button would open onto nothing here.
const change = (path, from, to) => {
  const file = join(web, path);
  const text = readFileSync(file, 'utf8');
  if (!text.includes(from)) throw new Error(`${path} no longer holds ${from}`);
  writeFileSync(file, text.replaceAll(from, to));
};
change(
  'components/assistant/launcher.tsx',
  '<button data-floating',
  "<button style={{ display: 'none' }} data-floating",
);
// Files named by hand in the code do not get the base path from Next. They are changed here, before the build: the
// built pages carry data whose length is counted, so changing text in them afterwards breaks them.
change('lib/content/images.ts', '/images/places/', `${BASE}/images/places/`);
change('app/[section]/layout.tsx', '`/fonts/', `\`${BASE}/fonts/`);
change('components/opening/opening.tsx', '`/fonts/', `\`${BASE}/fonts/`);

run('pnpm install --frozen-lockfile --prefer-offline', copy);
run('pnpm --filter @siyaha/web build', copy, { NEXT_PUBLIC_SITE_URL: ORIGIN + BASE, SITE_INDEXABLE: 'false' });

// Plain links do not get the base path either; a click puts it in.
const LINKS = `<script>addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="/"]');if(a){var h=a.getAttribute('href');if(h.indexOf('${BASE}/')!==0)a.setAttribute('href','${BASE}'+h)}},true)</script>`;
const out = join(web, 'out');
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  if (entry.name.endsWith('.html')) {
    writeFileSync(file, readFileSync(file, 'utf8').replace('</body>', `${LINKS}</body>`));
  } else if (entry.name.endsWith('.css')) {
    writeFileSync(file, readFileSync(file, 'utf8').replace(/url\((["']?)\/fonts\//g, `url($1${BASE}/fonts/`));
  }
}
// The front door: the visitor's language, as the middleware would choose it.
writeFileSync(
  join(out, 'index.html'),
  `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><script>location.replace('${BASE}/'+((navigator.language||'').indexOf('ar')===0?'ar':'en')+'/')</script><a href="${BASE}/ar/">العربية</a> <a href="${BASE}/en/">English</a>`,
);
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
writeFileSync(join(out, '.nojekyll'), '');
rmSync(join(root, 'demo-out'), { recursive: true, force: true });
cpSync(out, join(root, 'demo-out'), { recursive: true });
rmSync(copy, { recursive: true, force: true });
