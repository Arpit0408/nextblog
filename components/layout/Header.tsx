"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineSearch,
} from "react-icons/hi";

import Logo from "../ui/Logo";

const navLinks = [
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "About",
    href: "/about",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          
          {/* LOGO */}
          <Logo />

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-secondary transition hover:text-primary"
              >
                {item.name}
              </Link>
            ))}

            {/* SEARCH */}
            <button className="text-secondary transition hover:text-primary">
              <HiOutlineSearch className="text-xl" />
            </button>

            {/* CTA */}
            <button className="btn btn-primary">
              Contact Us
            </button>
          </nav>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center lg:hidden"
          >
            {open ? (
              <HiOutlineX className="text-3xl text-secondary" />
            ) : (
              <HiOutlineMenuAlt3 className="text-3xl text-secondary" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.25 }}
            className="border-t border-gray-200 bg-white lg:hidden"
          >
            <div className="container-custom py-6">
              <nav className="flex flex-col gap-5">
                
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-secondary transition hover:text-primary"
                  >
                    {item.name}
                  </Link>
                ))}

                {/* SEARCH */}
                <button className="flex items-center gap-2 text-secondary">
                  <HiOutlineSearch className="text-xl" />
                  Search
                </button>

                {/* CTA */}
                <button className="btn btn-primary w-full">
                  Contact Us
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}