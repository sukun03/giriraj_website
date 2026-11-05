import { StarOutlined } from "@ant-design/icons";
import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

interface CounterProps {
  value: number;
  suffix?: string;
}

// Counter Component
const Counter = ({ value, suffix = "" }: CounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  // Start animation when the counter becomes visible
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(0);

  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, value, {
      duration: 1.5,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};
// Main Section

export const AboutUs = () => {
  // about cards
  const card = [
    {
      Lable: "95",
      suffix: "%",
      animate: true,
      heading: "Customer Satisfaction",
      para: "Our clients come back and bring others. That says more than we ever could.",
      img: (
        <StarOutlined
          aria-hidden="true"
          className="text-[30px] text-orange-400"
        />
      ),
    },
    {
      Lable: "24/7",
      heading: "Comfortable Living",
      para: "A comfortable environment designed to make you feel at home.",
    },
    {
      Lable: "5",
      suffix: "+",
      animate: true,
      heading: "Years of Experience",
      para: "With over 5 years in the business, we understand what makes a great living space.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full flex flex-col gap-10"
    >
      {/* about us */}

      <div className="z-10 flex flex-col items-center justify-center gap-6">
        <h2
          id="about-heading"
          className="rounded-[20px] justify-self-center text-[15px] text-[#667085] border border-[#667085] w-fit p-2 px-4 font-bold mb-4"
        >
          About Us
        </h2>

        <div className="text-center w-full sm:w-[60%] text-[clamp(1.5rem,2.5vw,2.1875rem)]">
          Finding a place to stay is personal. Near ISKCON Temple and Judges
          Bunglow Road, Giriraj PG Stay offers comfortable, affordable PG
          accommodation in Ahmedabad, with access to Satellite, Bodakdev,
          Rajpath Club, and SG Highway. No unnecessary complications, just a
          place you can call home.
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          {card.map((item, index) => (
            <div
              key={index}
              className="border border-black/20 p-4 rounded-[20px] lg:w-[20rem] lg:h-[12rem] flex flex-col items-center justify-around gap-2"
            >
              <div className="flex w-full justify-between">
                <h3 className="text-[25px] font-bold">
                  {item.animate ? (
                    <Counter value={Number(item.Lable)} suffix={item.suffix} />
                  ) : (
                    item.Lable
                  )}
                </h3>

                {item.img}
              </div>

              <div className="flex flex-col">
                <h4 className="text-[18px] font-semibold">{item.heading}</h4>

                <p className="text-[16px] text-[#667085]">{item.para}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
