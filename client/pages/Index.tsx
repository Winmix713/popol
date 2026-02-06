import { useState } from "react";
import { Toolbar } from "@/components/ide/editor/Toolbar";
import { Sidebar } from "@/components/ide/editor/Sidebar";
import { Inspector } from "@/components/ide/inspector/Inspector";
import { Canvas } from "@/components/ide/runtime/Canvas";
import { InsertBar } from "@/components/ide/editor/InsertBar";
import { IDEProvider } from "@/lib/ide-context";

export default function Index() {
  const [viewMode, setViewMode] = useState<"design" | "code" | "preview">(
    "design",
  );

  return (
    <IDEProvider>
      <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
        <Toolbar viewMode={viewMode} setViewMode={setViewMode} />

        <div className="flex-1 flex overflow-hidden">
          {viewMode !== "preview" && <Sidebar />}

          <main className="flex-1 flex flex-col overflow-hidden relative">
            <Canvas viewMode={viewMode} />
            {viewMode === "design" && <InsertBar />}
          </main>

          {viewMode !== "preview" && <Inspector />}
        </div>

        <footer className="h-6 border-t bg-muted/50 flex items-center justify-between px-3 text-[10px] text-muted-foreground shrink-0">
          <div className="flex gap-4">
            <span>Ready</span>
            <span>UTF-8</span>
            <span>React 18.2</span>
          </div>
          <div className="flex gap-4">
            <span>Ln 1, Col 1</span>
            <span>Space: 2</span>
          </div>
        </footer>
      </div>
    </IDEProvider>
  );
}
