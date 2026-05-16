import React from "react";
import { features } from "../../data/catalogData";
import logo from "../../assets/images/bags.png";
import logo1 from "../../assets/images/watch.png";
import logo2 from "../../assets/images/gifts.png";
import logo3 from "../../assets/images/ecofriendly.png";
import logo4 from "../../assets/images/office_and_executive.png";
import logo5 from "../../assets/images/tech-accessories.png";

const Features = () => {
  return (
    <section id="features" className="py-16 bg-white">
      <div className="mx-auto px-30">
        {/* <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Built on Trust. Driven by Service.</h2> */}
        <div className="flex justify-between gap-10">
          <div className="flex-cols text-center justify-center">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-60 w-60" src={logo} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">
              Bags an Travel Collections
            </h1>
          </div>
          <div className="flex-cols text-center justify-center">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-60 w-60 object-cover" src={logo1} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">Clocks and Timepieces</h1>
          </div>
          <div className="flex-cols text-center justify-center">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-55 w-55 object-cover mt-4" src={logo2} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">Wallets and Gift Sets</h1>
          </div>
          <div className="flex-cols text-center justify-center ">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-59 w-59 object-cover" src={logo3} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">Eco-friendly Collection</h1>
          </div>
          <div className="flex-cols text-center justify-center">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-50 w-50 object-cover" src={logo4} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">
              Office and Executive Essentials
            </h1>
          </div>
          <div className="flex-cols text-center justify-center">
            <div className="h-60 w-60 rounded-full bg-gray-200 flex justify-center">
              <img className="h-58 w-58 object-cover" src={logo5} alt="" />
            </div>
            <h1 className="font-bold text-lg mt-3">Tech Accessories</h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
