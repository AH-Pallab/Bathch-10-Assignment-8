import { useEffect, useState } from "react";
import { getCart, getFavourite, removeFavourite } from "../Utilities";
import WishDetails from "./WishDetails";

const Wishlist = () => {
  const [favourite, setFavourite] = useState([]);
  useEffect(() => {
    const dev = getFavourite();
    setFavourite(dev);
  }, []);

  const handleCross = (id) => {
    removeFavourite(id);
    const remaining = getFavourite();
    setFavourite(remaining);
  };

  // console.log(favourite);
  return (
    <div>
      {favourite.map((fav) => (
        <WishDetails
          key={fav.product_id}
          fav={fav}
          handleCross={handleCross}
        ></WishDetails>
      ))}
    </div>
  );
};

export default Wishlist;
