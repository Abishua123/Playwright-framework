import { Page } from '@playwright/test';

export default class LoginPage {

    private readonly usernameInput = "//input[@id='username']";
    private readonly passwordInput = "//input[@id='password']";
    private readonly loginButton = "//input[@id='Login']";

    constructor(private page:Page){}

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton).catch((error: unknown) => {
            console.error('Error clicking the login button:', error);
            throw error;
        });
       
    }

}
