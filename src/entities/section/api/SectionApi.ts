import type ISection from "../model/ISection";


export default class SectionApi{

    static getBySlug(slug:string): Promise<ISection>{
        return new Promise((resolve, reject) => {
            let section = SectionApi.sections.find(s => s.slug === slug);
            
            setTimeout(() => section ? resolve(section) : reject("slug not found: + slug"), 600);
        });
    }

    static readonly sections: ISection[] = [
        {
            id: "s-1",
            slug: "kitchen",
            title: "Kitchen",
            description: "The best for cooking",
            products: [
                {
                    id: "kitchen-1",
                    imageUrl: "kitchen-1.webp",
                    title: "Astercook Bamboo Cutting Boards for Kitchen",
                    description: "Reversible boards with wood storage stand, juice grooves and easy-grip handles for chopping and charcuterie.",
                    rating: 4.5,
                    ratingCnt: 3900,
                    salesCnt: 4000,
                    banner: "Best Seller",
                    versions: []
                },
                {
                    id: "kitchen-2",
                    imageUrl: "kitchen-2.webp",
                    title: "Mixing Bowls with Airtight Lids Set, 26PCS Stainless Steel Khaki Bowls with Grater Attachments,Non-Slip Bottoms & Kitchen Gadgets Set, Size 7, 4, 2.5, 2.0,1.5, 1QT, Great for Mixing & Serving",
                    description: "",
                    rating: 4.8,
                    ratingCnt: 5300,
                    salesCnt: 10345,
                    banner: "Overall Pick",
                    versions: [
                        {
                            id: "kitchen-2-1",
                            titleAddon: "Silver",
                            color: " #ddd",
                            price: 2499,
                            stock: 10,
                        },
                         {
                            id: "kitchen-2-2",
                            titleAddon: "Gold",
                            color: " #ffb700",
                            price: 2499,
                            stock: 10,
                        },
                         {
                            id: "kitchen-2-3",
                            titleAddon: "Graphite",
                            color: " #474747",
                            price: 2499,
                            stock: 10,
                        },
                    ]
                },
                {
                    id: "kitchen-3",
                    imageUrl: "kitchen-3.webp",
                    title: "Cisily Sponge Holder for Kitchen Sink, Sink Organizer with Brush Holder",
                    description: "Black Kitchen Countertop Organizers and Storage Essentials, Rustproof 304 Stainless Steel",
                    rating: 1.1,
                    ratingCnt: 15996,
                    salesCnt: 4000,
                    banner: "Best Seller",
                    versions: []
                },
                 {
                    id: "kitchen-4",
                    imageUrl: "kitchen-4.webp",
                    title: "Over the Sink Colander - Strainers and Colanders - Sink Strainer Basket - Expandable Fine Mesh Strainer with Rubber Grip for Veggie, Fruits, Pasta, Home Kitchen Essentials (9.5W x 13.4-21.3L x 3.3H)",
                    description: "",
                    rating: 4.5,
                    ratingCnt: 1147,
                    salesCnt: 4000,
                    banner: "Best Seller",
                    versions: []
                },
            ]
        }

    ];

}
// //     import type ISection from "../model/ISection";


// // export default class SectionApi{

// //     static getBySlug(slug:string): Promise<ISection>{
// //         return new Promise((resolve, reject) => {
// //             let section = SpeechRecognitionResult.find(s => s.slug == slug);
            
// //             setTimeout(() => section ? resolve(section) : reject("slug not found: + slug"), 600);
// //         });
// //     }

// //     const sections: ISection[] = [
// //         {
// //             id: "s-1",
// //             slug: "kitchen",
// //             title: "Kitchen",
// //             description: "The best for cooking",
// //             products: []
// //         }
