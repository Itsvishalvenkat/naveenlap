import { test } from '@playwright/test';

test('Advance table pagination', async ({ page }) => {

    await page.goto('https://letcode.in/');
    await page.getByRole('link', { name: 'Explore Workspace' }).click();
    await page.getByRole('link', { name: 'Advance table' }).click();

    const nextBtn = page.getByRole('link', { name: 'Next' });

    while (true) {

        const rows = page.locator('//table//tbody//tr');
        const rowCount = await rows.count();

        for (let i = 0; i < rowCount; i++) {

            const name = await rows.nth(i).locator('td').nth(1).innerText();
            const country = await rows.nth(i).locator('td').nth(2).innerText();
            const website = await rows.nth(i).locator('td').nth(3).innerText();

            console.log(name);

            if (name.trim().toLowerCase() === "aga khan university") {

                console.log("Found University:");
                console.log(name, country, website);

                return;
            }
        }

        // stop if last page
        if (!(await nextBtn.isEnabled())) {
            break;
        }

        await nextBtn.click();
    }

});