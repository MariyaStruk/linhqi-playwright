import { expect, Locator, Page } from '@playwright/test';
import { UserCredentials } from '../interfaces/user-credentials';

export class LoginPage {
  constructor(private readonly page: Page) {}

  private get usernameField(): Locator {
    return this.page.getByTestId('login-username');
  }

  private get passwordField(): Locator {
    return this.page.getByTestId('login-password');
  }

  private get submitButton(): Locator {
    return this.page.getByTestId('login-submit');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.usernameField).toBeVisible();
  }

  async login(credentials: UserCredentials): Promise<void> {
    await this.usernameField.fill(credentials.username);
    await this.passwordField.fill(credentials.password);
    await this.submitButton.click();
  }
}
