import { Locator, Page } from "@playwright/test";

export class Nav {
    private userMenu : Locator;
    private homeLink : Locator;

    constructor(private readonly page : Page) {
        this.userMenu = page.getByRole("link", { name: 'User menu' });
        this.homeLink = page.getByRole('link', { name: 'Home', exact: true }).first();

    }

    async navigateToLoginPage() {
        await this.userMenu.click();
    }

    async navigateToHomePage() {
        return this.homeLink.click();
    }
}