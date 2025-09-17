import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { Recruitment } from "../pages/Recruitment";
import cred from '../data/credentials.json';
import { TestData } from '../data/Constants';
import { FakeDataUtil } from '../util/FakeDataUtil';
import { DateUtil } from '../util/DateUtil';
import { RandomUtil } from '../util/RandomUtil';
import { allure } from 'allure-playwright';

test.beforeEach('Open URL',async ({ page }) => {
   await page.goto('/');
   await page.waitForLoadState('load');
   await expect(page).toHaveTitle('OrangeHRM');
  });

test.afterEach('Close Browser',async ({ page }) => {
   await page.close();
});

test.use({ storageState: 'C:/Users/himanshusharma01/PlaywrightAutomation/playwright/.auth/login.json' });

test('Check Recruitment Functionality', async ({ page }) => {

   await allure.feature("Recruitment Functionality");
   await allure.story("User is able to add candidate details");
   await allure.severity("critical");
   await allure.owner("QA");

//   const loginPage = new LoginPage(page);
//   await loginPage.login(cred.username, cred.password);
//   await loginPage.assertOnDashboard();

  const recruitment = new Recruitment(page);
  await recruitment.navToRecruitment();
  await recruitment.assertOnRecruitment();

  const userDetails = new Map<string, string>([
      ['firstName', FakeDataUtil.randomFirstName()],
      ['middleName', FakeDataUtil.randomMiddleName()],
      ['lastName', FakeDataUtil.randomLastName()],
      ['email', FakeDataUtil.randomEmail()],
      ['contactNumber', FakeDataUtil.randomPhone()],
      ['vacancy', RandomUtil.pickRandom(TestData.vacancyName)],
      ['dateOfApplication', DateUtil.getCurrentDate()]
  ]);

  await recruitment.addCandidateDetails(userDetails);
  await recruitment.assertToastSuccessMsg();
  await page.waitForLoadState('load');
  await recruitment.assertCandidateDetails(userDetails);
  await recruitment.rejectApplication();
  await recruitment.searchCandidate(userDetails);
  await page.waitForLoadState('load');
  await page.waitForTimeout(4000); // Waits for 4 seconds
  await recruitment.downloadResume();
  //await page.waitForTimeout(4000);

});



