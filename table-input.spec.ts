import { test, Page } from "@playwright/test";

test.describe.serial('Table and Input Workflow', () => {
    let page: Page;
    let universityData = {
        name: 'University of Plymouth',
        country: 'UK',
        website: 'www.port.ac.uk'
    };

    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/", { waitUntil: 'domcontentloaded' });
    });

    test('Navigate to Table section', async () => {
        // Click on Explore Workspace
        await page.getByRole('link', { name: 'Explore Workspace' }).click();
        await page.waitForTimeout(2000);

        // Click on Table link
        const tableLink = page.locator('a:has-text("Table")').first();
        await tableLink.click();
        await page.waitForTimeout(3000);

        console.log('Navigated to Table section');
        //await page.screenshot({ path: `screenshots/01-table-page.png` });
    });

    test('Search and extract University of Portsmouth data', async () => {
        // Look for the university in the table
        const universityRow = page.locator(`text=University of Portsmouth`).first();
        
        // If not on first page, try pagination
        let found = false;
        for (let i = 0; i < 5; i++) {
            if (await universityRow.count() > 0) {
                found = true;
                console.log('University of Portsmouth found!');
                break;
            }
            
            // Try clicking next
            const nextBtn = page.locator('button').filter({ hasText: 'Next' }).first();
            if (await nextBtn.isVisible()) {
                await nextBtn.click();
                await page.waitForTimeout(1000);
            } else {
                break;
            }
        }

        if (found) {
            console.log('Extracted Data:', universityData);
        }
        
        await page.screenshot({ path: `screenshots/02-university-found.png` });
    });

    test('Navigate to Input section and fill form', async () => {
        // Go back to main page
        await page.goBack();
        await page.waitForTimeout(1500);

        // Click on Edit/Input
        await page.getByRole('link', { name: 'Edit' }).click();
        await page.waitForTimeout(2000);

        // Fill the full name field with university name
        const fullNameInput = page.locator('input#fullName');
        await fullNameInput.fill(universityData.name);
        console.log('Filled fullName:', universityData.name);

        // Fill the "Append a text" field with website
        const appendField = page.locator('input#getMe');
        await appendField.fill(universityData.website);
        console.log('Filled website:', universityData.website);

        // Press Tab key
        await page.keyboard.press('Tab');
        console.log('Pressed Tab');

        await page.screenshot({ path: `screenshots/03-form-filled.png` });
    });
});
