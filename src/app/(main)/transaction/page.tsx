"use client";

import Header from "@/components/elements/Header";
import NavTabs from "@/components/elements/NavTabs";
import FileIcon from "@/components/icons/FileIcon";
import HomeIcon from "@/components/icons/HomeIcon";
import TabsProduct from "./_components/TabsProduct";

const breadCrumbItems = [
  { icon: <HomeIcon />, title: "Home", link: "/", active: false },
  { icon: <FileIcon />, title: "Documents", link: "/documents", active: false },
  { icon: <FileIcon />, title: "Add Document", active: true },
];

const tabs = [
  {
    label: "Product",
    content: <TabsProduct />,
  },
  { label: "Monitoring", content: <div>Tab content 2</div> },
];

export default function Transaction() {
  return (
    <div>
      <Header title="Testing" breadCrumbs={breadCrumbItems} />
      <NavTabs tabs={tabs} />
    </div>
  );
}
