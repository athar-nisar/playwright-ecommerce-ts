import { test, expect } from '@playwright/test'; // import { test, expect } from '@playwright/test'; is used to import the test and expect functions from the Playwright testing library. The test function is used to define test cases, while the expect function is used for assertions within those tests.

test.only ('Browser context Playwright test', async ({ page }) => 
  {
  await page.goto ("https://rahulshettyacademy.com/client/"); //navigate to the url
  const products = page.locator(".card-body"); //traversing for locator for all the items on the page
  const productName = "ZARA COAT 3"; //product name to be searched
  const usermail = `athar_${Date.now()}@testmail.com`; // creating a unique email address for each test run using the current timestamp
  //Registering a new user
  await page.locator(".text-reset").click(); // Click on element with class "text-reset"
  await page.locator("#firstName").fill("Gogo"); // Fill the first name field
  await page.locator("#lastName").fill("Bogo");
  await page.locator("#userEmail").fill(usermail);
  await page.locator("#userMobile").fill("1234567890");
  await page.locator("#userPassword").fill("Gogo@1234");
  await page.locator("#confirmPassword").fill("Gogo@1234");
  await page.locator("input[type='checkbox']").check();
  await page.locator("#login").click();
  await page.locator(".btn.btn-primary").waitFor(); // Wait for login button to be visible
  await page.locator(".btn.btn-primary").click(); // Click on login button
  await page.locator("#userEmail").fill(usermail);
  await page.locator("#userPassword").fill("Gogo@1234");
  await page.locator("#login").click();
  await products.first().waitFor(); // Wait for the first item to be visible
  const allItems = await products.allTextContents();
  console.log (allItems);
  //ZARA COAT 3
  const count = await products.count();
  for (let i = 0; i < count; ++i)
  {
   if (await products.nth(i).locator("b").innerText() === productName) //chaining locators to find the product name dynamically
  {
    console.log("Product found!");
    //Click on the add to cart button for the product
    await products.nth(i).locator("text= Add To Cart").click(); //chaining locators to find the add to cart button dynamically
    break;
   }
  }
  
  })