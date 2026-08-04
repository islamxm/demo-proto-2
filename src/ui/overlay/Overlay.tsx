import type { FC, PropsWithChildren } from "react";
import { BookMetaPanel } from "../bookMetaPanel/BookMetaPanel";
import { ControlPanel } from "../controlPanel/ControlPanel";
import { Dashboard } from "../dashboard/Dashboard";

export const Overlay: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="relative w-dvw h-dvh">
      {children}
      <div className="flex flex-col gap-[10px] absolute inset-0 p-[12px] items-start">
        {/* <BookMetaPanel />
        <ControlPanel/> */}

        {/* <Dashboard/> */}
      </div>
    </div>
  );
};
