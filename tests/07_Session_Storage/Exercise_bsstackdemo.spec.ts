import {test, expect} from '@playwright/test';

test ("Verify an Iphone12 can be purchased", async({ page}) =>{

await page.goto(" https://bstackdemo.com/signin");
let userName = page.getByText("Select Username");

await userName.click();
await page.getByText('demouser', {exact : true}).click();

let password = page.getByText("Select Password");
await password.click();
await page.getByText('testingisfun99', {exact: true}).click();

//await page.selectOption('.css-1wa3eu0-placeholder',"demouser")
//await password.selectText("testingisfun99");

let loginButton = page.getByRole("button", {name: "Log In"});
await loginButton.click();

let iphone12AddtoCartButton = page.locator('div [id="1"] .shelf-item__buy-btn')
await iphone12AddtoCartButton.click();

let cartBuyButton = page.locator('div.buy-btn')
await cartBuyButton.click();

let firstNameInput = page.getByLabel("First Name", {exact : true})
await firstNameInput.fill("Raj")

let lastNameInput =  page.getByLabel("Last Name", {exact : true})
await lastNameInput.fill("Tom");

let addressInput = page.getByLabel("Address", {exact : true})
await addressInput.fill("120, main street, Boston")

let stateInput = page.getByLabel("State/Province", {exact : true})
await stateInput.fill("MA");

let zipInput = page.getByLabel("Postal Code", {exact : true})
await zipInput.fill("01230");



let submitButton = page.getByRole("button", {name: 'SUBMIT'})
submitButton.click();

await page.pause();

let orderConfirmMessage = page.locator('[data-test="shipping-address-heading"]')
expect(await orderConfirmMessage.innerText()).toBe("Your Order has been successfully placed.")

})