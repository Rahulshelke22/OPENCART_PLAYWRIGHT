import {expect ,Locator,Page} from "@playwright/test";
import{HomePage} from '../pages/Homepage'

export class Logout{

    //declare variable

    private readonly page:Page;
    private readonly logoutpage:Locator;

    //constructor

    constructor(page:Page){

        this.page=page;
        this.logoutpage=this.page.locator("a:has-text('Log out')")
    }

    //actions

    async clickOnLogout(){
        await this.logoutpage.click()
    }
    async isLogoutButtonVisible(){
        await this.logoutpage.isVisible()
    }

     async isLogoutButtonEnable(){
        await this.logoutpage.isEnabled()
    }
}