import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useDept from "../../../../hooks/useDept";

export default function Faculty() {
  const { faculty, loading } = useDept();

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 dark:text-gray-500">
        ...loading
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {faculty.map((item) => (
        <Link
          key={item.id}
          to={`/cse/facultydetails/${item.id}`}
          className="text-center hover:shadow-xl transition transform hover:-translate-y-2
                     bg-[#1c1f3b] p-6 rounded-xl shadow-lg"
        >
          <img
            src={item.photoURL || "/avatar.png"}
            className="w-40 h-40 mx-auto rounded-md object-cover border-4 border-gray-700"
          />
          <h3 className="mt-4 font-semibold text-gray-100">{item.fullName}</h3>
          <p className="text-gray-400 text-sm">{item.designation}</p>
        </Link>
      ))}
    </div>
  );
}
