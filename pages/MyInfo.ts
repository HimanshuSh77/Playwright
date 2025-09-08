import { Page, expect } from "@playwright/test";

export class MyInfo {
  readonly page: Page;
  readonly firstName = 'input[name="firstName"]';
  readonly middleName = 'input[name="middleName"]';
  readonly lastName = 'input[name="lastName"]';
  readonly employeeID = '//label[text()="Employee Id"]/parent::div/following-sibling::div/input';
  readonly userName = '//div[contains(@class,"employee-name")]';
  readonly toastSuccessMsg = '//p[text()="Successfully Saved"]';

constructor(page: Page) {
  this.page = page;
}

async assertOnMyInfoPage() {
  await expect(this.page).toHaveURL(/viewPersonalDetails/);
}

async assertToastSuccessMsg() {
  await expect(this.page.locator(this.toastSuccessMsg)).toBeVisible({ timeout : 3000});
}

async assertEmployeeDetails(firstName: string, middleName: string ,lastName: string, employeeID: string) {

 await expect(this.page.locator(this.firstName)).toHaveValue(firstName);
 await expect(this.page.locator(this.middleName)).toHaveValue(middleName);
 await expect(this.page.locator(this.lastName)).toHaveValue(lastName);
 await expect(this.page.locator(this.employeeID)).toHaveValue(employeeID);

}

async assertOnUserName(username: string) {
  await expect(this.page.locator(this.userName)).toHaveText(username);
}

}