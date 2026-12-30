const { test, expect } = require("@playwright/test")


test("Browser Context PlayWright Test", async ({ browser }) => {
    // Playwright code
    // Step 1: Navigate to the URL
    // Step 2: Enter the username and password
    // await
    // Step 3: Click on the login button

    //Chrome - Plugins/Cookies/Cache

    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const passWord = page.locator("[name='password']");
    const signInBtn = page.locator("#signInBtn");
    const errorMsg = page.locator("[style*='block']");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title())
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    // CSS is preffered for PlayWright. Not xpath. CSS is faster than xpath.
    await userName.fill("rahulshetty");
    await passWord.fill("learning");
    await signInBtn.click();
    //WebDriver Wait 
    console.log(await errorMsg.textContent());
    await expect(errorMsg).toContainText('Incorrect username/password.');

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await passWord.fill("");
    await passWord.fill("Learning@830$3mK2");
    await signInBtn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allCardTitles = await cardTitles.allTextContents();

});

//test.only
test("First PlayWright Test", async ({ page }) => {
    await page.goto("https://www.google.com/");
    // get the title of the page - Assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test("UI Controls", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("#username");
    const passWord = page.locator("[name='password']");
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await passWord.fill("");
    await passWord.fill("Learning@830$3mK2");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await expect(page.locator(".radiotextsty").last().isChecked()));
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    //Assertion for Radio Button
    // await page.pause();
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test("Child Windows Handling", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    const [newPage] = await Promise.all([
        context.waitForEvent("page"), // Listen for any new page event
        documentLink.click(), //new page is opened
    ])
    // Promises - Pending, Fulfilled, Rejected
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());

});

test("New User Registration", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client");

    const registerBtn = page.locator("a.text-reset");
    const firstName = page.locator("input#firstName");
    const lastName = page.locator("input#lastName");
    const email = page.locator("input#userEmail");
    const phoneNumber = page.locator("input#userMobile");
    const occupation = page.locator("select[formcontrolname='occupation']");
    const gender = page.locator("input[value='Male']");
    const password = page.locator("input#userPassword");
    const confirmPassword = page.locator("input#confirmPassword");
    const ageCheckbox = page.locator("input[type='checkbox']");
    const submitBtn = page.locator("input#login");
    const successMessage = page.locator("h1.headcolor");

    // A unique email on every run, so the user is always new
    const userEmail = `test.user.${Date.now()}@example.com`;
    console.log(`New user email: ${userEmail}`);
    
    await registerBtn.click();
    await firstName.fill("Test");
    await lastName.fill("User");
    await email.fill(userEmail);
    await phoneNumber.fill("1234567890");
    await occupation.selectOption({ label: "Engineer" });
    await gender.check();
    await password.fill("Learning@830$3mK2");
    await confirmPassword.fill("Learning@830$3mK2");
    await ageCheckbox.check();
    await submitBtn.click();

    await expect(successMessage).toHaveText("Account Created Successfully");
});