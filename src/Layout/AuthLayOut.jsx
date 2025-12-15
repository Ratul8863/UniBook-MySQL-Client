import React from "react";
import { Link, Outlet } from "react-router-dom";
import Logo from "../Components/Logo/Logo";
import Lottie from "lottie-react";
import animationData from "../assets/LottieFiles/Login/Login.json";
import regi from "../assets/Regi.jpg"

function AuthLayOut() {
  return (
    <div className="min-h-screen w-full bg-[#EEF2FF] flex flex-col">
{/* Header */}
<header className="w-full max-w-7xl mx-auto flex items-center justify-between p-6">
<div className="flex items-center gap-2">
<span className="text-2xl font-bold text-gray-800">UniBook</span>
</div>
<nav className="flex items-center gap-6 text-sm font-medium">
<Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors">Login</Link>
<Link to="/register" className="text-gray-600 hover:text-blue-600 transition-colors">Register</Link>
</nav>
</header>


{/* Hero Section */}
<section className="w-full  max-w-7xl mx-auto grid lg:grid-cols-2 px-6 lg:px-10 py-10 gap-10 items-center">
<div>
<h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">Join UniBook Today!</h1>
<p className="text-lg text-gray-600 mb-6">Create your account to get started.</p>
<div className="flex gap-4">
<Link to="/login" className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">Login</Link>
<button className="px-8 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50">Learn More</button>
</div>
</div>


<div className="flex justify-center items-center">
<img src={regi} alt="illustration" className="w-100"/>
</div>
</section>


{/* Outlet renders only FORM */}
<div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-3xl shadow-xl mt-6 mb-10">
<Outlet />
</div>
</div>
   
  );
}

export default AuthLayOut;
