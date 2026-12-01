import { chromium } from "@playwright/test";

async function multiUserTest() {
    let browser = await chromium.launch({headless: false})

    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");
    console.log("Admin: on login page");
    

    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");
    console.log("Viewer: on Login page");

    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}

multiUserTest();

