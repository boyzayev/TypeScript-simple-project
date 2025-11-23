import { useContext } from "react";
import { MainLayout } from "../../layouts/MainLayouts";

export default function Button({ productId }: { productId: number }) {
  const { likeData, setLikeData } = useContext(MainLayout);

  const handleLike = () => {
    if (likeData.includes(productId)) {
      setLikeData(likeData.filter((id: number) => id !== productId));
    } else {
      setLikeData([...likeData, productId]);
    }
  };

  const isLiked = likeData.includes(productId);

  return (
    <button
      onClick={handleLike}
      className={`mt-6 w-full md:w-1/2 ${
        isLiked
          ? "bg-green-600 hover:bg-green-700"
          : "bg-red-600 hover:bg-red-700"
      } text-white font-semibold py-3 px-6 rounded-lg transition duration-300`}
    >
      {isLiked ? "Liked" : "Like"}
    </button>
  );
}
