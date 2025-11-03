"use client";

import React, { useState } from "react";
import { Logo } from "../ui/logo";
import { Button } from "../ui/button";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="w-full">
      <div className="flex w-full py-8 px-6 md:px-12 lg:px-24 justify-between items-center border-[#71717A] border border-b-0">
        <Logo className="w-10 h-auto fill-[#FAFAFA] z-50" />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-6 items-center">
          <Link
            href="/features"
            className="text-[#a1a1aa] font-medium text-lg hover:text-gray-300 transition-colors"
          >
            Features
          </Link>
          <Link
            href="/use-cases"
            className="text-[#a1a1aa] font-medium text-lg hover:text-gray-300 transition-colors"
          >
            Use cases
          </Link>
          <Link
            href="/pricing"
            className="text-[#a1a1aa] font-medium text-lg hover:text-gray-300 transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex gap-5">
          <Button variant="ghost">Docs</Button>
          <Button>Get Started</Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden z-50 text-[#FAFAFA] hover:text-gray-300 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/95 z-40 pt-24 px-6">
          <nav className="flex flex-col gap-6 mb-8">
            <Link
              href="/features"
              className="text-[#a1a1aa] font-medium text-2xl hover:text-gray-300 transition-colors"
              onClick={toggleMobileMenu}
            >
              Features
            </Link>
            <Link
              href="/use-cases"
              className="text-[#a1a1aa] font-medium text-2xl hover:text-gray-300 transition-colors"
              onClick={toggleMobileMenu}
            >
              Use cases
            </Link>
            <Link
              href="/pricing"
              className="text-[#a1a1aa] font-medium text-2xl hover:text-gray-300 transition-colors"
              onClick={toggleMobileMenu}
            >
              Pricing
            </Link>
            <Link
              href="/docs"
              className="text-[#a1a1aa] font-medium text-2xl hover:text-gray-300 transition-colors"
              onClick={toggleMobileMenu}
            >
              Docs
            </Link>
          </nav>

          <div className="flex flex-col gap-4 w-full">
            <Button
              variant="ghost"
              className="w-full text-lg py-6"
              onClick={toggleMobileMenu}
            >
              Docs
            </Button>
            <Button className="w-full text-lg py-6" onClick={toggleMobileMenu}>
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
