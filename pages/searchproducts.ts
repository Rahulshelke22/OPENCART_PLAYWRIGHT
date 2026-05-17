import {Page,expect} from "@playwright/test"
import { title } from "node:process";

export class search1{
private readonly page:Page
private readonly searchtitle:any


constructor(page:Page){
    this.page=page;
    this.searchtitle=this.page.getByAltText("Search");

}

//actions

async serchlabel(){
    return title;
}

}

