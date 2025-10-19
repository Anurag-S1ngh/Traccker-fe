import { type ReactNode } from "react";
import { Navbar } from "./navbar";

export function WithNavbar({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
