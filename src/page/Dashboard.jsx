import { NavLink, Outlet } from "react-router-dom";
import Navbar2 from "../components/Navbar2";

const Dashboard = () => {
  return (
    <div>
      <Navbar2></Navbar2>
      <div className="bg-[#9538E2] text-center text-white space-y-5 p-7">
        <h2 className="font-bold text-3xl">Dashboard</h2>
        <p className="mb-5">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
        <div className="space-x-3">
          <NavLink
            className={({ isActive }) =>
              `text-lg border border-white rounded-full px-10 py-2  ${
                isActive
                  ? "bg-white text-[#9538e2] font-bold"
                  : "bg-[#9538e2] text-white"
              }`
            }
            to={"/dashboard/cart"}
          >
            Cart
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `text-lg border border-white rounded-full px-10 py-2  ${
                isActive
                  ? "bg-white text-[#9538e2] font-bold"
                  : "bg-[#9538e2] text-white"
              } `
            }
            to={"/dashboard/wishlist"}
          >
            Wishlist
          </NavLink>
        </div>
      </div>
      <div className="container mx-auto p-4">
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default Dashboard;
