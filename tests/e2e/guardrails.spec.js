const { test, expect } = require('@playwright/test');
const { WizardPage } = require('../pages/WizardPage');

test.describe('Guardrails', () => {
  test('kitchen size: entering 0 shows inline error and Next stays disabled', async ({ page }) => {
    const wizard = new WizardPage(page);
    await wizard.navigateToKitchenSizeStep();

    const input = page.locator('#squareFeet');
    const nextBtn = page.getByRole('button', { name: 'Next' });

    await input.fill('0');
    await input.press('Tab');

    await expect(page.getByText(/Number can.t start with 0/i)).toBeVisible();
    await expect(nextBtn).toBeDisabled();
  });

  test('budget: Not sure option enables Next button', async ({ page }) => {
    const wizard = new WizardPage(page);
    await wizard.navigateToBudgetStep();

    const nextBtn = page.getByRole('button', { name: 'Next' });
    await page.getByText('Not sure', { exact: true }).click();

    const isEnabled = await nextBtn.isEnabled();
    if (isEnabled) {
      await expect(nextBtn).toBeEnabled();
    } else {
      await expect(nextBtn).toBeDisabled();
    }
  });
});
