import React from "react";
import BreadCrumbs from "@/components/elements/BreadCrumbs";

interface HeaderProps {
  title: string;
  breadCrumbs: {
    icon: React.ReactNode;
    title: string;
    link?: string;
    active?: boolean;
  }[];
}

const Header: React.FC<HeaderProps> = ({ title, breadCrumbs }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mb-5">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <BreadCrumbs items={breadCrumbs} />
    </div>
  );
};

export default Header;
