import React, { useState } from "react";

const Classroom = () => {
  const [activeClass, setActiveClass] = useState(null);

  const classes = [
    {
      id: 1,
      title: "Web Programming",
      batch: "CSE • Batch 59",
      teacher: {
        name: "Mr. John Doe",
        email: "johndoe@example.com",
        photo: "https://i.ibb.co/3y1QZQv/teacher.jpg",
      },
    },
    {
      id: 2,
      title: "Database Management",
      batch: "CSE • Batch 59",
      teacher: {
        name: "Ms. Samia Rahman",
        email: "samia@example.com",
        photo: "https://i.ibb.co/3y1QZQv/teacher.jpg",
      },
    },
    {
      id: 3,
      title: "Microprocessor & Interfacing",
      batch: "CSE • Batch 59",
      teacher: {
        name: "Anika Tabassum",
        email: "anika@example.com",
        photo: "https://i.ibb.co/3y1QZQv/teacher.jpg",
      },
    },
  ];

  const students = [
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" },
    { name: "Charlie", email: "charlie@example.com" },
  ];

  const announcements = [
    { title: "Class Schedule", message: "Class starts at 10 AM." },
    { title: "Assignment", message: "Submit assignment by Friday." },
    { title: "Quiz Alert", message: "Quiz on Monday." },
  ];

  /* ================= HOME (CARDS) ================= */
  if (!activeClass) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">My Classes</h1>

          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <span className="text-xl">+</span> Add New Class
          </button>
        </div>

        {/* Class Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white">
                <h2 className="text-xl font-bold">{cls.title}</h2>
                <p className="text-sm opacity-90">{cls.batch}</p>
                <p className="mt-2 text-sm">{cls.teacher.name}</p>
              </div>

              <div className="p-4 flex justify-between items-center">
                <button
                  onClick={() => setActiveClass(cls)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Join
                </button>

                <button className="text-gray-500 hover:text-gray-700">
                  ⋮
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ================= CLASSROOM DETAIL ================= */
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => setActiveClass(null)}
        className="text-blue-600 hover:underline"
      >
        ← Back to Classes
      </button>

      {/* Header */}
      <div className="bg-blue-600 text-white rounded-xl p-6 shadow">
        <h1 className="text-3xl font-bold">{activeClass.title}</h1>
        <p className="opacity-90">{activeClass.batch}</p>

        <div className="flex items-center mt-4">
          <img
            src={activeClass.teacher.photo}
            alt="Teacher"
            className="w-14 h-14 rounded-full border-2 border-white mr-4"
          />
          <div>
            <p className="font-semibold">{activeClass.teacher.name}</p>
            <p className="text-sm opacity-90">
              {activeClass.teacher.email}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Announcements */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Announcements</h2>

          {announcements.map((item, index) => (
            <div
              key={index}
              className="bg-white border rounded-lg p-4 shadow-sm"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">{item.message}</p>
            </div>
          ))}
        </div>

        {/* Students */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-xl font-semibold mb-4">
            Students ({students.length})
          </h2>

          <ul className="space-y-3">
            {students.map((s, i) => (
              <li key={i} className="flex items-center">
                <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-3">
                  {s.name[0]}
                </div>
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-gray-500">{s.email}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Classroom;