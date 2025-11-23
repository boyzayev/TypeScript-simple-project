import { useParams } from "react-router-dom";
import SearchComponents from "../components/Search/SearchComponents";

export default function Search() {
  const { value } = useParams<{ value?: string }>();

  return (
    <div className="container">
      <SearchComponents searchValue={value || ""} />
    </div>
  );
}
