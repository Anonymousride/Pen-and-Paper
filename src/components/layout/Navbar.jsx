import React from "react";
import { companyInfo } from "../../data/catalogData";
import logo from "../../assets/images/penpaperwhite.png";

const Navbar = () => {
  return (
    <nav className="text-white bg-[#032e34] sticky top-0 z-50 shadow-md py-4">
      <div className="max-w-10xl mx-auto px-18">
        <div className="flex justify-between h-20 items-center">
          <div className="shrink-0">
            {/* <span className="font-bold text-2xl tracking-widest">{companyInfo.name.toUpperCase()}</span> */}
            <span className="tracking-widest">
              <img className="h-25" src={logo} alt="Company logo" />
            </span>
          </div>
          <div className="hidden md:flex space-x-14 text-xl font-normal">
            <a href="#home" className="hover:text-emerald-400 transition">
              Home
            </a>
            <a href="#categories" className="hover:text-emerald-400 transition">
              Categories
            </a>
            <a href="#features" className="hover:text-emerald-400 transition">
              About Us
            </a>
            <a href="#contact" className="hover:text-emerald-400 transition">
              Contact
            </a>
          </div>
          <div className="flex gap-12">
            <div className="text-3xl flex justify-center gap-8">
              <i class="ri-search-line"></i>
              <i class="ri-shopping-cart-line"></i>
            </div>
            <a
              href={`tel:${companyInfo.phone}`}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-md font-medium transition"
            >
              Bulk Orders
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
