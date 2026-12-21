import type ISection from "../model/ISection";
import sections from "./ApiMock";

export default class SectionApi {
    static #cache: Record<string, ISection> = {};

    static getBySlug(slug: string, page: number = 1, pageSize: number = 3): Promise<ISection> {
        return new Promise((resolve, reject) => {
            const cacheKey = `${slug}_${page}_${pageSize}`;

            if (SectionApi.#cache[cacheKey]) {
                resolve(SectionApi.#cache[cacheKey]);
            }
            else {
                let section = sections.find(s => s.slug == slug);
                setTimeout(
                    section
                        ? () => {
                            let startIndex = pageSize * (page - 1);
                            let endIndex = pageSize * page;
                            const paginatedSection: ISection = {
                                ...section,
                                products: section.products.slice(startIndex, endIndex),
                                pagination: {
                                    page,
                                    pageSize,
                                    totalItems: section.products.length,
                                    totalPages: Math.ceil(section.products.length / pageSize),
                                }
                            };
                            SectionApi.#cache[cacheKey] = paginatedSection;
                            resolve(paginatedSection);
                        }
                        : () => reject("slug not found: " + slug),
                    600
                );
            }
        });
    }
}
