import { Locator, Page } from "@playwright/test";

export class LoginPage {
    public title : Locator;
    private emailInput : Locator;
    private passwordInput: Locator;
    private submitButton : Locator;

    constructor(private readonly page : Page) {
        this.title = page.getByText('Sign in to your account', { exact: true });
        this.emailInput = page.locator('input[name="emailAddress"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.submitButton = page.getByRole("button", { name: 'Sign in' });
    }

    async fillForm({ email, password } : { email: string, password: string }) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    async submit() {
        await this.submitButton.click();
    }
}