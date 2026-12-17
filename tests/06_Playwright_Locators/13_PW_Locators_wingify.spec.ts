import { test, expect } from '@playwright/test';

test ("Verify the error message in wingify login", async({page}) => {

    await page.goto("https://app.wingify.com/#/login");

    await page.pause();
    let userName =  page.getByRole('textbox', {name: 'Email address', exact : true })
    await userName.fill("abc@gmail.com");

    let password = page.getByRole('textbox', {name: 'Password', exact : true })
    await password.fill("123")

    let submitButton = page.getByRole('button', { name: 'Sign in', exact: true })
    submitButton.click();

    let errorMessage = page.getByText('Your email, password, IP')
    await expect(errorMessage).toHaveText("Your email, password, IP address or location did not match")

})
