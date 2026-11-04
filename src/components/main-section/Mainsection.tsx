import { AboutUs } from "./submain/about";
import { Rooms } from "./submain/rooms";
import { Services } from "./submain/services";

export const Mainsection = () => {
  return (
    <div className="px-4 flex flex-col gap-20">
      <AboutUs />
      <Rooms />
      <Services />
    </div>
  );
};
