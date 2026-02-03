import { expect, Locator, Page } from '@playwright/test';

export class ProcessDesignerPage {
  constructor(private readonly page: Page) {}

  private get processNameField(): Locator {
    return this.page.getByTestId('txt-processName');
  }

  private get actionsButton(): Locator {
    return this.page.getByTestId('pdActions-click');
  }

  private get closeSidebarButton(): Locator {
    return this.page.getByRole('button', { name: 'Close' });
  }

  private get saveButton(): Locator {
    return this.page.getByTestId('pdSave-click');
  }

  private get processStartItem(): Locator {
    return this.page.getByTestId('pd-actions-11');
  }

  private get designerDropZone(): Locator {
    return this.page.locator('.linqi-graph-paper');
  }

  private get processStartNodeIcon(): Locator {
    return this.page.getByTitle(
      'This node indicates the manual start of the process.',
    );
  }

  async fillProcessName(name: string): Promise<void> {
    await expect(this.processNameField).toBeVisible();
    await this.processNameField.fill(name);
  }

  async clickActions(): Promise<void> {
    await expect(this.actionsButton).toBeVisible();
    await this.actionsButton.click();
  }

  async dragProcessStartToDesigner(): Promise<void> {
    await expect(this.processStartItem).toBeVisible();
    await expect(this.designerDropZone).toBeVisible();
    await this.processStartItem.hover();
    await this.page.mouse.down();
    await this.designerDropZone.hover();
    await this.page.mouse.up();
  }

  async closeSidebar(): Promise<void> {
    await expect(this.closeSidebarButton).toBeVisible();
    await this.closeSidebarButton.click();
  }

  async saveChanges(): Promise<void> {
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();
  }

  async expectProcessName(name: string): Promise<void> {
    await expect(this.processNameField).toHaveValue(name);
  }

  async expectDraggedElementOnCanvas(): Promise<void> {
    await expect(this.processStartNodeIcon).toBeVisible();
  }
}
