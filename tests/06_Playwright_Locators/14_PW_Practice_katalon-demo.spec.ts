import {test, expect} from '@playwright/test';

test("Verify user can make appointment", async({page}) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/")

    let makeAppointmentLink = page.getByRole('link', { name: 'Make Appointment' })
    await makeAppointmentLink.click()

    let logingPageHeading = page.getByRole('heading', { name: 'Login' })
    await expect(logingPageHeading).toHaveText("Login");

    let userName = page.getByLabel('Username');
    await userName.fill("John Doe");

    let password =  page.getByLabel('Password')
    await password.fill("ThisIsNotAPassword");

    let loginButton = page.getByRole('button', { name: 'Login' })
    await loginButton.click();

    let makeAppointmentPageHeading = page.getByRole('heading', { name: 'Make Appointment' })
    await expect(makeAppointmentPageHeading).toContainText("Make Appointment");

})