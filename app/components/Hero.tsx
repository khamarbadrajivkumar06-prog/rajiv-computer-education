"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, BookOpen, Users } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B3D91] via-[#0A2E70] to-[#071C45] text-white pt-40 pb-24"
    >
      {/* Background Blur Circles */}

      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          <span className="bg-orange-500 px-5 py-2 rounded-full text-sm font-semibold">

            🎉 Admissions Open 2026

          </span>

          <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight">

            Learn Today

            <br />

            <span className="text-orange-400">

              Lead Tomorrow

            </span>

          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-8 max-w-xl">

            Join Rajiv Computer Education and master

            DCA, ADCA, Tally Prime,

            Advanced Excel, MS Office,

            CCC and many more professional courses.

          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <button className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-xl flex items-center gap-2 font-semibold">

              Take Admission

              <ArrowRight size={20} />

            </button>

            <a
              href="tel:9798052753"
              className="border border-white px-8 py-4 rounded-xl flex items-center gap-2 hover:bg-white hover:text-[#0B3D91] transition"
            >

              <Phone size={20} />

              Call Now

            </a>

          </div>

          {/* Features */}

          <div className="grid grid-cols-2 gap-6 mt-14">

            <div className="flex items-center gap-3">

              <BookOpen className="text-orange-400" />

              <span>Free Printed Notes</span>

            </div>

            <div className="flex items-center gap-3">

              <Users className="text-orange-400" />

              <span>500+ Students</span>

            </div>

            <div className="flex items-center gap-3">

              ✅

              <span>Free Admission*</span>

            </div>

            <div className="flex items-center gap-3">

              🎓

              <span>100% Course Completion</span>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .9 }}
          className="relative"
        >

          {/* Main Card */}

          <div className="rounded-3xl bg-white p-8 shadow-2xl">

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Students"
              className="rounded-2xl w-full h-[420px] object-cover"
            />

          </div>

          {/* Floating Card */}

          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -left-8 top-12 bg-white rounded-2xl p-5 shadow-xl"
          >

            <h2 className="text-[#0B3D91] text-3xl font-bold">

              500+

            </h2>

            <p className="text-gray-600">

              Successful Students

            </p>

          </motion.div>

          <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -right-8 bottom-10 bg-orange-500 rounded-2xl p-5 shadow-xl text-white"
          >

            <h2 className="text-3xl font-bold">

              10 Days

            </h2>

            <p>

              Free Demo

            </p>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}