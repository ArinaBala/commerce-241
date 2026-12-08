import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";

export default class UserService{
    static #userKey:string = "user-241";

    static saveLocal(user:IUser):void{
        window.localStorage.setItem(
            UserService.#userKey,
            JSON.stringify(user)
        );
    }

     static loadLocal():IUser|undefined{
        let user = window.localStorage.getItem(
            UserService.#userKey,
            Base64.encode( JSON.stringify(user))
           
        );
        if(user == null) return undefined;
        return JSON.parse( Base64.decode(user));
    }

    static deleteLocal():void{
        window.localStorage.removeItem(
            UserService.#userKey
        );
    }
}