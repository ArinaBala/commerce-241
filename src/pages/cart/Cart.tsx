import { useContext } from 'react';
import { Link } from 'react-router-dom';
import './ui/Cart.css';
import AppContext from '../../features/context/model/lib/AppContext';
import type ICart from '../../entities/cart/model/ICart';
import { ButtonTypes, SiteButton } from '../../features/site_button/SiteButton';

export default function Cart() {
    const { activeCart, setActiveCart, addToast } = useContext(AppContext);

    const recalculateAndSave = (updatedItems: ICart['items']) => {
        let cartPrice = 0;
        for (const ci of updatedItems) {
            cartPrice += ci.price * ci.quantity;
        }
        setActiveCart({
            ...activeCart,
            items: updatedItems,
            price: cartPrice,
        });
    };

    const changeQuantity = (itemId: string, delta: number) => {
        const updated = activeCart.items
            .map((ci) =>
                ci.id === itemId
                    ? { ...ci, quantity: ci.quantity + delta }
                    : ci
            )
            .filter((ci) => ci.quantity > 0);
        recalculateAndSave(updated);
    };

    const removeItem = (itemId: string) => {
        const updated = activeCart.items.filter((ci) => ci.id !== itemId);
        recalculateAndSave(updated);
        addToast({ message: 'Товар видалено з кошика', interval: 1.5 });
    };

    const checkoutClick = () => {
        recalculateAndSave([]);
        addToast({ message: 'Замовлення успішно оформлено!', interval: 2 });
    };

    const totalItemsCount = activeCart.items.reduce(
        (sum, ci) => sum + ci.quantity,
        0
    );

    return <>
        {activeCart.items.length == 0
        ? <div className='cart-empty-card'>
            <div className='cart-empty-icon'>
                <span className="material-symbols-outlined">shopping_bag</span>
            </div>
            <h2>Мій кошик порожній</h2>
            <p>Ви поки що не додали жодного товару. Перегляньте каталог, щоб обрати щось до душі.</p>
            <Link to="/" className='cart-empty-btn'>
                Перейти до каталогу
            </Link>
          </div>
        : <>
            <h1 className='cart-page-title'>Мій кошик</h1>
            <div className='cart-page-container'>
                <div className='cart-content'>
                    <div className='cart-content-title'>
                        <div className='cart-col-1'>Товар</div>
                        <div className='cart-col-2'>Деталі</div>
                        <div className='cart-col-3'>Ціна</div>
                        <div className='cart-col-4'>Кількість</div>
                        <div className='cart-col-5'>Вартість</div>
                        <div className='cart-col-6'></div>
                    </div>
                    {activeCart.items.map(ci => {
                        const imgFile = ci.productVersion.imageUrl || ci.productVersion.product?.imageUrl;
                        return <div key={ci.id} className='cart-item-row'>
                            <div className='cart-col-1'>
                                <img
                                    src={'/mock/' + imgFile}
                                    alt={ci.productVersion.product?.title ?? ci.id}
                                />
                            </div>
                            <div className='cart-col-2'>
                                <h3>
                                    {ci.productVersion.product?.title}{' '}
                                    {ci.productVersion.titleAddon}
                                </h3>
                                <p>
                                    {ci.productVersion.product?.description}{' '}
                                    {ci.productVersion.descriptionAddon}
                                </p>
                            </div>
                            <div className='cart-col-3'>{ci.price} грн</div>
                            <div className='cart-col-4'>
                                <button
                                    type="button"
                                    className="cart-qty-btn"
                                    onClick={() => changeQuantity(ci.id, -1)}
                                >
                                    −
                                </button>
                                <span>{ci.quantity}</span>
                                <button
                                    type="button"
                                    className="cart-qty-btn"
                                    onClick={() => changeQuantity(ci.id, 1)}
                                >
                                    +
                                </button>
                            </div>
                            <div className='cart-col-5'>{ci.price * ci.quantity} грн</div>
                            <div className='cart-col-6'>
                                <button
                                    type="button"
                                    className="cart-remove-btn"
                                    title="Видалити товар"
                                    onClick={() => removeItem(ci.id)}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>;
                    })}
                </div>

                <div className='cart-summary'>
                    <div>
                        <h2 style={{ marginBottom: '12px', fontSize: '20px' }}>Разом</h2>
                        <p style={{ marginBottom: '6px', color: '#5c4b40' }}>
                            Позицій у кошику: <strong>{activeCart.items.length}</strong>
                        </p>
                        <p style={{ marginBottom: '14px', color: '#5c4b40' }}>
                            Всього одиниць: <strong>{totalItemsCount}</strong>
                        </p>
                        <p style={{ fontSize: '18px' }}>
                            До сплати: <strong>{activeCart.price} грн</strong>
                        </p>
                    </div>

                    <SiteButton
                        title="Оформити замовлення"
                        buttonType={ButtonTypes.primary}
                        action={checkoutClick}
                    />
                </div>
            </div>
          </>
        }
    </>;
}
