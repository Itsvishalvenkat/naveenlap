import { test, expect, Page } from "@playwright/test";
import { timeStamp } from "node:console";

test.describe.serial('Flow tests', () => {
    let page: Page;
    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/");
    });
    test(`Validating input fields`, async () => {

        await page.waitForSelector(`//a[text()="Explore Workspace"]`);
        await page.getByRole('link', { name: 'Explore Workspace' }).click();
        await page.getByRole('link', { name: 'Edit' }).click();
        //checking the field is enable or not
        const fullname = await page.locator(`//input[@id="fullName"]`).isEnabled();
        console.log("Name field enable" + " " + fullname);
        //insert value
        await page.locator(`//input[@id="fullName"]`).fill("vishal");
        await page.locator(`//input[@id="join"]`);
        //
        await page.keyboard.press('Tab');
        const get = await page.locator(`//input[@id="getMe"]`).inputValue();
        console.log(get);
        await page.locator(`//input[@id="getMe"]`).clear();
        await page.locator(`//input[@id="getMe"]`).fill("vishal");
        const get1 = await page.locator(`//input[@id="getMe"]`).inputValue();
        console.log(get1);
        await page.locator(`//input[@id="noEdit"]`).isEnabled();
        await page.locator(`//input[@id="dontwrite"]`).isDisabled();
        await expect(page.locator(`//input[@id="dontwrite"]`)).not.toBeEditable();
        await page.screenshot({path:`screenshots/inputfield-${timeStamp}.png`});

    });
    test(`Validating the dropdowns`, async () => {
        await page.goBack();
        await page.locator(`//a[contains(text()," Drop-Down ")]`).click();
        await page.locator(`//select[@id="fruits"]`).selectOption("Pine Apple");
        await page.locator(`//select[@id="superheros"]`).selectOption([{ value: "am" }, { value: "bw" }]);
        const sh = page.locator('//select[@id="lang"]');
        const texts = await sh.allInnerTexts();
        console.log(texts);
        await sh.selectOption({ value: "sharp" });
        const country = page.locator('//select[@id="country"]');
        await country.selectOption({ value: "India" });
        const selected = await country.inputValue();
        console.log(selected);
        await page.screenshot({path:`screenshots/dropdown-${timeStamp}.png`});
    });
    test(`Validating alerts`,async()=>{
        await page.goBack();
        await page.locator(`//a[contains(text(),' Dialog ')]`).click();
        await page.locator(`//button[@id="accept"]`).click();
        page.once('dialog',Dialog=>{
            Dialog.accept();
        });
        await page.locator(`//button[@id="confirm"]`).click();
        page.once('dialog', Dialog=>{
            Dialog.dismiss();
        });
        await page.locator(`//button[@id="confirm"]`).click();
        page.once('dialog', Dialog=>{
            Dialog.accept();
        });
        await page.locator(`//button[@id="prompt"]`).click();
        page.once('dialog', Dialog=>{
            Dialog.accept("vishal");
        });
        await page.screenshot({path:`screenshot/alert-${timeStamp}.png`});
        await page.locator(`//button[@id="modern"]`).click();
        page.once('dialog', Dialog=>{
            Dialog.dismiss();
        });
    });
    test(`Handling frames`,async()=>{
        await page.goBack();
        await page.locator(`//a[contains(text(),' Inner HTML ')]`).click();
       // await page.locator(`//input[@name="fname"]`).fill(`Vishal`);
        await page.frameLocator(`//iframe[@id="firstFr"]`).locator(`//input[@name="fname"]`).fill('Vishal');


    });
});