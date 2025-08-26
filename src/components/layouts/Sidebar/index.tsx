import Image from "next/image";
import { MenuItem } from "@/constants/ListMenu";
import SidebarItems from "./SidebarItems";

interface SidebarProps {
  isOpen: boolean;
  menu: MenuItem[];
}

const Sidebar = ({ isOpen, menu }: SidebarProps) => {
  return (
    <div
      className={`h-screen bg-white border-gray-200 border-r-2 p-4 hidden ${
        isOpen ? "lg:block" : "lg:hidden"
      }`}
    >
      <div className="flex flex-col items-center mb-4 justify-center gap-4 mt-4">
        <Image src="/images/bssn.png" alt="Logo" width={100} height={100} />
        <h1 className="text-xl font-semibold">AI Training Platform</h1>
      </div>
      <SidebarItems menu={menu} />
    </div>
  );
};

export default Sidebar;
