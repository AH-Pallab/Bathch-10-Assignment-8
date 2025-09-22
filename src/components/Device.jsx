import { Link } from "react-router-dom";

const Device = ({ device }) => {
  const { product_id, product_title, product_image, category, price } =
    device || {};
  return (
    <div className=" rounded-2xl p-4 space-y-3 bg-white">
      <img className="rounded-xl w-full h-44" src={product_image} alt="" />
      <h2 className="text-2xl font-bold">{product_title}</h2>
      <p className="text-[rgba(9,8,15,0.6)] text-lg font-medium">
        Price: ${price}
      </p>
      <Link
        to={`/${category}/${product_id}`}
        className="btn btn-outline rounded-full text-[#9538E2] border-[#9538E2]"
      >
        View Details
      </Link>
    </div>
  );
};

export default Device;
