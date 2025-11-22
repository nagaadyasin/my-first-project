import React, { useState } from "react";
const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleName = (e) => setName(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitted(true);
  };
  return (
    <div>
      {!isSubmitted ? (
        <div
          id="Contact"
          className="flex flex-col items-center justify-center min-h-screen bg-white px-20"
        >
          <h1 className="text-3xl font-semibold text-gray-800 ">Contact Us</h1>
          <form onSubmit={handleSubmit} className="w-full max-w-md   mb-8">
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                onChange={handleName}
                type="text"
                placeholder="your Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg items-center focus:outline-none focus:ring-indigo-500"
              />
            </div>
            <div className="">
              <label className="block text-gray-700 font-medium ">Email</label>
              <input
                onChange={handleEmail}
                type="text"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg  focus:outline-none focus:ring-indigo-500"
              />
              <div className="flex items-center justify-center p-4">
                <button className=" bg-indigo-600 flex items-center justify-center text-white p-2 font-semibold rounded-full hover:bg-indigo-700  hover:scale-105 transition-transform duration-300">
                  send message
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : (
        <p className="text-center text-lg text-blue-600 p-7.5">
          🎉we've received your massage,{name}
          <p>Mr/Mrs We'll reach you at </p>
          {email}soon
        </p>
      )}
    </div>
  );
};
export default Contact;
