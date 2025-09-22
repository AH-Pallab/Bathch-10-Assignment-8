import { Link } from "react-router-dom";
import banner from "../assets/banner.jpg";
const Banner = () => {
  return (
    <div className="bg-[#9538E2] text-white pb-[250px] rounded-b-xl mx-4 mb-[300px] relative">
      {/* sub part of the nav */}
      <div className="container mx-auto p-4 text-center space-y-6 max-w-[1000px]">
        <h1 className="font-bold text-2xl md:text-3xl lg:text-5xl">
          Upgrade Your Tech Accessorize with Gadget Heaven Accessories
        </h1>
        <p className="mx-auto max-w-[700px]">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
        <Link
          to={"/dashboard"}
          className="btn text-[#9538E2] rounded-full px-8"
        >
          Shop Now
        </Link>
      </div>
      {/* image */}
      <div className=" max-w-[900px] border bg-white/30 p-4 backdrop-blur-lg absolute rounded-xl left-1/2 transform -translate-x-1/2">
        <img src={banner} alt="" className=" rounded-lg" />
      </div>
    </div>
  );
};

export default Banner;
