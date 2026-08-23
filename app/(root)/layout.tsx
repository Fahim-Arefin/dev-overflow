import Navbar from "@/components/Navbar/Navbar";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

function Rootlayout({ children }: Props) {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  );
}

export default Rootlayout;
