import React from "react";
import logo from "../../assets/images/flogo.png";

const Footer = () => {
  return (
    <div className="w-full h-100 bg-[#032e34] flex">
      <div className="w-[30%] h-full flex-cols justify-items-center text-center py-10">
        <img className="h-20 mb-5" src={logo} alt="" />
        <h1 className="text-2xl text-white px-30">
          Your trusted partner for premium stationary, corporate gifts, life
          style products and more.
        </h1>
      </div>
      <div className="w-[70%] h-full flex">
        <div className="w-[30%] h-full text-white justify-items-center py-8">
          <h1 className="text-2xl font-bold mb-5 upper">Quick Links</h1>
          <div className="text-xl">
            <h3 className="py-1">Home</h3>
            <h3 className="py-1">About Us</h3>
            <h3 className="py-1">Shop</h3>
            <h3 className="py-1">Collections</h3>
            <h3 className="py-1">Corporate giftings</h3>
            <h3 className="py-1">Bulk Orders</h3>
            <h3 className="py-1">Contact Us</h3>
          </div>
        </div>
        <div className="w-[30%] h-full text-white justify-items-center py-8">
          <h1 className="text-2xl font-bold mb-5 upper">Our Collections</h1>
          <div className="text-xl">
            <h3 className="py-1">Home</h3>
            <h3 className="py-1">About Us</h3>
            <h3 className="py-1">Shop</h3>
            <h3 className="py-1">Collections</h3>
            <h3 className="py-1">Corporate giftings</h3>
            <h3 className="py-1">Bulk Orders</h3>
            <h3 className="py-1">Contact Us</h3>
          </div>
        </div>
        <div className="w-[40%] h-full text-white justify-items-center py-8">
          <h1 className="text-2xl font-bold mb-5 upper">Get in Touch</h1>
          <div className="text-xl">
            <h3 className="py-4">Home</h3>
            <h3 className="py-4">About Us</h3>
            <h3 className="py-4">Shop</h3>
            <h3 className="py-4">Collections</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
