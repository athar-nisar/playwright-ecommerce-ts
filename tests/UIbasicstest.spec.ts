import { test, expect } from '@playwright/test'; // import { test, expect } from '@playwright/test'; is used to import the test and expect functions from the Playwright testing library. The test function is used to define test cases, while the expect function is used for assertions within those tests.

test.only ('Browser context Playwright test', async ({ browser }) => 
  {
  // chrome - plugins/cookies
  const context = await browser.newContext(); // incognito mode
  const page = await context.newPage(); // new page and capture page in const page
  const username = page.locator ('#user-name') //creating page object classes for username field
  const signinbtn = page.locator ("#login-button")
  const inventoryItems = page.locator('[data-test="inventory-item-name"]');
  await page.goto('https://www.saucedemo.com');
  console.log (await page.title());
  //css
  await username.fill('incorrect_user'); //type is deprecated, use fill instead ((incorrect username given))
  await page.locator ('#password').fill('secret_sauce'); //Type on element
  await signinbtn.click(); // Click on element
  console.log(await page.locator("[data-test='error']").textContent());
  await expect(page.locator("[data-test='error']")).toHaveText('Epic sadface: Username and password do not match any user in this service'); // Assertion
  //fill again with correct username and password and login
  await username.fill(''); //clear the username field
  await username.fill('standard_user'); //type is deprecated, use fill instead (correct username given)
  await signinbtn.click(); // Click on element
  //console.log(await page.locator('[data-test="inventory-item-name"]').textContent()); //multiple elements with same locator
    console.log(await inventoryItems.first().textContent()); //nth(0) or first() is used to get the first element from the list of elements with the same locator
  console.log(await inventoryItems.nth(1).textContent()); //nth(1) is used to get the second element from the list of elements with the same locator
  const allItems = await inventoryItems.allTextContents(); //allTextContents() is used to get the text content of all elements with the same locator
  console.log (allItems);

  await page.getByRole ('button', {name: 'Open Menu'}).click();
  await page.getByRole ('button', {name: 'Dynamic Catalog'}).click();
  await page.getByRole ('button', {name: 'Lazy Load'}).click();
  await page.mouse.wheel(0, 5000); //scroll down the page
  await page.getByText ('Test.allTheThings() T-Shirt (Red) (S)').isVisible();
  await page.getByRole ('button', {name: 'Open Menu'}).click();
  await page.getByRole ('button', {name: 'All Items'}).click();
  await page.getByText ('Sauce Labs Fleece Jacket').click();
  await page.getByRole ('button', {name: 'Add to cart'}).click();
  await page.getByRole ('button', {name: /Cart/i}).click();
  await page.getByRole ('button', {name: 'checkout'}).click();
  await page.getByPlaceholder ('First Name').fill('Test'); //fill the first name field
  await page.getByPlaceholder ('Last Name').fill('userAN'); 
  await page.getByPlaceholder ('Zip/Postal Code').fill('180092'); 
  await page.getByRole ('button', {name: 'continue'}).click();
  await page.getByRole ('button', {name: 'Finish'}).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

test ('UI Controls', async ({ page }) =>
  {
    // chrome - plugins/cookies
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName = page.locator('#username');
  const password = page.locator('#password');
  const signInButton = page.locator('#signInBtn');
  const dropdown = page.locator('select.form-control');
  await dropdown.selectOption('consult'); //selectOption() is used to select an option from a dropdown
  await page.locator('.radiotextsty').last().click(); //last() is used to get the last element from the list of elements with the same locator, if more than 2 elements nth(1) can be used to get the second or any number of element from the list of elements with the same locator
  await page.locator('#okayBtn').click(); //web based pop up
  //assertion
  console.log(await page.locator('.radiotextsty').last().isChecked()); //isChecked() is used to get the checked status of the element in output (not assertion true or false)
  await expect(page.locator('.radiotextsty').last()).toBeChecked(); //toBeChecked() is used to assert that the element is checked
  await page.locator('#terms').check(); //check() is used to check the checkbox
  await expect(page.locator('#terms')).toBeChecked(); //toBeChecked() is used to assert that the element is checked
  await page.locator('#terms').uncheck(); //uncheck() is used to uncheck the checkbox
  expect(await page.locator('#terms').isChecked()).toBeFalsy();
  const documentLink = page.locator('a[href*="documents-request"]'); //locator for link with href containing "documents-request"
  await expect(documentLink).toHaveAttribute('class', 'blinkingText'); //toHaveAttribute() is used to assert that the element has the specified attribute with the specified value
  await expect(documentLink).toHaveAttribute('href', 'documents-request'); //toHaveAttribute() is used to assert that the element has the specified attribute with the specified value
});

test ('Child window handling', async ({ browser }) =>
  {
const context = await browser.newContext(); // incognito mode
  const page = await context.newPage(); // new page and capture page in const page
  const username = page.locator ('#username')
      await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        const documentLink = page.locator('a[href*="documents-request"]'); //locator for link with href containing "documents-request"
        const [newPage] = await Promise.all([ //promise.all() is used to wait for multiple promises to resolve
        context.waitForEvent ("page"), //wait for the child window to open promise pending, rejected, fulfilled
         documentLink.click(),
        ]) //click on the link to open the child window
//new page is opened
   const text = await newPage.locator('.red').innerText(); //locator for the text in the child window
const arrayText = text.split('@') //split the text with @ and store in array
const domain = arrayText[1].split(" ") [0] //refer JS section
  console.log(domain);
await page.locator ('#username').fill(domain); //fill the username field with the domain name from the child window
console.log (await page.locator('#username').inputValue()); //inputValue() is used to get the value of the input field - done when some value is filled in the input field
page.pause(); //pause the test execution for debugging
})