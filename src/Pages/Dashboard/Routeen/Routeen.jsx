import React from "react";

const Routeen = () => {
  // Sample routine data
  const routine = [
    {
      day: "Monday",
      classes: [
        { time: "10:00 AM - 11:00 AM", subject: "Mathematics 101", teacher: "Mr. John Doe" },
        { time: "11:30 AM - 12:30 PM", subject: "Physics 201", teacher: "Ms. Jane Smith" },
      ],
    },
    {
      day: "Tuesday",
      classes: [
        { time: "9:00 AM - 10:30 AM", subject: "Computer Science 301", teacher: "Mr. Alan Turing" },
        { time: "11:00 AM - 12:00 PM", subject: "Chemistry 101", teacher: "Dr. Marie Curie" },
      ],
    },
    {
      day: "Wednesday",
      classes: [
        { time: "10:00 AM - 11:00 AM", subject: "Mathematics 101", teacher: "Mr. John Doe" },
        { time: "11:30 AM - 12:30 PM", subject: "Physics 201", teacher: "Ms. Jane Smith" },
      ],
    },
    // Add more days as needed
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Class Routine</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {routine.map((dayRoutine, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="bg-blue-600 text-white text-center py-2 font-semibold">
              {dayRoutine.day}
            </div>
            <div className="p-4">
              {dayRoutine.classes.map((cls, idx) => (
                <div
                  key={idx}
                  className="mb-4 p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-200"
                >
                  <p className="font-semibold">{cls.subject}</p>
                  <p className="text-gray-600 text-sm">{cls.teacher}</p>
                  <p className="text-gray-500 text-sm">{cls.time}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Routeen;