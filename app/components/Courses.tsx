"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Laptop,
  Calculator,
  FileSpreadsheet,
  BookOpen,
  Monitor,
  Globe,
  Keyboard,
} from "lucide-react";

const courses = [
  {
    title: "ADCA",
    duration: "12 Months",
    price: "₹5,999",
    icon: GraduationCap,
    color: "from-blue-700 to-blue-500",
    popular: true,
  },
  {
    title: "DCA",
    duration: "6 Months",
    price: "₹3,999",
    icon: Laptop,
    color: "from-orange-600 to-orange-400",
    popular: false,
  },
  {
    title: "Tally Prime + GST",
    duration: "3 Months",
    price: "₹2,999",
    icon: Calculator,
    color: "from-green-700 to-green-500",
    popular: true,
  },
  {
    title: "Advanced Excel",
    duration: "2 Months",
    price: "₹2,999",
    icon: FileSpreadsheet,
    color: "from-emerald-700 to-emerald-500",
    popular: false,
  },
  {
    title: "CCC",
    duration: "3 Months",
    price: "₹3,500",
    icon: BookOpen,
    color: "from-red-600 to-pink-500",
    popular: false,
  },
  {
    title: "Basic Computer",
    duration: "2 Months",
    price: "₹2,500",
    icon: Monitor,
    color: "from-indigo-700 to-indigo-500",
    popular: false,
  },
  {
    title: "Internet",
    duration: "1 Month",
    price: "₹1,500",
    icon: Globe,
    color: "from-cyan-700 to-cyan-500",
    popular: false,
  },
  {
    title: "Typing",
    duration: "2 Months",
    price: "₹2,000",
    icon: Keyboard,
    color: "from-purple-700 to-fuchsia-500",
    popular: false,
  },
];

export default function Courses() {
  return (
    <section
      id="courses"
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="uppercase font-semibold text-orange-500">
            Our Courses
          </span>

          <h2 className="mt-4 text-5xl font-black text-[#0B3D91]">
            Professional Computer Courses
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Practical training with industry-ready syllabus,
            certificate, projects and career guidance.
          </p>

        </motion.div>

        <div className="grid gap-8 mt-20 md:grid-cols-2 lg:grid-cols-4">

          {courses.map((course, index) => {

            const Icon = course.icon;

            return (
                            <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative overflow-hidden rounded-3xl bg-white shadow-xl border border-gray-100"
              >
                {course.popular && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </div>
                )}

                <div className={`h-2 bg-gradient-to-r ${course.color}`} />

                <div className="p-8 text-center">

                  <div
                    className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${course.color} flex items-center justify-center text-white mb-6`}
                  >
                    <Icon size={40} />
                  </div>

                  <h3 className="text-2xl font-bold text-[#0B3D91]">
                    {course.title}
                  </h3>

                  <p className="mt-4 text-gray-500">
                    Duration
                  </p>

                  <p className="text-lg font-semibold">
                    {course.duration}
                  </p>

                  <p className="mt-6 text-gray-500">
                    Course Fee
                  </p>

                  <p className="text-3xl font-extrabold text-orange-500">
                    {course.price}
                  </p>

                  <button
                    className={`mt-8 w-full py-3 rounded-xl bg-gradient-to-r ${course.color} text-white font-bold transition-transform hover:scale-105`}
                  >
                    Enroll Now
                  </button>

                </div>
              </motion.div>
                          );
          })}

        </div>
      </div>
    </section>
  );
}