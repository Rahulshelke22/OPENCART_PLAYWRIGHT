import {faker} from "@faker-js/faker"

export class ramdomdata{

   static getLastname(){
    return faker.person.lastName()
   }

   static getFistname(){
    return faker.person.firstName()
   }

   static getEmail(){
    return faker.internet.email()
   }

   static getRandomAdress(){
    return faker.location.streetAddress()
   }

   static getrandompass(lenght:number=10){
    return faker.internet.password()
   }
}