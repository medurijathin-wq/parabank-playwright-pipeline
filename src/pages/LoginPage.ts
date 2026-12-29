import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly errorPanel: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    const panel = page.locator('#loginPanel');
    this.heading = page.getByRole('heading', { name: 'Customer Login' });
    this.username = panel.locator('input[name="username"]');
    this.password = panel.locator('input[name="password"]');
    this.loginButton = panel.getByRole('button', { name: 'Log In' });
    this.errorPanel = page.locator('#rightPanel');
  }

  async goto(): Promise<void> {
    await this.page.goto('index.htm');
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
