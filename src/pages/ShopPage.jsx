import axios from "axios";
import MainHeader from "../components/MainHeader";
import MainSection from "../components/MainSection";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ShopPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Run Code After First Render
    let url = "https://fakestoreapi.com/products";
    axios
      .get(url)
      .then((res) => {
        let data = res.data;
        setProducts(data);
      })
      .catch(() => {
        alert("Request Faild");
      });
  }, []);

  return (
      <div className="w-full h-dvh flex flex-col  justify-start lg:gap-0 overflow-auto bg-white">
    <MainHeader></MainHeader>
    <MainSection></MainSection>
    <div className="w-full h-full flex flex-col gap-3 items-center py-10">
      <h1 className="text-gray-950 text-3xl font-bold ">All Products</h1>

      <div className="container w-[80%] grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white py-10 ">
        {products.map((el) => {
          return (
            <div key={el.id} className="card p-2 bg-base-100 shadow-sm ">
              <figure className="hover-3d">
                <Link to={"/shop/product/" + el.id}>
                  <img
                    className="w-full h-50 object-contain max-w-100 rounded-2xl "
                    src={el.image}
                    alt="Shoes"
                  />
                </Link>
              </figure>

              <div className="card-body">
                <h2 className="card-title">{el.title}</h2>
                <p>Price is : {el.price}</p>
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}
