import { Page, expect } from "@playwright/test";
import * as path from "path";

export class Recruitment {
  readonly page: Page;
  readonly recruitmentNav = '//span[text()="Recruitment"]/ancestor::a';
  readonly addButton = 'button:has-text("Add")';
  readonly firstName = 'input[name="firstName"]';
  readonly middleName = 'input[name="middleName"]';
  readonly lastName = 'input[name="lastName"]';
  readonly email = '//label[text()="Email"]/parent::div/following-sibling::div/input';
  readonly contactNumber = '//label[text()="Contact Number"]/parent::div/following-sibling::div/input';
  readonly saveButton = 'button:has-text("Save")';
  readonly consentCheckbox = '//label/input/parent::label//span';
  readonly vacancy = '//label[text()="Vacancy"]/parent::div/following-sibling::div/div/div';
  readonly dateOfApplication = '//label[text()="Date of Application"]/parent::div/following-sibling::div/div/div/input';
  readonly attachResume = '//div[text()="Browse"]/parent::div/../input';
  readonly toastSuccessMsg = '//p[text()="Successfully Saved"]';
  readonly userName = '//label[text()="Name"]/parent::div/..//p';
  readonly vacancyDetail = '//label[text()="Vacancy"]/parent::div/..//p';
  readonly applicationStatus = '//div[contains(@class,"recruitment-status")]';
  readonly reject_application = '//button[contains(@class,"danger")]';
  readonly candidatesNav = '//a[text()="Candidates"]';
  readonly candidateName = '//label[text()="Candidate Name"]/parent::div/..//input';
  readonly status = '//label[text()="Status"]/parent::div/following-sibling::div/div/div';
  readonly searchButton = 'button:has-text(" Search ")';
  readonly download_resume = '(//i[contains(@class,"download")]/parent::button)[1]';

constructor(page: Page) {
  this.page = page;
}

async navToRecruitment() {
  await this.page.locator(this.recruitmentNav).click();
}
async rejectApplication() {
  await this.page.locator(this.reject_application).click();
  await this.page.locator(this.saveButton).click();
}
async downloadResume() {
  await this.page.locator(this.download_resume).click();
}
async assertToastSuccessMsg() {
  await expect(this.page.locator(this.toastSuccessMsg)).toBeVisible({ timeout : 3000});
}
async assertOnRecruitment() {
  await expect(this.page).toHaveURL(/recruitment/);
}

async addCandidateDetails(userDetails: map<string,string>) {

  await this.page.locator(this.addButton).click();
  await this.page.fill(this.firstName, userDetails.get('firstName'));
  await this.page.fill(this.middleName, userDetails.get('middleName'));
  await this.page.fill(this.lastName, userDetails.get('lastName'));
  await this.page.fill(this.email, userDetails.get('email'));
  await this.page.fill(this.contactNumber, userDetails.get('contactNumber'));
  await this.page.locator(this.vacancy).click();
  await this.page.locator('//span[text()="'+userDetails.get('vacancy')+'"]').click();
  await this.page.locator(this.dateOfApplication).clear();
  await this.page.fill(this.dateOfApplication, userDetails.get('dateOfApplication'));

  const filePath = path.resolve(__dirname, '../data/TestCV.pdf');
  await this.page.setInputFiles(this.attachResume, filePath);

  await this.page.locator(this.consentCheckbox).click();

  await this.page.waitForTimeout(3000); // Waits for 3 seconds
  await this.page.locator(this.saveButton).click();

}

async assertCandidateDetails(userDetails: map<string,string>) {

 await expect(this.page.locator(this.userName)).toHaveText(userDetails.get('firstName')+" "+userDetails.get('middleName')+" "+userDetails.get('lastName'));
 await expect(this.page.locator(this.vacancyDetail)).toHaveText(userDetails.get('vacancy'));
 await expect(this.page.locator(this.applicationStatus)).toHaveText("Status: Application Initiated");

}

async searchCandidate(userDetails: map<string,string>) {

 await this.page.locator(this.candidatesNav).click();
 await this.page.fill(this.candidateName,userDetails.get('firstName'));
 await this.page.locator('//span[text()="'+userDetails.get('firstName')+" "+userDetails.get('middleName')+" "+userDetails.get('lastName')+'"]').click();
 await this.page.fill(this.dateOfApplication,userDetails.get('dateOfApplication'));
 await this.page.locator(this.vacancy).click();
 await this.page.locator('//span[text()="'+userDetails.get('vacancy')+'"]').click();
 //await this.page.locator(this.status).click();
 //await this.page.locator('//span[text()="Rejected"]').click();
 await this.page.locator(this.searchButton).click();

}


}