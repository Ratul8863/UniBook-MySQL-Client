import React from "react";
import { useDbUser } from "../../hooks/useDbuser";

const teamMembers = [
  {
    name: "Ratul Saha Roy",
    role: "Team Leader & Full Stack Developer",
    image: "https://i.ibb.co/LDRJFd9L/profile1.jpg",
  },
  {
    name: "Shuvo Sutradhor",
    role: "UI/UX Designer & Database Specialist",
    image: "https://i.ibb.co/4wX2PzB1/profile3.jpg",
    highlight: true,
  },
  {
    name: "Srijon Acharjee",
    role: "Researcher & Backend Developer",
    image: "https://i.ibb.co/hx9xbRbs/profile2.jpg",
  },
];

const services = [
  {
    title: "Student Portal",
    description:
      "Personalized dashboard for attendance, results, courses, achievements, and club activities.",
  },
  {
    title: "Teacher/Faculty Portal",
    description:
      "Course management, material uploads, attendance, assignments, and student interactions.",
  },
  {
    title: "Admin Panel",
    description:
      "Full control over courses, users, notices, clubs, events, and analytics reporting.",
  },
  {
    title: "Interactive Feed & Noticeboard",
    description:
      "Real-time updates, discussions, official announcements, and event sharing like social feeds.",
  },
  {
    title: "Alumni Hub",
    description:
      "Verified alumni profiles for networking, mentorship, and career opportunities.",
  },
  {
    title: "Security & Responsiveness",
    description:
      "Secure authentication with Firebase & JWT, role-based access, and responsive design for all devices.",
  },
];

const About = () => {
  const { dbUser } = useDbUser();

  console.log("DbUser in About Page:", dbUser);

  return (
    <div className="bg-gray-50 dark:bg-[#0D1128] min-h-screen px-4 sm:px-6 lg:px-12 py-12 text-gray-800 dark:text-gray-200">

      {/* About Section */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">
          About <span className="text-blue-600">UniBook</span>
        </h1>
        <p className="text-lg leading-relaxed">
          UniBook is a modern university management and communication platform
          that centralizes academic, administrative, and social activities into
          one secure system. It connects students, teachers, administrators, and
          alumni to improve efficiency, transparency, and engagement.
        </p>
      </div>

      {/* Services / Features */}
      <section className="max-w-6xl mx-auto mt-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 flex justify-center items-center gap-3">
          🚀 Our Services & Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#1C2344] p-6 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto mt-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 flex justify-center items-center gap-3">
          👥 Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`rounded-2xl shadow-lg p-6 text-center transition-transform duration-300 hover:-translate-y-2
                ${member.highlight
                  ? "bg-blue-600 text-white scale-105"
                  : "bg-white dark:bg-[#1C2344] text-gray-800 dark:text-gray-200"
                }`}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 object-cover border-4 border-white"
              />
              <h3 className="text-lg sm:text-xl font-semibold">{member.name}</h3>
              <div className="flex justify-center my-2 text-yellow-400 text-lg">★★★★★</div>
              <p className={`text-sm sm:text-base ${member.highlight ? "text-gray-100" : "text-gray-600 dark:text-gray-300"}`}>
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
