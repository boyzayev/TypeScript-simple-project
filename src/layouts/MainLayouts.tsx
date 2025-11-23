import { createContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigate } from "react-router";
import Footer from "../components/Footer";
import { getProducts, FetchProduct } from "../api/ProductsApi";
export const MainLayout = createContext<any>(null);
export default function MainLayouts() {
  const [products, setProducts] = useState<FetchProduct[]>([]);

  const [likeData, setLikeData] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem("likedData") || "[]");
  });

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);
  const navigate = useNavigate();
  useEffect(() => {
    if (searchText.trim() === "") {
      navigate("/");
    } else {
      navigate(`/search/${searchText}`);
    }
  }, [searchText]);
  useEffect(() => {
    localStorage.setItem("likeData", JSON.stringify(likeData));
  }, [likeData]);

  return (
    <MainLayout.Provider
      value={{
        products,
        setProducts,
        searchText,
        setSearchText,
        likeData,
        setLikeData,
      }}
    >
      <Navbar />
      <Outlet />
      <Footer />
    </MainLayout.Provider>
  );
}
