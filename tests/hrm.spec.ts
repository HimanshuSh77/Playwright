import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";
import { MyInfo } from "../pages/MyInfo";
import cred from '../data/credentials.json';
import { FakeDataUtil } from '../util/FakeDataUtil';

test.beforeEach('Open URL',async ({ page }) => {
   await page.goto('/');
   await page.waitForLoadState('load');
   await expect(page).toHaveTitle('OrangeHRM');
  });

test.afterEach('Close Browser',async ({ page }) => {
   await page.close();
});

test.use({ storageState: 'C:/Users/himanshusharma01/PlaywrightAutomation/playwright/.auth/login.json' });

test('Check PIM Functionality', async ({ page }) => {

//   const loginPage = new LoginPage(page);
//   await loginPage.login(cred.username, cred.password);
//   await loginPage.assertOnDashboard();


  const pimPage = new PimPage(page);
  const firstName = FakeDataUtil.randomFirstName();
  const middleName = FakeDataUtil.randomMiddleName();
  const lastName = FakeDataUtil.randomLastName();
  const employeeID = FakeDataUtil.randomEmployeeId().toString();
  const loginPwd = firstName+"@"+lastName+FakeDataUtil.randomPassword();

  await pimPage.navToPim();
  await page.waitForLoadState('load');
  await pimPage.assertOnPim();
  await pimPage.addEmployeeDetails(firstName,middleName,lastName,employeeID,loginPwd);

  const myInfo = new MyInfo(page);
  await myInfo.assertToastSuccessMsg();
  await myInfo.assertOnMyInfoPage();
  await page.waitForLoadState('load');
  await myInfo.assertEmployeeDetails(firstName,middleName,lastName,employeeID);
  await myInfo.assertOnUserName(firstName+" "+lastName);

});



