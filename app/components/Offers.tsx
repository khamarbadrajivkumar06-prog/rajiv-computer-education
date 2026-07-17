"use client";

import { motion } from "framer-motion";
import {
  Gift,
  BookOpen,
  BadgeCheck,
  GraduationCap,
} from "lucide-react";

const offers = [
  {
    icon: Gift,
    title: "Free Admission",
    desc: "Admission free for a limited period.",
    color: "bg-orange-500",
  },
  {
    icon: BookOpen,
    title: "10 Days Free Demo",
    desc: "Attend classes before taking admission.",
    color: "bg-blue-600",
  },
  {
    icon: GraduationCap,
    title: "Free Printed Notes",
    desc: "Premium study material for every student.",
    color: "bg-green-600",
  },
  {
    icon: BadgeCheck,
    title: "Guaranteed Course Completion",
    desc: "Complete syllabus with practical training.",
    color: "bg-purple-600",
  },
];

export default function Offers() {
  return (
    <section id="offers" className="bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-orange-500 font-semibold">
            SPECIAL OFFERS
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Admission Offers
          </h2>

          <p className="text-gray-600 mt-4">
            Join Rajiv Computer Education and enjoy exclusive benefits.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {offers.map((offer, index) => {

            const Icon = offer.icon;

            return (

              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .15 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-xl p-8 text-center"
              >

                <div
                  className={`${offer.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto`}
                >

                  <Icon className="text-white w-10 h-10" />

                </div>

                <h3 className="mt-6 text-xl font-bold">

                  {offer.title}

                </h3>

                <p className="mt-4 text-gray-600">

                  {offer.desc}

                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}