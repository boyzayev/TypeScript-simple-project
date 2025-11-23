import { useContext, useState } from "react";
import { Link } from "react-router";
import { MainLayout } from "../../../layouts/MainLayouts";
import { FetchProduct } from "../../../api/ProductsApi";
import { slugify } from "../../../slugify";
import Button from "../../ui/Button";

export default function ProductsMainComponents() {
  const { products } = useContext(MainLayout);

  const categories: string[] = Array.from(
    new Set(products.map((e: FetchProduct) => e.category))
  );
  const [selecetedCategory, setSelectedCategory] = useState<string[]>([]);
  const toggleCategory = (cat: string) => {
    setSelectedCategory((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };
  const filteredProducts =
    selecetedCategory.length === 0
      ? products
      : products.filter((e: FetchProduct) =>
          selecetedCategory.includes(e.category)
        );

  return (
    <div className="mx-auto py-12">
      <h1 className="text-3xl md:text-4xl font-['Dela_Gothic_One'] text-center mb-10">
        Products
      </h1>

      {/* STATIC CHECKBOX LIST */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat, i) => {
          const active = selecetedCategory.includes(cat);
          return (
            <div
              key={i}
              className="relative flex items-center gap-3 bg-white px-4 py-2 rounded-2xl
             shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              <input
                type="checkbox"
                checked={active}
                disabled={selecetedCategory.length < 0 && !active}
                onChange={() => toggleCategory(cat)}
                className="absolute opacity-0 w-6 h-6 cursor-pointer"
              />

              <div
                className={`
      w-6 h-6 rounded-md border-2 flex items-center justify-center
      transition-all duration-300
      ${
        active
          ? "border-blue-600 bg-gradient-to-br from-blue-500 to-indigo-600"
          : "border-gray-300 bg-white"
      }
    `}
              >
                {active && (
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>

              <span
                className={`font-semibold text-sm ${
                  active ? "text-blue-700" : "text-gray-800"
                }`}
              >
                {cat}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredProducts.map((item: FetchProduct, index: number) => (
          <div className="">
            <div
              className="bg-white shadow-md rounded-2xl p-4 border border-gray-200 
                            hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <Link
                key={index}
                to={`/product/${slugify(item.title)}`}
                className="group"
              >
                {/* Product Image */}
                <div className="w-full h-32 flex justify-center items-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-contain h-full group-hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Product Name */}
                <h3
                  className="mt-4 text-center text-sm font-['Dela_Gothic_One'] 
                             text-gray-900 group-hover:text-blue-600 transition"
                >
                  {item.title}
                </h3>

                {/* Price */}
                <p className="text-center text-blue-600 font-bold mt-1">
                  ${item.price}
                </p>
              </Link>
              <Button productId={item.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
