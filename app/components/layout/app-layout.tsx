import type React from "react";
import Header from "./header/header";
import Footer from "./footer/footer";
import StationsProvider from "~/context/stations-provider";
import Updater from "../updater";
import ConfigCtxProvider from "~/context/configCtx";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>
        <ConfigCtxProvider>
          <StationsProvider>
            <Updater />
            {children}
          </StationsProvider>
        </ConfigCtxProvider>
      </main>
      <Footer />
    </>
  )
}