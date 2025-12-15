import React, { useState } from "react";

const Notice = () => {
  const [activeNotice, setActiveNotice] = useState(null);

  const notices = [
    {
      id: 1,
      title: "Midterm Examination Schedule",
      category: "Exam",
      date: "12 Oct 2025",
      author: "Department Office",
      description:
        "The midterm examination will start from 20 October 2025. All students must attend the exam according to the given schedule.",
      details:
        "Midterm exams will be held offline. Students must bring their ID cards and admit cards. No electronic devices are allowed in the exam hall. Late entry is strictly prohibited.",
    },
    {
      id: 2,
      title: "Course Registration Deadline",
      category: "Academic",
      date: "08 Oct 2025",
      author: "Academic Section",
      description:
        "Course registration for the upcoming semester will close soon.",
      details:
        "Students must complete course registration by 15 October 2025 through the student portal. Late registration will require special permission from the department head.",
    },
    {
      id: 3,
      title: "Workshop on Web Development",
      category: "Workshop",
      date: "05 Oct 2025",
      author: "CSE Club",
      description:
        "A hands-on workshop on modern web development technologies.",
      details:
        "This workshop will cover React, Tailwind CSS, and basic backend integration. Certificates will be provided to participants. Registration is mandatory.",
    },
  ];

  /* ================= NOTICE LIST ================= */
  if (!activeNotice) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">Notices</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="p-5 border-b">
                <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                  {notice.category}
                </span>
                <h2 className="text-lg font-semibold mt-3">
                  {notice.title}
                </h2>
                <p className="text-gray-600 text-sm mt-2">
                  {notice.description}
                </p>
              </div>

              <div className="px-5 py-4 flex justify-between items-center">
                <p className="text-sm text-gray-500">{notice.date}</p>
                <button
                  onClick={() => setActiveNotice(notice)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Show Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ================= NOTICE DETAILS ================= */
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Back */}
      <button
        onClick={() => setActiveNotice(null)}
        className="text-blue-600 hover:underline"
      >
        ← Back to Notices
      </button>

      <div className="bg-white rounded-xl shadow p-6">
        <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
          {activeNotice.category}
        </span>

        <h1 className="text-3xl font-bold mt-4">
          {activeNotice.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-3">
          <p>Date: {activeNotice.date}</p>
          <p>Posted by: {activeNotice.author}</p>
        </div>

        <hr className="my-4" />

        <p className="text-gray-700 leading-relaxed">
          {activeNotice.details}
        </p>
      </div>
    </div>
  );
};

export default Notice;