  import { useContext } from "react";
  import { MainLayout } from "../../../layouts/MainLayouts";
  import { slugify } from "../../../slugify";
  import Button from "../../ui/Button";

  interface FilteredCategoryInterface {
    e: string;
    title: string;
    category: string;
    image: string;
    id: number;
  }

  export default function CategoryComponents({ category }: { category: string }) {
    const { products } = useContext(MainLayout);
    const filteredCategory = products.filter(
      (e: FilteredCategoryInterface) => slugify(e.category) === slugify(category)
    );

    return (
      <>
        <div className="container py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCategory.length > 0 ? (
            filteredCategory.map((item: FilteredCategoryInterface) => (
              <div
                key={item.id}
                className="shadow-lg rounded-lg p-3 hover:shadow-xl transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-contain"
                />
                <h2 className="mt-3 font-semibold text-gray-800">{item.title}</h2>
                <Button productId={item.id} />
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No products found in this category
            </p>
          )}
        </div>
      </>
    );
  }
