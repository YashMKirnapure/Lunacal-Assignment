import React, { useRef, useState } from "react";
import {
  HelpCircle,
  SquareMenu,
  Tally1,
  Plus,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Rectangle from "./assets/Rectangle.png"; // your existing image

const App = () => {
  // State for dynamic images
  const [images, setImages] = useState([Rectangle, Rectangle, Rectangle]);

  // Reference for hidden input
  const fileInputRef = useRef(null);

  // Handle button click -> open file picker
  const handleAddImageClick = () => {
    fileInputRef.current.click();
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setImages((prev) => [...prev, e.target.result]); // append new image
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col min-h-screen mx-auto bg-[#28292F] items-center justify-center gap-y-2">
      {/* Widget-1 */}
      <div className="relative bg-[#4A4E54] rounded-xl w-148 h-66 flex flex-col justify-between">
        <div className="flex">
          <HelpCircle className="text-white/75 my-2 mx-1 hover:cursor-pointer" />
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#171717] rounded-[23px] text-white/90 font-semibold p-3 gap-2 flex justify-around w-4/5 border border-[#1E1E1E]">
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5 hover:px-5 hover:cursor-pointer">
              About Me
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5 hover:px-5 hover:cursor-pointer">
              Experiences
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5 hover:px-5 hover:cursor-pointer">
              Recommended
            </p>
          </div>
        </div>

        <div className="flex items-center px-2">
          <SquareMenu className="h-16 w-22" color="gray" />
          <div className="mt-4 mb-10 tracking-wide">
            <p className="text-white/50 mx-2 font-semibold">
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now.
            </p>
            <p className="text-white/50 mx-2 mt-2 line-clamp-4 font-semibold">
              I was born and raised in Albany, NY & have been living in Santa
              Carla for the past 10 years with my wife Tiffany and my 4-year-old
              twin daughters — Emma and Ella. Both of them are just starting
              school, so my calendar is usually blocked between 9–10 AM. This is
              a...
            </p>
          </div>
          <Tally1 className="h-52 w-32" color="gray" />
        </div>
      </div>

      <div className="w-4/12 border-t-gray-500/85 border-t-3" />

      {/* Widget-2 */}
      <div className="mt-3 bg-[#4A4E54] rounded-xl w-148 h-66">
        <div className="flex">
          <HelpCircle className="text-white/75 my-2 mx-1 hover:cursor-pointer" />
          <div className="flex justify-around items-center text-white/90 font-semibold p-1.5 gap-2 w-full ml-2">
            <p className="bg-[rgb(23,23,23)] rounded-[15px] hover:bg-[#363C43] hover:scale-110 duration-150 px-6 py-2.5 cursor-pointer">
              Gallery
            </p>

            <div className="flex gap-2 items-center ml-24">
              <button
                onClick={handleAddImageClick}
                className="bg-gray-500 rounded-3xl text-white px-4.5 py-2 flex gap-x-1 cursor-pointer hover:scale-105 duration-150"
              >
                <Plus className="w-4" />
                ADD IMAGE
              </button>

              {/* Hidden file input */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex gap-x-2">
                <button className="rounded-[50%] bg-black text-gray-300 p-1 cursor-pointer">
                  <ArrowLeft />
                </button>
                <button className="rounded-[50%] bg-black text-gray-300 p-1 cursor-pointer">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <SquareMenu className="h-16 w-8" color="gray" />
          <div className="mt-4">
            <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
              {images.map((img, index) => (
                <img
                  key={index}
                  className="h-44 w-40 object-cover rounded-lg hover:scale-105 duration-175"
                  src={img}
                  alt={`uploaded-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t-3 border-t-gray-500/85 w-4/12" />
    </div>
  );
};

export default App;
