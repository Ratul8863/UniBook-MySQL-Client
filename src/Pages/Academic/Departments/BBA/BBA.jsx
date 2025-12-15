import { Hash } from 'lucide-react';
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

function BBA() {
  const menu = [
    { path: "overview", label: "Overview" },
    { path: "message", label: "Message from Head" },
    { path: "admission", label: "Admission" },
    { path: "bsc", label: "B.Sc. in BBA" },
    { path: "faculty", label: "Faculty Members" },
  ];

  return (
    <div className=" min-h-screen text-gray-800 dark:text-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1C5D] to-[#142A8E] text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-3">
          <Hash size={28} />
          <h1 className="text-2xl font-semibold">Business Administration</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <aside>
          <div className="bg-white dark:bg-[#1C2344] rounded-xl shadow sticky top-28">
            <div className="bg-[#0B1C5D] text-white px-4 py-3 rounded-t-xl font-semibold">
              Navigation Menu
            </div>

            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {menu.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block w-full text-left px-4 py-3 transition-colors ${
                        isActive
                          ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600 dark:bg-blue-900 dark:text-blue-300"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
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

        {/* Content Section */}
        <section className="md:col-span-3">
          <div className="bg-white dark:bg-[#1C2344] rounded-xl shadow p-8 space-y-8">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}

export default BBA;
