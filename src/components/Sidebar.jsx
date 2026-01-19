import { Link } from "react-router";

const routePaths = [
  {
    path: "/dashboard/overview",
    pathName: "Overview",
    icon: "",
  },
  {
    path: "/dashboard/coins-price",
    pathName: "Coin Prices",
    icon: "",
  },
  {
    path: "/overview",
    pathName: "Exchange",
    icon: "",
  },
  {
    path: "/overview",
    pathName: "Analytics",
    icon: "",
  },
];

function Sidebar() {
  return (
    <section className="bg-blue-800 p-2 h-full">
      <div className="side-bar-header">
        <h1 className="text-white font-medium font-serif">Cryptozie</h1>

        <div>
          <h3>menu's</h3>

          <div className="flex flex-col gap-y-3 text-white font-medium">
            {routePaths.map((route) => (
              <Link to={route.path}>{route.pathName}</Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sidebar;
