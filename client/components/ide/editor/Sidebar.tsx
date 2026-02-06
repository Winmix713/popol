import { Folder, FileCode, ChevronRight, ChevronDown, Search, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Sidebar() {
  const [expanded, setExpanded] = useState<string[]>(['src', 'components']);

  const toggle = (id: string) => {
    setExpanded(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-64 border-r bg-muted/30 flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Files</span>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-muted rounded"><Plus className="h-3 w-3" /></button>
          <button className="p-1 hover:bg-muted rounded"><Search className="h-3 w-3" /></button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1 text-sm">
          <TreeItem 
            label="src" 
            id="src" 
            isExpanded={expanded.includes('src')} 
            onToggle={() => toggle('src')}
          >
            <TreeItem 
              label="components" 
              id="components" 
              isExpanded={expanded.includes('components')} 
              onToggle={() => toggle('components')}
            >
              <FileItem label="Header.tsx" />
              <FileItem label="Button.tsx" />
              <FileItem label="Hero.tsx" />
            </TreeItem>
            <TreeItem 
              label="pages" 
              id="pages" 
              isExpanded={expanded.includes('pages')} 
              onToggle={() => toggle('pages')}
            >
              <FileItem label="Index.tsx" active />
              <FileItem label="About.tsx" />
            </TreeItem>
            <FileItem label="App.tsx" />
          </TreeItem>
          <TreeItem label="public" id="public" isExpanded={false} onToggle={() => {}} />
          <FileItem label="package.json" />
          <FileItem label="tailwind.config.ts" />
        </div>
      </div>
    </div>
  );
}

function TreeItem({ label, id, isExpanded, onToggle, children }: any) {
  return (
    <div>
      <div 
        className="flex items-center gap-1.5 py-1 px-1 hover:bg-muted/50 rounded cursor-pointer group"
        onClick={onToggle}
      >
        <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform", isExpanded && "rotate-90")} />
        <Folder className="h-4 w-4 text-blue-400 fill-blue-400/20" />
        <span className="truncate">{label}</span>
      </div>
      {isExpanded && <div className="ml-4 mt-0.5 space-y-0.5">{children}</div>}
    </div>
  );
}

function FileItem({ label, active }: any) {
  return (
    <div className={cn(
      "flex items-center gap-1.5 py-1 px-2 hover:bg-muted/50 rounded cursor-pointer",
      active && "bg-primary/10 text-primary font-medium"
    )}>
      <FileCode className={cn("h-4 w-4 text-muted-foreground", active && "text-primary")} />
      <span className="truncate">{label}</span>
    </div>
  );
}
