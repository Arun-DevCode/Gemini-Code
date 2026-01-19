import { Outlet, redirect } from "react-router";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout() {
  // overview
  redirect("/dashboard/overview");
  return (
    <main className="flex h-dvh gap-1">
      {/*Dashboard Sidebar*/}
      <div className="w-40 h-full">
        <Sidebar />
      </div>
      {/*Dashboard Child Routes*/}
      <div className="flex-1">
        <Outlet />
      </div>
    </main>
  );
}
