import{test,expect} from "@playwright/test"

import { HomePage } from "../pages/Homepage"
import { TestConfig } from "../test.config"
import {login} from "../pages/loginpage"
import { dataptovider } from "../utils/dataproviders"

const jsonpath="utils/dataproviders.ts"
const jsondata=dataptovider.getDataFromJsom(jsonpath)

for(const Data of jsondata){


    test(`test the logn data: ${Data.testName}`,async({page})=>{

        const config=new TestConfig();
        await page.goto(config.appUrl);

        //fill the credentials with json data

        const Login=new login(page);

        await Login.emailtext(Data.email);
        await Login.passText(Data.password);
        await Login.clickOnLogin()

        if(Data.expected.toLowercase()==='success'){

            console.log('data is valid')
        }
     
    })
}