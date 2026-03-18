import{test,chromium,expect} from '@playwright/test';
test(`Hands on practice`,async({})=>{
    const browser= await chromium.launch();
   const context= await browser.newContext();
   const page=await context.newPage();

    await page.goto(`https://letcode.in/test`);
    await page.getByRole(`link`,{name:"Tabs"}).click();
    await page.locator(`//button[@id="home"]`).click();
    const[newPage]= await Promise.all([context.waitForEvent('page')
        
    ]);

await newPage.waitForLoadState();
const title = await newPage.title()
console.log(title);
await newPage.getByRole('link',{name:`Dialog`}).click();
await newPage.getByRole('button',{name:"Simple Alert"}).click();
await newPage.locator(`//button[@id="accept"]`).click();
newPage.once(`dialog`,async dialog=>{
    dialog.accept();
});
await page.bringToFront();
await page.locator(`//button[@id="multi"]`).click();
 const [newPage2] = await Promise.all([context.waitForEvent('page')]);
newPage2.bringToFront();
newPage2.once(`dialog`,async dialog=>{
    dialog.accept();
});
newPage2.bringToFront();
await newPage2.selectOption(`//select[@id="fruits"]`,{index:3});
const dropdown=await newPage2.locator(`//p[@class="subtitle"]`).innerText();
console.log(dropdown);

});
