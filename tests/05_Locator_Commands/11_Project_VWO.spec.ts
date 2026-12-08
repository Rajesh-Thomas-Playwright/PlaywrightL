//Navigate to https://app.wingify.com, enter an invalid username and password. Click submit button. 
// Capture error message and verify

import {test, expect} from '@playwright/test';

test("Verify error message in the Login page", async ({page}) =>{

    await page.goto("https://app.wingify.com");
    let userName = page.locator("#login-username");
    await userName.fill("abc@gmail.com");

    let password = page.locator('input[data-qa="jobodapuxe"]');
    await password.fill("abc");

    let submit = page.locator('//button[@data-qa="sibequkica"]')
    await submit.click();

    let errorElement = page.locator('div[data-qa="rixawilomi"]');
    

    await expect(errorElement).toContainText("Your email, password, IP address or location did not match");

    

})