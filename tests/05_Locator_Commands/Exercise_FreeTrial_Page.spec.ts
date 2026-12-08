//Navigate to https://wingify.com/free-trial/ 
//Enter invalid email to Business email
//check both check boxes
//click Create a Free Trial Account Button
//Validate error message

import {test, expect} from '@playwright/test';

test('Validate Error Message in wingify Free Trial Page', async({page})=>{
    await page.goto("https://wingify.com/free-trial/");

    expect(await page.title()).toContain("Get Started with Free Trial");

    let freeTrialEmail = page.locator('input[data-qa="page-su-step1-v1-email"]');
    await freeTrialEmail.fill("abc");

    let agreeChkBox = page.locator('input[data-faitracker-input-id="form-0.field-1"]');
    await agreeChkBox.check();

    let privacyChkBox = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
    await privacyChkBox.check();

    let confirmButton = page.locator('button[data-qa="page-su-submit"]');
    await confirmButton.first().click();

    let emailErrorMessage = page.locator("//div[normalize-space()='The email address you entered is incorrect.']");
    await expect(emailErrorMessage).toHaveText('The email address you entered is incorrect.');
    page.close();

})