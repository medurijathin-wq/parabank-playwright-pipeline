import { Locator, Page } from '@playwright/test';

export class AccountsOverviewPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly accountTable: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Accounts Overview' });
    this.accountTable = page.locator('#accountTable');
    this.logoutLink = page.locator('#leftPanel').getByRole('link', { name: 'Log Out' });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
