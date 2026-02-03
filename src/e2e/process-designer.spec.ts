import { test } from '@playwright/test';
import credentials from '../fixtures/credentials.json';
import { DashboardPage } from '../pages/dashboard.page';
import { LoginPage } from '../pages/login.page';
import { ProcessDesignerPage } from '../pages/process-designer.page';

test.describe('Process Designer', () => {
  test('creates process with start node', async ({ page }) => {
    const processName = 'test';
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(credentials);
    await dashboardPage.clickProcessNav();
    await dashboardPage.expectProcessesHeader();
    await page.waitForTimeout(1000);
    const processPage = await dashboardPage.openAddProcessTab();

    const processDesignerPage = new ProcessDesignerPage(processPage);
    await processDesignerPage.fillProcessName(processName);
    await processDesignerPage.clickActions();
    await processDesignerPage.dragProcessStartToDesigner();
    await processDesignerPage.closeSidebar();
    await processDesignerPage.saveChanges();
    await processDesignerPage.expectDraggedElementOnCanvas();
    await processDesignerPage.expectProcessName(processName);
  });
});
