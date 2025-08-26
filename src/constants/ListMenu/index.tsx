import CustomerIcon from "@/components/icons/CustomerIcon";
import HomeIcon from "@/components/icons/HomeIcon";
import MasterDataIcon from "@/components/icons/MasterDataIcon";
import ProductIcon from "@/components/icons/ProductIcon";
import TransactionIcon from "@/components/icons/TransactionIcon";
import VoucherIcon from "@/components/icons/VoucherIcon";

export type MenuItem = {
  path: string[];
  icon?: React.ReactNode;
  text: string;
  children?: MenuItem[];
};

export const menuSidebar: MenuItem[] = [
  {
    path: ["/dashboard"],
    icon: <HomeIcon />,
    text: "Dashboard",
  },
  {
    path: [],
    icon: <ProductIcon />,
    text: "AI Playground",
    children: [
      {
        path: ["/product/kost"],
        text: "Kost",
      },
      {
        path: ["/product/rental"],
        text: "Rental",
      },
      {
        path: ["/product/coffee"],
        text: "Coffee",
      },
    ],
  },
  {
    path: ["/transaction"],
    icon: <TransactionIcon />,
    text: "Dataset Manager",
  },
  {
    path: ["/voucher"],
    icon: <VoucherIcon />,
    text: "Train a Model",
  },
  {
    path: ["/customer-data"],
    icon: <CustomerIcon />,
    text: "Experiment History",
  },
  {
    path: [],
    icon: <MasterDataIcon />,
    text: "Monitoring & Security",
    children: [
      {
        path: ["/master-data/business-unit"],
        text: "Business Unit",
      },
      {
        path: ["/master-data/branch"],
        text: "Branch",
      },
      {
        path: ["/master-data/product-type"],
        text: "Product Type",
      },
    ],
  },
  {
    path: ["/customer-data"],
    icon: <CustomerIcon />,
    text: "Learning Path",
  },
];
