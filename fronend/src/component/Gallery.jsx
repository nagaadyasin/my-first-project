import React, { useState, useEffect } from "react";
const Gallery = () => {
  const [cats, setCats] = useState([]);
  const fetchCats = async () => {
    try {
      const response = await fetch("http://localhost:9000/cat");
      const cats = await response.json();
      setCats(cats);
    } catch (error) {
      console.error("error your internet connection", error);
    }
  };
  useEffect(() => {
    fetchCats();
  }, []);
  return (
    <div id="Gallery" className="grid grid-cols-3 gap-3 ">
      {cats.map((image, index) => (
        <img
          key={index}
          src={image.url}
          className="h-[200px] w-[400px] rounded-3xl "
        />
      ))}
    </div>
  );
};
export default Gallery;
