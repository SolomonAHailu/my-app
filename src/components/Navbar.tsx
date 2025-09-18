// components/Navbar.tsx
"use client"; // if you're in the App Router (Next.js 13+)

import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { GoMail } from "react-icons/go";
import { MdAddLocation } from "react-icons/md";
import Image from "next/image";
import { usePathname } from "next/navigation";

function NavLinks() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/properties", label: "Properties" },
    { href: "/contact", label: "Contact Us" },
    { href: "/buy", label: "Buy From Us" },
  ];

  return (
    <nav className="h-full">
      {/* full height of parent */}
      <ul className="h-full flex space-x-8 font-medium text-gray-700 items-center relative">
        {links.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <li
              key={href}
              className="relative flex flex-col justify-center h-full"
            >
              <Link href={href}>{label}</Link>

              {/* underline at the bottom of the parent navbar */}
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-full transition-all ${
                  isActive
                    ? "bg-blue-600"
                    : "bg-transparent group-hover:bg-blue-600"
                }`}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Navbar() {
  return (
    <div className="text-sm flex flex-col">
      <div className="py-2 px-8 flex items-center justify-between bg-[#0E2207]">
        <div className="flex space-x-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={12} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={12} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin size={12} />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter size={12} />
          </a>
        </div>
        <div className="flex items-center space-x-4 text-white text-sm">
          <div className="flex items-center space-x-1">
            <MdAddLocation />
            <p className="text-xs">269 24th St, Suite 920 Oakland, CA. 94216</p>
          </div>
          <div className="flex items-center space-x-1">
            <GoMail />
            <p className="text-xs">offers@sundiallands.com</p>
          </div>
        </div>
      </div>

      <div className="px-8 flex items-center justify-between bg-white h-20">
        <Link href="/" className="bg-none">
          <Image src="/logo-light-big.png" alt="Logo" width={70} height={70} />
        </Link>

        <NavLinks />

        <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition">
          <Link href="/visit">Schedule A Visit</Link>
        </button>
      </div>
    </div>
  );
}
