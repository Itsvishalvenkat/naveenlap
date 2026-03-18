import { test, chromium } from '@playwright/test';
import XLSX from 'xlsx';
test(`Download`, async ({ }) => {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        acceptDownloads: true  // Enable downloads
    });
    const page = await context.newPage();
    
    await page.goto(`https://letcode.in/`);
    await page.getByText('Explore Workspace').click();
    await page.getByRole(`link`, { name: "File management" }).click();
    
    // Wait for download and click
    const [download] = await Promise.all([
        page.waitForEvent(`download`),
        page.getByRole('link', { name: 'Download Excel' }).click()
    ]);
    
    // Get filename a                  nd save
    const fileName = download.suggestedFilename();
    const filePath = `downloads/vishal/${fileName}`;
    
    await download.saveAs(filePath);
    console.log('File downloaded:', fileName);
    console.log('Saved to:', filePath);

    await page.locator(`//input[@type="file"]`).setInputFiles('C:/Users/Vishal/Downloads/basic-text.pdf');
    
    await browser.close();
    const workbook =XLSX.readFile("C:\Users\Vishal\Documents\letcode.xlsx");
    const sheetname=workbook.SheetNames[0];
    const sheet= workbook.Sheets[sheetname];
    


});

