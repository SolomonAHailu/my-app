// components/Footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#051D45] text-white py-12 px-8">
      <div className="flex flex-col md:flex-row gap-8 justify-between max-w-7xl mx-auto">
        <div className="flex-1">
          <Image
            src="/logo-white.png"
            alt="MyApp Logo"
            width={40}
            height={40}
          />
          <p className="mt-2 max-w-50 text-gray-400 text-xs">
            Your trusted partner in finding the perfect land property for your
            needs. Join thousands of customers who found their dream properties
            with us.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-xs">
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/properties">Properties</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/faqs">FAQs</Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-xs break-words">
            <li>269 24th St, Suite 920 Oakland, CA. 94216</li>
            <li>offers@sundiallands.com</li>
            <li>+32 341024</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-xs">
            <li>
              <Link href="https://twitter.com"> X (Twitter)</Link>
            </li>
            <li>
              <Link href="https://instagram.com">Instagram</Link>
            </li>
            <li>
              <Link href="https://facebook.com">Facebook</Link>
            </li>
            <li>
              <Link href="https://linkedin.com">LinkedIn</Link>
            </li>
          </ul>
        </div>
      </div>
      {/* Copyright */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-xs">
        &#169; Copyright {new Date().getFullYear()} by Chibuzo Anthony
      </div>
    </footer>
  );
}
