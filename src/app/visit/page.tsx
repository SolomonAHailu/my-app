import Image from "next/image";
import { MdHomeWork } from "react-icons/md";

export default function Contact() {
  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="p-4 relative flex flex-col items-center justify-center min-h-[250px]">
        {/* Background Image */}
        <Image
          src="/visit-img.png"
          alt="Contact Background"
          fill
          className="object-cover -z-10"
          priority
        />

        {/* Content */}
        <h1 className="text-3xl font-semibold text-[#ffffff] mb-2 drop-shadow text-center">
          Schedule A Visit
        </h1>
        <p className="mb-6 text-[#ffffff] drop-shadow text-center">
          Contact our sales team.
        </p>
      </div>

      {/* Contact Form and Map Section */}
      <div className="text-xs flex flex-col md:flex-row justify-between p-8 gap-12 bg-[#ffffff]">
        {/* Contact Form  */}
        <div className="flex-1 bg-white p-6 rounded-xl shadow-3xs border border-[#D9D9D9]">
          <h1 className="text-[#000000] font-semibold text-sm mb-2">
            Contact Our Sales Team
          </h1>
          <p className="text-[#777777] text-xs mb-6">Get in touch with us.</p>
          <form className="flex flex-col gap-4">
            {/* Name Fields */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 flex flex-col">
                <label className="text-xs font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  className="border border-[#D9D9D9] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <label className="text-xs font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  className="border border-[#D9D9D9] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                className="border border-[#D9D9D9] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                className="border border-[#D9D9D9] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                rows={5}
                className="border border-[#D9D9D9] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 px-6 py-2 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center bg-white p-4  gap-4">
            <div className="bg-[#1A5DC93D] text-[#1A5DC9] w-12 h-12 flex items-center justify-center rounded-full shadow-lg">
              <MdHomeWork size={24} />
            </div>
            <p className="text-[#777777] text-xs">offers@sundiallands.com</p>
          </div>
          <div className="flex items-center justify-center">
            <hr className="w-60 border-t-1 border-[#1A5DC9]" />
          </div>
          <div className="flex flex-col items-center bg-white  gap-4">
            <div className="bg-[#1A5DC93D] text-[#1A5DC9] w-12 h-12 flex items-center justify-center rounded-full shadow-lg">
              <MdHomeWork size={24} />
            </div>
            <p className="text-[#777777] text-xs">
              269 24th St, Suite 920, Oakland, CA 94216
            </p>
          </div>
          <div className="flex items-center justify-center">
            <hr className="w-60 border-t-1 border-[#1A5DC9]" />
          </div>
          <div className="flex flex-col items-center bg-white p-4  gap-4">
            <div className="bg-[#1A5DC93D] text-[#1A5DC9] w-12 h-12 flex items-center justify-center rounded-full shadow-lg">
              <MdHomeWork size={24} />
            </div>
            <p className="text-[#777777] text-xs">+32 341-02500</p>
          </div>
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
          Get Started Today
        </button>
      </div>
    </div>
  );
}
