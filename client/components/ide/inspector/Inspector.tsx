import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Type,
  Layout,
  Palette,
  Settings2,
  Smartphone,
  Tablet,
  Monitor,
  Globe,
  Trash2,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useIDE } from "@/lib/ide-context";
import { TailwindEngine } from "@/lib/tailwind-engine";
import { Button } from "@/components/ui/button";

export function Inspector() {
  const { selectedNode, updateNode, deleteNode } = useIDE();
  const [breakpoint, setBreakpoint] = useState("base");

  const breakpoints = [
    { id: "base", icon: Globe, label: "Base" },
    { id: "sm", icon: Smartphone, label: "SM" },
    { id: "md", icon: Tablet, label: "MD" },
    { id: "lg", icon: Monitor, label: "LG" },
  ];

  if (!selectedNode) {
    return (
      <div className="w-80 border-l bg-background flex flex-col h-full items-center justify-center p-8 text-center text-muted-foreground">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
          <Layout className="h-6 w-6" />
        </div>
        <p className="text-sm font-medium">No element selected</p>
        <p className="text-xs">
          Click an element on the canvas to inspect its properties.
        </p>
      </div>
    );
  }

  const handleClassUpdate = (newClass: string) => {
    const updatedClasses = TailwindEngine.merge(
      selectedNode.className,
      newClass,
      breakpoint,
    );
    updateNode(selectedNode.id, { className: updatedClasses });
  };

  const getVal = (cat: string) =>
    TailwindEngine.getValue(selectedNode.className, cat, breakpoint);

  return (
    <div className="w-80 border-l bg-background flex flex-col h-full overflow-hidden">
      <div className="h-10 border-b flex items-center justify-between px-4 shrink-0">
        <span className="text-sm font-semibold truncate max-w-[120px]">
          {selectedNode.type}#{selectedNode.id}
        </span>
        <div className="flex bg-muted rounded p-0.5 gap-0.5">
          {breakpoints.map((b) => (
            <button
              key={b.id}
              onClick={() => setBreakpoint(b.id)}
              className={cn(
                "p-1 rounded flex items-center gap-1 transition-colors",
                breakpoint === b.id
                  ? "bg-background shadow-sm text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              title={b.label}
            >
              <b.icon className="h-3 w-3" />
              <span className="text-[10px] font-bold">
                {b.id.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Tabs
        defaultValue="design"
        className="flex-1 flex flex-col overflow-hidden"
      >
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-10 px-2 gap-2">
          <TabsTrigger
            value="design"
            className="data-[state=active]:bg-muted/50 rounded-md px-3 text-xs"
          >
            Design
          </TabsTrigger>
          <TabsTrigger
            value="props"
            className="data-[state=active]:bg-muted/50 rounded-md px-3 text-xs"
          >
            Props
          </TabsTrigger>
          <TabsTrigger
            value="source"
            className="data-[state=active]:bg-muted/50 rounded-md px-3 text-xs"
          >
            Source
          </TabsTrigger>
        </TabsList>

        <TabsContent value="design" className="flex-1 overflow-y-auto m-0">
          <div className="px-4 py-2 bg-primary/5 border-b flex items-center justify-between">
            <span className="text-[10px] font-bold text-primary uppercase">
              Editing:{" "}
              {breakpoint === "base"
                ? "Default Styles"
                : `${breakpoint}: prefix`}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => deleteNode(selectedNode.id)}
                className="text-muted-foreground hover:text-destructive transition-colors"
                title="Delete Element"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>

          <Accordion
            type="multiple"
            defaultValue={["layout", "spacing", "typography"]}
            className="w-full"
          >
            <AccordionItem value="layout" className="border-b">
              <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-muted/30">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Layout className="h-3.5 w-3.5" />
                  Layout
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase text-muted-foreground">
                      Display
                    </Label>
                    <select
                      className="w-full h-8 text-xs rounded-md border border-input bg-background px-2"
                      value={getVal("display") || ""}
                      onChange={(e) => handleClassUpdate(e.target.value)}
                    >
                      <option value="">Default</option>
                      <option value="flex">Flex</option>
                      <option value="block">Block</option>
                      <option value="grid">Grid</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase text-muted-foreground">
                      Direction
                    </Label>
                    <div className="flex gap-1">
                      <button
                        className={cn(
                          "flex-1 h-8 text-[10px] rounded border flex items-center justify-center",
                          getVal("flexDir") === "flex-row"
                            ? "bg-primary text-white"
                            : "bg-background",
                        )}
                        onClick={() => handleClassUpdate("flex-row")}
                      >
                        Row
                      </button>
                      <button
                        className={cn(
                          "flex-1 h-8 text-[10px] rounded border flex items-center justify-center",
                          getVal("flexDir") === "flex-col"
                            ? "bg-primary text-white"
                            : "bg-background",
                        )}
                        onClick={() => handleClassUpdate("flex-col")}
                      >
                        Col
                      </button>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="spacing" className="border-b">
              <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-muted/30">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Settings2 className="h-3.5 w-3.5" />
                  Spacing
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase text-muted-foreground">
                      Padding
                    </Label>
                    <select
                      className="w-full h-8 text-xs rounded-md border border-input bg-background px-2"
                      value={getVal("p") || ""}
                      onChange={(e) => handleClassUpdate(e.target.value)}
                    >
                      <option value="">None</option>
                      <option value="p-2">Small (8px)</option>
                      <option value="p-4">Medium (16px)</option>
                      <option value="p-6">Large (24px)</option>
                      <option value="p-12">Huge (48px)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase text-muted-foreground">
                      Gap
                    </Label>
                    <select
                      className="w-full h-8 text-xs rounded-md border border-input bg-background px-2"
                      value={getVal("gap") || ""}
                      onChange={(e) =>
                        handleClassUpdate(`gap-${e.target.value}`)
                      }
                    >
                      <option value="">None</option>
                      <option value="2">2</option>
                      <option value="4">4</option>
                      <option value="6">6</option>
                      <option value="8">8</option>
                    </select>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="typography" className="border-b">
              <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-muted/30">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Type className="h-3.5 w-3.5" />
                  Typography
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-2 space-y-3">
                <div className="space-y-1.5">
                  <Label className="text-[10px] uppercase text-muted-foreground">
                    Font Size
                  </Label>
                  <select
                    className="w-full h-8 text-xs rounded-md border border-input bg-background px-2"
                    value={getVal("fontSize") || ""}
                    onChange={(e) => handleClassUpdate(e.target.value)}
                  >
                    <option value="text-sm">Small</option>
                    <option value="text-base">Base</option>
                    <option value="text-xl">Large</option>
                    <option value="text-4xl">4XL</option>
                    <option value="text-6xl">6XL</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] uppercase text-muted-foreground">
                    Weight
                  </Label>
                  <select
                    className="w-full h-8 text-xs rounded-md border border-input bg-background px-2"
                    value={getVal("fontWeight") || ""}
                    onChange={(e) => handleClassUpdate(e.target.value)}
                  >
                    <option value="font-normal">Regular</option>
                    <option value="font-medium">Medium</option>
                    <option value="font-semibold">Semibold</option>
                    <option value="font-bold">Bold</option>
                    <option value="font-black">Black</option>
                  </select>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>

        <TabsContent value="source" className="flex-1 overflow-y-auto m-0 p-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase text-muted-foreground">
                Active Classes
              </Label>
              <div className="p-3 bg-muted rounded-md font-mono text-[11px] break-all leading-relaxed">
                {selectedNode.className}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase text-muted-foreground">
                Raw Content
              </Label>
              <Input
                className="h-8 text-xs"
                value={selectedNode.content || ""}
                onChange={(e) =>
                  updateNode(selectedNode.id, { content: e.target.value })
                }
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
