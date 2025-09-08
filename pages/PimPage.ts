import { Page, expect } from "@playwright/test";

export class PimPage {
  readonly page: Page;
  readonly pimNav = '//span[text()="PIM"]/ancestor::a';
  readonly addButton = 'button:has-text("Add")';
  readonly firstName = 'input[name="firstName"]';
  readonly middleName = 'input[name="middleName"]';
  readonly lastName = 'input[name="lastName"]';
  readonly employeeID = '//label[text()="Employee Id"]/parent::div/following-sibling::div/input';
  readonly saveButton = 'button:has-text("Save")';
  readonly createLoginToggleBtn = '//label/input/parent::label//span';
  readonly userName = '//label[text()="Username"]/parent::div/following-sibling::div/input';
  readonly password = '//label[text()="Password"]/parent::div/following-sibling::div/input';
  readonly confirmPassword = '//label[text()="Confirm Password"]/parent::div/following-sibling::div/input';

constructor(page: Page) {
  this.page = page;
}

async navToPim() {
  await this.page.locator(this.pimNav).click();
}
async assertOnPim() {
  await expect(this.page).toHaveURL(/pim/);
}
async addEmployeeDetails(firstName: string, middleName: string ,lastName: string, employeeID: string,loginPwd: string) {

 await this.page.locator(this.addButton).click();
 await this.page.fill(this.firstName, firstName);
 await this.page.fill(this.middleName, middleName);
 await this.page.fill(this.lastName, lastName);
 await this.page.locator(this.employeeID).clear();
 await this.page.fill(this.employeeID, employeeID);
 await this.page.locator(this.createLoginToggleBtn).click();
 await this.page.fill(this.userName, firstName+" "+lastName);
 await this.page.fill(this.password, loginPwd);
 await this.page.fill(this.confirmPassword, loginPwd);

 await this.page.waitForTimeout(3000); // Waits for 3 seconds

 await this.page.locator(this.saveButton).click();
}

}