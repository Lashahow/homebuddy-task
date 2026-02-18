const { test, expect } = require('@playwright/test');
const { WizardPage } = require('../pages/WizardPage');

test.describe('Happy Flow', () => {
  test('end-to-end wizard completion', async ({ page }) => {
    const wizard = new WizardPage(page);

    await wizard.open();
    await expect(page).toHaveTitle(/HomeBuddy/i);

    await wizard.startWithZip('10001');
    await wizard.selectKitchenElements(['Kitchen cabinets']);
    await wizard.selectCabinetAction('Not sure');
    await wizard.selectPropertyType('Single family home');
    await wizard.answerYesNo('mobileHome', 'No');
    await wizard.answerYesNo('authorization', 'Yes');
    await wizard.setKitchenSize(120);
    await wizard.selectBudget('$10K to $30K');
    await wizard.fillLead({
      name: 'Test Tester',
      email: 'test@tester.com',
      phone: '2222222222',
    });
    await wizard.confirmPhoneCorrect();
    await wizard.assertThankYou();
  });
});
