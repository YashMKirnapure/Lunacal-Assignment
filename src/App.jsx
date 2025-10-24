import {
  FileQuestion,
  HelpCircle,
  HelpCircleIcon,
  LucideHelpCircle,
} from "lucide-react";
import React from "react";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen mx-auto bg-[#28292F] items-center justify-center ">
      {/* Widget-1 */}
      <div className="bg-[#4A4E54] rounded-xl w-108 h-54">
        <div className="flex">
          <HelpCircle className="text-white/75 my-2 mx-1 hover:cursor-pointer" />
          <div className="flex justify-around bg-[#171717] rounded-[15px] text-white/90 font-semibold p-1.5 gap-2 w-4/5 ml-2 hover:cursor-pointer">
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md">About Me</p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md">Experiences</p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md">Recommended</p>
          </div>
        </div>
        <input type="text" className="outline-none w-full h-3/4 text-white/90"/>
      </div>

      {/* Widget-2 */}
      <div className="mt-2 bg-[#4A4E54] rounded-xl w-108 h-54">Container</div>
    </div>
  );
};

export default App;

// bg-[#363C43] --> Medium
// bg-[#28292F] --> Dark
// bg-[#4A4E54] --> Light
// 171717  --> buttons
