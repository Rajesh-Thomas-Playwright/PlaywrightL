import { test, expect} from '@playwright/test';

test("TTA Cart locked_out_user", async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    

    let userName = page.getByRole("textbox", {name:"Username"});

    await userName.fill("locked_out_user");

    let password =  page.getByRole("textbox", {name: "Password"})
    await password.fill("tta_secret");

    let loginButton = page.getByRole("button", {name: "Login"});
    await loginButton.click();

    let errorMessage = await page.getByRole("alert").textContent();
    expect(errorMessage).toEqual("Epic sadface: Sorry, this user has been locked out.");

    


});