"use client";

import Header from "@/components/elements/Header";
import NavTabs from "@/components/elements/NavTabs";
import TabsProduct from "./_components/TabsProduct";
import TabsMonitoring from "./_components/TabsMonitoring";
import ProductIcon from "@/components/icons/ProductIcon";

const breadCrumbItems = [
  { icon: <ProductIcon />, title: "Rental", active: true },
];

const tabs = [
  {
    label: "Product",
    content: <TabsProduct />,
  },
  { label: "Monitoring", content: <TabsMonitoring /> },
];

export default function Rental() {
  return (
    <div>
      <Header title="Rental" breadCrumbs={breadCrumbItems} />
      <NavTabs tabs={tabs} />
    </div>
  );
}
