import { UserOutlined, PhoneOutlined } from "@ant-design/icons";
import hostelimg from "../../../assets/hostel-hero-1.jpg";

export const Rooms = () => {
  //available room cards
  const Roomdata = [
    {
      label: "single seater rooms",
      logo: <UserOutlined />,
      img: hostelimg,
      Price: "₹",
      value: 1,
    },
    {
      label: "Two sharing rooms",
      logo: <UserOutlined />,
      img: hostelimg,
      Price: "₹",
      value: 2,
    },
    {
      label: "Three sharing rooms",
      logo: <UserOutlined />,
      img: hostelimg,
      Price: "₹",
      value: 3,
    },
    {
      label: "Four sharing rooms",
      logo: <UserOutlined />,
      img: hostelimg,
      Price: "₹",
      value: 4,
    },
  ];

  return (
    <div className="w-full flex flex-col gap-10">
      <div>
        <h4 className="rounded-[20px] text-[15px] text-[#667085] border border-[#667085] w-fit p-2 px-4 font-bold mb-4">
          Rooms
        </h4>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-[25px] !font-bold">
              Properies Available Right Now
            </h2>
            <p className="text-black/70">
              Every property we list is handpicked and verified. Browse what is
              available today.
            </p>
          </div>
          <button className="bg-black/80 p-2 px-4 rounded-[20px] !text-white">
            See all
          </button>
        </div>
        <div className="mt-10 flex justify-center gap-10">
          {Roomdata.map((items, index) => (
            <div
              key={index}
              className="shadow-[0px_5px_20px_rgba(0,0,0,0.4)] group transition-transform duration-300 ease-in-out hover:scale-[1.03] border border-black/20 p-2 rounded-[20px] relative w-[300px]  shrink-0"
            >
              <img className="rounded-[10px]" src={items.img} alt="image" />
              <p className="transition-all duration-300 ease-in-out  group-hover:bg-red-500 group-hover:text-white border border-black/40 w-fit p-1 px-2 text-[10px] bg-white text-black/60 rounded-full absolute top-1 left-1">
                FREEDOM TO LIVE
              </p>
              <button className="border border-black/40 p-2 rounded-full absolute top-1 right-1 !text-white bg-black/80 transition-all duration-300 ease-in-out  group-hover:bg-red-500">
                <PhoneOutlined />
              </button>
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <strong>{items.label}</strong>
                  <div className="flex gap-1">
                    {Array.from({ length: items.value }).map((_, i) => (
                      <span key={i}>{items.logo}</span>
                    ))}
                  </div>
                </div>
                <div className="flex">
                  <h3 className="text-[20px]">{items.Price}</h3>
                  <p className="text-black/85 text-[20px]">10,000</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
