import { useContext } from "react";
import { Link } from "react-router";
import { MainLayout } from "../../../layouts/MainLayouts";
import { slugify } from "../../../slugify";
import { FetchProduct } from "../../../api/ProductsApi";

export default function CategoryMainComponents() {
  const { products } = useContext(MainLayout);

  const CategoryMainFilter: string[] = Array.from(
    new Set(products.map((e: FetchProduct) => e.category))
  );

  return (
    <div className="mx-auto py-12">
      <h1 className="text-3xl md:text-4xl font-['Dela_Gothic_One'] text-center mb-10">
        Categories
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 justify-center md:grid-cols-4 lg:grid-cols-4 gap-2">
        {CategoryMainFilter.map((item: string, index: number) => {
          const ProductImage = products.find(
            (e: FetchProduct) => e.category === item
          )?.image;
          return (
            <Link
              key={index}
              to={`/products/category/${slugify(item)}`}
              className="group "
            >
              <div className="bg-white shadow-md rounded-2xl p-4 border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                {/* Image */}
                <div className="w-full h-32 flex justify-center items-center overflow-hidden">
                  <img
                    src={ProductImage}
                    alt={item}
                    className="object-contain h-full group-hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-4 text-center text-sm font-['Dela_Gothic_One'] text-gray-800 group-hover:text-blue-600 transition">
                  {item}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
