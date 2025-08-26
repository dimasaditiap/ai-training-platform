"use client";

import Header from "@/components/elements/Header";
import NavTabs from "@/components/elements/NavTabs";
import TabsProduct from "./_components/TabsProduct";
import TabsMonitoring from "./_components/TabsMonitoring";
import ProductIcon from "@/components/icons/ProductIcon";

const breadCrumbItems = [
  { icon: <ProductIcon />, title: "Kost", active: true },
];

const tabs = [
  {
    label: "Product",
    content: <TabsProduct />,
  },
  { label: "Monitoring", content: <TabsMonitoring /> },
];

export default function Kost() {
  return (
    <div>
      <Header title="Kost" breadCrumbs={breadCrumbItems} />
      <NavTabs tabs={tabs} />
    </div>
  );
}
