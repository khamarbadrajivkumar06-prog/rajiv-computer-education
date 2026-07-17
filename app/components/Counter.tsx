"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Award,
  Laptop,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: 1500,
    suffix: "+",
    title: "Students Trained",
    color: "bg-blue-600",
  },
  {
    icon: GraduationCap,
    number: 10,
    suffix: "+",
    title: "Professional Courses",
    color: "bg-orange-500",
  },
  {
    icon: Award,
    number: 98,
    suffix: "%",
    title: "Success Rate",
    color: "bg-green-600",
  },
  {
    icon: Laptop,
    number: 5,
    suffix: "+",
    title: "Years Experience",
    color: "bg-purple-600",
  },
];

export default function Counter() {
  return (
    <section className="py-24 bg-[#0B3D91] text-white">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="text-center"
        >

          <h2 className="text-5xl font-bold">

            Our Achievements

          </h2>

          <p className="text-blue-100 mt-5">

            Thousands of students trust Rajiv Computer Education.

          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {stats.map((item,index)=>{

            const Icon=item.icon;

            return(

              <motion.div
                key={index}
                whileHover={{
                  y:-10,
                  scale:1.05
                }}
                initial={{opacity:0,y:40}}
                whileInView={{opacity:1,y:0}}
                transition={{
                  delay:index*.1
                }}
                viewport={{once:true}}
                className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 text-center border border-white/20"
              >

                <div className={`${item.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto`}>

                  <Icon className="w-10 h-10"/>

                </div>

                <h2 className="text-5xl font-extrabold mt-8">

                  <CountUp
                    end={item.number}
                    duration={3}
                  />

                  {item.suffix}

                </h2>

                <p className="mt-4 text-blue-100">

                  {item.title}

                </p>

              </motion.div>

            )

          })}

        </div>

      </div>

    </section>
  );
}