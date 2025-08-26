/* eslint-disable @next/next/no-img-element */
import Drawer from "./Drawer";
import NotificationIcon from "@/components/icons/NotificationIcon";
import BarsIcon from "@/components/icons/BarsIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import Image from "next/image";

const Navbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <div className="flex flex-row justify-between border-gray-200 border-b-2 py-4 px-5 h-[80px]">
      {/* Hamburger & Search */}
      <div className="flex flex-row gap-4 items-center">
        <div onClick={toggleSidebar} className="cursor-pointer hidden lg:block">
          <BarsIcon />
        </div>
        <div className="block lg:hidden">
          <Drawer />
        </div>
        <div className="hidden lg:block">
          <label className="input input-bordered flex rounded-full lg:w-80 items-center gap-2">
            <input type="text" className="grow" placeholder="Search Anything" />
            <SearchIcon />
          </label>
        </div>
        <div className="block lg:hidden">
          <Image src="/sadajiwa.png" alt="Logo" width={35} height={35} />
        </div>
      </div>
      {/* Notif & Avatar */}
      <div className="flex flex-row gap-4 items-center">
        <div>
          <NotificationIcon />
        </div>
        {/* Avatar */}
        <div className="avatar">
          <div className="mask mask-squircle w-12">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="avatar"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
