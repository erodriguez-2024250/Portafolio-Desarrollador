import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCursorContext } from "../context/CursorContext";
import useDimension from "../hooks/useDimension";

const Navigation = () => {
  // Get the current location from the router
  const location = useLocation();

  // Custom hook to get the dimensions of the window
  const dimension = useDimension();

  // Custom cursor context for mouse events
  const { mouseOverEvent, mouseOutEvent } = useCursorContext();

  // Determine text color based on the current route
  const textColorClass =
    location.pathname === "/work" || location.pathname === "/contact"
      ? "text-[#f7f9fa]"
      : "";

  // Render navigation links conditionally based on the current route
  return (
    <div className={`${textColorClass} z-40 relative`}>
      {location.pathname !== "/" ? (
        <div className="z-50 w-full md:w-24 h-20 md:h-screen flex flex-row md:flex-col justify-start items-center pb-10 pt-10 md:pt-16 absolute md:fixed text-[11px] sm500:text-xs font-medium">
          {/* Home or Work link based on the current route */}
          <div className="md:w-16 md:mb-8 ml-8 md:ml-0 mr-8 md:mr-16 md:pt-16 md:-rotate-90">
            <Link
              to="/"
              onMouseOver={mouseOverEvent}
              onMouseOut={mouseOutEvent}
              className="uppercase py-2 hover:opacity-50 duration-300 ease-in-out"
            >
              H o m e
            </Link>
          </div>

          {/* Vertical divider */}
          <div
            className={`${
              location.pathname === "/work" || location.pathname === "/contact"
                ? "bg-[#f7f9fa]"
                : "bg-[#2c3e50]"
            } w-0 sm350:w-12 sm500:w-24 md:w-[1px] h-[1px] md:h-24 -mt-1 md:mt-2 md:mb-20 opacity-75`}
          ></div>
        </div>
      ) : (
        <div className="z-50 w-full md:w-24 h-20 md:h-screen flex flex-row md:flex-col justify-start items-center pb-10 pt-10 md:pt-16 fixed text-[11px] sm500:text-xs font-medium">
          {/* External links */}
          <div className="ml-6 md:ml-0 mr-4 md:mr-16 md:pt-16 md:-rotate-90">
            <Link
              to="mailto:andrerodriguez8a@gmail.com"
              onMouseOver={mouseOverEvent}
              onMouseOut={mouseOutEvent}
              className="py-2 hover:opacity-50 duration-300 ease-in-out"
            >
              {dimension.width < 500 ? "G M" : "Gmail"}
            </Link>
          </div>
          <div className="mr-4 md:mr-16 md:pt-16 md:-rotate-90">
            <Link
              to="https://github.com/erodriguez-2024250"
              target="_blank"
              onMouseOver={mouseOverEvent}
              onMouseOut={mouseOutEvent}
              className="py-2 hover:opacity-50 duration-300 ease-in-out"
            >
              {dimension.width < 500 ? "G H" : "GitHub"}
            </Link>
          </div>
          <div className="md:mb-8 mr-8 md:mr-16 md:pt-16 md:-rotate-90">
            <Link
              to="https://www.linkedin.com/in/eduardo-rodriguez-7812a7425/"
              target="_blank"
              onMouseOver={mouseOverEvent}
              onMouseOut={mouseOutEvent}
              className="py-2 hover:opacity-50 duration-300 ease-in-out"
            >
              {dimension.width < 500 ? "L I" : "LinkedIn"}
            </Link>
          </div>

          {/* Vertical divider */}
          <div className="w-0 sm500:w-12 sm:w-24 md:w-[1px] h-[1px] md:h-24 opacity-75 bg-[#2c3e50] -mt-1 md:mt-2 md:mb-20"></div>
        </div>
      )}
    </div>
  );
};

export default Navigation;
