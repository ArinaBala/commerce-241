import type ICart from "../model/ICart";

export default class CartService {

    static #cartKey: string = "cart-241";

    static saveLocal(cart: ICart): void {
        window.localStorage.setItem(
            CartService.#cartKey,
            JSON.stringify(cart)
        );
    }

    static loadLocal(): ICart {
        const saved = window.localStorage.getItem(CartService.#cartKey);
        if (saved == null) return CartService.emptyCart;

        try {
            const cart: ICart = JSON.parse(saved);
            if (!cart || !Array.isArray(cart.items)) {
                return CartService.emptyCart;
            }
            CartService.calcPrices(cart);
            return cart;
        }
        catch {
            CartService.deleteLocal();
            return CartService.emptyCart;
        }
    }

    static deleteLocal(): void {
        window.localStorage.removeItem(CartService.#cartKey);
    }

    static calcPrices(cart: ICart): void {
        let cartPrice = 0;

        for (let ci of cart.items) {
            let ciPrice = 0;

            if (ci.quantity > 2) {
                ciPrice = Math.round(ci.productVersion.price * ci.quantity * 0.9);
            }
            else {
                ciPrice = ci.productVersion.price * ci.quantity;
            }

            ci.price = ciPrice;
            cartPrice += ciPrice;
        }

        cart.price = cartPrice;
    }

    static get emptyCart(): ICart {
        return {
            id: "0",
            closedAt: null,
            openedAt: "",
            closeStatus: null,
            items: [],
            price: 0,
        };
    }
}
