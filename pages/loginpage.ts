import{expect,Locator,Page} from "@playwright/test"

export class login{

    //variable declare through privte and readonly
    private readonly page:Page;
    private readonly emailinput:Locator;
    private readonly passwordinput:Locator
    private readonly loginbutton:Locator

    //constructor
    constructor(page:Page){
        this.page=page;
        this.emailinput=this.page.locator("[name='Email']");
        this.passwordinput=this.page.locator("#Password")
        this.loginbutton=this.page.locator("[value='Log in']")
    }

    //actions
    async emailtext(email:string){
        await this.emailinput.fill(email)
    }
    async passText(pass:string){
        await this.passwordinput.fill(pass)
    }
    async clickOnLogin(){
        await this.loginbutton.click() 
   }
}