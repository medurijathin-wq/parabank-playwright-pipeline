import { expect, test } from '../src/fixtures';

test.describe('SCRUM-7 Log in with valid credentials', () => {
  test('opens Accounts Overview after a valid login', { tag: '@SCRUM-7' }, async ({
    page,
    loginPage,
    overviewPage,
    registeredCustomer,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredCustomer.username, registeredCustomer.password);

    await expect(page).toHaveURL(/overview\.htm/);
    await expect(overviewPage.heading).toBeVisible();
    await expect(overviewPage.accountTable).toBeVisible();
    await expect(overviewPage.logoutLink).toBeVisible();
  });

  test('log out returns to the login screen', { tag: '@SCRUM-7' }, async ({
    loginPage,
    overviewPage,
    registeredCustomer,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredCustomer.username, registeredCustomer.password);
    await overviewPage.logout();

    await expect(loginPage.heading).toBeVisible();
  });
});

test.describe('SCRUM-8 Invalid login shows an error', () => {
  test('wrong password shows an error', { tag: '@SCRUM-8' }, async ({
    page,
    loginPage,
    registeredCustomer,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredCustomer.username, 'WrongPass!1');

    await expect(loginPage.errorPanel).toContainText('The username and password could not be verified.');
    await expect(page).not.toHaveURL(/overview\.htm/);
  });

  test('empty credentials show an error', { tag: '@SCRUM-8' }, async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');

    await expect(loginPage.errorPanel).toContainText('Please enter a username and password.');
  });
});
