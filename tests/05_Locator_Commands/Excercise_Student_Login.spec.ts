import {test, expect} from '@playwright/test';

test("Automate Student Login", async({page}) =>{

    page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter")

    let emailAddress = page.locator("#email");
    await emailAddress.fill("rmtinfinitesolutions@gmail.com");

    let password = page.locator("#password");
    await password.fill("Test");

    let rememberMe = page.locator("input[name='remember'][type='checkbox']");
    await rememberMe.check();

    console.log(await rememberMe.isChecked());

    let loginToPracticeAccountBtn = page.locator('button[data-testid="login-button"]');

    await loginToPracticeAccountBtn.click();

    //await page.pause()


})