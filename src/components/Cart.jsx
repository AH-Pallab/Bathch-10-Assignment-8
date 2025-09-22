import { useEffect, useState } from "react";
import { getCart, removeCart } from "../Utilities";
import CartDetails from "./CartDetails";
import { Link, Navigate, NavLink } from "react-router-dom";

const Cart = () => {
  const [device, setDevice] = useState([]);
  useEffect(() => {
    const dev = getCart();
    setDevice(dev);
  }, []);

  const handleCross = (id) => {
    removeCart(id);
    const remaining = getCart();
    setDevice(remaining);
  };

  const handlepriceCart = () => {
    const dev = getCart();
    let sum = 0;
    dev.forEach((element) => {
      sum += element.price;
    });
    // console.log(sum);
    return sum.toFixed(2);
  };

  const handleSOrtPrice = () => {
    const dev = getCart();
    // console.log(dev[0].price);
    dev.sort((a, b) => b.price - a.price);
    localStorage.setItem("cart", JSON.stringify(dev));
    const sortedData = getCart();
    setDevice(sortedData);
  };

  const [handlePurchase, sethandlePurchase] = useState(false);
  useEffect(() => {
    if (handlePurchase) {
      localStorage.removeItem("cart"); // or use localStorage.setItem('yourKey', '') if you just want to empty it
      console.log("localStorage key cleared");
      document.getElementById("my_modal_1").showModal();
      sethandlePurchase(false); // Reset the state
    }
    const dev = getCart();
    console.log(dev);
  }, [handlePurchase]);

  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Payment Successfully</h3>
          <p className="py-4">Thanks for purchasing.</p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <NavLink to={"/"} className="btn">
                Close
              </NavLink>
            </form>
          </div>
        </div>
      </dialog>
      <div className="flex justify-between mb-6">
        <h2 className="text-3xl font-bold">Cart</h2>
        <div className="grid md:grid-cols-3 items-center gap-4">
          <h4 className="md:text-3xl  font-bold">
            Total Cost: {handlepriceCart()}
          </h4>
          <button
            className="btn btn-outline rounded-full text-[#9538E2] border-[#9538E2]"
            onClick={() => handleSOrtPrice()}
          >
            Sort by price
          </button>
          <button
            onClick={() => sethandlePurchase(true)}
            disabled={!getCart()[0]}
            className="btn bg-[#9538E2] font-bold text-lg px-[20px] py-[8px] text-white rounded-full hover:bg-[#a04ee4df]"
          >
            Purchase
          </button>
        </div>
      </div>
      {device.map((dev) => (
        <CartDetails
          handleCross={handleCross}
          dev={dev}
          key={dev.product_id}
        ></CartDetails>
      ))}
    </div>
  );
};

export default Cart;
