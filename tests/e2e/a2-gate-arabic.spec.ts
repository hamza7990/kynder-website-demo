import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * A2 GATE — Arabic (RTL) accessibility + visual capture.
 *
 * Runs axe (WCAG 2 A/AA) on every public page under /ar, plus the two dynamic
 * states the gate calls out: an open accordion (/ar/questions) and the open
 * mobile drawer. Also captures Arabic screenshots at 320/375/768/1024/1440 so
 * the RTL layout can be eyeballed for overflow. Chromium-only by intent (run
 * with `--project=chromium`) to keep the gate fast.
 */
const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const PAGES = ['/ar', '/ar/questions', '/ar/topics', '/ar/about', '/ar/contact', '/ar/book'];
const WIDTHS = [320, 375, 768, 1024, 1440];

test.describe('A2 gate — Arabic @a11y', () => {
  for (const path of PAGES) {
    test(`axe: ${path} has no WCAG A/AA violations @a11y`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }

  test('axe: /ar/questions with an accordion panel open @a11y', async ({ page }) => {
    await page.goto('/ar/questions');
    const trigger = page.locator('[data-q-trigger]').first();
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    // The five steps reveal with a staggered opacity transition. Scan only once
    // they are fully opaque — measuring mid-animation flags a false contrast hit
    // on a step whose opacity is still ramping up.
    await expect(page.locator('#q-panel-01 li').last()).toHaveCSS('opacity', '1');
    const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });

  test('axe: /ar with the mobile drawer open @a11y', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/ar');
    // Arabic "open menu" label from the public dictionary.
    await page.getByRole('button', { name: 'افتح القائمة' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });

  test('Arabic has no horizontal overflow at 5 breakpoints (+ screenshots)', async ({ page }) => {
    const overflows: string[] = [];
    for (const path of PAGES) {
      const slug = path === '/ar' ? 'ar-home' : path.replace(/\//g, '-').replace(/^-/, '');
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: `test-results/a2-arabic/${slug}-${width}.png`, fullPage: true });
        // The gate criterion: no page scrolls horizontally in RTL. A 1px rounding
        // slack avoids sub-pixel false positives.
        const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
        if (scrollW > width + 1) overflows.push(`${path} @${width}: scrollWidth ${scrollW} > ${width}`);
      }
    }
    expect(overflows, overflows.join('\n')).toEqual([]);
  });
});
