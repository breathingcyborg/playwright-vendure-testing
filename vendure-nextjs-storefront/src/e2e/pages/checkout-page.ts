import { Locator, Page } from "@playwright/test";

type CheckoutFormData = {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    email?: string;
    fullName?: string;
    city?: string;
    address?: string;
    state?: string;
    postalCode?: string;
    countryCode?: string;
};

export class CheckoutPage {
    public title : Locator;

    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly phoneNumberInput: Locator;
    private readonly emailAddressInput: Locator;
    private readonly fullNameInput: Locator;
    private readonly cityInput: Locator;
    private readonly addressInput: Locator;
    private readonly stateProvinceInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly countrySelect: Locator;

    private readonly termsCheckbox: Locator;
    private readonly continueToPaymentButton: Locator;

    constructor(private readonly page : Page) {
        this.title = page.getByRole('heading', { name: 'Order Summary' });

        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.phoneNumberInput = page.getByRole('textbox', { name: 'Phone Number' });
        this.emailAddressInput = page.getByRole('textbox', { name: 'Email Address' });
        this.fullNameInput = page.getByRole('textbox', { name: 'Full Name' });
        this.cityInput = page.getByRole('textbox', { name: 'City' });
        this.addressInput = page.getByRole('textbox', { name: 'Address', exact: true });
        this.stateProvinceInput = page.getByRole('textbox', { name: 'State / Province' });
        this.postalCodeInput = page.getByRole('textbox', { name: 'Postal Code' });
        this.countrySelect = page.locator('select[name="billing.countryCode"]');
        this.termsCheckbox = page.locator('input[name="terms"]');
        this.continueToPaymentButton = page.getByRole('button', { name: 'Continue to Payment' });
    }

    async fillForm(data: CheckoutFormData) {
        if (data.firstName) {
            await this.firstNameInput.fill(data.firstName);
        }
        if (data.lastName) {
            await this.lastNameInput.fill(data.lastName);
        }
        if (data.phoneNumber) {
            await this.phoneNumberInput.fill(data.phoneNumber);
        }
        if (data.email) {
            await this.emailAddressInput.fill(data.email);
        }
        if (data.fullName) {
            await this.fullNameInput.fill(data.fullName);
        }
        if (data.city) {
            await this.cityInput.fill(data.city);
        }
        if (data.address) {
            await this.addressInput.fill(data.address);
        }
        if (data.state) {
            await this.stateProvinceInput.fill(data.state);
        }
        if (data.postalCode) {
            await this.postalCodeInput.fill(data.postalCode);
        }
        if (data.countryCode) {
            await this.countrySelect.selectOption(data.countryCode);
        }
    }

    async acceptTerms() {
        // The position is required to click on text
        // otherwise the terms and conditions link intercepts the request
        await this.termsCheckbox.click({ position: { x: 5, y: 5 } });
    }

    async selectShippingMethod(name: string) {
        await this.page.getByText(name).click();
    }

    async continueToPayment() {
        await this.continueToPaymentButton.click();
    }

    async selectDummyPaymentMethod() {
        await this.page.getByText("Dummy payment success").click();
    }

    async submitDummyPayment() {
        await this.page.getByRole('button', { name: 'Submit payment' }).click();
    }

}