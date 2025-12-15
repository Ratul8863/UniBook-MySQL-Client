import React from "react";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t dark:border-gray-800 mt-10">
      <div className="max-w-7xl mx-auto py-10 px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
        {/* About */}
        <div>
          <h3 className="text-xl font-semibold text-blue-600 mb-3">
            UniBook
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            A smart University Management System to simplify academic and
            administrative tasks for institutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><a href="/" className="hover:text-blue-600">Home</a></li>
            <li><a href="/about" className="hover:text-blue-600">About</a></li>
            <li><a href="/courses" className="hover:text-blue-600">Courses</a></li>
            <li><a href="/contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
            Connect With Us
          </h3>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#" className="hover:text-blue-600"><Facebook /></a>
            <a href="#" className="hover:text-blue-600"><Twitter /></a>
            <a href="#" className="hover:text-blue-600"><Linkedin /></a>
            <a href="mailto:info@unibook.edu" className="hover:text-blue-600"><Mail /></a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center py-4 border-t dark:border-gray-800 text-gray-600 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} UniBook — All rights reserved.
      </div>
    </footer>
  );
}
