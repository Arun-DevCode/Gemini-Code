import React from "react";
import DashboardHeader from "../components/DashboardHeader";
import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <main className="flex h-dvh">
      {/* Side Bar - Navigation */}
      <aside className="flex-1 max-w-64">
        <Sidebar />
      </aside>

      {/* Main Layout */}
      <section className="flex flex-col flex-1 h-full">
        {/* Dashboard Header */}
        <DashboardHeader />
        {/* Dashboard Children Route - Navigate Content*/}
        <div className="overflow-y-auto flex">
          <Outlet />
        </div>
      </section>
    </main>
  );
}

export default DashboardLayout;
