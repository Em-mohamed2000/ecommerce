import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState({});
  useEffect(() => {
    let id = params.productId;
    let url = `https://fakestoreapi.com/products/${id}`;
    axios
      .get(url)
      .then((res) => {
        let theProduct = res.data;
        setProduct(theProduct);
      })
      .catch();
  }, []);
  return (
    <div className="flex w-full h-dvh justify-center items-center bg-gray-400 p-4">
      <div className=" container w-[70%] p-10 gap-5 bg-black flex flex-col lg:flex-row justify-center items-center">
        <div>
          <img src={product.image} />
        </div>
        <div className="text-white flex flex-col gap-3">
          <h1 className="font-bold text-[30px]">{product.title}</h1>
          <div className="rating ">
            <input
              type="radio"
              name="rating-2"
              className="mask mask-star-2 bg-orange-400 opacity-100  "
              aria-label="1 star"
            />
            <input
              type="radio"
              name="rating-2"
              className="mask mask-star-2 bg-orange-400 opacity-100"
              aria-label="2 star"
              defaultChecked
            />
            <input
              type="radio"
              name="rating-2"
              className="mask mask-star-2 bg-orange-400 opacity-100"
              aria-label="3 star"
            />
            <input
              type="radio"
              name="rating-2"
              className="mask mask-star-2 bg-orange-400"
              aria-label="4 star"
            />
            <input
              type="radio"
              name="rating-2"
              className="mask mask-star-2 bg-orange-400"
              aria-label="5 star"
            />
          </div>
          <p className="font-black  text-2xl"> {product.price} $</p>
        </div>
      </div>
    </div>
  );
}
