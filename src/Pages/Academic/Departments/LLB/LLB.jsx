import { Hash } from 'lucide-react';
import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

function LLB() {
  const menu = [
    { path: "overview", label: "Overview" },
    { path: "message", label: "Message from Head" },
    { path: "admission", label: "Admission" },
    { path: "bsc", label: "B.Sc. in LLB" },
    { path: "faculty", label: "Faculty Members" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1C5D] to-[#142A8E] text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-3">
          <Hash size={28} />
          <h1 className="text-2xl font-semibold">
           Law & Justice
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside>
          <div className="bg-white rounded-xl shadow sticky top-28">
            <div className="bg-[#0B1C5D] text-white px-4 py-3 rounded-t-xl">
              Navigation Menu
            </div>

            <ul className="divide-y">
              {menu.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block w-full text-left px-4 py-3 ${
                        isActive
                          ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                          : "hover:bg-gray-50"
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
          <div className="bg-white rounded-xl shadow p-8 space-y-8">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}

export default LLB