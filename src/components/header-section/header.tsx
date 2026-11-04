import { Dropdown, Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import pgimghero from "../../assets/pgimghero.png";
import hostel1 from "../../assets/hostel-hero-1.jpg";
import hostel2 from "../../assets/hostel-hero-2.jpg";
import hostel3 from "../../assets/hostel-hero-3.jpg";

interface HeaderProps {
  setIsEnquiryOpen: (isOpen: boolean) => void;
}

export const Header = ({ setIsEnquiryOpen }: HeaderProps) => {
  const heroRef = useRef<HTMLDivElement>(null);

  // Track hero section scroll progress
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // First card animation
  const card1Y = useTransform(scrollYProgress, [0, 0.34], [0, 120]);
  const card1Opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const card1Scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.85]);

  // Second card animation
  const card2Y = useTransform(scrollYProgress, [0, 0.34], [0, 120]);
  const card2Opacity = useTransform(scrollYProgress, [0, 0.34], [1, 0]);
  const card2Scale = useTransform(scrollYProgress, [0, 0.34], [1, 0.85]);

  // Third card animation
  const card3Y = useTransform(scrollYProgress, [0, 0.34], [0, 120]);
  const card3Opacity = useTransform(scrollYProgress, [0, 0.38], [1, 0]);
  const card3Scale = useTransform(scrollYProgress, [0, 0.38], [1, 0.85]);

  const images = [
    {
      src: hostel1,
      alt: "PG bedroom",
      y: card1Y,
      opacity: card1Opacity,
      scale: card1Scale,
    },
    {
      src: hostel2,
      alt: "PG accommodation",
      y: card2Y,
      opacity: card2Opacity,
      scale: card2Scale,
    },
    {
      src: hostel3,
      alt: "Hostel room",
      y: card3Y,
      opacity: card3Opacity,
      scale: card3Scale,
    },
  ];

  const items = [
    { key: "1", label: <a href="#">Home</a> },
    { key: "2", label: <a href="#">Properties</a> },
    { key: "3", label: <a href="#">Services</a> },
  ];

  return (
    <div ref={heroRef} className="relative w-full min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {" "}
        <img
          className="w-full h-full object-cover"
          src={pgimghero}
          alt="Giriraj PG Stay"
        />
      </div>

      {/* Navigation */}
      <nav className="w-[80%] max-w-[1000px] top-3 left-1/2 -translate-x-1/2 absolute bg-white text-black flex items-center justify-between gap-2 lg:px-10 lg:py-0 px-5 py-2 rounded-[10px] z-30 shadow-md">
        <h1 className="lg:text-3xl pt-3 text-[20px] font-bold leading-none m-0 flex items-center">
          Giriraj<span className="text-orange-400">.</span>
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex text-[15px] lg:text-[20px] items-center gap-5">
          <a href="#" className="hover:text-orange-400 transition-colors">
            Home
          </a>

          <a href="#" className="hover:text-orange-400 transition-colors">
            About
          </a>

          <a href="#" className="hover:text-orange-400 transition-colors">
            Food
          </a>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Dropdown
            menu={{ items }}
            trigger={["click"]}
            placement="bottomRight"
          >
            <Button
              type="text"
              icon={<MenuOutlined className="!text-black" />}
              className="!text-xl"
            />
          </Dropdown>
        </div>

        {/* Book Now */}
        <button
          onClick={() => setIsEnquiryOpen(true)}
          className="hidden sm:block text-sm lg:text-base px-3 py-2 sm:px-5 sm:py-3 bg-orange-500 rounded-full font-semibold hover:bg-orange-600 transition-colors"
        >
          Book Now
        </button>
      </nav>

      {/* Hero Content */}
      <div
        data-aos="zoom-in-down"
        className="flex flex-col items-center absolute top-[40vh] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#333333] text-center w-[90%] max-w-[1200px] z-10"
      >
        <p className="text-[15px] sm:text-[20px] lg:text-[25px] font-semibold gap-2 flex flex-wrap items-center justify-center mb-5">
          <strong>GIRIRAJ PG STAY</strong>

          <cite className="bg-green-500 text-white p-2 rounded-[20px] not-italic">
            Comfortable Living
          </cite>
        </p>

        <h1 className="lg:text-[40px] mb-1">Find Your Space. Feel at Home.</h1>

        <h2 className="lg:text-[25px] mb-2">
          Your Perfect PG Stay Starts Here.
        </h2>

        <p className="lg:text-[18px]">
          Looking for a comfortable, safe and affordable PG accommodation?
          <br className="hidden sm:block" />
          Discover a place designed for better living, convenience and peace of
          mind.
        </p>

        {/* Explore Button */}
        <button className="group mt-5 relative bg-white rounded-full border border-red-200 h-[45px] flex items-center justify-center gap-2 px-5 overflow-hidden hover:border-orange-400 transition-colors">
          {/* Animated Text */}
          <span className="relative flex flex-col h-[22px] leading-[22px] overflow-hidden text-center">
            <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-[22px]">
              Explore Room
            </span>

            <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-[22px]">
              Explore Room
            </span>
          </span>

          {/* Arrow */}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      {/* Scroll Animated Image Cards */}
      <div className="absolute bottom-1 left-0 w-full flex justify-center items-center gap-5 sm:gap-8 lg:gap-10 px-4 z-20 pointer-events-none">
        {images.map((image) => (
          <motion.div
            key={image.src}
            style={{
              y: image.y,
              opacity: image.opacity,
              scale: image.scale,
            }}
            className="will-change-transform"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="rounded-[20px] shadow-[0px_5px_20px_rgba(0,0,0,0.4)] h-[130px] w-[110px] sm:h-[180px] sm:w-[170px] lg:h-[200px] lg:w-[235px] object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
