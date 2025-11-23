export interface FetchProduct {
  id: number;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
   
}
export const getProducts = async (): Promise<FetchProduct[]> => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    return await res.json();
  } catch (error) {
    console.log(error);
    return [];
  }
};


