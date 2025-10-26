import type React from "react";
import { BioPetrolCtxProvider } from "./biopetrolCtx";
import { GenexCtxProvider } from "./genexCtx";

export default function StationsProvider({ children }: {children: React.ReactNode}) {
  return (
    <BioPetrolCtxProvider>
      <GenexCtxProvider>
        {children}
      </GenexCtxProvider>
    </BioPetrolCtxProvider>
  )
}