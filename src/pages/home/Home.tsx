import { useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Link } from "react-router-dom";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/model/api/CategoryApi";
import "./ui/Home.css";
import AppContext from "../../features/context/model/lib/AppContext";

export default function Home(){
   const {setBusy} = useContext(AppContext);
    const [categories, setCategories] = useState<ICategory[]>([]);
    
    useEffect(() => {
        setBusy(true);
        CategoryApi.getAll()
        .then(setCategories)
        .finally(() => setBusy(false));
        
        
    }, []);

    return <>
     <h1>
        <span className="material-symbols-outlined">home</span>
        Вітаємо у крамниці! 
     </h1>
     <div className="category-container">
     {categories.map((ctg) => <div key={ctg.id} className="category-block">
        <div className="category-header">
            <h2>{ctg.title}</h2>
            <Link to="">&gt;</Link>
        </div>
        <div className="category-items">
            {ctg.items.map(item => <div key={item.id} className="category-item">
                <Link to={`/section/${item.href}`}>
                   <img src={item.imageUrl} />
                   <span>{item.subtitle}</span>
                </Link>
            </div>)}
        </div>
     </div>)}
     </div>
    </>;
}

function then(setCategories: Dispatch<SetStateAction<ICategory[]>>) {
    throw new Error("Function not implemented.");
}
