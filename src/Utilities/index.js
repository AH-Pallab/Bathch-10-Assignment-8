import toast from "react-hot-toast";

//get cart Items from local storage
const getCart = () => {
  const cart = localStorage.getItem("cart");

  if (cart) {
    const cartItems = JSON.parse(cart);
    return cartItems;
  } else {
    return [];
  }
};

//add a device of cart data to local storage
const addCart = (device) => {
  const cartArr = getCart();
  const isExist = cartArr.find((item) => item.product_id == device.product_id);
  if (isExist) return toast.error("Already added!");
  cartArr.push(device);
  localStorage.setItem("cart", JSON.stringify(cartArr));
  toast.success("Successfully added!");
};

//remove a device of cart data from local storage
const removeCart = (id) => {
  const cartArr = getCart();
  const remaining = cartArr.filter((dev) => dev.product_id != id);
  localStorage.setItem("cart", JSON.stringify(remaining));
  toast.success("Removed Successfully!");
};

//get favourite data from local storage
const getFavourite = () => {
  const fav = localStorage.getItem("fav");
  if (fav) {
    const favItems = JSON.parse(fav);
    return favItems;
  } else return [];
};

//add favourite to local storage
const addFavourte = (device) => {
  // console.log(device);
  const favArr = getFavourite();
  favArr.push(device);
  localStorage.setItem("fav", JSON.stringify(favArr));
  toast.success("Successfully added!");
};

//remove favourite from local storage
const removeFavourite = (id) => {
  const favArr = getFavourite();
  // const newFavArr = JSON.parse(favArr);
  const remaining = favArr.filter((fav) => fav.product_id != id);
  localStorage.setItem("fav", JSON.stringify(remaining));
  toast.success("Removed Successfully!");
};

export {
  addCart,
  getCart,
  removeCart,
  addFavourte,
  getFavourite,
  removeFavourite,
};
