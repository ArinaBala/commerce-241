import { createContext } from "react";
import CartService from "../../../../entities/cart/lib/CartService";
import type IAppContext from "../IAppContext";


const AppContext = createContext<IAppContext>({
    theme: null!,
    setTheme(_) {throw "setTheme Not Implemented";},
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";},
    isBusy: false,
    setBusy(_) {throw "setBusy Not Implemented";},
    addToast(_) {throw "addToast Not Implemented";},
    activeCart: CartService.emptyCart,
    setActiveCart(_) {throw "setActiveCart Not Implemented";},
    cartService: null!,
    showModal(_) {throw "showModal Not Implemented";},
    
});

export default AppContext;