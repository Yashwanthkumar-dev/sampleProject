import { BsArrowRight } from "react-icons/bs";
import image from "../assets/logo.avif";
import { Link, Links, NavLink } from "react-router-dom";
import { useState } from "react";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-30 bg-white">
      <div className="flex items-center justify-between lg:justify-evenly p-3 ">
        <div className="mr-5 sm:mr-3">
          <Link to="/">
            <img src={image} alt="company logo" className="mr-3" />
          </Link>
        </div>
        <div
          className="space-y-1 lg:hidden ml-9 sm:ml-3"
          onClick={() => {
            setOpen(!open);
          }}
        >
          <div className="border w-6 border-black/60"></div>
          <div className="border w-4 border-black/60 "></div>
          <div className="border border-black/40 w-3 "> </div>
        </div>

        <ul className=" hidden md:hidden  lg:flex font-varela uppercase lg:space-x-6 md:space-x-4 md:text-sm lg:text-[1rem] font-light">
          <Link to="/composting" className="">
            garden composting
          </Link>
          <Link to="/foodwastecomposting">food waste composting</Link>
          <Link to="/watersaving">water saving</Link>
          <Link to="/gardening">in the garden</Link>
          <Link to="/home">in the home</Link>
          <Link to="/gifts">gifts</Link>
          <Link to="/blogs">blogs</Link>
        </ul>
      </div>
      <div className="bg-[rgb(31,78,55)] flex md:justify-items-center-safe md:-space-x-56 p-2">
        <div className="hidden   md:block font-poppins text-white capitalize ml-25">
          trading online since 2001
        </div>
        <div className="font-poppins text-white uppercase mx-auto">
          New arrivals
        </div>
      </div>
      {/* moblie responsive navigation website */}
      {open && (
        <ul className={`"xl:hidden lg:hidden flex flex-col bg-[rgb(31,78,55)] capitalize  text-white font-poppins font-light space-y-3 pl-4 duration-300 transition-all ease-out transform py-5 $"{open?"translate-y-0 opacity-100":" "-translate-y-5 opacity-0"} " md:space-y-6`}>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/composting"
              className="  capitalize  "
              onClick={() => {
                setOpen(false);
              }}
            >
              garden composting
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/foodwastecomposting"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              food waste composting
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/watersaving"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              water saving
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/gardening"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              in the garden
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/home"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              in the home
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/gifts"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              gifts
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
          <div className="flex  items-center gap-x-5 md:text-xl md:ml-12">
            <Link
              to="/blogs"
              className="capitalize"
              onClick={() => {
                setOpen(false);
              }}
            >
              blogs
            </Link>
            <BsArrowRight className="hover:w-7 duration-150 hover:cursor-pointer" />
          </div>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
