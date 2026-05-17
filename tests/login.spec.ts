import{test,expect, Config} from "@playwright/test";

import {TestConfig} from '..//test.config'
import {HomePage} from '..//pages//Homepage'
import {login} from '..//pages//loginpage'
//import { config } from "node:process";


let config:TestConfig

test.beforeEach("",async({page})=>{

    config  = new TestConfig();
    await page.goto(config.appUrl)
})

test.afterEach(async({page})=>{
    await page.waitForTimeout(3000)
  await page.close()
})


test("User login test", async({page})=>{

    //navigate the login URL

    const homepage=new HomePage(page);
    await homepage.clicklOnLogin();

    //Enter vald credentials.
     const Login=new login(page)
    await Login.emailtext(config.email);
    await Login.passText(config.password)
    await Login.clickOnLogin()

    // //validate login

    // const loggedin= homepage.logoutButton()
    // await expect(loggedin).toBeTruthy()

})

