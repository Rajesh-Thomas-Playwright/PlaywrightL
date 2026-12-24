
import { test, expect} from '@playwright/test';

test("Verify the Webtable example 1", async({page})=>{
    await page.goto("https://awesomeqa.com/webtable.html");

    let helenRow = page.locator('#customers tr').filter({hasText: 'Helen'})
    let countryText = await helenRow.locator('td').nth(2).innerText();
    console.log(countryText);

    
})