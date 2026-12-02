import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import type IProduct from "../../entities/section/model/IProduct";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";

export default function Section() {
    const {slug} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);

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
    }, []);

    return <>
    {slug}
    {isLoading ? <p>Loading...</p>
    : !section ? <p>Not Found</p>
    : <div>
        <h1>{section.title}</h1>
        <h3>{section.description}</h3>
        <div className= "page-container">
            <div className="left-block-container">
                
            </div>
       
        <div className="products-container">
            {section.products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
    </div>
    </div>
    }
    </>;
}