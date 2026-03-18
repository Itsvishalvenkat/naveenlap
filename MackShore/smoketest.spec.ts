import { test } from '@playwright/test';

//test.describe.configure({ mode: 'serial' }); // optional but good

test.beforeEach(async ({ page }) => {
    await page.goto("https://macktesting.solverminds.net/main");

    await page.getByRole("textbox", { name: "User ID" }).fill('svmadmin');
    await page.getByRole("textbox", { name: "Password" }).fill('Asdf123$');
    await page.locator('#NFR_LoginForm-nfr_login_btnlogin').click();

    // ✅ VERY IMPORTANT: wait for login to complete
    await page.waitForURL(/main/);
    try {
        await page.waitForSelector(`//span[@class="Acknowledge_btn"]`);
    } catch (error) {
        console.log('Acknowledge button is missing');
    }
    
    const acknowledgeBtn = page.getByText('Acknowledge');

    if (await acknowledgeBtn.isVisible({ timeout: 5000 })) {
        await acknowledgeBtn.click();
    }
    
});

test('Validating Corporate page @coporatepage', async ({ page }) => {
    const birthday = await page.locator('h3.name').innerText();
    console.log(birthday);

    await page.locator('#CRP-clockselector_1').selectOption({ index: 5 });
});

test('Validating dashboard @dashboard', async ({ page })=>{
    await page.waitForSelector(`//li[@id="das_id"]`);
    await page.locator(`//li[@id="das_id"]`).click();
    await page.waitForSelector(`//li[@id="TSM_dash"]`);
    await page.locator(`//li[@id="TSM_dash"]`).click()
});

test('Validating workspace @workspace',async({page})=>{
    await page.waitForSelector(`//li[@id="wrp_id"]`);
    await page.locator(`//li[@id="wrp_id"]`).click();
    await page.waitForSelector(`//li[@role="tab"]`);

});

