import React from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
// Swiper imports for the Testimonials section
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination"; // Add pagination for better control
import { Autoplay, Pagination } from "swiper/modules";
// Icon imports
import { BookOpen, Users, GraduationCap, LibraryBig, CheckCircle } from "lucide-react";

// Import Lottie animations (assuming paths are correct)
import heroAnimation from "../../assets/LottieFiles/Login/Student.json"; // Still a good animation for the hero
import studentsAnimation from "../../assets/LottieFiles/Login/Student.json"; // Reused, but can be replaced for variety

// --- Animation Variants for Reusability ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
  const features = [
    {
      icon: <Users size={32} className="text-white" />,
      title: "Student Management",
      desc: "Comprehensive tools for student records, grades, attendance, and personalized progress tracking.",
    },
    {
      icon: <GraduationCap size={32} className="text-white" />,
      title: "Faculty Administration",
      desc: "Simplify course assignment, performance tracking, scheduling, and seamless staff communication.",
    },
    {
      icon: <LibraryBig size={32} className="text-white" />,
      title: "Intelligent Digital Library",
      desc: "Instant access and streamlined management of all digital resources, available 24/7.",
    },
    {
      icon: <BookOpen size={32} className="text-white" />,
      title: "Advanced Course Management",
      desc: "Efficiently organize, monitor, and update all academic courses, schedules, and learning materials.",
    },
  ];

  const stats = [
    { number: "10K+", label: "Students Enrolled" },
    { number: "500+", label: "Academic Courses" },
    { number: "200+", label: "Expert Faculty" },
    { number: "15+", label: "Research Departments" },
  ];

  const testimonials = [
    { name: "Dr. Elena Rodriguez (Chancellor)", message: "The platform's intuitive design and deep integration capabilities have revolutionized our administrative workflow. Truly an essential tool for modern academia." },
    { name: "Prof. Michael Chen (Head of Dept.)", message: "Seamless faculty management and improved communication have significantly boosted our departmental efficiency and collaboration." },
    { name: "Sarah Lee (Student Representative)", message: "Accessing course materials and tracking grades has never been easier. The digital library is a game-changer for my research." },
  ];
// 
// dark:text-white
// 
  return (
    <div className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white overflow-hidden">

      {/* ================= Hero Section (High-Impact Design) ================= */}
      <section className="relative flex flex-col lg:flex-row items-center justify-center text-center lg:text-left pt-28 pb-40 lg:py-40 bg-gray-900 text-white overflow-hidden">
        
        {/* Decorative Background Shape */}
        <div 
          className="absolute inset-y-0 right-0 w-1/2 bg-blue-600/10"
          style={{ clipPath: "polygon(10% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-blue-400 text-lg font-medium mb-3 block tracking-wider uppercase">Future of Education Management</span>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              The <span className="text-blue-400">Integrated Platform</span> for Academic Excellence
            </h1>
            <p className="text-xl mb-8 opacity-85 max-w-xl">
              Streamline all university operations, empower academic staff, and elevate the student experience with a single, unified system.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all text-lg"
            >
              Request a Demo
            </motion.button>
          </motion.div>

          {/* Lottie Animation */}
          <motion.div
            className="w-full max-w-md mx-auto mt-10 lg:mt-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Lottie animationData={heroAnimation} loop={true} className="rounded-xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* ================= Features Section (Elevated Cards) ================= */}
      <section className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-4">Core Capabilities</h2>
        <p className="text-xl text-center text-gray-500 dark:text-gray-400 mb-16">Designed for efficiency, built for academic growth.</p>

        <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-800 border border-blue-100 dark:border-gray-700 shadow-xl rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:border-blue-500 transform hover:-translate-y-1"
              variants={itemVariants}
            >
              <div className="mb-4 w-12 h-12 flex items-center justify-center bg-blue-600 rounded-full shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= Stats Section (Dynamic Counter Look) ================= */}
      <section className="bg-blue-600/90 text-white py-16 shadow-inner">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 text-center px-6">
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-8 border-b border-white/50 inline-block pb-2">Our Impact</h3>
          </motion.div>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="relative p-4 after:content-[''] after:absolute after:top-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-full after:bg-white/20 last:after:hidden md:after:right-0 md:after:left-auto md:last:after:hidden md:after:w-px"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.7 }}
            >
              {/* Note: For a real counter effect, you'd use a counting hook here */}
              <h2 className="text-5xl font-extrabold mb-2">{stat.number}</h2>
              <p className="text-lg font-light opacity-90 tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= Lottie Illustration + Value Proposition ================= */}
      <section className="py-24 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 px-6 items-center">
            
            {/* Value Proposition */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl font-bold mb-6">Unlocking Academic Potential</h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
                    Our system goes beyond simple administration. We provide the intelligence and framework necessary to drive meaningful improvements in education delivery and institutional efficiency.
                </p>
                <ul className="space-y-4">
                    {["Real-time performance analytics", "Secure data protection and privacy", "Customizable role-based access", "Seamless third-party integrations"].map((item, i) => (
                        <li key={i} className="flex items-start text-lg">
                            <CheckCircle className="text-blue-500 w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                    ))}
                </ul>
            </motion.div>

            {/* Lottie Animation */}
            <motion.div
                className="w-full max-w-xl mx-auto"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <Lottie animationData={studentsAnimation} loop={true} />
            </motion.div>

        </div>
      </section>

      {/* ================= Testimonials / Swiper (Modern Look) ================= */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <h2 className="text-4xl font-bold text-center mb-16">Voices of Innovation</h2>
        <div className="max-w-5xl mx-auto px-4">
          <Swiper 
            spaceBetween={30} 
            slidesPerView={1} 
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000, disableOnInteraction: false }} 
            loop={true} 
            pagination={{ clickable: true }}
            className="pb-12" // Add padding for the pagination dots
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  className="bg-gray-50 dark:bg-gray-800 border-t-4 border-blue-600 shadow-xl rounded-2xl p-10 text-center relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                    <blockquote className="text-2xl italic text-gray-700 dark:text-gray-300 mb-6">
                        <span className="text-5xl font-serif mr-2 text-blue-600/50">"</span>
                        {t.message}
                        <span className="text-5xl font-serif ml-2 text-blue-600/50">"</span>
                    </blockquote>
                    <h4 className="font-bold text-xl text-blue-600">{t.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">University Administrator/Staff</p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= CTA Section (Final Call to Action) ================= */}
      <section className="py-20 text-center bg-blue-600 text-white dark:bg-blue-800">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto px-6"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Ready to Transform Your Campus?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Join leading institutions that have chosen our platform to simplify management, boost collaboration, and empower academic excellence. Let's build your future, together.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#E5E7EB", color: "#1D4ED8" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-blue-700 font-bold rounded-full shadow-2xl transition-all text-lg"
          >
            Start Your Free Consultation
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}