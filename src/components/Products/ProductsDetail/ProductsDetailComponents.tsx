import { useContext } from "react";
import { MainLayout } from "../../../layouts/MainLayouts";
import { slugify } from "../../../slugify";
import { Link } from "react-router";
import Button from "../../ui/Button";

interface FilteredProducts {
  id: number;
  title: string;
  image: string;
  category: string;
  price: number;
  description: string;
  rating?: { rate: number; count: number };
}

export default function ProductsDetailsComponents({
  title,
}: {
  title: string;
}) {
  const { products } = useContext(MainLayout);

  const filteredProduct = products.find(
    (e: FilteredProducts) =>
      slugify(e.title.toLowerCase()) === slugify(title.toLowerCase())
  );

  if (!filteredProduct)
    return (
      <div className="text-center mt-20 text-gray-500 text-lg font-['montserrat']">
        Product not found
      </div>
    );

  return (
    <div className="container py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Left - Image */}
      <div className="flex justify-center items-center">
        <img
          src={filteredProduct.image}
          alt={filteredProduct.title}
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Right - Product Info */}
      <div className="flex flex-col justify-start gap-4">
        <h1 className="text-3xl font-['Dela_Gothic_One'] text-black">
          {filteredProduct.title}
        </h1>
        <Link to={`/products/category/${slugify(filteredProduct.category)}`}>
          <p className="text-sm text-gray-500 uppercase tracking-wide hover:text-blue-500 font-['Dela_Gothic_One']">
            Category: {filteredProduct.category}
          </p>
        </Link>
        <p className="text-2xl font-semibold text-green-600 font-['Dela_Gothic_One']">
          ${filteredProduct.price.toFixed(2)}
        </p>
        <p className="text-gray-700 font-['montserrat']">
          {filteredProduct.description}
        </p>

        {/* Rating */}
        {filteredProduct.rating && (
          <div className="mt-4 flex items-center gap-2 font-['Dela_Gothic_One']">
            <span className="font-semibold text-black">Rating:</span>
            <span className="text-blue-600">
              {filteredProduct.rating.rate} / 5 ({filteredProduct.rating.count}{" "}
              reviews)
            </span>
          </div>
        )}

        {/* Add to Cart Button */}
        <Button productId={filteredProduct.id} />
      </div>
    </div>
  );
}
