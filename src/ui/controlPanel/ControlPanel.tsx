import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Camera,
  Eye,
  EyeOff,
  Fullscreen,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export const ControlPanel = () => {
  return (
    <div className="p-[16px] flex flex-col gap-[10px] rounded-3xl bg-mist-400/9 overflow-y-auto w-auto backdrop-blur-md pointer-events-auto">
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"default"} size={"icon"}>
            <Eye />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={"right"}>Show/Hide UI</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"default"} size={"icon"}>
            <Fullscreen />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={"right"}>Toggle fullscreen</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"default"} size={"icon"}>
            <ZoomIn />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={"right"}>Zoom In</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"default"} size={"icon"}>
            <ZoomOut />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={"right"}>Zoom Out</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"default"} size={"icon"}>
            <Camera />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={"right"}>Screenshot</TooltipContent>
      </Tooltip>
    </div>
  );
};
