import AppShell from "@/components/layouts/AppShell";
import { Fragment } from "react";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Fragment>
      <AppShell>{children}</AppShell>
    </Fragment>
  );
}
