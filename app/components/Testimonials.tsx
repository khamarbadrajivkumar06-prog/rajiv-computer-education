"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aman Kumar",
    course: "ADCA Student",
    review:
      "Rajiv Computer Education helped me improve my computer skills. The teachers are very supportive and practical classes are excellent.",
  },
  {
    name: "Priya Kumari",
    course: "Tally Prime Student",
    review:
      "Best institute for Tally and Advanced Excel. I gained confidence and practical knowledge.",
  },
  {
    name: "Rahul Kumar",
    course: "DCA Student",
    review:
      "Affordable fees, quality education and a friendly environment. Highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-orange-500 font-semibold uppercase">
            Testimonials
          </span>

          <h2 className="text-5xl font-bold text-[#0B3D91] mt-4">
            What Our Students Say
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 text-orange-200 w-10 h-10" />

              <div className="flex gap-1 text-orange-500 mb-5">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>

              <p className="text-gray-600 leading-7">
                {item.review}
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-xl text-[#0B3D91]">
                  {item.name}
                </h3>

                <p className="text-orange-500">
                  {item.course}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}