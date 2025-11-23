import { useContext } from "react";
import { MainLayout } from "../layouts/MainLayouts";
import Button from "../components/ui/Button";
import { FetchProduct } from "../api/ProductsApi";

export default function Like() {
  const { likeData, products } = useContext(MainLayout);

  const likedProducts = products.filter((product: FetchProduct) =>
    likeData.includes(product.id)
  );

  if (likedProducts.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">No liked products yet</p>
    );
  }

  return (
    <div className="container py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {likedProducts.map((product: FetchProduct) => (
        <div
          key={product.id}
          className="shadow-lg rounded-lg p-3 hover:shadow-xl transition"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-contain"
          />
          <h2 className="mt-3 font-semibold text-gray-800">{product.title}</h2>
          <Button productId={product.id} />
        </div>
      ))}
    </div>
  );
}
