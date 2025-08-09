# Playwright vendure testing

Learning e2e testing using playwright. By writing tests for vendure store.

- backend: vendure
- frontend: vendure starter template by aexol

```sh
cd ./vendure-nextjs-storefront
npm run test:e2e:ui
```

## Few things learned

### Test Isolation
- Tests running in parallel should not effect one another.
- We can use inmemory database for this, each test suite gets its own database
- If in memory db is not available, we can use `testcontainers` to spin up a new db

**test environment setup for this repo**

- Before running tests, we start a temporary vendure api server
- The server uses `createTestEnvironment` helper from vendure
- The server uses in memory database, for complete isolation
- `./store-api/fixtures/initial-data.ts` contains test data
- `./store-api/fixtures/products.csv` contains products test data
- For customers vendure generates a few random customers, in frontend we use the same seed that vendure uses, to get customers email / passwords. See `./vendure-nextjs-frontend/src/e2e/utils/vendure-customers.ts`

### Maintain Fixed Test Data
- Maintaining fixed data for testing, makes testing easier
- Since we know whats in data, its easier and simpler to write assertions.

### Utils to create test environment

vendure provides a `createTestEnviroment` function, it very simple to use, and it does the following 
  - creates isolated environment using in memory db
  - starts api server
  - returns graphql clients for shop and admin api
  - seeds database (indirectly)

These functions make writing tests easier, so are worth investing time in.

### Animations might cause tests to fail

- Its safer to wait for animation to complete before taking actions.
- Animations might sometimes create race conditions that are very hard to debug
- Use utils like `./vendure-nextjs-storefront/src/e2e/utils/wait-for-animation` to wait for animation
- If both parent and child have animations, make sure we wait for parent to finish animation as well, before performing actions on child.

### Simulate user behavior instead of relying on implementation details
- use `getByRole`, `getByText` selectors, instead of `getByTestId` or other such selectors
- to detect if navigtion was successfull dont use `domcontentloaded` event or `networkidle`, this can easily break tests, instead check if some element like title is visible on the page, just like a user would.

### Somethings that make testing easier

- When testing api, return created item or edited item in response (if possible), so we only need to assert if fields are present and have same value

- Similarly for pages, redirect to created item's page after creating item, or open cart drawer after add to cart etc, so we only need to assert if things are present on the page.

- If using faker to generate data, set the seed, so the same values are generated every time. This was very helpful in this case, since frontend has no way of getting users inform from db, generating the data again on frontend with the same seed value used by backend we get the same customer details on frontend as well.