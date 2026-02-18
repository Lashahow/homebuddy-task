const { expect } = require('@playwright/test');

const KITCHEN_ELEMENT_ATTRS = {
  'Kitchen cabinets': 'data-autotest-checkbox-updates-cabinets',
  'Countertop(s)': 'data-autotest-checkbox-updates-countertop',
  'Lighting': 'data-autotest-checkbox-updates-lighting',
  'Flooring': 'data-autotest-checkbox-updates-flooring',
  'Plumbing': 'data-autotest-checkbox-updates-plumbing',
  'Change layout': 'data-autotest-checkbox-updates-changelayout',
};

const CABINET_ACTION_ATTRS = {
  'Not sure': 'data-autotest-radio-worktype-notsure',
};

const PROPERTY_TYPE_ATTRS = {
  'Single family home': 'data-autotest-radio-propertytype-single',
};

const MOBILE_HOME_ATTRS = {
  Yes: 'data-autotest-radio-internalmobilehome-yes',
  No: 'data-autotest-radio-internalmobilehome-no',
};

const AUTHORIZATION_ATTRS = {
  Yes: 'data-autotest-radio-owner-yes',
  No: 'data-autotest-radio-owner-no',
};

class WizardPage {
  constructor(page) {
    this.page = page;
    this.nextBtn = page.getByRole('button', { name: 'Next' });
    this.submitBtn = page.getByRole('button', { name: 'Submit my request' });
    this.phoneCorrectBtn = page.getByRole('button', { name: 'Phone number is correct' });
  }

  async _clickCardLabel(attrName) {
    const input = this.page.locator(`[${attrName}]`);
    const id = await input.getAttribute('id');
    await this.page.locator(`label[for="${id}"]`).click();
    await expect(input).toBeChecked();
    return input;
  }

  async open() {
    await this.page.goto('/');
  }

  async startWithZip(zip) {
    await this.page.locator('#zipCode').fill(zip);
    await this.page.locator('[data-autotest-button-submit-0]').click();
    await expect(this.page.locator('h4').first()).toBeVisible();
  }

  async selectKitchenElements(elements = ['Kitchen cabinets']) {
    for (const el of elements) {
      const attr = KITCHEN_ELEMENT_ATTRS[el];
      if (!attr) throw new Error(`Unknown kitchen element: "${el}"`);
      await this._clickCardLabel(attr);
    }
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async selectCabinetAction(action = 'Not sure') {
    const attr = CABINET_ACTION_ATTRS[action];
    if (!attr) throw new Error(`Unknown cabinet action: "${action}"`);
    await this._clickCardLabel(attr);
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async selectPropertyType(type) {
    const attr = PROPERTY_TYPE_ATTRS[type];
    if (!attr) throw new Error(`Unknown property type: "${type}"`);
    await this._clickCardLabel(attr);
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async answerYesNo(questionKey, answer) {
    const map = questionKey === 'mobileHome' ? MOBILE_HOME_ATTRS : AUTHORIZATION_ATTRS;
    const attr = map[answer];
    if (!attr) throw new Error(`Unknown answer "${answer}" for question "${questionKey}"`);
    await this._clickCardLabel(attr);
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async setKitchenSize(size) {
    await this.page.locator('#squareFeet').fill(String(size));
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async selectBudget(rangeLabel) {
    await this.page.getByText(rangeLabel, { exact: true }).click();
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }

  async fillLead({ name, email, phone } = {}) {
    if (name) {
      await this.page.getByLabel(/full name/i).fill(name);
    }
    if (email) {
      await this.page.getByLabel(/email/i).fill(email);
    }
    if (name || email) {
      await expect(this.nextBtn).toBeEnabled();
      await this.nextBtn.click();
    }

    if (phone) {
      await this.page.getByLabel(/phone/i).fill(phone);
      await expect(this.submitBtn).toBeEnabled();
      await this.submitBtn.click();
    }
  }

  async confirmPhoneCorrect() {
    await expect(this.phoneCorrectBtn).toBeVisible();
    await this.phoneCorrectBtn.click();
  }

  async assertThankYou() {
    await expect(this.page).toHaveURL(/thank-you/);
    const heading = this.page.locator('h4').first();
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Thank you');
  }

  async navigateToKitchenSizeStep() {
    await this.open();
    await this.startWithZip('10001');
    await this.selectKitchenElements(['Kitchen cabinets']);
    await this.selectCabinetAction('Not sure');
    await this.selectPropertyType('Single family home');
    await this.answerYesNo('mobileHome', 'No');
    await this.answerYesNo('authorization', 'Yes');
  }

  async navigateToBudgetStep() {
    await this.navigateToKitchenSizeStep();
    await this.page.locator('#squareFeet').fill('120');
    await expect(this.nextBtn).toBeEnabled();
    await this.nextBtn.click();
  }
}

module.exports = { WizardPage };
