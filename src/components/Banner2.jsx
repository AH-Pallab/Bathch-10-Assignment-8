import { useLoaderData, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { addCart, addFavourte, getFavourite } from "../Utilities";
const Banner = () => {
  const params = useParams();
  const { id } = params;

  const data = useLoaderData();

  const [device, setDevice] = useState({});
  const [isDisable, setIsDisable] = useState(false);

  useEffect(() => {
    const newData = data.find((dev) => dev.product_id == id);
    setDevice(newData);

    const favouriteData = getFavourite();
    const isExist = favouriteData.find(
      (dev) => dev.product_id == device.product_id
    );
    if (isExist) {
      setIsDisable(true);
    }
  }, [data, id, device.product_id]);

  const {
    product_title,
    product_image,
    price,
    description,
    specifications,
    availability,
    rating,
  } = device || {};

  const [sp1, sp2, sp3] = specifications || [];

  const handleCart = (device) => {
    addCart(device);
  };

  const handleFavourite = (device) => {
    addFavourte(device);
    setIsDisable(true); // Jehetu age theke jani ekhane gele disable korte hobe tai age thekei rakha disable.
  };

  return (
    <div className="bg-[#9538E2] text-white pb-[250px]  mb-[500px] relative">
      {/* sub part of the nav */}
      <div className="container mx-auto p-4 text-center space-y-6 max-w-[1000px]">
        <h1 className="font-bold text-xl md:text-2xl lg:text-4xl">
          Product Details
        </h1>
        <p className="mx-auto max-w-[700px]">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
      </div>
      {/* The main card section */}
      <div className=" max-w-[900px] lg:h-full bg-white p-4  absolute rounded-xl left-1/2 transform -translate-x-1/2 ">
        <div className="lg:flex gap-5">
          <img
            src={product_image}
            alt=""
            className=" rounded-lg  lg:h-full lg:w-1/3"
          />

          <div className="text-[rgba(9,8,15,0.6)] space-y-1">
            <h2 className="font-bold text-black text-2xl">{product_title}</h2>
            <p className="font-bold text-[rgba(9,8,15,0.8)] text-xl">
              Price: {price}{" "}
            </p>
            <button className="border border-[#309C08] text-[#309C08] rounded-full px-[14px] py-5px] font-bold">
              {availability ? "In Stock" : "Out of Stock"}
            </button>
            <p className="">{description}</p>
            <h4 className="font-bold text-lg text-black">Specification</h4>
            <ol>
              <li>1.{sp1}</li>
              <li>2.{sp2}</li>
              <li>3.{sp3}</li>
            </ol>

            <h4 className="font-bold text-lg text-black">Rating</h4>
            <div className="space-x-1 pb-2">
              <i
                className={`fa-solid fa-star ${
                  rating >= 1 ? "text-[#F9C004]" : ""
                }`}
              ></i>
              <i
                className={`fa-solid fa-star ${
                  rating >= 2 ? "text-[#F9C004]" : ""
                }`}
              ></i>
              <i
                className={`fa-solid fa-star ${
                  rating >= 3 ? "text-[#F9C004]" : ""
                }`}
              ></i>
              <i
                className={`fa-solid fa-star ${
                  rating >= 4 ? "text-[#F9C004]" : ""
                }`}
              ></i>
              <i
                className={`pr-2 fa-solid fa-star ${
                  rating >= 5 ? "text-[#F9C004]" : ""
                }`}
              ></i>
              <h2 className="inline font-bold px-3 py-1 rounded-full bg-[rgba(9,8,15,0.05)]">
                {rating}
              </h2>
            </div>
            <div className="">
              <button
                onClick={() => handleCart(device)}
                className="btn bg-[#9538E2] font-bold text-lg px-[20px] py-[8px] text-white rounded-full hover:bg-[#a04ee4df]"
              >
                Add to Cart
                <i className="fa-solid fa-cart-shopping"></i>
              </button>
              <button
                onClick={() => handleFavourite(device)}
                className={`border rounded-full ml-4 hover:text-red-600 ${
                  isDisable ? "opacity-50 cursor-not-allowed text-red-400" : ""
                }`}
                disabled={isDisable}
              >
                <i className="fa-regular fa-heart p-3 "></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
