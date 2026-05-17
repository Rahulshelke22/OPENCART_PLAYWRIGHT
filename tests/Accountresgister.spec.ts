//test steps

//1.navigate the link
//2.click on register link
//3.entrt the required data with the help of faker function means random data
//click on register button


import { test, expect } from "@playwright/test"

import { HomePage } from '../pages/Homepage'
import { Registerpage } from '../pages/registerpage'
import { TestConfig } from '../test.config'
import { ramdomdata } from '../utils/randomDatagenerator'
//import { register } from "node:module"

let homePage: HomePage
let register: Registerpage
test.beforeEach("", async ({ page }) => {
    const config = new TestConfig();
    await page.goto(config.appUrl); //navigate the URL
    homePage = new HomePage(page);
    register = new Registerpage(page);

})

test.afterEach("", async ({ page }) => {
    await page.waitForTimeout(5000)

    await page.close()
})

test("User Registration teat", async () => {



    //click on register button
    //const homePage=new HomePage(page);
    await homePage.registeraccount();;

    //fill regisrattion details with ramdon data


    await register.clickOnmalegender()
    await register.enterFirstname(ramdomdata.getFistname());
    await register.enterLastName(ramdomdata.getLastname());
    await register.enterEmail(ramdomdata.getEmail());

    const password = ramdomdata.getrandompass();
    await register.enterPassword(password);
    await register.enterConfirmPassword(password);

    await register.clickRegister()//click on register button




})