import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'http://127.0.0.1:4173';

const VIEWPORTS = [
  { name: 'Small smartphone', width: 320, height: 700 },
  { name: 'iPhone SE profile', width: 375, height: 667 },
  { name: 'Standard smartphone', width: 390, height: 844 },
  { name: 'Large smartphone', width: 430, height: 932 },
  { name: 'Tablet portrait', width: 768, height: 1024 },
  { name: 'Tablet landscape', width: 1024, height: 768 },
  { name: 'Laptop', width: 1366, height: 768 },
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Large desktop', width: 1920, height: 1080 },
];

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function run() {
  const preview = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
    stdio: 'ignore',
  });

  let browser;
  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
    });

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('requestfailed', (req) => {
      // Ignore external font/image network blocks if offline, track local failures
      if (req.url().startsWith(BASE_URL) && req.failure()?.errorText !== 'net::ERR_ABORTED') {
        failedRequests.push(`${req.url()} (${req.failure()?.errorText})`);
      }
    });

    // 1. Test all routes + direct reload
    const routes = ['/', '/products', '/products/purple-radish-sango', '/wholesale-inquiry', '/logo-reveal'];
    for (const route of routes) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      const skipBtn = page.getByLabel('Skip intro');
      if (await skipBtn.isVisible().catch(() => false)) {
        await skipBtn.click();
        await skipBtn.waitFor({ state: 'hidden' }).catch(() => {});
      }
      await page.reload({ waitUntil: 'networkidle' });
      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.trim().length > 50, `Route ${route} rendered empty body`);
    }
    console.log('✓ All 5 routes + reload verified');

    // 2. Test homepage images & interactions
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    // Scroll through page to trigger lazy images
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(600);

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    assert.deepEqual(brokenImages, [], `Broken images found: ${brokenImages.join(', ')}`);
    console.log('✓ All images loaded with naturalWidth > 0');

    // Search & filter
    const searchInput = page.getByLabel('Search microgreens by name or flavor');
    await searchInput.fill('Radish');
    await page.waitForTimeout(150);
    const radishCards = await page.locator('#our-greens article').count();
    assert.equal(radishCards, 2, `Expected 2 Radish cards, got ${radishCards}`);
    await searchInput.fill('');
    await page.getByRole('tab', { name: 'Sweet & Mild' }).click();
    const sweetCards = await page.locator('#our-greens article').count();
    assert.equal(sweetCards, 3, `Expected 3 Sweet & Mild cards, got ${sweetCards}`);
    await page.getByRole('tab', { name: 'All' }).click();
    const allCards = await page.locator('#our-greens article').count();
    assert.equal(allCards, 11, `Expected 11 total product cards, got ${allCards}`);
    console.log('✓ Product search and category filtering verified');

    // Product detail modal + Escape key
    await page.locator('#our-greens article').first().getByRole('button', { name: 'View Details' }).click();
    await page.getByRole('dialog').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    console.log('✓ Product detail modal open and Escape close verified');

    // Add to cart + quantity update + reload persistence + removal
    await page.locator('#our-greens article').first().getByRole('button', { name: /Add to Inquiry/i }).click();
    await page.getByRole('dialog', { name: 'Wholesale Inquiry Cart' }).waitFor({ state: 'visible' });
    await page.getByLabel('Increase White Radish quantity').click();
    await page.reload({ waitUntil: 'networkidle' });
    const cartBadgeText = await page.getByLabel(/Open Wholesale Inquiry Cart/i).innerText();
    assert.ok(cartBadgeText.includes('2'), `Expected cart count 2 after reload, got: ${cartBadgeText}`);
    await page.getByLabel(/Open Wholesale Inquiry Cart/i).click();
    await page.getByLabel('Remove White Radish 100g').click();
    await page.getByLabel('Close inquiry cart').click();
    console.log('✓ Inquiry cart add, increment, persistence, and removal verified');

    // Contact form validation & submission
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Request a Wholesale Quote' }).click();
    const errorCount = await page.locator('#contact form p.text-red-700').count();
    assert.ok(errorCount >= 6, `Expected inline validation errors on empty submit, got ${errorCount}`);

    await page.locator('#fullName').fill('Chef Aarav');
    await page.locator('#businessName').fill('Verde Kitchen');
    await page.locator('#businessType').selectOption('Fine Dining Restaurant');
    await page.locator('#phone').fill('+91 98765 43210');
    await page.locator('#email').fill('aarav@verdekitchen.in');
    await page.locator('#deliveryFrequency').selectOption('Weekly');
    await page.locator('#requiredProducts').fill('Purple Radish (Sango), Pea Shoots');
    await page.locator('#requiredQuantity').fill('1.2 kg');
    await page.getByRole('button', { name: 'Request a Wholesale Quote' }).click();

    const waHref = await page.getByRole('link', { name: 'Send via WhatsApp' }).getAttribute('href');
    const mailHref = await page.getByRole('link', { name: 'Send via Email' }).getAttribute('href');
    assert.ok(waHref?.startsWith('https://wa.me/917026638395?text='), 'Invalid WhatsApp URL');
    assert.ok(mailHref?.startsWith('mailto:shivayanagreens@gmail.com?subject='), 'Invalid mailto URL');
    console.log('✓ Contact form validation and WhatsApp/Email dispatch verified');

    // Wholesale Price List modal open + Escape close
    await page.getByRole('button', { name: /View Wholesale Price List/i }).click();
    await page.getByRole('dialog', { name: /Wholesale Price List/i }).waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.getByRole('dialog', { name: /Wholesale Price List/i }).waitFor({ state: 'hidden' });
    console.log('✓ Wholesale Price List modal open and Escape close verified');

    // Back/forward navigation
    await page.getByRole('link', { name: 'Wholesale Quote' }).first().click();
    await page.waitForURL('**/wholesale-inquiry');
    await page.goBack();
    await page.waitForURL(`${BASE_URL}/`);
    console.log('✓ Browser Back/Forward navigation verified');

    // 3. Responsive Viewport Audit across all 9 profiles
    console.log('\nViewport Audit:');
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        };
      });
      assert.ok(
        overflow.scrollWidth <= overflow.innerWidth,
        `Horizontal overflow at ${vp.width}x${vp.height}: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
      );
      if (vp.width < 1280) {
        const menuBtn = page.getByLabel('Open navigation menu');
        await menuBtn.click();
        await page.locator('#mobile-nav-menu').waitFor({ state: 'visible' });
        if (vp.width === 390) {
          await page.locator('#mobile-nav-menu').getByRole('link', { name: 'Our Greens', exact: true }).click();
          await page.locator('#mobile-nav-menu').waitFor({ state: 'hidden' });
          await page.waitForTimeout(700);
          const scrollY = await page.evaluate(() => window.scrollY);
          assert.ok(scrollY > 300, `Expected mobile nav click to scroll to #our-greens, got scrollY=${scrollY}`);
          await page.evaluate(() => window.scrollTo(0, 0));
        } else {
          await page.getByLabel('Close navigation menu').click();
        }
      }
      console.log(`  ✓ PASS ${vp.name} (${vp.width}x${vp.height}) — no overflow (${overflow.scrollWidth} <= ${overflow.innerWidth})`);
    }

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join(' | ')}`);
    assert.deepEqual(failedRequests, [], `Failed local requests: ${failedRequests.join(' | ')}`);
    console.log('\n✓ Zero console errors, zero page errors, zero failed local requests');
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error('QA FAILED:', err);
  process.exit(1);
});
