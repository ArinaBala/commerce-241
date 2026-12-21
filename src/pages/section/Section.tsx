import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";
import type ICategory from "../../entities/category/model/ICategory";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";
import CategoryApi from "../../entities/category/model/api/CategoryApi";

export default function Section() {
    const { slug, page } = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const navTimeoutRef = useRef<number | null>(null);

    const scrollSections = (direction: "left" | "right") => {
        if (!scrollerRef.current) return;
        const step = scrollerRef.current.clientWidth * 0.6;
        scrollerRef.current.scrollBy({
            left: direction === "left" ? -step : step,
            behavior: "smooth",
        });
    };

    const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

        if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
        navTimeoutRef.current = window.setTimeout(() => {
            navigate(`/section/${href}`);
        }, 350);
    };

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);

        return () => {
            if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        if (slug) {
            setLoading(true);
            SectionApi
                .getBySlug(slug, Number(page || 1))
                .then((s) => {
                    console.log("Finish loading", s);
                    setSection(s);
                })
                .catch(_ => {
                    setSection(undefined);
                })
                .finally(() => setLoading(false));
        }
        else {
            setSection(undefined);
            setLoading(false);
        }
    }, [slug, page]);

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
                            <div className="other-sections-wrapper">
                                <button
                                    type="button"
                                    className="scroll-btn scroll-btn-left"
                                    onClick={() => scrollSections("left")}
                                >
                                    &#8249;
                                </button>

                                <div className="other-sections-scroller" ref={scrollerRef}>
                                    <div className="other-sections">
                                        {categories
                                            .reduce((acc: ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                                            .filter(item => item.href != slug)
                                            .map(item => <Link
                                                key={item.id}
                                                className="other-section"
                                                to={`/section/${item.href}`}
                                                onClick={(e) => handleSectionClick(e, item.href)}
                                            >
                                                <img src={item.imageUrl} />
                                                <p>{item.subtitle}</p>
                                            </Link>)}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="scroll-btn scroll-btn-right"
                                    onClick={() => scrollSections("right")}>
                                    &#8250;
                                </button>
                            </div>

                            <div className="products-container">
                                {section.products.map(p => <ProductCard key={p.id} product={p} />)}
                            </div>

                            {section.pagination && section.pagination.totalPages > 1 && (() => {
                                const current = section.pagination.page;
                                const total = section.pagination.totalPages;
                                const items: (number | "...")[] = [];

                                for (let p = 1; p <= total; p++) {
                                    const isFirst = p === 1;
                                    const isLast = p === total;
                                    const isNearCurrent = Math.abs(p - current) <= 1;
                                    const isEdgeFill = (current === 1 && p === 3) || (current === total && p === total - 2);

                                    if (isFirst || isLast || isNearCurrent || isEdgeFill) {
                                        if (items.length > 0) {
                                            const prev = items[items.length - 1];
                                            if (typeof prev === "number" && p - prev > 1) {
                                                items.push("...");
                                            }
                                        }
                                        items.push(p);
                                    }
                                }

                                return (
                                    <div className="products-paginator">
                                        {current === 1
                                            ? <span className="material-symbols-outlined paginator-prev-link paginator-prev-disabled">arrow_back_ios</span>
                                            : <Link
                                                to={current - 1 === 1 ? `/section/${section.slug}` : `/section/${section.slug}/${current - 1}`}
                                                className="paginator-prev-link"
                                            >
                                                <span className="material-symbols-outlined">arrow_back_ios</span>
                                            </Link>
                                        }

                                        {items.map((item, idx) =>
                                            item === "..."
                                                ? <span key={`ellipsis-${idx}`} className="paginator-ellipsis">...</span>
                                                : item === current
                                                    ? <span key={item} className="paginator-page-link paginator-link-active">{item}</span>
                                                    : <Link
                                                        key={item}
                                                        className="paginator-page-link"
                                                        to={item === 1 ? `/section/${section.slug}` : `/section/${section.slug}/${item}`}
                                                    >
                                                        {item}
                                                    </Link>
                                        )}

                                        {current >= total
                                            ? <span className="material-symbols-outlined paginator-next-link paginator-prev-disabled">arrow_forward_ios</span>
                                            : <Link to={`/section/${section.slug}/${current + 1}`} className="paginator-next-link">
                                                <span className="material-symbols-outlined">arrow_forward_ios</span>
                                            </Link>
                                        }
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>}
    </>;
}
