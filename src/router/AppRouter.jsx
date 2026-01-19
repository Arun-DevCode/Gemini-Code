import { createBrowserRouter } from "react-router";
import DashboardLayout from "../Layouts/DashboardLayout";

//App Router
const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <h1>Welcome to login Page</h1>,
  },
  {
    path: "/register",
    element: <h1>Welcome to Register Page</h1>,
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        path: "/dashboard/Overview",
        element: <h1>Welcome to Overview Page</h1>,
      },
      {
        path: "/dashboard/coins-price",
        element: <h1>Welcome to Coin Price Page</h1>,
      },
      {
        path: "/dashboard/exchange-coins",
        element: <h1>Welcome to Coin Exchange Page</h1>,
      },
      {
        path: "/dashboard/crypto-news",
        element: <h1>Welcome to Crypto News Page</h1>,
      },
      {
        path: "/dashboard/analytics",
        element: <h1>Welcome to Analytics Page</h1>,
      },
    ],
  },
]);

export default AppRouter;
