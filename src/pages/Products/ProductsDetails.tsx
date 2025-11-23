
import { useParams } from "react-router";
import ProductsDetailsComponents from "../../components/Products/ProductsDetail/ProductsDetailComponents";

export default function ProductsDetails() {
  const { title } = useParams<{title?:string}>();
    

  return (
    <>
      <div className="container">
        <ProductsDetailsComponents title={title  || ""}/>
      </div>
    </>
  );
}
