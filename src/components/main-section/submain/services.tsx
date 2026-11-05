import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

export const Services = () => {
  const Servicesdata = [
    {
      heading: "Freshly Prepared Meals",
      para: "Enjoy fresh and delicious daily meals prepared with care for a satisfying dining experience at our PG accommodation.",
    },
    {
      heading: "Clean & Hygienic Food",
      para: "We prioritize cleanliness and food hygiene to provide students and working professionals with a healthy dining environment.",
    },
    {
      heading: "Homely Taste & Comfort",
      para: "Enjoy comforting meals that bring the taste of home and make your PG stay more enjoyable, even when you are away from family.",
    },
  ];

  const images = [
    {
      src: "/images/hostel-hero-1-720.webp",
      srcSet:
        "/images/hostel-hero-1-720.webp 720w, /images/hostel-hero-1-960.webp 960w, /images/hostel-hero-1-1600.webp 1600w",
    },
    {
      src: "/images/hostel-hero-2-720.webp",
      srcSet:
        "/images/hostel-hero-2-720.webp 720w, /images/hostel-hero-2-960.webp 960w, /images/hostel-hero-2-1600.webp 1600w",
    },
    {
      src: "/images/hostel-hero-3-720.webp",
      srcSet:
        "/images/hostel-hero-3-720.webp 720w, /images/hostel-hero-3-960.webp 960w, /images/hostel-hero-3-1600.webp 1600w",
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(containerRef, {
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    const interval = window.setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, [isInView, images.length]);

  return (
    <section
      aria-labelledby="food-services-heading"
      className="flex w-full justify-between gap-5 flex-col"
    >
      {/* Left: Food information */}
      <div className="flex w-full lg:w-[50%] flex-col gap-5">
        <p className="border border-black/30 text-[#667085] p-2 rounded-full w-fit">
          Daily Meals
        </p>

        <h2 id="food-services-heading" className="text-[25px] !font-bold">
          A Taste of Home
        </h2>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-5">
        {/* Three service cards */}
        <div className="flex w-full max-w-[40rem] flex-col gap-2">
          {Servicesdata.map((items, index) => (
            <article
              key={index}
              className="bg-white border border-black/40 w-full max-w-[40rem] p-2 rounded-[10px]"
            >
              <h3 className="text-[18px]">{items.heading}</h3>
              <p className="text-[15px] text-black/60">{items.para}</p>
            </article>
          ))}
        </div>

        {/* Right: Automatic image slider */}
        <div
          ref={containerRef}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] lg:aspect-auto lg:w-[50rem]"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={currentImage}
              src={images[currentImage].src}
              srcSet={images[currentImage].srcSet}
              sizes="(min-width: 1024px) 50rem, calc(100vw - 2rem)"
              width={1600}
              height={1067}
              alt={`PG accommodation interior - image ${currentImage + 1}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.5, ease: "easeInOut" },
                scale: { duration: 0.5, ease: "easeInOut" },
              }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
