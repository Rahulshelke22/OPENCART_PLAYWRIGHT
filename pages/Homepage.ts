import{Page,test, expect, Locator} from "@playwright/test"
import { register } from "node:module";
import { Registerpage } from "./registerpage";
import { setHeapSnapshotNearHeapLimit } from "node:v8";

export class HomePage{
    private readonly page:Page;
    private readonly linklogin:Locator;
    private readonly linkRegister:Locator;
    private readonly searchbox:Locator;
    private readonly clicksearch:Locator;
    private readonly logout:Locator
    private readonly inputsearch:Locator

    constructor( page:Page){
         this.page=page
         this.linklogin=this.page.locator(".ico-login");
         this.linkRegister=this.page.locator(".ico-register")
         this.searchbox=this.page.locator("#small-searchterms")
         this.clicksearch=this.page.locator("[value='Search']")
         this.inputsearch=this.page.locator("#small-searchterms")
         this.logout=this.page.locator("a:has-text('Log out')")


    }

  async registeraccount(){
    try{
      await this.linkRegister.click()
      return new Registerpage(this.page)
    }
    catch(error){
      console.log(`excetiion occured while entering product name: ${error}`)
      throw error;

    }
    
  }

  async clicklOnLogin(){
    try{
      await this.linklogin.click()
    }
    catch(error){
      console.log(`excetiion occured while entering product name: ${error}`)
      throw error;
    }
  }

  async clickOnSearch(){
    await this.clicksearch.click()
  }

  async logoutButton(){
    return
  }

  async searchInput(search:string){
    await this.inputsearch.fill(search)
  }




}