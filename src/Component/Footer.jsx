import { Link } from "react-router-dom";
import logo from "../assets/webiste-logo-b.webp";
const Footer = () => {
  return (
    <>
      <div className="bg-[rgb(41,103,70)] pb-4 ">
        <div className="p-1 ">
          <a href="/">
            <img src={logo} alt="website logo" className="w-40  md:mx-auto lg:mx-auto lg:w-50 xl:w-60" />
          </a>
        </div>
        <div className="text-white font-poppins pb-3  grid grid-cols-2 pl-4 mt-3  md:ml-56 md:gap-x-10 md:w-100 lg:text-xl lg:ml-85 lg:gap-x-12 lg:w-110 xl:ml-129 xl:gap-x-15 xl:w-146   xl:text-2xl">
          <div className="list-none space-y-1.5 ">
            <ul className="uppercase">Policies</ul>
            <li className="text-white/60">T&Cs</li>
            <li className="text-white/60">Cookie Policy</li>
            <li className="text-white/60">Privacy policy</li>
          </div>
          <div className="list-none space-y-1.5">
            <ul>Support </ul>
            <li className="text-white/60">Contact us</li>
            <li className="text-white/60">Help center</li>
            <li className="text-white/60">Delivery & Returns</li>
            <li className="text-white/60">Blogs & Guides</li>
          </div>
        </div>
        <div>
          <div className="ml-4 capitalize leading-9 md:text-center md:mt-5 lg:mt-7 lg:text-[20px] xl:text-[26px]">
            <h1 className="text-white font-poppins">Get in Touch</h1>
            <h1 className="text-white/50 font-poppins text-sm/relaxed lg:text-[15px] xl:text-[21px] mt-2">
              EvenGreener@gmail.com
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
