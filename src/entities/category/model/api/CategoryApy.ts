import type ICategory from "../ICategory";

class CategoryApi {

    static getAll(): Promise<ICategory[]>{
      return new Promise<ICategory[]>((resolve, reject) => {
        setTimeout(() => {resolve(categories)}, 600);
      });
    }
}

const categories: ICategory[] = [
    {
      title: "Explore electronic deals",
      items: [
        {
            imageUrl: "/mock/1-1.jpg",
            subtitle: "Laptops",
            href:""
        },
        {
            imageUrl: "/mock/1-2.jpg",
            subtitle: "Hard drives",
            href:""
        },
        {
            imageUrl: "/mock/1-3.jpg",
            subtitle: "Cameras",
            href:""
        },
          {
            imageUrl: "/mock/1-4.jpg",
            subtitle: "Video games",
            href:""
        }
      ]
    },
];