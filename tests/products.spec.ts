import { test, expect } from '@playwright/test';
 
test ('Modern Products', async ({ page }) => {
    test.setTimeout(50000); // this test level timeout is 50 sec which is more than the default 30 sec timeout set in playwright.config.ts
    const lazyexpect = expect.configure({ timeout: 8000}); //testlevel TO for assertions
    page.setDefaultTimeout(9000); //this is a testlevel TO for actions
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //timeout for expect step level 10000ms or 10secs
    await lazyexpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000}); // default 5 secs timeout for expect assertions
    //Global > Test > Step level timeout hierarchy

    await page.getByRole("link",{name : "Shop"}).click();
    await lazyexpect (page.getByText ('Shop Name')).toHaveText('Shop Name'); //Assertion for shopname text);
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click(); //chaining locators to find the button for the product Nokia Edge
 
});
 
 
 