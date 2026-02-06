import { Button } from "@/components/ui/button";
import {
  Monitor,
  Smartphone,
  Tablet,
  Code,
  Eye,
  MousePointer2,
  RefreshCw,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolbarProps {
  viewMode: "design" | "code" | "preview";
  setViewMode: (mode: "design" | "code" | "preview") => void;
}

export function Toolbar({ viewMode, setViewMode }: ToolbarProps) {
  return (
    <div className="h-12 border-b bg-background flex items-center justify-between px-4 shrink-0 z-50">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
            D
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="font-bold text-sm tracking-tight text-foreground">
              Dreamweaver
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest flex items-center gap-1">
              2026 <ChevronDown className="h-2 w-2" />
            </span>
          </div>
        </div>

        <div className="h-6 w-px bg-border mx-2" />

        <div className="flex items-center bg-muted/50 rounded-lg p-1 border shadow-inner">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-4 rounded-md transition-all",
              viewMode === "design" &&
                "bg-background shadow-sm text-primary font-bold",
            )}
            onClick={() => setViewMode("design")}
          >
            <MousePointer2 className="h-3.5 w-3.5 mr-2" />
            Design
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-4 rounded-md transition-all",
              viewMode === "code" &&
                "bg-background shadow-sm text-primary font-bold",
            )}
            onClick={() => setViewMode("code")}
          >
            <Code className="h-3.5 w-3.5 mr-2" />
            Code
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-4 rounded-md transition-all",
              viewMode === "preview" &&
                "bg-background shadow-sm text-primary font-bold",
            )}
            onClick={() => setViewMode("preview")}
          >
            <Eye className="h-3.5 w-3.5 mr-2" />
            Live
          </Button>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 bg-muted/30 rounded-full px-3 py-1 border text-[11px] font-medium text-muted-foreground">
        <RefreshCw className="h-3 w-3 animate-spin-slow text-green-500" />
        Code Sync Active
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-muted rounded-md p-1">
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Smartphone className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Tablet className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="background"
            size="icon"
            className="h-7 w-7 bg-background shadow-sm"
          >
            <Monitor className="h-3.5 w-3.5 text-primary" />
          </Button>
        </div>
        <Button className="h-8 shadow-lg shadow-primary/20" size="sm">
          Publish
        </Button>
      </div>
    </div>
  );
}
