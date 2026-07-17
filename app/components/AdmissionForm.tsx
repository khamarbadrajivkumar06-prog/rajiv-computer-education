"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface AdmissionFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCourse: string;
}

export default function AdmissionForm({
  isOpen,
  onClose,
  selectedCourse,
}: AdmissionFormProps) {
  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  return (
    <AnimatePresence>

  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >

    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl overflow-hidden"
    >      <div className="bg-gradient-to-r from-[#0B3D91] to-blue-600 p-6 text-white">

        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-white/20 p-2 transition hover:bg-red-500"
        >
          <X size={20} />
        </button>

        <h2 className="text-3xl font-bold">
          Admission Form
        </h2>

        <p className="mt-2 text-blue-100">
          Fill your details to enquire instantly.
        </p>

      </div>

      <div className="space-y-5 p-8">
        <div>
  <label className="mb-2 block font-semibold text-gray-700">
    Student Name
  </label>

  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter Student Name"
    className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-600 focus:outline-none"
  />
</div>

<div>
  <label className="mb-2 block font-semibold text-gray-700">
    Father's Name
  </label>

  <input
    type="text"
    value={fatherName}
    onChange={(e) => setFatherName(e.target.value)}
    placeholder="Enter Father's Name"
    className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-600 focus:outline-none"
  />
</div>

<div>
  <label className="mb-2 block font-semibold text-gray-700">
    Mobile Number
  </label>

  <input
    type="tel"
    value={mobile}
    onChange={(e) => setMobile(e.target.value)}
    placeholder="Enter Mobile Number"
    className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-600 focus:outline-none"
  />
</div>
<div>
  <label className="mb-2 block font-semibold text-gray-700">
    Course
  </label>

  <input
    type="text"
    value={selectedCourse}
    readOnly
    className="w-full rounded-xl border border-blue-200 bg-blue-50 p-3 font-semibold text-[#0B3D91]"
  />
</div>

<div>
  <label className="mb-2 block font-semibold text-gray-700">
    Address
  </label>

  <textarea
    rows={3}
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    placeholder="Enter Full Address"
    className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-600 focus:outline-none"
  />
</div>

<div>
  <label className="mb-2 block font-semibold text-gray-700">
    Message (Optional)
  </label>

  <textarea
    rows={3}
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="Write your message..."
    className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-600 focus:outline-none"
  />
</div>
<div className="flex gap-4 pt-2">

  <button
    type="button"
    onClick={() => {

      if (!name || !fatherName || !mobile || !address) {
        alert("Please fill all required fields.");
        return;
      }

      if (mobile.length !== 10) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
      }

      const whatsappMessage = `🎓 NEW ADMISSION ENQUIRY

👤 Student Name: ${name}

👨 Father's Name: ${fatherName}

📱 Mobile Number: ${mobile}

📚 Course: ${selectedCourse}

📍 Address: ${address}

💬 Message:
${message}`;

      const url = `https://wa.me/919798052753?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      window.open(url, "_blank");

    }}
    className="flex-1 rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-700 transition"
  >
    Send on WhatsApp
  </button>

  <button
    type="button"
    onClick={onClose}
    className="flex-1 rounded-xl border border-gray-300 py-3 font-bold text-gray-700 hover:bg-gray-100 transition"
  >
    Close
  </button>

</div>

      </div>

    </motion.div>

  </motion.div>

</AnimatePresence>
  );
}