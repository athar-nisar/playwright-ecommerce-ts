import { test, expect } from '@playwright/test'; // import { test, expect } from '@playwright/test'; is used to import the test and expect functions from the Playwright testing library. The test function is used to define test cases, while the expect function is used for assertions within those tests.

test ('Browser context Playwright test', async ({ page }) => 
  {
  await page.goto ("https://rahulshettyacademy.com/client/"); //navigate to the url
  const products = page.locator(".card-body"); //traversing for locator for all the items on the page
  const productName = "ZARA COAT 3"; //product name to be searched
  const usermail = `athar_${Date.now()}@testmail.com`; // creating a unique email address for each test run using the current timestamp
  //Registering a new user
  // await page.locator(".text-reset").click(); // Click on element with class "text-reset"
  // await page.locator("#firstName").fill("Gogo"); // Fill the first name field
  // await page.locator("#lastName").fill("Bogo");
  // await page.locator("#userEmail").fill(usermail);
  // await page.locator("#userMobile").fill("1234567890");
  // await page.locator("#userPassword").fill("Gogo@1234");
  // await page.locator("#confirmPassword").fill("Gogo@1234");
  // await page.locator("input[type='checkbox']").check();
  // await page.locator("#login").click();
  // await page.locator(".btn.btn-primary").waitFor(); // Wait for login button to be visible
  // await page.locator(".btn.btn-primary").click(); // Click on login button
  //await page.locator("#userEmail").fill(usermail); 
  await page.locator("#userEmail").fill("athar_1796988034118@testmail.com"); // harcoded login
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
  await page.locator (".btn.btn-custom[routerlink='/dashboard/cart']").click(); // Click on the cart button
     await expect(page.locator("[routerlink*='cart'] label")).toHaveText('1');
  await page.locator("div li").first().waitFor(); // Wait for the cart items to be visible
  const bool = await page.locator ("h3:has-text('ZARA COAT 3')").isVisible(); //finding element text with its tag h3
  expect(bool).toBeTruthy(); //Assertion to check if the product is in the cart
  //In concise manner await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible(); //Assertion to check if the product is in the cart
  await page.locator("text=Checkout").click(); // Click on the checkout button
//   await page.locator (".payment__type.payment__type--cc.active"). click(); // Click on the credit card payment option
//   await page.locator("input[value='4542 9931 9292 2293']").fill("4542 9931 9292 2293"); // Fill the credit card number
//   await page.locator('div.field.small').locator('select').nth(0).selectOption('12'); //selectOption() is used to select an option from a dropdown
//   await page.locator('div.field.small').locator('select').nth(1).selectOption('28');
//   await page.locator('.field.small:has-text("CVV Code") input').fill('123');
//   await page.locator('.field:has-text("Name on Card") input').fill('Athar'); // Use .field (not .field.small)
//   await page.locator('.field.small:has-text("Apply Coupon") input').fill('rahulshettyacademy');
//   await page.locator('button:has-text("Apply Coupon")').click(); // Click on the apply coupon button
//   await page.locator('.ngx-spinner-overlay').waitFor({ state: 'hidden' });
// await page.locator('.user__name input[type="text"]').fill(usermail);
await page.locator('.user__name input[type="text"]').fill("athar_1796988034118@testmail.com");
  await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 }); //pressSequentially() is used to type the country name in the input field
  const dropdown = page.locator(".ta-results");
  await dropdown.first().waitFor(); // Wait for the first option to be visible
const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
  }
  expect(page.locator(".user__name label").first()).toHaveText("athar_1796988034118@testmail.com"); //Assertion to check if the email is correct
  await page.locator('a:has-text("PLACE ORDER")').click(); // Click on the place order button
     
   //await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").innerText();
   console.log(orderId);

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").innerText();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").innerText();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});