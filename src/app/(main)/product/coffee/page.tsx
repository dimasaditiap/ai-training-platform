"use client";

import Header from "@/components/elements/Header";
import NavTabs from "@/components/elements/NavTabs";
import TabsProduct from "./_components/TabsProduct";
import ProductIcon from "@/components/icons/ProductIcon";
import TabsQRCode from "./_components/TabsQRCode";

const breadCrumbItems = [
  { icon: <ProductIcon />, title: "Coffee", active: true },
];

const tabs = [
  {
    label: "Product",
    content: <TabsProduct />,
  },
  { label: "QR Code", content: <TabsQRCode /> },
];

export default function Coffee() {
  return (
    <div>
      <Header title="Coffee" breadCrumbs={breadCrumbItems} />
      <NavTabs tabs={tabs} />
    </div>
  );
}
