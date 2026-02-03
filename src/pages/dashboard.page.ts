import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  private get processNavItem(): Locator {
    return this.page.getByTestId('mainNav-Prozess-Dashboard');
  }

  private get addProcessButton(): Locator {
    return this.page.getByTestId('processList-addProcess');
  }

  async clickProcessNav(): Promise<void> {
    await expect(this.processNavItem).toBeVisible();
    await this.processNavItem.click();
  }

  async expectProcessesHeader(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { level: 3, name: 'Manage processes' }),
    ).toBeVisible();
  }

  async openAddProcessTab(): Promise<Page> {
    await expect(this.addProcessButton).toBeVisible();

    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.addProcessButton.click(),
    ]);

    await newPage.waitForLoadState();
    return newPage;
  }
}
