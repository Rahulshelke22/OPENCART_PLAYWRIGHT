import{expect,Locator,Page} from "@playwright/test"

export class Registerpage{

    //veriable declare through private and readonly
    private readonly page:Page;
    private readonly selectgender:Locator;
    private readonly inputfirstname:Locator;
    private readonly inputlastname:Locator;
    private readonly inputemail:Locator;
    private readonly inputpassword:Locator;
    private readonly inputconfirmpassword:Locator;
    private readonly registerbutton:Locator;

    //constructor

    constructor(page:Page){
         this.page=page
         this.selectgender=this.page.locator("#gender-male");
         this.inputfirstname=this.page.locator("#FirstName");
         this.inputlastname=this.page.locator("#LastName");
         this.inputemail=this.page.locator("#Email");
         this.inputpassword=this.page.locator("#Password");
         this.inputconfirmpassword=this.page.locator("#ConfirmPassword");
         this.registerbutton=this.page.locator("#register-button")

    }

    async clickOnmalegender(){
        await this.selectgender.click();
    }

    async enterFirstname(firstname:string){
        await  this.inputfirstname.fill(firstname)
    }

    async enterLastName(lastname:string){
        await this.inputlastname.fill(lastname)
    }
    async enterEmail(email:string){
        await this.inputemail.fill(email)
    }
    async enterPassword(password:string){
        await this.inputpassword.fill(password)
    }
    async enterConfirmPassword(confirmpas:string){
        await this.inputconfirmpassword.fill(confirmpas)
    }
    async clickRegister(){
        await this.registerbutton.click()
    }

}