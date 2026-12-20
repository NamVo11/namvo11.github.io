/* Build a searchable, linked PDF from the Jekyll-rendered /cv/ page. */
'use strict';

const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = process.cwd();
const site = path.join(root, '_site');
const output = path.join(site, 'files', 'Vo_Trong_Nam_CV.pdf');
const publicSite = (process.env.CV_PUBLIC_SITE || 'https://namvo11.github.io').replace(/\/$/, '');
const port = 43719;
const localURL = 'http://127.0.0.1:' + port + '/cv/';

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

async function waitForLocalServer(proc) {
  for (let attempt = 0; attempt < 80; attempt++) {
    if (proc.exitCode !== null) throw new Error('Local web server exited unexpectedly');
    try {
      const result = await fetch(localURL, { signal: AbortSignal.timeout(1000) });
      if (result.ok) return;
    } catch (_) { /* Server has not started yet. */ }
    await sleep(250);
  }
  throw new Error('Built /cv/ page is unavailable from the local server');
}

async function main() {
  await fs.access(path.join(site, 'cv', 'index.html'));
  const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', site], {
    stdio: 'ignore'
  });
  let browser;

  try {
    await waitForLocalServer(server);
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

    // Jekyll renders stylesheet URLs against the public domain. Serve those
    // same-site assets from _site so the offline PDF gets the REAL web styles.
    // External CDN resources remain blocked for reproducibility.
    const publicOrigin = new URL(publicSite).origin;
    const mimeTypes = {
      '.css': 'text/css', '.js': 'application/javascript', '.svg': 'image/svg+xml',
      '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
      '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2'
    };
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === '127.0.0.1') return route.continue();
      if (url.origin !== publicOrigin) return route.abort();

      const localAsset = path.resolve(site, '.' + decodeURIComponent(url.pathname));
      if (!localAsset.startsWith(site + path.sep)) return route.abort();
      try {
        const body = await fs.readFile(localAsset);
        await route.fulfill({
          status: 200,
          body,
          contentType: mimeTypes[path.extname(localAsset).toLowerCase()] || 'application/octet-stream'
        });
      } catch (_) {
        await route.abort();
      }
    });

    await page.goto(localURL, { waitUntil: 'load', timeout: 45000 });
    await page.locator('.page__content #profile').waitFor({ timeout: 10000 });
    const styledEducation = await page.evaluate(() => {
      const entry = document.querySelector('.page__content .home-history__entry');
      return entry && getComputedStyle(entry).display === 'grid';
    });
    if (!styledEducation) throw new Error('CV stylesheet failed to load; PDF would lose web formatting');

    // Links embedded in PDFs must resolve on the public site, not 127.0.0.1.
    const links = await page.evaluate((siteURL) => {
      const anchors = Array.from(document.querySelectorAll('.page__content a[href]'));
      let count = 0;
      for (const anchor of anchors) {
        const href = anchor.getAttribute('href');
        if (!href || href[0] === '#') continue;
        const resolved = new URL(href, document.baseURI);
        if (resolved.protocol === 'http:' || resolved.protocol === 'https:') {
          if (resolved.hostname === '127.0.0.1') {
            anchor.href = siteURL + resolved.pathname + resolved.search + resolved.hash;
          }
          count++;
        } else if (resolved.protocol === 'mailto:') {
          count++;
        }
      }

      // Keep the owner's identity from the actual web page when hiding the sidebar.
      const author = document.querySelector('.author__name');
      const title = document.querySelector('.page__inner-wrap > header');
      if (author && title) {
        const identity = document.createElement('p');
        identity.className = 'cv-pdf-identity';
        identity.textContent = author.textContent.trim();
        title.prepend(identity);
      }
      return count;
    }, publicSite);
    if (links < 5) throw new Error('CV contains unexpectedly few working hyperlinks: ' + links);

    // Print-only styles preserve the CV sections and links while removing the web chrome.
    await page.addStyleTag({ content: [
      '@page { size: A4; }',
      '@media print {',
      '  html, body { width: auto !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; background: white !important; color: #222 !important; font-size: 10pt !important; line-height: 1.38 !important; }',
      '  .masthead, .sidebar, .breadcrumbs, .page__footer, .page__meta, footer, #footer, .page__related, .cv-download { display: none !important; }',
      '  #main, .page, article.page, .page__inner-wrap, .page__content, .initial-content { display: block !important; float: none !important; width: 100% !important; max-width: none !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; box-shadow: none !important; }',
      '  .page__inner-wrap > header { margin: 0 0 10pt !important; padding: 0 !important; border: 0 !important; }',
      '  .cv-pdf-identity { display: block !important; margin: 0 0 2pt !important; font-size: 16pt !important; font-weight: 700 !important; letter-spacing: .01em; }',
      '  .page__title { font-size: 15pt !important; line-height: 1.2 !important; margin: 0 0 12pt !important; padding: 0 0 5pt !important; border-bottom: 1px solid #bfcbd7 !important; }',
      '  .page__content h2, .page__content .home-section-heading { font-size: 11.5pt !important; margin: 12pt 0 5pt !important; padding: 0 0 2pt !important; border-bottom: 1px solid #dbe2ea !important; break-after: avoid-page !important; page-break-after: avoid !important; }',
      '  .page__content p, .page__content div, .page__content dd, .page__content li { font-size: inherit; }',
      '  .page__content p { margin: 3pt 0 5pt !important; }',
      '  .page__content .cv-entries { margin: 4pt 0 6pt !important; }',
      '  .page__content .cv-entry { margin-bottom: 7pt !important; line-height: 1.35 !important; }',
      '  .page__content .cv-entry p { font-size: 9.5pt !important; line-height: 1.35 !important; }',
      '  .page__content .cv-entry__meta, .page__content .cv-entry__tools { font-size: 9pt !important; }',
      '  .page__content .cv-subentry { margin: 5pt 0 0 !important; }',
      '  .page__content .cv-skills .cv-entry { margin-bottom: 5pt !important; }',
      '  .page__content .cv-languages { margin: 4pt 0 8pt !important; }',
      '  .page__content .home-history__entry, .page__content .cv-entry, .page__content .cv-subentry, .page__content .cv-publications > li { break-inside: avoid-page !important; page-break-inside: avoid !important; }',
      '  /* Match the Education hierarchy used on the website, scaled for A4. */',
      '  .page__content .home-history { margin: 5pt 0 11pt !important; }',
      '  .page__content .home-history__entry { display: grid !important; grid-template-columns: 15pt minmax(0,1fr) !important; column-gap: 7pt !important; align-items: start !important; margin: 0 !important; padding: 0 !important; break-inside: avoid-page !important; page-break-inside: avoid !important; }',
      '  .page__content .home-history__entry + .home-history__entry { margin-top: 11pt !important; padding-top: 8pt !important; border-top: 1px solid #dce4ed !important; }',
      '  .page__content .home-history__icon { display: block !important; width: 12pt !important; height: 12pt !important; max-width: 12pt !important; max-height: 12pt !important; margin-top: 2pt !important; color: #385f81 !important; }',
      '  .page__content .home-history__body { min-width: 0 !important; }',
      '  .page__content .home-history__organization { font-size: 10pt !important; line-height: 1.3 !important; font-weight: 700 !important; margin: 0 0 3pt !important; }',
      '  .page__content .home-history__detail { font-size: 9.25pt !important; line-height: 1.3 !important; margin: 0 0 2pt !important; }',
      '  .page__content .home-history__degree { margin: 6pt 0 0 !important; }',
      '  .page__content .home-history__qualification { font-size: 9.4pt !important; line-height: 1.25 !important; font-weight: 600 !important; }',
      '  .page__content .home-history__date { font-size: 8.25pt !important; line-height: 1.3 !important; margin: 1pt 0 0 !important; color: #566474 !important; }',
      '  a, a:visited { color: #225881 !important; text-decoration: none !important; }',
      '  * { print-color-adjust: exact !important; -webkit-print-color-adjust: exact !important; }',
      '}',
    ].join('\n') });

    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    // Some theme elements animate into view. Allow them to settle before printing.
    await page.waitForTimeout(1100);
    await fs.mkdir(path.dirname(output), { recursive: true });
    const bytes = await page.pdf({
      path: output,
      format: 'A4',
      margin: { top: '15mm', right: '16mm', bottom: '15mm', left: '16mm' },
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true
    });
    if (bytes.length < 8000 || bytes.subarray(0, 5).toString() !== '%PDF-') {
      throw new Error('PDF is missing or unexpectedly small');
    }
    console.log('Generated ' + output + ' (' + bytes.length + ' bytes; ' + links + ' links).');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
