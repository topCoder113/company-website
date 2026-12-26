import type { ReactNode } from "react";
import type { ActivePage } from "@/data/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SiteWidgets from "@/components/layout/SiteWidgets";

export default function SiteLayout({
  active,
  children,
}: {
  active: ActivePage;
  children: ReactNode;
}) {
  return (
    <>
      <Header active={active} />
      {children}
      <Footer />
      <SiteWidgets />
    </>
  );
}
