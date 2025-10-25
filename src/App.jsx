import {
  AppWindow,
  AppWindowMac,
  CalendarDays,
  FileQuestion,
  HelpCircle,
  HelpCircleIcon,
  LucideAppWindow,
  LucideHelpCircle,
  Map,
  Menu,
  MenuIcon,
  MenuSquare,
  MenuSquareIcon,
  Scroll,
  ScrollIcon,
  ScrollText,
  SquareMenu,
  Tally1,
} from "lucide-react";
import React from "react";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen mx-auto bg-[#28292F] items-center justify-center gap-y-4">
      {/* Widget-1 */}
      <div className="bg-[#4A4E54] rounded-xl w-108 h-66">
        <div className="flex">
          <HelpCircle className="text-white/75 my-2 mx-1 hover:cursor-pointer" />
          <div className="flex justify-around bg-[#171717] rounded-[15px] text-white/90 font-semibold p-1.5 gap-2 w-4/5 ml-2 hover:cursor-pointer">
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              About Me
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              Experiences
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              Recommended
            </p>
          </div>
        </div>

        <div className="flex items-center">
          <SquareMenu className="h-16 w-22" color="gray"/>
          <div className="mt-4 tracking-wide">
            <p className="text-white/50 mx-2">
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now.
            </p>
            <p className="text-white/50 mx-2 mt-2 line-clamp-4">
              I was born and raised in Albany, NY& have been living in Santa
              Carla for the past 10 years my wife Tiffany and my 4 year old twin
              daughters- Emma and Ella. Both of them are just starting school,
              so my calender is usually blocked between 9-10 AM. This is a...
            </p>
          </div>
          <Tally1 className="h-52 w-32" color="gray"/>
        </div>
        <div className="ml-7 w-10/12 border-t-gray-500/85 border-t-4"/>
      </div>

      {/* Widget-2 */}
      <div className="bg-[#4A4E54] rounded-xl w-108 h-66">
        <div className="flex">
          <HelpCircle className="text-white/75 my-2 mx-1 hover:cursor-pointer" />
          <div className="flex justify-around bg-[#171717] rounded-[15px] text-white/90 font-semibold p-1.5 gap-2 w-4/5 ml-2 hover:cursor-pointer">
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              About Me
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              Experiences
            </p>
            <p className="hover:bg-[#363C43] hover:scale-110 duration-150 rounded-md px-1.5">
              Recommended
            </p>
          </div>
        </div>

        <div className="flex items-center">
          <SquareMenu className="h-16 w-22" color="gray"/>
          <div className="mt-4 tracking-wide">
            <p className="text-white/50 mx-2">
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now.
            </p>
            <p className="text-white/50 mx-2 mt-2 line-clamp-4">
              I was born and raised in Albany, NY& have been living in Santa
              Carla for the past 10 years my wife Tiffany and my 4 year old twin
              daughters- Emma and Ella. Both of them are just starting school,
              so my calender is usually blocked between 9-10 AM. This is a...
            </p>
          </div>
          <Tally1 className="h-52 w-32" color="gray"/>
        </div>
        <div className="ml-7 w-10/12 border-t-gray-500/85 border-t-4"/>
      </div>
    </div>
  );
};

export default App;

// bg-[#363C43] --> Medium
// bg-[#28292F] --> Dark
// bg-[#4A4E54] --> Light
// 171717  --> buttons
