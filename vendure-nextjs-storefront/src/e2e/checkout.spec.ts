import { expect, Page, test } from '@playwright/test';
import { CartDrawer } from './pages/cart-drawer';
import { CheckoutPage } from './pages/checkout-page';
import { getCustomers } from './utils/vendure-customers';
import { Nav } from './pages/nav';
import { LoginPage } from './pages/login-page';
import { MyAccountPage } from './pages/my-account';

async function checkOrderConfirmed(page: Page) {
    await expect(page.getByRole('heading', { name: 'Order Summary' })).toBeVisible();
    await expect(page.getByText(/Your order .* has been received/i)).toBeVisible();
}

test.describe('Checkout flow', () => {
    let nav : Nav;
    let cartDrawer : CartDrawer;
    let checkoutPage : CheckoutPage;
    let loginPage : LoginPage;
    let myAccountsPage : MyAccountPage;

    let customers = getCustomers(1);
    let customer = customers[0].customer;

    async function login(page: Page) {
        await page.goto("/");

        // go to login page
        await nav.navigateToLoginPage();
        await expect(loginPage.title).toBeVisible();

        // login
        await loginPage.fillForm({
            email: customer.emailAddress,
            password: customer.password
        });
        await loginPage.submit();

        // make sure login was successful
        await expect(myAccountsPage.title).toBeVisible();

        // go back to home
        await nav.navigateToHomePage();
    }

    test.beforeEach(({ page }) => {
        nav = new Nav(page);
        cartDrawer = new CartDrawer(page);
        checkoutPage = new CheckoutPage(page);
        loginPage = new LoginPage(page);
        myAccountsPage = new MyAccountPage(page);
    });

    test('user chekout', async({ page }) => {
        await login(page);

        // Add to cart
        await page.getByRole('link', { name: 'Leather Sofa' }).first().click();
        await page.getByRole('button', { name: 'Add to cart' }).click();


        // Procced to checkout
        await cartDrawer.waitForOpen();
        await cartDrawer.proceedToCheckout();
        
        // Ensure checkout page has loaded
        await expect(checkoutPage.title).toBeVisible();

        // fill checkout form
        await checkoutPage.fillForm({
            // address
            fullName: 'John Doe',
            city: 'Waterbury',
            address: '34th Avenue',
            state: 'Connecticut',
            postalCode: '06705',
            countryCode: 'US'
        });

        // accept terms
        await checkoutPage.acceptTerms();
        
        // select shipping method
        await checkoutPage.selectShippingMethod('Standard Shipping');       
        await checkoutPage.continueToPayment();

        // pay dummy payment
        await checkoutPage.selectDummyPaymentMethod();
        await checkoutPage.submitDummyPayment();

        // Check order confirmed
        await checkOrderConfirmed(page);

        await page.waitForTimeout(5000);
    });

    test('guest checkout flow', async ({ page }) => {
        // Add to cart
        await page.goto("/");
        await page.getByRole('link', { name: 'Leather Sofa' }).first().click();
        await page.getByRole('button', { name: 'Add to cart' }).click();

        // Procced to checkout
        await cartDrawer.waitForOpen();
        await cartDrawer.proceedToCheckout();
        
        // Ensure checkout page has loaded
        await expect(checkoutPage.title).toBeVisible();

        // fill checkout form
        await checkoutPage.fillForm({
            firstName: 'John',
            lastName: 'Doe',
            phoneNumber: '+11234567890',
            email: 'test@example.com',
            fullName: 'John Doe',
            city: 'Waterbury',
            address: '34th Avenue',
            state: 'Connecticut',
            postalCode: '06705',
            countryCode: 'US'
        });

        // accept terms
        await checkoutPage.acceptTerms();
        
        // select shipping method
        await checkoutPage.selectShippingMethod('Standard Shipping');       
        await checkoutPage.continueToPayment();

        // pay dummy payment
        await checkoutPage.selectDummyPaymentMethod();
        await checkoutPage.submitDummyPayment();

        // Check order confirmed
        await checkOrderConfirmed(page);
    })
});