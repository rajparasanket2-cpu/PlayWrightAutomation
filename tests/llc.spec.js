import { test, expect } from '@playwright/test';
 
test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    // 5 seconds default timeout for expect assertions.
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10_000});
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
 
    //locator(css) waitFor()
 
});

//30 seconds - test timeout error
test('Playwright Test Level time out', async ({ page }) => {
    test.setTimeout(60000);
    //waitFor()
    const slowExpect = expect.configure({timeout: 9000});
    page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    // 5 seconds default timeout for expect assertions.
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    // Global -> Test -> Step
    await page.getByRole("link",{name : "Shop"}).click({timeout: 15000});
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

    //locator(css) waitFor()

});

test('Record and Playback CodeGen test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.getByRole('link', { name: 'Shop' }).click();

  await page.locator('app-card').filter({ hasText: 'iphone X' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8' }).getByRole('button').click();
  await page.getByText('Checkout ( 2 )').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // The country list filters on key release. Fire only one, so a late
  // response can't reopen the list on top of the checkbox
  const country = page.getByRole('textbox', { name: 'Please choose your delivery' });
  await country.fill('In');
  await country.press('d');
  // The list appears after about 5 seconds; click() waits for it
  await page.locator('.suggestions a').getByText('India', { exact: true }).click();

  await page.getByText('I agree with the term &').click();
  await expect(page.getByRole('checkbox', { name: 'I agree with the term &' })).toBeChecked();
  await page.getByRole('button', { name: 'Purchase' }).click();

  await expect(page.locator('.alert-success')).toContainText('Success! Thank you!');
  await expect(page.locator('app-checkout')).toContainText('Please choose your delivery location. Then click on purchase button');
  await expect(country).toHaveValue('India');
});