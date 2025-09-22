import { NavLink, Outlet, useLoaderData } from "react-router-dom";
import Banner from "../components/Banner";
import Navbar from "../components/Navbar";

const Home = () => {
  const devices = useLoaderData();
  return (
    <div>
      <Navbar></Navbar>
      <Banner></Banner>
      <div className="container mx-auto p-4">
        <h2 className="lg:text-4xl md:text-3xl text-2xl mb-6 font-bold text-center">
          Explore Cutting-Edge Gadgets
        </h2>
        <div className="flex gap-4 ">
          <div className="border md:w-1/4 w-1/2 bg-white  rounded-xl">
            {devices.map((device) => (
              <NavLink
                key={device.id}
                className={({ isActive }) =>
                  `rounded-full  btn flex flex-row m-4 hover:bg-[#9538e2ac] ${
                    isActive
                      ? "bg-[#9538E2] text-white"
                      : "text-[rgba(9,8,15,0.6)]"
                  }`
                }
                to={`/${device.category}`}
              >
                {device.category}
              </NavLink>
            ))}
          </div>
          <div className="w-3/4">
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
