import type { FC, PropsWithChildren } from "react";
import { BookMetaPanel } from "../bookMetaPanel/BookMetaPanel";
import { ControlPanel } from "../controlPanel/ControlPanel";
import { Dashboard } from "../dashboard/Dashboard";

export const Overlay: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="relative w-dvw h-dvh">
      <div className="flex flex-col gap-[10px] absolute inset-0 p-[12px] items-start pointer-events-none z-2">
        <BookMetaPanel />
        <ControlPanel />

        {/* <Dashboard/> */}
      </div>
      {children}
    </div>
  );
};
