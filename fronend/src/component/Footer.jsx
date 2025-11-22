import React from "react";

function Footer() {
  return (
    <div className="w-full text-center">
      <div className="bg-blue-600 text-white text-center py-16 px-4">
        <h2 className="text-3xl font-semibold mb-4">
          Ready for More Purrfection
        </h2>
        <p className="text-lg mb-6 ">
          Connect with us to share your own minimalist cat moments or learn more
          about our philosophy.
        </p>
        <button className="bg-white  text-blue-900 font-medium px-6 py-2 rounded-full shadow  hover:scale-105  transition-transform duration-300">
          Get in Touch
        </button>
      </div>

      <footer className="   text-center justify-center 0 text-sm text-white  py-10 bg-gray-800 ">
        2025 Purrfectly Minimal. ALL right reserved. | Contact:
        <a
          href="mailto:meow@minimal.com"
          className="underline hover:text-white"
        >
          {" "}
          meow@minimal.com
        </a>
      </footer>
    </div>
  );
}

export default Footer;
