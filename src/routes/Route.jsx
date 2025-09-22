import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../page/Home";
import Statistics from "../page/Statistics";
import Dashboard from "../page/Dashboard";
import Devices from "../components/Devices";
import Id from "../components/Id";
import Cart from "../components/Cart";
import Wishlist from "../components/Wishlist";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: () => fetch("../category.json"),
        children: [
          {
            path: "/",
            element: <Devices></Devices>,
            loader: () => fetch("../data.json"),
          },
          {
            path: "/:categories",
            element: <Devices></Devices>,
            loader: () => fetch("../data.json"),
          },
        ],
      },
      {
        path: "/statistics",
        element: <Statistics></Statistics>,
      },
      {
        path: "/dashboard",
        element: <Dashboard></Dashboard>,
        children: [
          {
            path: "/dashboard/cart",
            element: <Cart></Cart>,
          },
          {
            path: "/dashboard/wishlist",
            element: <Wishlist></Wishlist>,
          },
        ],
      },
      {
        path: "/:categories/:id",
        element: <Id></Id>,
        loader: () => fetch("../data.json"),
      },
    ],
  },
]);

export default router;
