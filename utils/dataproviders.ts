import fs from 'fs'

export class dataptovider{

    static getDataFromJsom(filepath:string){
        let data:any=JSON.parse(fs.readFileSync(filepath,'utf8'));
        return data  ;
    }
}