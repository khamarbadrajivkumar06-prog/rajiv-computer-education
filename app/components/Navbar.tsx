"use client";

import { Menu, X, Phone, GraduationCap } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "Courses",
    "About",
    "Gallery",
    "Contact",
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-[#0B3D91]/95 backdrop-blur-lg shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="bg-orange-500 p-3 rounded-xl">

            <GraduationCap className="text-white w-7 h-7" />

          </div>

          <div>

            <h1 className="text-white text-2xl font-bold">

              RAJIV COMPUTER EDUCATION

            </h1>

            <p className="text-orange-300 text-xs">

              Learn Today • Lead Tomorrow

            </p>

          </div>

        </div>

        {/* Desktop */}

        <div className="hidden lg:flex gap-8 text-white font-medium">

          {links.map((item) => (

            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-orange-400 transition"
            >

              {item}

            </a>

          ))}

        </div>

        {/* Right */}

        <div className="hidden lg:flex items-center gap-4">

          <a
            href="tel:9798052753"
            className="flex items-center gap-2 bg-orange-500 px-5 py-3 rounded-xl text-white font-semibold hover:bg-orange-600 transition"
          >

            <Phone size={18} />

            Call Now

          </a>

        </div>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white"
        >

          {open ? <X size={30} /> : <Menu size={30} />}

        </button>

      </div>

      {/* Mobile Menu */}

      {open && (

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-[#0B3D91] px-6 pb-8"
        >

          <div className="flex flex-col gap-5 text-white text-lg">

            {links.map((item) => (

              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
              >

                {item}

              </a>

            ))}

            <a
              href="tel:9798052753"
              className="bg-orange-500 rounded-xl py-3 text-center font-semibold"
            >

              Call Now

            </a>

          </div>

        </motion.div>

      )}

    </motion.nav>
  );
}