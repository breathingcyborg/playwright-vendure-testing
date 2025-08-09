import { type FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
    console.debug("globalTeardown");
}

export default globalTeardown;