import { Locator } from "@playwright/test";

/** Waits for animation to complete */
export const waitForAnimation = async (locator: Locator) => {
    const handle = await locator.elementHandle();
    await handle?.waitForElementState('stable');
    handle?.dispose();
}