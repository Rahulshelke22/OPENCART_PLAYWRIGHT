import{test,expect} from "@playwright/test"

import {  HomePage } from "../pages/Homepage"
import { TestConfig } from "../test.config"

let config:TestConfig

test.beforeEach("",async({page})=>{

   config=new TestConfig();
   await page.goto(config.appUrl)  
})

test("validate the search",async({page})=>{
   
    const Homeage=new HomePage(page)
    await Homeage.searchInput("Computers")
   await Homeage.clickOnSearch();

})