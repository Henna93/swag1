import { Locator,Page } from "@playwright/test";
export class ProductPage{

page:Page;
heading:Locator;
username:Locator;
password:Locator;
loginButton:Locator;
constructor(page:Page)
{
    this.page=page;
    this.heading=page.getByText('Swag Labs');
    this.username = page.locator('[data-test="username"]');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }


async openUrl()
{
    this.page.goto('https://www.saucedemo.com/');
}
async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }







}