import { test, expect} from '@playwright/test';

test("Handle JS Promt Alert", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    //Register for the dialog listner
    let promptText = "Rajesh";

    page.once('dialog', async dialog => {
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept(promptText);
        
        
    })

    //Trigger the alert

    await page.getByText('Click for JS Prompt').click();

    //await expect(page.locator("#result")).toHaveText("You clicked: Ok");

    await expect(page.locator("#result")).toHaveText(`You entered: ${promptText}`);


});