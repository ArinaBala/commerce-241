import { useParams } from 'react-router-dom';
import './ui/Product.css';
import { useContext, useEffect, useState } from 'react';
import type IProduct from '../../entities/section/model/IProduct';
import type IProductVersion from '../../entities/section/model/IProductVersion';
import type ICart from '../../entities/cart/model/ICart';
import ProductApi from '../../entities/product/api/ProductApi';
import AppContext from '../../features/context/model/lib/AppContext';
import CartService from '../../entities/cart/lib/CartService';
import { ButtonTypes, SiteButton } from '../../features/site_button/SiteButton';

export default function Product() {
    const { slug } = useParams();
    const [product, setProduct] = useState<IProduct | undefined>();
    const [selectedVersion, setSelectedVersion] = useState<IProductVersion | undefined>();
    const { isBusy, setBusy, activeCart, setActiveCart, addToast } = useContext(AppContext);

    useEffect(() => {
        if (!slug) return;
        setBusy(true);
        ProductApi.getBySlugOrId(slug)
            .then((data) => {
                setProduct(data);
                setSelectedVersion(data?.versions?.[0]);
            })
            .finally(() => setBusy(false));
    }, [slug]);

    const buyClick = (pv: IProductVersion) => {
        if (!product) return;

        const existingItem = activeCart.items.find(
            (ci) => ci.productVersion.id === pv.id
        );

        let newCart: ICart;

        if (existingItem) {
            if (existingItem.quantity >= pv.stock) {
                addToast({ message: 'Немає достатньо товару на складі', interval: 2 });
                return;
            }
            newCart = {
                ...activeCart,
                items: activeCart.items.map((ci) =>
                    ci.productVersion.id === pv.id
                        ? { ...ci, quantity: ci.quantity + 1 }
                        : ci
                ),
            };
        } else {
            newCart = {
                ...activeCart,
                items: [
                    ...activeCart.items,
                    {
                        id: crypto.randomUUID(),
                        productVersion: {
                            ...pv,
                            product: {
                                id: product.id,
                                title: product.title,
                                description: product.description,
                                imageUrl: product.imageUrl,
                            } as IProduct,
                        },
                        quantity: 1,
                        price: pv.price,
                    },
                ],
            };
        }

        CartService.calcPrices(newCart);
        setActiveCart(newCart);
        addToast({
            message: `Додано до кошику: ${product.title}${pv.titleAddon ? ' ' + pv.titleAddon : ''}`,
            interval: 2,
        });
    };

    const mainImage = selectedVersion?.imageUrl || product?.imageUrl;

    return (
        <>
            {isBusy ? (
                <div className='product-status'>Завантажуємо дані...</div>
            ) : !product ? (
                <div className='product-status'>Товар не знайдено</div>
            ) : (
                <div className='product-page-container'>
                    <div className='product-page-left'>
                        <div className='product-main-image-box'>
                            <img src={'/mock/' + mainImage} alt={product.title} />
                        </div>
                    </div>

                    <div className='product-page-right'>
                        <h1 className='product-page-title'>{product.title}</h1>
                        {product.description && (
                            <p className='product-page-description'>{product.description}</p>
                        )}

                        {product.versions.length > 0 && (
                            <div className='pv-container'>
                                {product.versions.map((pv) => (
                                    <div
                                        className={`pv-card ${selectedVersion?.id === pv.id ? 'pv-card-active' : ''}`}
                                        key={pv.id}
                                        onClick={() => setSelectedVersion(pv)}
                                    >
                                        <div className='pv-card-img-wrap'>
                                            <img src={'/mock/' + (pv.imageUrl || product.imageUrl)} alt={pv.id} />
                                        </div>
                                        <div className='pv-card-info'>
                                            <p className='pv-card-title'>{pv.titleAddon || 'Стандарт'}</p>
                                            <div className='pv-card-bottom'>
                                                <b className='pv-card-price'>{pv.price} грн</b>
                                                <div onClick={(e) => e.stopPropagation()}>
                                                    <SiteButton
                                                        title='Купити'
                                                        buttonType={ButtonTypes.primary}
                                                        action={() => buyClick(pv)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
