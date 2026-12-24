import {test, expect, FrameLocator, Locator} from '@playwright/test';

test("Verify user can access with iframe elements", async({page}) =>{

    await page.goto("https://app.thetestingacademy.com/playwright/frames/");
    
    let vehicleFrame: FrameLocator = page.frameLocator('#frame-one');
    
    await vehicleFrame.locator('#RESULT_TextField-1').fill("Hyundai i10");
    await vehicleFrame.locator('#RESULT_TextField-2').fill("Lin T");
    await vehicleFrame.locator('#RESULT_RadioButton-1').selectOption('Hatchback');
    await vehicleFrame.locator('#RESULT_TextField-4').fill("2007");
    await vehicleFrame.locator('#RESULT_TextArea-1').fill("Amazing Car");
    await vehicleFrame.getByRole("button", {name: /Submit registration/i}).click();

    let output = await vehicleFrame.locator("#vehicle-output").innerText()
    console.log(output);

})