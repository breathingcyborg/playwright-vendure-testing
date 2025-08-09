import { test, expect, Locator } from '@playwright/test'

const collectionSlug = 'home-garden';
const collectionName = 'Home & Garden';
const collectionUrl = `/collections/${collectionSlug}`

const waitForAnimation = async (locator: Locator) => {
    const handle = await locator.elementHandle();
    await handle?.waitForElementState('stable');
    handle?.dispose();
}

test.describe('Collections Page', () => {

    test.beforeEach(async ({ page }) =>{
        await page.goto(collectionUrl);
    });

    test('shows collection name', async ({ page }) => {
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(collectionName);
    });

    test('only shows products of that collection', async ({ page }) => {
        const products = page.getByTestId("product-tile");

        expect(async () => {
            const totalProducts = await products.count();
            const collectionProducts = await products.getByRole("link", { name: collectionName }).count();
            expect(totalProducts).toBeGreaterThan(0);
            expect(collectionProducts).toBe(totalProducts);
        }).toPass();
    });


    test('filtering works', async ({ page }) => {
        await page.getByRole("button", { name: 'Filters' }).click();

        const drawer = page.getByTestId("filters-drawer");
    
        await waitForAnimation(drawer);

        await drawer
            .getByText("black (1)")
            .locator("..")
            .getByRole("checkbox")
            .click();

        const closeButton = drawer
            .getByRole("button", { name: 'close' });

        await closeButton.click();

        await waitForAnimation(drawer);

        await expect(drawer).not.toBeVisible();

        await expect(page.getByTestId("product-tile")).toHaveCount(1);
    });

    test('sorting works', async ({ page }) => {
        await page.getByRole("button", { name: 'Sort' }).click();

        const menu = page.getByTestId("sort-wrapper");

        await expect(menu).toBeVisible();

        await waitForAnimation(menu);

        await page.getByTestId("sort-option").filter({
            hasText: 'title (high to low)',
        }).click();
        
        await page.waitForLoadState('networkidle');

        await expect.poll(
            () => page.getByTestId("product-tile")
                    .first()
                    .getByRole("link", { name: 'Wooden Stool' })
                    .count(),
            {
                timeout: 10 * 1000,
                intervals: [100]
            }
        ).toBeGreaterThanOrEqual(1);
    })
});

