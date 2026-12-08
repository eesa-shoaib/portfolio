import { Outlet, ScrollRestoration } from "react-router";

import { AppShell } from "./shell/AppShell";

export function RootLayout() {
  return (
    <>
      <AppShell>
        <Outlet />
      </AppShell>
      <ScrollRestoration />
    </>
  );
}
