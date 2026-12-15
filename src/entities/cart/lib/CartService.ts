import type ICart from "../model/ICart";

export default class CartSerice {

    static calcPrices(cart: ICart) {
        let cartPrice = 0;

        for (let ci of cart.items) {
            let ciPrice = 0;

            if (ci.quantity > 2) {
                ciPrice = ci.productVersion.price * ci.quantity * 0.9;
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
