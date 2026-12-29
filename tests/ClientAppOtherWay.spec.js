const { test, expect } = require("@playwright/test")

test("@Webst Client App Login", async ({ page }) => {
    const expectedEmail = "rajparasanket4@gmail.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const email = page.getByPlaceholder("email@example.com");
    const password = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByRole("button", {name: "Login"});
    await email.fill("rajparasanket4@gmail.com");
    await password.fill("Test1234");
    await loginBtn.click();

    // Print the title of the first card
    const cardTitles = page.locator("[class*='card-body'] b");
    
    await page.waitForLoadState("networkidle");
    await cardTitles.first().waitFor();

    await page.locator(".card-body").filter({hasText: productName}).getByRole("button",{name: "Add to Cart"}).click();
    await page.getByRole("listitem").getByRole("button",{name: "Cart"}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole("button",{name:'Checkout'}).click();
    
    await page.getByPlaceholder("Select Country").pressSequentially("Ind");
    await page.getByRole("button",{name:'India'}).nth(1).click();

   expect(page.locator(".user__name [type='text']").first()).toHaveText(expectedEmail);

   await page.getByText("PLACE ORDER").click();

   await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
   
  
});