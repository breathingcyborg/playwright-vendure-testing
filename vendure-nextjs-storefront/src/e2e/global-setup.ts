import { type FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
    console.debug("globalSetup");
}

export default globalSetup;