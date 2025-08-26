import React from "react";

interface BreadcrumbItem {
  icon: React.ReactNode; // Menggunakan ReactNode untuk menampung komponen ikon
  title: string;
  link?: string;
  active?: boolean;
}

interface BreadCrumbsProps {
  items: BreadcrumbItem[];
}

const BreadCrumbs: React.FC<BreadCrumbsProps> = ({ items }) => {
  return (
    <div className="breadcrumbs text-sm">
      <ul className="flex gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {item.active ? (
              <span className="inline-flex items-center gap-2 text-gray-400">
                {item.icon}
                {item.title}
              </span>
            ) : (
              <a
                href={item.link || "#"}
                className="inline-flex items-center gap-2 text-[#6ABA77] hover:text-[#02542D]"
              >
                {item.icon}
                {item.title}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BreadCrumbs;
