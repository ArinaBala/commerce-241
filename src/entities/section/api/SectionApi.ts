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
            products: []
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
