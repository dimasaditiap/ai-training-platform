// components/SidebarItems.tsx
import { usePathname } from "next/navigation";
import { MenuItem } from "@/constants/ListMenu";

interface SidebarItemsProps {
  menu: MenuItem[];
}

const SidebarItems = ({ menu }: SidebarItemsProps) => {
  const pathname = usePathname();

  const isActive = (paths: string[]) =>
    paths.some((path) => pathname?.startsWith(path));

  const isAnyChildActive = (children: MenuItem[]) => {
    return children.some((child) => isActive(child.path));
  };

  const renderMenu = (menuItems: MenuItem[]) => {
    return menuItems.map((item, index) => (
      <li key={index} className="py-1">
        {item.children ? (
          <details open={isAnyChildActive(item.children)}>
            <summary>
              {item.icon}
              <span>{item.text}</span>
            </summary>
            <ul className="mt-1">{renderMenu(item.children)}</ul>
          </details>
        ) : (
          <a
            href={item.path[0]}
            className={isActive(item.path) ? "bg-[#1e2e4a] text-white" : ""}
          >
            <div className="flex items-center gap-2">
              {item.icon}
              <span>{item.text}</span>
            </div>
          </a>
        )}
      </li>
    ));
  };

  return <ul className="menu rounded-box w-56">{renderMenu(menu)}</ul>;
};

export default SidebarItems;
