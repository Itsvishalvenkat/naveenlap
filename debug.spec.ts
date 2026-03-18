import { test, Page } from "@playwright/test";

test.describe('Debug Page Structure', () => {
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/");
    });

    test('Inspect available links', async () => {
        // Click on Explore Workspace
        await page.waitForSelector(`//a[text()="Explore Workspace"]`);
        await page.getByRole('link', { name: 'Explore Workspace' }).click();
        await page.waitForLoadState('networkidle');

        // Get all available links
        const links = await page.locator('//a').allTextContents();
        console.log('Available links:', links);

        // Screenshot
        await page.screenshot({ path: 'screenshots/workspace-links.png' });
    });
});
