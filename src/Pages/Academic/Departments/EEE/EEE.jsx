import { Hash } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import React from "react";

export default function EEE() {
  const menu = [
    { path: "overview", label: "Overview" },
    { path: "message", label: "Message from Head" },
    { path: "admission", label: "Admission" },
    { path: "bsc", label: "B.Sc. in EEE" },
    { path: "faculty", label: "Faculty Members" },
  ];

  return (
    <div className=" min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1C5D] to-[#142A8E] text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-3">
          <Hash size={28} />
          <h1 className="text-2xl font-semibold">
            Electrical & Electronic Engineering
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside>
          <div className="bg-[#1c1f3b] rounded-xl shadow sticky top-28">
            <div className="bg-[#0B1C5D] text-white px-4 py-3 rounded-t-xl">
              Navigation Menu
            </div>

            <ul className="divide-y divide-gray-700">
              {menu.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block w-full text-left px-4 py-3 rounded-r-lg transition-colors duration-200 ${
                        isActive
                          ? "bg-blue-700 text-white border-l-4 border-blue-500"
                          : "text-gray-200 hover:bg-gray-700"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Content */}
        <section className="md:col-span-3">
          <div className="bg-[#1c1f3b] text-gray-200 rounded-xl shadow p-8 space-y-8">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}
