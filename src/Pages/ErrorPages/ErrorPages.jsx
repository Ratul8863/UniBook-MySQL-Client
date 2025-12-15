import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F8F8F8] dark:bg-gray-900 text-center px-6">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-10 max-w-md w-full">
        <div className="flex justify-center mb-6 text-blue-600">
          <AlertTriangle size={70} />
        </div>

        <h1 className="text-6xl font-extrabold text-gray-800 dark:text-white mb-3">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Sorry! The page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>
      </div>

      <div className="mt-6 text-gray-500 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} UniBook — University Management System
      </div>
    </div>
  );
}
