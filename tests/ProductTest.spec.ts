import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";

test("Verify Product page contains heading", async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.openUrl();
    await productPage.login('standard_user', 'secret_sauce');
    await expect(productPage.heading).toHaveText('Swag Labs');
});