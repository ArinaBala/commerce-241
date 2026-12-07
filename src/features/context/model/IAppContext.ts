import type IUser from "../../../entities/user/model/IUser";

/*
Контекст (оточення) - утворення Реакт-вузла, який
дозволяє впровадити дані при свому створенні та
вилучити ці дані у довільному дочірньому вузлі.
Оскільки TS типізований, дані, що вносяться до 
контексту також мають бути типізовані. Для цього 
описується інтерфейс
*/
export default interface IAppContext {
    user?: IUser,
    setUser(_:IUser|undefined):void,
    isBusy: boolean,
    setBusy(_:boolean):void,
}