import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import useDept from "../../hooks/useDept";

const academicMenu = {
  departments: [
    { name: "Computer Science & Engineering", path: "/cse", code: "CSE" },
    { name: "Software Engineering", path: "/swe", code: "SWE" },
    { name: "Electrical & Electronic Engineering", path: "/eee", code: "EEE" },
    { name: "Business Administration", path: "/bba", code: "BBA" },
    { name: "Economics", path: "/eco", code: "ECON" },
    { name: "English", path: "/eng", code: "ENG" },
    { name: "Law & Justice", path: "/law", code: "LAW" },
  ],
  academicInfo: [
    { name: "Academic Policies", path: "/academic/policies" },
    { name: "Student Code of Conduct", path: "/academic/code-of-conduct" },
    { name: "Prospectus", path: "/academic/prospectus" },
    { name: "Examination", path: "/academic/exam" },
    { name: "Academic Calendar", path: "/academic/calendar" },
    { name: "Payment Instruction", path: "/academic/payment" },
    { name: "Certificate & Transcript", path: "/academic/certificate" },
    { name: "Online Forms", path: "/academic/forms" },
  ],
  admission: [
    { name: "Undergraduate", path: "/admission/undergraduate" },
    { name: "Graduate", path: "/admission/graduate" },
    { name: "Short Course", path: "/admission/short-course" },
    { name: "Programme Fee Structure", path: "/admission/fees" },
    { name: "Online Admission Form", path: "/admission/apply" },
    { name: "Scholarship & Aid", path: "/admission/scholarship" },
    { name: "FAQ", path: "/admission/faq" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dept, setDept } = useDept();
  const [open, setOpen] = useState(false);
  const [openAcademic, setOpenAcademic] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [dbuser, setDbUser] = useState(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    // { name: "Courses", path: "/courses" },
    { name: "Academic", dropdown: true },
    // { name: "Contact", path: "/contact" },
    { name: "Feed", path: "/feed" },
  ];

  useEffect(() => {
    if (!user?.email) return;
    axios
      .get(`http://localhost:5000/get-user/${user.email}`)
      .then((res) => setDbUser(res.data.user));
  }, [user]);

  return (
    <nav className="bg-gray-900 text-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-blue-400 font-bold text-xl">
          <GraduationCap size={28} />
          <span>UniBook</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.name} className="relative group">
                <span className="cursor-pointer font-medium hover:text-blue-400">
                  Academic
                </span>

                {/* Mega Dropdown */}
                <div className="
                  absolute left-1/2 top-full -translate-x-1/2 mt-6 w-[900px]
                  bg-gradient-to-br from-[#0B1C5D] via-[#122A8C] to-[#0B1C5D]
                  text-white rounded-xl shadow-[0_25px_50px_rgba(0,0,0,0.35)]
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                  transition-all duration-300
                ">
                  <div className="grid grid-cols-3 gap-10 p-8">

                    {/* Departments */}
                    <div>
                      <h3 className="font-semibold mb-4 text-lg border-b border-blue-300/40 pb-2">Departments</h3>
                      <ul className="space-y-2 text-sm">
                        {academicMenu.departments.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setDept(item.code)}
                          >
                            <li className="hover:text-blue-300 hover:pl-2 transition-all">
                              → {item.name}
                            </li>
                          </Link>
                        ))}
                      </ul>
                    </div>

                    {/* Academic Info */}
                    <div>
                      <h3 className="font-semibold mb-4 text-lg border-b border-blue-300/40 pb-2">Academic Information</h3>
                      <ul className="space-y-2 text-sm">
                        {academicMenu.academicInfo.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                          >
                            <li className="hover:text-blue-300 hover:pl-2 transition-all">
                              → {item.name}
                            </li>
                          </Link>
                        ))}
                      </ul>
                    </div>

                    {/* Admission */}
                    <div>
                      <h3 className="font-semibold mb-4 text-lg border-b border-blue-300/40 pb-2">Admission</h3>
                      <ul className="space-y-2 text-sm">
                        {academicMenu.admission.map((item) => (
                          <Link key={item.path} to={item.path}>
                            <li className="hover:text-blue-300 hover:pl-2 transition-all">
                              → {item.name}
                            </li>
                          </Link>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>
              </li>
            ) : (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `font-medium hover:text-blue-400 transition ${isActive ? "text-blue-400" : "text-white/90"}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            )
          )}
        </ul>

        {/* Right Section */}
        {!user && (
          <div className="hidden md:flex gap-4">
            <Link to="/login" className="px-4 py-1 border border-white/30 rounded-md hover:border-blue-400 hover:text-blue-400 transition">
              Login
            </Link>
            <Link to="/register" className="px-4 py-1 border border-white/30 rounded-md hover:border-blue-400 hover:text-blue-400 transition">
              Register
            </Link>
          </div>
        )}

        {user && (
          <div className="relative hidden md:block">
            <img
              src={dbuser?.imgurl || "/avatar.png"}
              className="w-10 h-10 rounded-full cursor-pointer border-2 border-gray-500 hover:border-blue-400 transition"
              onClick={() => setOpenMenu(!openMenu)}
            />
            {openMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg border border-gray-700">
                <div className="px-4 py-2 text-gray-200 border-b border-gray-700">{dbuser?.fullName}</div>
                <Link to="/profile" className="block px-4 py-2 text-gray-200 hover:bg-blue-900 transition">Profile</Link>
                <Link to="/my-activities" className="block px-4 py-2 text-gray-200 hover:bg-blue-900 transition">My Activities</Link>
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 text-red-400 hover:bg-blue-900 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-900 border-t border-gray-700 max-h-[calc(100vh-80px)] overflow-y-auto">
          <ul className="flex flex-col px-6 py-4 space-y-3">
            {navLinks.map((link) =>
              link.dropdown ? (
                <li key={link.name}>
                  <button
                    onClick={() => setOpenAcademic(!openAcademic)}
                    className="w-full flex justify-between items-center py-2 font-medium text-white/90 hover:text-blue-400 transition"
                  >
                    Academic
                    <span>{openAcademic ? "−" : "+"}</span>
                  </button>

                  {openAcademic && (
                    <div className="mt-3 space-y-4 text-sm">
                      {Object.entries(academicMenu).map(([key, items]) => (
                        <div key={key}>
                          <p className="font-semibold mb-1 capitalize text-white/80">{key}</p>
                          {items.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => {
                                setOpen(false);
                                setOpenAcademic(false);
                              }}
                              className="block pl-3 py-1 hover:text-blue-400 transition"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-medium text-white/90 hover:text-blue-400 transition"
                  >
                    {link.name}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}
