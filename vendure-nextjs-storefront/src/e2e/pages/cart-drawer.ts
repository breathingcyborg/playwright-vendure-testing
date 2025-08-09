import { Locator, Page } from "@playwright/test";
import { waitForAnimation } from "../utils/wait-for-animation";

export class CartDrawer {
    private drawer : Locator;
    private checkoutButton : Locator;

    constructor(public readonly page: Page) {
        this.drawer = page.getByTestId("cart-drawer");
        this.checkoutButton = this.drawer.getByRole('button', { name: 'Proceed to checkout' });
    }
    
    waitForOpen() {
        return waitForAnimation(this.drawer);
    }
    
    proceedToCheckout() {
        this.waitForOpen();
        return this.checkoutButton.click();
    }
}