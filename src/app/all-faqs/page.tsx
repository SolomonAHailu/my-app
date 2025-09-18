"use client";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { faqData } from "../../data/fraqData";
import Image from "next/image";

export default function AllFAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="p-4 relative flex flex-col items-center justify-center min-h-[250px]">
        {/* Background Image */}
        <Image
          src="/all-faqs-img.jpg"
          alt="Contact Background"
          fill
          className="object-cover -z-10"
          priority
        />

        {/* Content */}
        <h1 className="text-3xl font-semibold text-[#ffffff] mb-2 drop-shadow text-center">
          Frequently Asked Questions
        </h1>
        <p className="mb-6 text-[#ffffff] drop-shadow text-center">
          Find answers to common questions about our land properties and
          purchasing process.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="p-8 flex flex-col items-center bg-gray-50">
        <ul className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqData.map((faq, index) => (
            <li
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleIndex(index)}
                className="flex justify-between items-center w-full px-4 py-3 text-left text-gray-700 font-medium hover:bg-gray-50 transition"
              >
                {faq.question}
                {openIndex === index ? (
                  <RxCross2 color="#1A5DC9" />
                ) : (
                  <FiPlus color="#1A5DC9" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-4 py-2 text-gray-600 text-sm">
                  {faq.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Ready To Find Your Perfect Property? */}
      <div className="p-8 bg-[#1A5DC9] flex flex-col items-center rounded-3xl mx-8  my-8">
        <h1 className="text-[#FFFFFF] font-semibold pb-2">
          Are You Ready To Start Your Land Investment Journey?
        </h1>
        <p className="text-[#D9D9D9] text-center text-sm mb-6">
          Join thousands of customers who found their dream properties with us{" "}
        </p>

        <button className="px-4 py-2 bg-[#FFFFFF] text-[#1A5DC9] rounded-lg">
          Get Started Today
        </button>
      </div>
    </div>
  );
}
