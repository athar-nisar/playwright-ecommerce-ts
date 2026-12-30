import { test, expect } from '@playwright/test'; // import { test, expect } from '@playwright/test'; is used to import the test and expect functions from the Playwright testing library. The test function is used to define test cases, while the expect function is used for assertions within those tests.

test ('Client App Registration', async ({ page }) => 
  {
  await page.goto ("https://rahulshettyacademy.com/client/"); //navigate to the url
  const products = page.locator(".card-body"); //traversing for locator for all the items on the page
  const productName = "ZARA COAT 3"; //product name to be searched
  const usermail = `athar_${Date.now()}@testmail.com`; // creating a unique email address for each test run using the current timestamp
  //Registering a new user
  await page.getByRole("button", {name: "Register"}).click(); 
  await page.getByPlaceholder("First Name").fill("Gogo"); // Fill the first name field
  await page.getByPlaceholder("Last Name").fill("Bogo");
  await page.getByPlaceholder("email@example.com").fill(usermail);
  await page.getByPlaceholder("enter your number").fill("1234567890");
  await page.getByPlaceholder("Passsword").fill("Gogo@1234");
  await page.getByPlaceholder("Confirm Passsword").fill("Gogo@1234");
  await page.getByLabel(" I am 18 year or Older ").check();
  await page.getByRole ('radio', {name: "Male"}).check();
  await page.getByRole("button", {name: "Register"}).click();
  await page.getByRole("button", {name: "Login"}).waitFor(); // Wait for login button to be visible
  //await page.getByRole("button", {name: "Login"}).click(); // Click on login button
  await page.getByPlaceholder("email@example.com").fill(usermail);
  await page.getByPlaceholder("enter your passsword").fill("Gogo@1234");
  //await page.locator("#userEmail").fill("athar_1796988034118@testmail.com"); // harcoded login
  //await page.locator("#userPassword").fill("Gogo@1234");
  await page.getByRole("button", {name: "Login"}).click();
  await products.first().waitFor(); // Wait for the first item to be visible
  await page.locator (".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", { name: "Add To Cart"}).click();
await page.getByRole("navigation").getByRole("button", {name: "Cart"}).click();
  await page.locator("div li").first().waitFor(); // Wait for the cart items to be visible
await page.getByText("ZARA COAT 3").isVisible();
  await page.getByRole("button", {name : "Checkout" }).click(); // Click on the checkout button
//Credit Card Number (has a pre-filled value, so .fill() will clear and replace it)
const creditCardInput = page.locator('.field').filter({ hasText: 'Credit Card Number' }).getByRole('textbox');
  await creditCardInput.fill("4542 9931 9292 2293"); // Fill the credit card number
//Expiry Date (two <select> dropdowns: month is first, day/year is second)
const expiryMonth = page.locator('.field').filter({ hasText: 'Expiry Date' }).getByRole('combobox').nth(0);
const expiryDayOrYear = page.locator('.field').filter({ hasText: 'Expiry Date' }).getByRole('combobox').nth(1);
await expiryMonth.selectOption('05');
await expiryDayOrYear.selectOption('25');
//CVV Code
const cvvInput = page.locator('.field').filter({ hasText: 'CVV Code' }).getByRole('textbox');
await cvvInput.fill('123');
//Name on Card
const nameOnCardInput = page.locator('.field').filter({ hasText: 'Name on Card' }).getByRole('textbox');
await nameOnCardInput.fill('Athar Nisar');
await page.getByRole('button', { name: 'Apply Coupon' }).click(); // Click on the apply coupon button
await expect(page.getByText('* Coupon Applied')).toBeVisible(); 
await page.locator('button:has-text("Apply Coupon")').click(); // Click on the apply coupon button
//expect (await page.getByText(usermail).fill(usermail));
  await page.getByPlaceholder("Country").pressSequentially("ind", { delay: 150 }); //pressSequentially() is used to type the country name in the input field
  await page.getByRole("button", {name : "India"}).nth(1).click();
  await page.getByText("Place Order").click();
  await page.getByText('Thankyou for the order.').isVisible();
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

test.only ('Client App Login', async ({ page }) => 
  {
  await page.goto ("https://rahulshettyacademy.com/client/"); //navigate to the url
  const email = "athar_1796988034118@testmail.com";
  const password = "Gogo@1234";
  const products = page.locator(".card-body"); //traversing for locator for all the items on the page
  //const productName = "ZARA COAT 3"; //product name to be searched
  await page.getByPlaceholder("email@example.com").fill(email); // harcoded login
  await page.getByPlaceholder("enter your passsword").fill(password);
  await page.getByRole ("button", { name : "login" }).click();
  await products.first().waitFor(); // Wait for the first item to be visible
await page.locator (".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", { name: "Add To Cart"}).click();
  await page.getByRole("navigation").getByRole("button", {name: "Cart"}).click();
  await page.locator("div li").first().waitFor(); // Wait for the cart items to be visible
await page.getByText("ZARA COAT 3").isVisible();
  await page.getByRole("button", {name : "Checkout" }).click(); // Click on the checkout button
//Credit Card Number (has a pre-filled value, so .fill() will clear and replace it)
const creditCardInput = page.locator('.field').filter({ hasText: 'Credit Card Number' }).getByRole('textbox');
await creditCardInput.fill('4542 9931 9292 2293');
//Expiry Date (two <select> dropdowns: month is first, day/year is second)
const expiryMonth = page.locator('.field').filter({ hasText: 'Expiry Date' }).getByRole('combobox').nth(0);
const expiryDayOrYear = page.locator('.field').filter({ hasText: 'Expiry Date' }).getByRole('combobox').nth(1);
await expiryMonth.selectOption('05');
await expiryDayOrYear.selectOption('25');
//CVV Code
const cvvInput = page.locator('.field').filter({ hasText: 'CVV Code' }).getByRole('textbox');
await cvvInput.fill('123');
//Name on Card
const nameOnCardInput = page.locator('.field').filter({ hasText: 'Name on Card' }).getByRole('textbox');
await nameOnCardInput.fill('Athar Nisar');
await page.locator('input[name="coupon"]').fill('rahulshettyacademy'); // Fill the coupon code input field
await page.getByRole('button', { name: 'Apply Coupon' }).click(); // Click on the apply coupon button
await expect(page.getByText('* Coupon Applied')).toBeVisible();

//expect (await page.getByLabel('athar_1796988034118@testmail.com').fill("athar_1796988034118@testmail.com"));
  await page.getByPlaceholder("Country").pressSequentially("ind", { delay: 150 }); //pressSequentially() is used to type the country name in the input field
  await page.getByRole("button", {name : "India"}).nth(1).click();
  
  await page.getByText("Place Order").click();
  await page.getByText('Thankyou for the order.').isVisible();
   const orderId = (await page.locator(".em-spacer-1 .ng-star-inserted").innerText()).replaceAll("|", "").trim();
   console.log(orderId);

   await page.getByRole ("button", {name : "ORDERS"}).click();
   await  expect(page.getByText("Your Orders")).toBeVisible();
   expect(orderId).toBeTruthy()
   const orderRow = page.getByRole('row').filter({ hasText: orderId! });
   // wait for orderRow to be visible before asserting
   await expect(orderRow).toBeVisible();
   //await orderRow.getByRole('button', { name: 'View' }).click();
});