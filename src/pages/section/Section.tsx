
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";
import type ICategory from "../../entities/category/model/ICategory";

import type ICategoryItem from "../../entities/category/model/ICategoryItem";
import CategoryApi from "../../entities/category/model/api/CategoryApi";

export default function Section() {
    const {slug} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    useEffect(() => {
        if(slug) {
            setLoading(true);
            SectionApi
            .getBySlug(slug)
            .then(setSection)
            .catch(_ => {
                setSection(undefined);
            })
            .finally(() => setLoading(false));
        }
        else {
            setSection(undefined);
            setLoading(false);
        }
    }, [slug]);

    return <>
    {isLoading ? <p>Loading...</p>
    : !section ? <p>Not Found</p>
    : <div>
        <div className="page-container">
            <div className="left-block-container">
                <h1>{section.title}</h1>
                <h3>{section.description}</h3>
            </div>
            <div className="right-block-container">
                <div className="other-sections-scroller">
                    <div className="other-sections">
                        {categories
                        .reduce((acc:ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                        .filter(item => item.href != slug)
                        .map(item => <Link key={item.id} className="other-section" to={`/section/${item.href}`}>
                            <img src={item.imageUrl} />
                            <p>{item.subtitle}</p>
                        </Link>)
                        }
                    </div>
                </div>
                <div className="products-container">
                    {section.products.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
            </div>            
        </div>
    </div>
    }
    </>;
}

/*
Д.З. Додати до блоку з переліком категорій на сторінці розділу
(section) кнопки прокрутки в лівий та правий боки. 
Реалізувати їх роботу.
*/
