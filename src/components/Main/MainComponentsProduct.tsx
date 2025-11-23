import { useContext } from "react";
import { MainLayout } from "../../layouts/MainLayouts";
import { Link } from "react-router";
import { slugify } from "../../slugify";
import Button from "../ui/Button";

export default function MainComponentsProduct() {
  const { products } = useContext(MainLayout);

  return (
    <>
      <div className="container mt-3">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(
            (item: {
              id: number;
              image: string;
              title: string;
              price: string;
            }) => (
              <div key={item.id} className="p-4 border rounded-lg shadow-sm">
                <Link to={`/product/${slugify(item.title)}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-contain mb-2"
                  />
                  <h2 className="font-bold text-lg">{item.title}</h2>
                  <p className="text-gray-700">${item.price}</p>
                </Link>
                <Button productId={item.id} />
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}
