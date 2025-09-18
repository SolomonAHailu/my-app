"use client";
import Image from "next/image";
import { BiSolidBriefcaseAlt2, BiUser } from "react-icons/bi";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { FiFileText, FiPhone, FiPlus } from "react-icons/fi";
import { GoMail } from "react-icons/go";
import { products } from "../data/products";
import ProductCard from "@/components/ProductCard";
import { MdHomeWork } from "react-icons/md";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { faqData } from "../data/fraqData";
import Link from "next/link";

export default function Home() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="p-4 relative flex flex-col items-center justify-center min-h-[450px]">
        {/* Background Image */}
        <Image
          src="/landing-img.jpg"
          alt="Landing Background"
          fill
          className="object-cover -z-10"
          priority
        />

        {/* Content */}
        <h1 className="text-3xl font-semibold text-white mb-2 drop-shadow text-center">
          Find Your Perfect Land Properties
        </h1>
        <p className="mb-6 text-white drop-shadow text-center">
          Discover premium land properties for sale across prime locations
        </p>

        {/* Form */}
        <div className="bg-white border border-[#D9D9D9] p-8 rounded-xl shadow-lg max-w-3xl w-full">
          <form className="flex flex-col">
            {/* Location */}
            <div className="flex gap-4">
              <div className="flex items-center border border-[#B9B9B9] rounded-lg p-3">
                <FaLocationCrosshairs className="text-[#1E1E1E] mr-2" />
                <select
                  name="location"
                  required
                  className="w-full outline-none bg-transparent text-[#777777]"
                >
                  <option value="">Location</option>
                  <option value="location1">Location 1</option>
                  <option value="location2">Location 2</option>
                </select>
              </div>

              {/* Name */}
              <div className="flex items-center border border-[#B9B9B9] rounded-lg p-3">
                <BiUser className="text-[#1E1E1E] mr-2" />
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  className="w-full outline-none bg-transparent text-[#777777]"
                />
              </div>

              {/* Email */}
              <div className="flex items-center border border-[#B9B9B9] rounded-lg p-3">
                <GoMail className="text-[#1E1E1E] mr-2" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  className="w-full outline-none bg-transparent text-[#777777]"
                />
              </div>

              {/* Phone */}
              <div className="flex items-center border border-[#B9B9B9] rounded-lg p-3">
                <FiPhone className="text-[#1E1E1E] mr-2" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  required
                  className="w-full outline-none bg-transparent text-[#777777]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              {/* Button on its own row */}
              <button
                type="submit"
                className="p-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition mt-2"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Properties Section */}
      <div className="py-8 px-2 bg-white flex flex-col items-center min-h-screen">
        <h1 className="text-[#000000] font-semibold pb-2">
          Featured Properties
        </h1>
        <p className="text-[#777777]">
          Discover premium land properties for sale across prime locations
        </p>
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.slice(0, 10).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition">
          <Link href="/properties">View All Properties</Link>
        </button>
      </div>

      {/* How It Works Section */}
      <div className="p-8 bg-white flex flex-col items-center">
        <h1 className="text-[#000000] font-semibold pb-2">How It Works</h1>
        <p className="text-[#777777] text-center mb-6">
          How to purchase a property
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
              <MdHomeWork size={24} />
            </div>
            <h1 className="text-[#1E1E1E] font-semibold mb-2">
              Select A Property
            </h1>
            <p className="text-[#777777] text-xs max-w-2xs">
              Reserve the property, and complete the checkout form to make a
              deposit of $$$ to reserve the parcel.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
              <FiFileText size={24} />
            </div>
            <h1 className="text-[#1E1E1E] font-semibold mb-2">
              Sign Agreement
            </h1>
            <p className="text-[#777777] text-xs max-w-2xs">
              We will then prepare a land purchase agreement for your review.
              Sign and return.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
              <BiSolidBriefcaseAlt2 size={24} />
            </div>
            <h1 className="text-[#1E1E1E] font-semibold mb-2">
              Close On Property{" "}
            </h1>
            <p className="text-[#777777] text-xs max-w-2xs">
              We&apos;ll begin the closing process either in-house or through a
              third party like a title company to complete the land sale.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Section */}
      <div className="p-8 bg-white flex flex-col items-center">
        <h1 className="text-[#000000] font-semibold pb-2">
          Frequently Asked Questions
        </h1>

        <ul className="w-full p-8 max-w-2xl space-y-4">
          {faqData.slice(0, 4).map((faq, index) => (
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
                <div className="px-4 py-2 text-gray-600 text-sm ">
                  {faq.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
        <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition">
          <Link href="/all-faqs">View All FAQs</Link>
        </button>
      </div>

      {/* Ready To Find Your Perfect Property? */}
      <div className="p-8 bg-[#1A5DC9] flex flex-col items-center rounded-3xl mx-8  my-8">
        <h1 className="text-[#FFFFFF] font-semibold pb-2">
          Ready To Find Your Perfect Property?
        </h1>
        <p className="text-[#D9D9D9] text-center text-sm mb-6">
          Join thousands of customers who found their dream properties with us{" "}
        </p>

        <button className="px-4 py-2 bg-[#FFFFFF] text-[#1A5DC9] rounded-lg">
          <Link href="/visit">Get Started Today</Link>
        </button>
      </div>
    </div>
  );
}
