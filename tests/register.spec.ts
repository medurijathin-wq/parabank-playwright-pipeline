import { newCustomer } from '../src/data/customer';
import { expect, test } from '../src/fixtures';

test.describe('SCRUM-6 Register a new customer', () => {
  test('registers a new customer and logs them in', { tag: '@SCRUM-6' }, async ({
    registerPage,
    overviewPage,
  }) => {
    const customer = newCustomer();
    await registerPage.goto();
    await registerPage.register(customer);

    await expect(registerPage.rightPanel).toContainText(`Welcome ${customer.username}`);
    await expect(registerPage.rightPanel).toContainText(
      'Your account was created successfully. You are now logged in.',
    );
    await expect(overviewPage.logoutLink).toBeVisible();
  });

  test('shows required-field errors on an empty form', { tag: '@SCRUM-6' }, async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.submit();

    const expected: Record<string, string> = {
      'customer.firstName': 'First name is required.',
      'customer.lastName': 'Last name is required.',
      'customer.address.street': 'Address is required.',
      'customer.address.city': 'City is required.',
      'customer.address.state': 'State is required.',
      'customer.address.zipCode': 'Zip Code is required.',
      'customer.ssn': 'Social Security Number is required.',
      'customer.username': 'Username is required.',
      'customer.password': 'Password is required.',
      repeatedPassword: 'Password confirmation is required.',
    };
    for (const [field, message] of Object.entries(expected)) {
      await expect(registerPage.fieldError(field)).toHaveText(message);
    }
  });

  test('rejects a username that already exists', { tag: '@SCRUM-6' }, async ({
    page,
    registerPage,
    registeredCustomer,
  }) => {
    // registeredCustomer is registered and logged out; try to register the same username again.
    await registerPage.goto();
    await registerPage.register(newCustomer({ username: registeredCustomer.username }));

    await expect(registerPage.usernameError).toHaveText('This username already exists.');
    await expect(page).toHaveURL(/register\.htm/);
  });
});
