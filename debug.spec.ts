import { test, Page } from "@playwright/test";

test.describe('Debug Page Structure', () => {
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/");
    });

  
});
