const { test, expect } = require('@playwright/test');

const profiles = [
  { name: '360', width: 360, height: 800 },
  { name: '375', width: 375, height: 812 },
  { name: '390', width: 390, height: 844 },
  { name: '430', width: 430, height: 932 },
  { name: '768', width: 768, height: 1024 },
  { name: '1280', width: 1280, height: 900 },
  { name: '1440', width: 1440, height: 900 },
];

test.describe('portfolio mobile QA', () => {
  for (const profile of profiles) {
    test(`viewport ${profile.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: profile.width, height: profile.height });
      await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

      const layout = await page.evaluate(() => {
        const root = document.documentElement;
        const overflowText = [...document.querySelectorAll('h1,h2,h3,p,a,button,time')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 &&
              (rect.left < -1 || rect.right > root.clientWidth + 1);
          })
          .slice(0, 12)
          .map((element) => ({
            tag: element.tagName,
            className: typeof element.className === 'string'
              ? element.className
              : '',
            text: element.textContent?.trim().slice(0, 60),
          }));

        const overflowingImages = [...document.querySelectorAll('img')]
          .filter((image) => {
            const rect = image.getBoundingClientRect();
            return rect.width > 0 &&
              (rect.left < -1 || rect.right > root.clientWidth + 1);
          })
          .length;

        return {
          innerWidth: window.innerWidth,
          documentScrollWidth: root.scrollWidth,
          documentClientWidth: root.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          overflowingImages,
          overflowText,
        };
      });

      expect(layout.innerWidth).toBe(profile.width);
      expect(layout.documentScrollWidth).toBe(layout.documentClientWidth);
      expect(layout.bodyScrollWidth).toBe(layout.documentClientWidth);
      expect(layout.overflowingImages).toBe(0);
      expect(layout.overflowText).toEqual([]);

    });
  }

  test('project descriptions expand independently', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });
    await page.locator('.projects-section').scrollIntoViewIfNeeded();

    const first = page.locator('.project-description-toggle').nth(0);
    const third = page.locator('.project-description-toggle').nth(2);

    const clamp = await page.locator('.project-description-text').first().evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        lineClamp: style.webkitLineClamp,
        overflow: style.overflow,
      };
    });
    expect(clamp.lineClamp).toBe('4');
    expect(clamp.overflow).toBe('hidden');

    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(third).toHaveAttribute('aria-expanded', 'false');

    await third.click();
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(third).toHaveAttribute('aria-expanded', 'true');


    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'false');
    await expect(third).toHaveAttribute('aria-expanded', 'true');

  });

  test('featured project link expands hidden project and scrolls to it', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

    const featuredCard = page
      .locator('.featured-card')
      .filter({ has: page.getByRole('heading', { name: 'Fraud Netra' }) });

    await featuredCard.scrollIntoViewIfNeeded();
    await featuredCard.getByRole('link', { name: 'View more' }).click();

    await expect(page.getByRole('button', { name: /View Less/i })).toBeVisible();
    await expect(page.locator('#project-6')).toBeVisible();
    await expect(page).toHaveURL(/#project-6$/);
  });

  test('view less returns to the projects toggle position', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

    await page.locator('.projects-section').scrollIntoViewIfNeeded();
    const toggle = page.locator('.projects-toggle');

    await toggle.click();
    await expect(toggle).toContainText('View Less');

    await toggle.click();
    await expect(toggle).toContainText('View More');

    await page.waitForTimeout(700);
    const toggleRect = await toggle.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        viewportHeight: window.innerHeight,
      };
    });

    expect(toggleRect.top).toBeGreaterThanOrEqual(0);
    expect(toggleRect.bottom).toBeLessThanOrEqual(toggleRect.viewportHeight);
  });

  test('mobile menu opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

    await page.locator('.navbar-toggle').click();
    await expect(page.locator('.navbar-links')).toHaveClass(/is-open/);

    const menu = await page.locator('.navbar-links').evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return {
        left: rect.left,
        right: rect.right,
        viewport: window.innerWidth,
      };
    });
    expect(menu.left).toBeCloseTo(0, 0);
    expect(menu.right).toBeCloseTo(menu.viewport, 0);


    await page.locator('.navbar-toggle').click();
    await expect(page.locator('.navbar-links')).not.toHaveClass(/is-open/);
  });

  test('desktop project toggle is hidden', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

    await expect(page.locator('.project-description-toggle').first()).toBeHidden();
  });

  test('capture key mobile sections', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

    for (const section of [
      ['ai', 'ask-ai'],
      ['about', 'about'],
      ['background', 'education-certificates'],
      ['hobbies', 'terminal'],
      ['contact', 'contact'],
    ]) {
      await page.locator(`#${section[0]}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(80);
    }
  });

  test('mobile tap targets are at least 44px', async ({ page }) => {
    for (const profile of [
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
    ]) {
      await page.setViewportSize(profile);
      await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

      const undersized = await page.evaluate(() =>
        [...document.querySelectorAll('a,button')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return rect.width > 0 && rect.height > 0 &&
              style.visibility !== 'hidden' &&
              style.display !== 'none' &&
              (rect.width < 44 || rect.height < 44);
          })
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              text: element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            };
          })
      );

      expect(undersized).toEqual([]);
    }
  });

  test('before audit measurements', async ({ page }) => {
    for (const profile of [
      { name: '360', width: 360, height: 800 },
      { name: '390', width: 390, height: 844 },
      { name: '430', width: 430, height: 932 },
      { name: '768', width: 768, height: 1024 },
      { name: '1024', width: 1024, height: 768 },
    ]) {
      await page.setViewportSize({ width: profile.width, height: profile.height });
      await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });

      const report = await page.evaluate(() => {
        const root = document.documentElement;
        const smallTaps = [...document.querySelectorAll('a,button')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' &&
              (rect.width < 44 || rect.height < 44);
          })
          .slice(0, 20)
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              text: element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40),
              className: typeof element.className === 'string' ? element.className : '',
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            };
          });

        const overflowText = [...document.querySelectorAll('h1,h2,h3,p,a,button,span,time')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 &&
              (rect.left < -1 || rect.right > root.clientWidth + 1);
          })
          .slice(0, 20)
          .map((element) => ({
            tag: element.tagName,
            text: element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 50),
            className: typeof element.className === 'string' ? element.className : '',
          }));

        return {
          innerWidth: window.innerWidth,
          scrollWidth: root.scrollWidth,
          clientWidth: root.clientWidth,
          bodyHeight: document.body.scrollHeight,
          smallTaps,
          overflowText,
        };
      });

    }
  });
});
