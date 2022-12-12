import React from "react";

import Footer from "./footer";
import Navbar from "./navbar";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="bg-background">
      <section className="relative !z-50">
        <Navbar />
      </section>
      {children}
      <Footer />
    </div>
  );
}

export default Layout;
