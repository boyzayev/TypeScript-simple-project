import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AppLayuts from "./layouts/AppLayouts";
import MainLayouts from "./layouts/MainLayouts";
import Main from "./pages/Main";
import About from "./pages/About";
import Search from "./pages/Search";

import CategoryProducts from "./pages/CategoriesPage/CategoryProducts";
import Category from "./pages/CategoriesPage/Category";
import ProductsDetails from "./pages/Products/ProductsDetails";
import Products from "./pages/Products/Products";
import { useEffect } from "react";
import Like from "./pages/Like";
import Login from "./pages/LoginAndRegister/Login";
import Register from "./pages/LoginAndRegister/Register";

export default function App() {
  function ScrollToTopApp() {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  }

  return (
    <BrowserRouter>
      <ScrollToTopApp />
      <Routes>
        <Route path="/" element={<AppLayuts />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<MainLayouts />}>
            <Route index element={<Main />} />
            <Route path="/about" element={<About />} />
            <Route path="/search/:value" element={<Search />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:title" element={<ProductsDetails />} />
            <Route
              path="/products/category/:category"
              element={<CategoryProducts />}
            />
            <Route path="/like" element={<Like />} />

            <Route path="/products/category" element={<Category />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
