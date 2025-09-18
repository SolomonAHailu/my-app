"use client";
import { useState } from "react";
import { BiSearchAlt } from "react-icons/bi";
import { products } from "../../data/products";
import ProductCard from "@/components/ProductCard";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import Link from "next/link";

const categories = [
  "All Properties",
  ...new Set(products.map((p) => p.category)),
];

export default function Properties() {
  const [selectedCategory, setSelectedCategory] = useState("All Properties"); // ✅ match categories
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // Filter by category
  const filteredProperties =
    selectedCategory === "All Properties"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Pagination logic
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="relative flex flex-col min-h-screen">
      <div className="p-8 flex flex-col items-center justify-center">
        <h1 className="text-[#000000] font-semibold text-xl mb-4">
          Featured Properties
        </h1>
        <p className="text-[#777777] text-center text-xs mb-6">
          Discover premium land properties for sale across prime locations
        </p>

        {/* Search Bar */}
        <div className="text-sm flex flex-col sm:flex-row items-center gap-3 w-full max-w-3xl bg-white p-4 rounded-xl shadow-md">
          <div className="flex items-center w-full sm:flex-1 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
            <BiSearchAlt className="text-gray-500 mr-2" size={20} />
            <input
              type="text"
              placeholder="Search properties..."
              className="w-full outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <select className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 w-full sm:w-auto appearance-none">
            <option value="">Filter</option>
            <option value="city1">City 1</option>
            <option value="city2">City 2</option>
            <option value="city3">City 3</option>
          </select>

          <button className="w-full sm:w-auto px-6 py-2 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition">
            Search
          </button>
        </div>

        {/* Category Filter */}
        <div className="p-8 flex gap-3  flex-wrap justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={`text-xs px-4 py-2 rounded-full transition ${
                selectedCategory === cat
                  ? "bg-[#1A5DC91F] text-[#1A5DC9]"
                  : "text-[#1E1E1E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {paginatedProperties.map((property) => (
            <ProductCard key={property.id} {...property} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border border-[#777777] rounded-lg disabled:opacity-50"
          >
            <MdKeyboardArrowLeft size={20} color="#1E1E1E" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-lg ${
                currentPage === i + 1
                  ? "bg-blue-700 text-white"
                  : "text-[#1E1E1E] border border-[#777777]"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border border-[#777777] rounded-lg disabled:opacity-50"
          >
            <MdKeyboardArrowRight size={20} color="#1E1E1E" />
          </button>
        </div>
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
          <Link href="/visit">Get Started Today</Link>
        </button>
      </div>
    </div>
  );
}
