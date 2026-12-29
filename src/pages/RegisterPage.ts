import { Locator, Page } from '@playwright/test';
import { Customer } from '../data/customer';

export class RegisterPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly registerButton: Locator;
  readonly rightPanel: Locator;
  readonly usernameError: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly street: Locator;
  private readonly city: Locator;
  private readonly state: Locator;
  private readonly zipCode: Locator;
  private readonly phone: Locator;
  private readonly ssn: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly confirmPassword: Locator;

  constructor(page: Page) {
    this.page = page;
    // Field ids contain dots (customer.firstName), so use attribute selectors.
    const field = (name: string) => page.locator(`#customerForm input[name="${name}"]`);
    this.firstName = field('customer.firstName');
    this.lastName = field('customer.lastName');
    this.street = field('customer.address.street');
    this.city = field('customer.address.city');
    this.state = field('customer.address.state');
    this.zipCode = field('customer.address.zipCode');
    this.phone = field('customer.phoneNumber');
    this.ssn = field('customer.ssn');
    this.username = field('customer.username');
    this.password = field('customer.password');
    this.confirmPassword = field('repeatedPassword');
    this.heading = page.getByRole('heading', { name: 'Signing up is easy!' });
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.rightPanel = page.locator('#rightPanel');
    this.usernameError = page.locator('[id="customer.username.errors"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('register.htm');
  }

  async fill(customer: Customer, confirm: string = customer.password): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.street.fill(customer.street);
    await this.city.fill(customer.city);
    await this.state.fill(customer.state);
    await this.zipCode.fill(customer.zipCode);
    await this.phone.fill(customer.phone);
    await this.ssn.fill(customer.ssn);
    await this.username.fill(customer.username);
    await this.password.fill(customer.password);
    await this.confirmPassword.fill(confirm);
  }

  async submit(): Promise<void> {
    await this.registerButton.click();
  }

  async register(customer: Customer): Promise<void> {
    await this.fill(customer);
    await this.submit();
  }

  /** Locator for a field's validation message, e.g. fieldError('customer.firstName'). */
  fieldError(fieldName: string): Locator {
    return this.page.locator(`[id="${fieldName}.errors"]`);
  }
}
