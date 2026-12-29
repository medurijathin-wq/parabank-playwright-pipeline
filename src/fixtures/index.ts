import { test as base } from '@playwright/test';
import { Customer, newCustomer } from '../data/customer';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';

type Fixtures = {
  registerPage: RegisterPage;
  loginPage: LoginPage;
  overviewPage: AccountsOverviewPage;
  /** A customer that is already registered (via the UI) and logged out, ready for login tests. */
  registeredCustomer: Customer;
};

export const test = base.extend<Fixtures>({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  overviewPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },
  registeredCustomer: async ({ page }, use) => {
    const customer = newCustomer();
    const register = new RegisterPage(page);
    await register.goto();
    await register.register(customer);
    // Registration logs the user in; log out so the test starts from the login screen.
    await new AccountsOverviewPage(page).logout();
    await use(customer);
  },
});

export { expect } from '@playwright/test';
