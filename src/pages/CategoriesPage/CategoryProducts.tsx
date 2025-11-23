import { useParams } from "react-router";
import CategoryComponents from "../../components/Categories/CategoryDetail/CategoryDetailComponents";

interface CategoryParams {
  category?: string;
}
export default function CategoryProducts() {
  const { category } = useParams() as CategoryParams;

  return (
    <>
      <div className="">
        <CategoryComponents category={category || ""} />
      </div>
    </>
  );
}
