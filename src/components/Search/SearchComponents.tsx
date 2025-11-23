import { useContext } from "react";
import { MainLayout } from "../../layouts/MainLayouts";
import Button from "../ui/Button";

interface ValueSearch {
  searchValue?: string;
}
interface FilteredProducts {
  e: string;
  id: number;
  title: string;
  image: string;
  category: string;
  price: number;
  description: string;
  rating: string;
}

export default function SearchComponents({ searchValue }: ValueSearch) {
  const { products } = useContext(MainLayout);

  //   console.log(products);
  //     console.log(searchValue);
  const ProductsSearch = products.filter((e: FilteredProducts) =>
    e.title.toLowerCase().includes((searchValue || "").toLowerCase())
  );

  return (
    <>
      <div className="">
        <div className=" mt-3">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {ProductsSearch.length > 0 ? (
              ProductsSearch.map((item: FilteredProducts) => (
                <div key={item.id} className="p-4 border rounded-lg shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-contain mb-2"
                  />
                  <h2 className="font-bold text-lg">{item.title}</h2>
                  <p className="text-gray-700">${item.price}</p>
                  <Button productId={item.id} />
                </div>
              ))
            ) : (
              <h1>Value not found</h1>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
