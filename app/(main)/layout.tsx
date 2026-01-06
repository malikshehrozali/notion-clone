import React from "react";
import Naviagation from "./(routes)/_components/Naviagation";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen w-full flex dark:bg-[#1F1F1F]">
      <Naviagation />
      <main className="flex-1 w-full h-full overflow-y-auto relative">
        {children}
      </main>
    </div>
  );
};

export default layout;
