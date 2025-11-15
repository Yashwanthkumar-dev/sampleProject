import Navbar from "../Component/Navbar";
import gardenImage from "../assets/garden-image.jpg";
import foodReuse from "../assets/food-reuse-image.jpg";
import gardenGift from "../assets/gardern-gift.jpg";
import waterImage from "../assets/water-image.jpg";
import compostBins from "../assets/compost-bins.jpg";
import fertilizer from "../assets/fertilizer.jpg";
import pots from "../assets/pots.jpeg";
import bokashiCompost from "../assets/bokashi-composting.webp";
import { Link } from "react-router-dom";
import imageBlog1 from "../assets/imageoftheblog-1.webp";
import imageBlog2 from "../assets/imageoftheblog-2.webp";
const Homepage = () => {
  return (
    <>
      <div
        style={{
          backgroundImage: "url('/homepage-main-image.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="py-8 h-153 object-fill"
      >
        <div className="text-center w-fit ml-10 mt-3 space-y-6">
          <p className="text-white font-poppins capitalize text-xl tracking-widest">
            Don't wait for the black friday
          </p>
          <h1 className="text-white font-varela capitalize text-4xl tracking-widest font-bold">
            its our end of season sale!
          </h1>
          <p className="text-white font-poppins capitalize text-lg tracking-widest">
            dive in and final some amazing deals!
          </p>
        </div>
      </div>
      <div className="bg-[rgb(241,239,231)] p-3 md:p-4 lg:p-6 ">
        <div className="text-center font-varela text-2xl p-6 capitalize font-bold text-[rgb(20,50,37)] lg:text-3xl">
          shop by category
        </div>

        <div className="grid grid-cols-2 text-center  gap-x-7 gap-y-4 md:flex ">
          <div className="leading-7">
            <img
              src={gardenImage}
              alt="gardening-image"
              className="w-40 md:w-60 md:h-80 lg:w-90 lg:h-100 md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200"
            />

            <p className=" ml-4 font-bold  capitalize font-poppins mt-2">
              new in
            </p>
            <div>
              <p className="w-fit mx-auto  cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full  lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
                shop now
              </p>
            </div>
          </div>

          <div className="leading-7 text-center">
            <img
              src={foodReuse}
              alt="gardening-image"
              className="w-40  h-30 md:w-50 md:h-60 lg:w-90 lg:h-80  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200"
            />
            <p className="font-poppins font-bold capitalize mt-2">
              Food Waste Solutions{" "}
            </p>
            <div>
              <p className="w-fit mx-auto cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
                shop now
              </p>
            </div>
          </div>

          <div className="leading-7 text-center">
            <img
              src={gardenGift}
              alt="gardening-image"
              className="w-40 h-30 md:w-50 md:h-60 lg:w-90 lg:h-80  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200"
            />
            <p className="font-poppins font-bold capitalize mt-2">
              Gifts for Gardeners{" "}
            </p>
            <div>
              <p className=" cursor-pointer w-fit pt-2 mx-auto border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
                shop now
              </p>
            </div>
          </div>

          <div className="leading-7 text-center">
            <img
              src={waterImage}
              alt="gardening-image"
              className="w-40 h-35 md:w-60 md:h-80 lg:w-90 lg:h-100  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200 "
            />
            <p className="font-poppins font-bold capitalize mt-2">
              All Water Butts & Tanks{" "}
            </p>
            <div>
              <p className=" mx-auto w-fit cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full  lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
                shop now
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 text-center  gap-x-7 gap-y-4 md:flex p-3 md:p-4 lg:p-6 ">
        <div className="leading-7 text-center">
          <img
            src={compostBins}
            alt="gardening-image"
            className="w-40 h-35 md:w-60 md:h-80 lg:w-90 lg:h-100  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200 "
          />
          <p className="font-poppins font-bold capitalize mt-2">
            bestselling compost bins{" "}
          </p>
          <div>
            <p className="w-fit mx-auto cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
              shop now
            </p>
          </div>
        </div>

        <div className="leading-7 text-center">
          <img
            src={fertilizer}
            alt="gardening-image"
            className="w-40 h-35 md:w-60 md:h-80 lg:w-90 lg:h-100  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200 "
          />
          <p className="font-poppins font-bold capitalize mt-2">Wormeries </p>
          <div>
            <p className="mx-auto w-fit cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full  lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
              shop now
            </p>
          </div>
        </div>

        <div className="leading-7 text-center">
          <img
            src={pots}
            alt="gardening-image"
            className="w-40 h-35 md:w-60 md:h-80 lg:w-90 lg:h-100  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200 "
          />
          <p className="font-poppins font-bold capitalize mt-2">
            Pots & Planters
          </p>
          <div>
            <p className="w-fit mx-auto cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full  lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
              shop now
            </p>
          </div>
        </div>

        <div className="leading-7 text-center">
          <img
            src={bokashiCompost}
            alt="gardening-image"
            className="w-40 h-35 md:w-60 md:h-80 lg:w-90 lg:h-100  md:hover:rounded-tr-[70px] md:hover:rounded-bl-[70px] duration-200 "
          />
          <p className="font-poppins font-bold capitalize mt-2">
            Bokashi Composting Bins{" "}
          </p>
          <div>
            <p className="mx-auto w-fit cursor-pointer pt-2 border-b-[rgb(61,114,86)] border-b text-[rgb(61,114,86)] pb-2 font-varela md:hover:w-full lg:hover:bg-[rgb(20,50,37)] lg:hover:text-white lg:hover:rounded  duration-200 uppercase">
              shop now
            </p>
          </div>
        </div>
      </div>

      <div className="md:flex md:flex-col p-3 mx-6 mt-6 mb-10 xl:flex xl:ml-15">
        <div className=" space-y-3 lg:space-y-5 xl:flex">
          <div>
          <div>
            <p className="text-gray-500  text-md capitalize font-varela tracking-wide lg:text-xl xl:text-[16px] xl:ml-5 xl:mb-4 xl:mt-12">
              from the blog
            </p>
          </div>
          <div className="font-extrabold text-[1.1rem] text-[rgb(20,50,37)] w-fit font-poppins leading-8  tracking-wider lg:text-3xl xl:w-100 xl:text-2xl xl:font-bold xl:ml-4">
            Helping you lead an EvenGreener <br className="hidden xl:inline-block" />
            liftstyle
          </div>
          <div className="w-fit px-6  py-3 bg-[rgba(24,58,43,0.87)] rounded-tr-[25px] rounded-bl-[25px] hover:rounded-tl-[25px] hover:rounded-br-[25px] hover:rounded-none duration-500 cursor-pointer lg:mt-6 xl:ml-4">
            <Link to="/blogs" className="text-white font-poppins sm:text-md ">
              View blogs
            </Link>
          </div>
          </div>
          <div className="md:grid md:grid-cols-2 md:space-x-5 lg:grid lg:grid-cols-2 xl:ml-6">
            <div className="mt-6 space-y-2 md:mt-0 xl:-ml-3">
              <img
                src={imageBlog1}
                alt="fertilizer image"
                className="md:h-73 lg:w-120 lg:h-85 xl:w-95 xl:h-70 "
              />
              <p className="sm:font-poppins font-bold sm:text-[13px] sm:mt-3 text-justify md:text-lg xl:text-xl/relaxed xl:w-95">
                Turn autumn leaves into nutritious leaf mould
              </p>
              <p className="sm:font-poppins sm:text-[14px] md:text-[15px] md:text-justify lg:text-xl/relaxed xl:w-89">
                why let fallen leaves go to waste when you could easily turn
                them into fod for your garden ?
              </p>
            </div>
            <div className="mt-5 sm:space-y-2 sm:font-poppins md:mt-0 xl:ml-11">
              <img src={imageBlog2} alt="green hallowen image" className="lg:h-90 lg:w-119 xl:w-95 xl:h-75"/>
              <p className="font-bold sm:mt-5 md:text-lg lg:text-[19px] xl:text-xl/relaxed xl:w-89">3 easy steps to a green hallowen</p>
              <p className="sm:text-[14px] md:text-[15px] text-justify lg:text-[16px] xl:w-89 xl:text-xl/relaxed">
                Every years holloween brings horror stories about the millions
                of the pumpinks that ends up in landfill or incrineration. But
                it's easy to become a halloween hero!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
