import { createContext } from "react";
import type IAppContext from "../IAppContext";
import CartService from "../../../../entities/cart/lib/CartService";


const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";},
    isBusy: false,
    setBusy(_) {throw "setBusy Not Implemented";},
    addToast(_) {throw "addToast Not Implemented";},
    activeCart: CartService.emptyCart,
    setActiveCart(_){throw "setActive Not Implemented";},
});

export default AppContext;
