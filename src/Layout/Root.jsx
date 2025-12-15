import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

function Root() {
  return (
    // Apply dark/light theme globally
    <div className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white min-h-screen flex flex-col">
      
      {/* Navbar stays at top */}
      <Navbar />

      {/* Main content area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <Outlet />
      </main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
}

export default Root;
