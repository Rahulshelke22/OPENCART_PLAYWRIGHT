import {test,expect} from "@playwright/test"

import { HomePage } from "../pages/Homepage"
import { login } from "../pages/loginpage"
import { TestConfig } from "../test.config"
import { Logout } from "../pages/logout";


let  config:TestConfig
test.beforeEach(" ", async({page})=>{

     config=new TestConfig();
    await page.goto(config.appUrl)

})


test("logout validate",async({page})=>{

    //decalre objects
    const homepage=new HomePage(page);
    const Login=new login(page);
    const logout=new Logout(page)

    //navigate the URL and click on login button
    await homepage.clicklOnLogin();

    //enter the valid credentials for login
    await Login.emailtext(config.email);
    await Login.passText(config.password)
    await Login.clickOnLogin()

    //click on logout
    await logout.clickOnLogout()

    //validate the logout button is visible
    const logoutbutton=logout.isLogoutButtonVisible();
    await expect(logoutbutton).toBeTruthy()

})