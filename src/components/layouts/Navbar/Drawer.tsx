import SidebarItems from ".././Sidebar/SidebarItems";
import { menuSidebar } from "@/constants/ListMenu";
import Image from "next/image";
import BarsIcon from "@/components/icons/BarsIcon";

const Drawer = () => {
  return (
    <div className="drawer z-50">
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Konten halaman lainnya */}
        <label htmlFor="my-drawer" className="cursor-pointer">
          <BarsIcon />
        </label>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 text-base-content min-h-full p-4">
          <div className="flex flex-col items-center mb-4 justify-center gap-4 mt-4">
            <Image src="/sadajiwa.png" alt="Logo" width={50} height={50} />
            <h1 className="text-xl font-semibold">SADAJIWA</h1>
          </div>
          <SidebarItems menu={menuSidebar} />
        </ul>
      </div>
    </div>
  );
};

export default Drawer;
