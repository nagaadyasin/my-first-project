import React, { useState } from "react";
import cat from "../assets/cat.jpg";
import { HashLink } from "react-router-hash-link";
const Hero = () => {
 

return (
   
    <div className="my-20 ">
      <nav className="w-full flex justify-between items-center max-w-6xl   p-2.5  fixed bg-white top-0  ">
        <h1 className="text-2xl font-bold  ">Purrfecttly Minimal</h1>
        <div className="flex justify-between gap-4.5">
          <HashLink
            smooth
            to="/#About"
            className="hover:text-gray-900 transition-transform"
          >
            About
          </HashLink>
          <HashLink smooth to="/#Gallery" className="hover:text-gray-900">
            Gallery
          </HashLink>
          <HashLink smooth to="/#Contact" className="hover:text-gray-900">
            Contact
          </HashLink>
        </div>
      </nav>
      {/* /* hero section */}
      <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl bg-blue-50 p-4">
        <div className="max-w-md mb-10 md:mb-0  flex flex-col justify-between text-center items-center w-full">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight ml-15">
            Embrace The
            <br /> Cosy Life.
          </h2>
          <p className="text-gray-600 text-lg mb-6 ml-15">
            Discover the simple, elegant world of our feline friends. Less
            clutter, more purrs
          </p>
          <button className="bg-blue-700 text-white font-semibold px-6 py-3 rounded-4xl ml-15">
            Explore Our Felines
          </button>
        </div>

        <img
          src={cat}
          alt=""
          className="rounded-lg shadow-md w-[400px] h-[300px] object-cover mr-15 bg-gray-400 flex md:flex-row"
        />
      </section>
    </div>
  );
};
export default Hero;
