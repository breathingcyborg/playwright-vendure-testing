import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
    public title : Locator;

    constructor(private readonly page: Page) {
        this.title = page.getByText('My Account', { exact: true })
    }
}