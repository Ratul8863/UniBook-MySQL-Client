import React from "react";

const MyClasses = () => {
  // Sample data for enrolled classes
  const classes = [
    {
      id: 1,
      title: "Mathematics 101",
      teacher: "Mr. John Doe",
      schedule: "Mon & Wed 10:00 AM - 11:30 AM",
      thumbnail: "https://i.ibb.co/7WgX6yT/math.jpg",
    },
    {
      id: 2,
      title: "Physics 201",
      teacher: "Ms. Jane Smith",
      schedule: "Tue & Thu 1:00 PM - 2:30 PM",
      thumbnail: "https://i.ibb.co/NrJY5xC/physics.jpg",
    },
    {
      id: 3,
      title: "Computer Science 301",
      teacher: "Mr. Alan Turing",
      schedule: "Fri 9:00 AM - 12:00 PM",
      thumbnail: "https://i.ibb.co/k9Tqk1b/cs.jpg",
    },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">My Classes</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={cls.thumbnail}
              alt={cls.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{cls.title}</h2>
              <p className="text-gray-600 mb-1">Teacher: {cls.teacher}</p>
              <p className="text-gray-600 mb-3">Schedule: {cls.schedule}</p>
              <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
                Enter Class
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyClasses;