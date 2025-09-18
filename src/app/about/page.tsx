import Image from "next/image";
import Link from "next/link";
import { BiSolidBinoculars, BiSolidBriefcaseAlt2 } from "react-icons/bi";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import { IoShieldCheckmark } from "react-icons/io5";
import { MdContactPage, MdHomeWork } from "react-icons/md";

export default function About() {
  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="p-4 relative flex flex-col items-center justify-center min-h-[250px]">
        {/* Background Image */}
        <Image
          src="/about-img.png"
          alt="About Background"
          fill
          className="object-cover -z-10"
          priority
        />

        {/* Content */}
        <h1 className="text-3xl font-semibold text-[#ffffff] mb-2 drop-shadow text-center">
          Your Trusted Partner In Land Investment{" "}
        </h1>
        <p className="mb-6 text-[#ffffff] drop-shadow text-center">
          We&apos;re on a mission to make land ownership accessible, transparent
          and hassle-free for everyone.
        </p>
      </div>

      {/* Numbers */}
      <div className="p-12 flex items-center justify-between text-center">
        <div>
          <h1 className="text-[#1A5DC9] font-semibold text-2xl">10K+</h1>
          <p className="text-[#777777] text-xs">Properties Sold</p>
        </div>
        <div>
          <h1 className="text-[#1A5DC9] font-semibold text-2xl">15K+</h1>
          <p className="text-[#777777] text-xs">Happy Clients</p>
        </div>
        <div>
          <h1 className="text-[#1A5DC9] font-semibold text-2xl">50K+</h1>
          <p className="text-[#777777] text-xs">Cities Covered</p>
        </div>
        <div>
          <h1 className="text-[#1A5DC9] font-semibold text-2xl">90%</h1>
          <p className="text-[#777777] text-xs">Client Satisfaction</p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="p-8 flex flex-col items-center justify-between text-center space-y-8">
        <h1 className="font-semibold text-black">Our Story</h1>
        <p className="text-xs text-[#777777] max-w-3xs mb-6">
          Founded in 2020, Secure Your Land has grown from a small startup to
          one of the leading land investment platforms.
        </p>

        {/* mission */}
        <div className="flex items-center space-x-8">
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <h2 className="text-[#1E1E1E]">Our Mission</h2>
            <p className="text-xs text-[#777777]">
              We understand that buying land is one of the most significant
              decisions in anyone&apos;s life, which is why we&apos;re committed
              to making the process as smooth as possible.
            </p>
            <p className="text-xs text-[#777777]">
              Our team of experts brings decades of combined experience in real
              estate, ensuring that every transaction is handled with the utmost
              professionalism and care.
            </p>
            <ul className="text-xs list-disc list-inside text-[#777777] space-y-1">
              <li>Verified Properties</li>
              <li>Expert Support</li>
            </ul>
          </div>
          <div className="flex-1 flex justify-center">
            <Image
              className="rounded-lg"
              src="/mission-img.jpg"
              alt="Mission"
              width={400}
              height={400}
            />
          </div>
        </div>

        {/* vision */}
        <div className="flex items-center space-x-8">
          <div className="flex-1 flex justify-center">
            <Image
              className="rounded-lg"
              src="/vision-img.jpg"
              alt="Vision"
              width={400}
              height={400}
            />
          </div>
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <h2 className="text-[#1E1E1E]">Our Vision</h2>
            <p className="text-xs text-[#777777]">
              We understand that buying land is one of the most significant
              decisions in anyone&apos;s life, which is why we&apos;re committed
              to making the process as smooth as possible.
            </p>
            <p className="text-xs text-[#777777]">
              Our team of experts brings decades of combined experience in real
              estate, ensuring that every transaction is handled with the utmost
              professionalism and care.
            </p>
            <ul className="text-xs list-disc list-inside text-[#777777] space-y-1">
              <li>Verified Properties</li>
              <li>Expert Support</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Our Core Values Section */}
      <div className="p-12 bg-white flex flex-col items-center">
        <div className="flex flex-col justify-start">
          <h1 className="text-[#000000] font-semibold pb-2">Our Core Values</h1>
          <p className="text-[#777777]  text-xs mb-6">
            The principles that guide everything we do at Secure Your Land
          </p>
          <div className="p-8 bg-white flex flex-col items-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <BiSolidBinoculars size={24} />
                </div>
                <h1 className="text-[#1E1E1E] font-semibold mb-2">
                  Trust & Transparency{" "}
                </h1>
                <p className="text-[#777777] text-xs max-w-2xs">
                  We believe in transparency in every transaction and building
                  lasting relationships with our clients.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <IoShieldCheckmark size={24} />
                </div>
                <h1 className="text-[#1E1E1E] font-semibold mb-2">
                  Excellence
                </h1>
                <p className="text-[#777777] text-xs max-w-2xs">
                  We strive for excellence in everything we do, from customer
                  service to property verification.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 text-blue-700 w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <MdContactPage size={24} />
                </div>
                <h1 className="text-[#1E1E1E] font-semibold mb-2">
                  Client-First Approach
                </h1>
                <p className="text-[#777777] text-xs max-w-2xs">
                  Our clients&apos; success is our success. We&apos;re dedicated
                  to providing the best possible service and support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meet Our Leadership Team */}
      <div className="p-12 flex flex-col items-center justify-between text-center">
        <h1 className="font-semibold text-black mb-6">
          Meet Our Leadership Team
        </h1>
        <p className="text-xs text-[#777777] max-w-3xs mb-6">
          The brilliant minds behind our success, working tirelessly to
          revolutionalize land investment.
        </p>
        <div className="flex items-center justify-between gap-12">
          <div className="p-12 flex flex-col items-center space-y-4 rounded-lg shadow-2xl">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src="/person1.jpg"
                alt="Kingsley Nwankwu"
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-sm font-semibold text-[#000000]">
              Kingsley Nwankwu
            </h2>
            <p className="text-xs text-[#777777]">Chief Executive Officer</p>
            <div className="flex space-x-4 text-[#1A5DC9]">
              <FaInstagram /> <FaFacebook /> <FaLinkedin /> <FaTwitter />
            </div>
          </div>
          <div className="p-12 flex flex-col items-center space-y-4 rounded-lg shadow-2xl">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src="/person1.jpg"
                alt="Kingsley Nwankwu"
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-sm font-semibold text-[#000000]">
              Kingsley Nwankwu
            </h2>
            <p className="text-xs text-[#777777]">Chief Executive Officer</p>
            <div className="flex space-x-4 text-[#1A5DC9]">
              <FaInstagram /> <FaFacebook /> <FaLinkedin /> <FaTwitter />
            </div>
          </div>
          <div className="p-12 flex flex-col items-center space-y-4 rounded-lg shadow-2xl">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src="/person1.jpg"
                alt="Kingsley Nwankwu"
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-sm font-semibold text-[#000000]">
              Kingsley Nwankwu
            </h2>
            <p className="text-xs text-[#777777]">Chief Executive Officer</p>
            <div className="flex space-x-4 text-[#1A5DC9]">
              <FaInstagram /> <FaFacebook /> <FaLinkedin /> <FaTwitter />
            </div>
          </div>
        </div>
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
