import { Outlet } from "react-router-dom";
import Foooter from "../components/Foooter";
import { Toaster } from "react-hot-toast";

const MainLayout = () => {
  return (
    <div className="bg-[#ECECEC]">
      <Toaster />
      <div>
        <Outlet />
      </div>
      <Foooter></Foooter>
    </div>
  );
};

export default MainLayout;
