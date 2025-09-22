import { CiCircleRemove } from "react-icons/ci";
import { addCart } from "../Utilities";

const WishDetails = ({ fav, handleCross }) => {
  // console.log(fav);
  const { product_id, product_image, product_title, description, price } = fav;

  const handleCart = (device) => {
    addCart(device);
  };

  return (
    <div className="flex gap-6 p-4 bg-white rounded-xl mb-4">
      <img className="max-w-40 rounded-md" src={product_image} alt="" />
      <div className="w-full flex justify-between">
        <div className="space-y-2">
          <h2 className="font-bold text-2xl">{product_title}</h2>
          <p className="text-[rgba(9,8,15,0.6)]">{description} </p>
          <p className="text-lg font-semibold text-[rgba(9,8,15,0.8)]">
            Price: ${price}
          </p>
          <button
            onClick={() => handleCart(fav)}
            className="btn bg-[#9538E2] font-bold  px-[18px] text-white rounded-full hover:bg-[#a04ee4df]"
          >
            Add to Cart
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
        <div
          onClick={() => handleCross(product_id)}
          className="cursor-pointer text-red-500"
        >
          <CiCircleRemove size={30} />
        </div>
      </div>
    </div>
  );
};

export default WishDetails;
