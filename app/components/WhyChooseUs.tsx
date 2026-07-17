"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Award,
  Users,
  BookOpen,
  Laptop,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Monitor,
    title: "Modern Computer Lab",
    desc: "Latest computers with high-speed internet and practical learning environment.",
  },
  {
    icon: Award,
    title: "Experienced Faculty",
    desc: "Learn from experienced teachers with industry knowledge.",
  },
  {
    icon: Users,
    title: "Small Batches",
    desc: "Personal attention to every student for better understanding.",
  },
  {
    icon: BookOpen,
    title: "Free Printed Notes",
    desc: "Well-designed study material included with every course.",
  },
  {
    icon: Laptop,
    title: "100% Practical Classes",
    desc: "Learn by doing with real-world practical exercises.",
  },
  {
    icon: BadgeCheck,
    title: "Course Completion Certificate",
    desc: "Receive a certificate after successfully completing your course.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-orange-500 font-semibold uppercase tracking-wider">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#0B3D91]">
            Why Students Choose Rajiv Computer Education
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            We provide quality education with practical learning, experienced
            teachers, modern computer labs, and career-focused courses.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={index}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                viewport={{ once: true }}
                className="rounded-3xl shadow-lg border border-gray-100 p-8 bg-white"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center mb-6">
                  <Icon className="text-white w-8 h-8" />
                </div>

                <h3 className="text-2xl font-bold text-[#0B3D91]">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.desc}
                </p>
              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}