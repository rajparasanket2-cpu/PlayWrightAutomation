const { test, expect } = require("@playwright/test")

test("@Webst Client App Login", async ({ page }) => {
    const expectedEmail = "rajparasanket4@gmail.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const email = page.locator("input#userEmail");
    const password = page.locator("input#userPassword");
    const loginBtn = page.locator("input#login");
    await email.fill("rajparasanket4@gmail.com");
    await password.fill("Test1234");
    await loginBtn.click();

    // Print the title of the first card
    const cardTitles = page.locator("[class*='card-body'] b");
    await page.waitForLoadState("networkidle");
    await cardTitles.first().waitFor();
    const allCardTitles = await cardTitles.allTextContents();

    // Select the Product ZARA COAT 3 dynamically and Add to Cart
    const productCount = await products.count();
    for (let i = 0; i < productCount; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
   
    // Click on Cart button and Verify the Product is Displayed in Cart and Checkout 
    // and verifyProduct Info and Email address and Place the Order

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    //Enter Credit Card Info and Shipping Info and Place the Order
    const creditCardNumber = page.locator(".form__cc input[value*='4542']");
    await creditCardNumber.fill("4542 9931 9292 2293");
    
    
    await page.locator("[placeholder*='Select Country']").pressSequentially("Ind", { delay: 150 });
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        } 
    }

   expect(page.locator(".user__name [type='text']").first()).toHaveText(expectedEmail);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
  
});