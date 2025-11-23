import { Link, useNavigate } from "react-router";
import MainButton from "./ui/MainButton";
import { useContext } from "react";
import { MainLayout } from "../layouts/MainLayouts";

interface Search {
  text?: string;
}

export default function Navbar({ text = "Search" }: Search) {
  const { searchText, setSearchText } = useContext(MainLayout);
  const navigate = useNavigate();
  const handleClickLogin = () => {
    navigate("/login");
  };
  const handleClickSignUp = () => {
    navigate("/register");
  };

  return (
    <div className="container mt-3">
      <div className="flex justify-between items-center">
        <Link to={"/"}>
          <h1 className="navbar-title text-2xl font-bold">Main</h1>
        </Link>
        <Link to={"/products"}>
          <h1 className="navbar-title text-2xl font-bold">Products</h1>
        </Link>

        <Link to={"/products/category"}>
          <h1 className="navbar-title text-2xl font-bold">Categroy</h1>
        </Link>
         <Link to={"/like"}>
          <h1 className="navbar-title text-2xl font-bold">Like</h1>
        </Link>
        <div className="w-1/3">
          <form action="">
            <input
              {...({ type: text } as any)}
              placeholder={text}
              className="
         w-full px-4 py-2 
    rounded-full
    bg-white
    border border-gray-300 
    shadow-sm
    focus:border-blue-500 
    focus:ring-2 
    focus:ring-blue-300 
    outline-none 
    transition-all
  "
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </form>
        </div>
        <div className="">
          <div className="flex items-center gap-4">
            <MainButton
              text="Login"
              bg="white"
              textColor="#333"
              borderBg="#ccc"
              hoverBg="#2B788B"
              hoverText="white"
              onClick={handleClickLogin}
            />
            <MainButton
              text="Sign Up"
              bg="#2B788B"
              textColor="white"
              borderBg="#2B788B"
              hoverBg="white"
              hoverText="#2B788B"
              onClick={handleClickSignUp}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
