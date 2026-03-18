import { test, expect } from '@playwright/test';
import XLSX from 'xlsx';
test('Handling the new page', async ({page,context}) => {
await page.goto('https://letcode.in/');
await page.getByRole('link',{name:'Explore Workspace'}).click();
await page.getByRole('link',{name:'Tabs'}).click();
const [newPage]=await Promise.all([context.waitForEvent('page'), 
  page.getByRole('button',{name:"Goto Home Open muiltple windows"}).click()]);
  const title= await 
  
  newPage.title();  
  console.log('New page Title is'+' '+title);
await page.bringToFront();

const workbook=XLSX.readFile("C:\\Users\\Vishal\\Documents\\letcode.xlsx")
const sheetname=workbook.SheetNames[0];
const sheet=workbook.Sheets[sheetname];
const data=XLSX.utils.sheet_to_json(sheet)as { Name: string; Text: string }[];
console.log(data);
await page.getByRole('link',{name:'Work-Space'}).click();
await page.getByRole('link',{name:'Edit'}).click();
await page.locator(`//input[@id="fullName"]`).fill(data[0].Name);
const name=await page.locator(`//input[@id="fullName"]`).innerText()
console.log(name)
await page.locator(`//input[@id="fullName"]`).fill(data[0].Text);
await page.locator(`//input[@id="fullName"]`).fill(data[1].Name);
const name2=await page.locator(`//input[@id="fullName"]`).innerText()
console.log(name2)
await page.locator(`//input[@id="fullName"]`).fill(data[1].Text);
});
