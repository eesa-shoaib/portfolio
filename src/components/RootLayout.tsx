import { Outlet, ScrollRestoration } from "react-router";

import { Footer } from "./Footer";
import Navbar from "./Navbar";

export function RootLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </>
  );
}
