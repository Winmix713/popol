import { cn } from "@/lib/utils";
import { useState, useEffect, useRef, useMemo } from "react";
import { useIDE, ComponentNode } from "@/lib/ide-context";

interface CanvasProps {
  viewMode: "design" | "code" | "preview";
}

function RecursiveRenderer({
  node,
  viewMode,
  onSelect,
  selectedId,
}: {
  node: ComponentNode;
  viewMode: string;
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const { updateNode } = useIDE();
  const isDesign = viewMode === "design";

  const handleClick = (e: React.MouseEvent) => {
    if (isDesign) {
      e.stopPropagation();
      onSelect(node.id);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (isDesign) {
      updateNode(node.id, { content: e.currentTarget.innerText });
    }
  };

  const Component = node.type as any;

  return (
    <Component
      id={`node-${node.id}`}
      className={cn(
        node.className,
        isDesign && "transition-all duration-200 outline-none",
        isDesign && selectedId === node.id && "ring-1 ring-primary/50",
        isDesign &&
          selectedId !== node.id &&
          "hover:ring-1 hover:ring-primary/20",
      )}
      contentEditable={isDesign && !!node.content}
      suppressContentEditableWarning={true}
      onBlur={handleBlur}
      onClick={handleClick}
      {...node.props}
    >
      {node.content}
      {node.children?.map((child) => (
        <RecursiveRenderer
          key={child.id}
          node={child}
          viewMode={viewMode}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      ))}
    </Component>
  );
}

function InteractionLayer({
  viewMode,
  selectedId,
}: {
  viewMode: string;
  selectedId: string | null;
}) {
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    if (!selectedId || viewMode !== "design") {
      setRect(null);
      return;
    }

    const updateRect = () => {
      const el = document.getElementById(`node-${selectedId}`);
      if (el) {
        setRect(el.getBoundingClientRect());
        const nodeType = el.tagName.toLowerCase();
        const nodeClasses = Array.from(el.classList)
          .filter(
            (c) =>
              !c.includes("ring") &&
              !c.includes("outline") &&
              !c.includes("transition"),
          )
          .slice(0, 2)
          .join(".");
        setLabel(`${nodeType}${nodeClasses ? "." + nodeClasses : ""}`);
      }
    };

    updateRect();
    const interval = setInterval(updateRect, 100); // Poll for changes as layout might shift
    window.addEventListener("resize", updateRect);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", updateRect);
    };
  }, [selectedId, viewMode]);

  if (!rect || viewMode !== "design") return null;

  // We need to calculate position relative to the artboard
  const artboard = document.getElementById("artboard");
  if (!artboard) return null;
  const artboardRect = artboard.getBoundingClientRect();

  const top = rect.top - artboardRect.top;
  const left = rect.left - artboardRect.left;
  const width = rect.width;
  const height = rect.height;

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      <div
        className="absolute border-2 border-primary transition-all duration-150"
        style={{
          top: top - 2,
          left: left - 2,
          width: width + 4,
          height: height + 4,
        }}
      >
        <div className="absolute -top-6 -left-0.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-t-sm font-medium whitespace-nowrap">
          {label}
        </div>
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-primary rounded-full" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-primary rounded-full" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-primary rounded-full" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-primary rounded-full" />
      </div>
    </div>
  );
}

export function Canvas({ viewMode }: CanvasProps) {
  const { tree, selectedId, setSelectedId } = useIDE();
  const isPreview = viewMode === "preview";
  const isCode = viewMode === "code";

  return (
    <div
      className={cn(
        "flex-1 bg-muted/20 relative overflow-hidden flex flex-col items-center justify-center transition-all duration-300",
        isPreview ? "p-0" : "p-8",
      )}
    >
      {!isPreview && (
        <>
          <div className="absolute top-0 left-0 right-0 h-6 border-b bg-background flex items-center px-8 text-[10px] text-muted-foreground select-none z-10">
            <div className="flex w-full relative">
              <span className="absolute left-0">0</span>
              <div className="absolute left-[640px] flex flex-col items-center">
                <div className="h-6 w-px bg-primary/30" />
                <span className="text-primary font-bold">SM</span>
              </div>
              <div className="absolute left-[768px] flex flex-col items-center">
                <div className="h-6 w-px bg-primary/30" />
                <span className="text-primary font-bold">MD</span>
              </div>
              <div className="absolute left-[1024px] flex flex-col items-center">
                <div className="h-6 w-px bg-primary/30" />
                <span className="text-primary font-bold">LG</span>
              </div>
              <div className="absolute left-[1280px] flex flex-col items-center">
                <div className="h-6 w-px bg-primary/30" />
                <span className="text-primary font-bold">XL</span>
              </div>
            </div>
          </div>
          <div className="absolute top-6 left-0 bottom-0 w-6 border-r bg-background flex flex-col py-2 items-center text-[10px] text-muted-foreground select-none z-10">
            <div className="flex flex-col h-full justify-between">
              <span>0</span>
              <span>200</span>
              <span>400</span>
              <span>600</span>
              <span>800</span>
            </div>
          </div>
        </>
      )}

      <div
        id="artboard"
        className={cn(
          "bg-background transition-all duration-300 relative",
          viewMode === "design" &&
            "w-[1024px] h-[768px] shadow-2xl rounded-sm border overflow-hidden",
          (viewMode === "code" || viewMode === "preview") && "w-full h-full",
        )}
        onClick={() => viewMode === "design" && setSelectedId(null)}
      >
        {isCode ? (
          <div className="w-full h-full bg-[#1e1e1e] text-white p-4 font-mono text-sm overflow-auto">
            <CodeViewer tree={tree} />
          </div>
        ) : (
          <div className="relative w-full h-full overflow-auto no-scrollbar">
            <RecursiveRenderer
              node={tree}
              viewMode={viewMode}
              onSelect={setSelectedId}
              selectedId={selectedId}
            />
            <InteractionLayer viewMode={viewMode} selectedId={selectedId} />
          </div>
        )}
      </div>
    </div>
  );
}

function CodeViewer({ tree }: { tree: ComponentNode }) {
  const generateCode = (node: ComponentNode, indent: number = 0): string => {
    const spaces = "  ".repeat(indent);
    const childrenCode =
      node.children
        ?.map((child) => generateCode(child, indent + 1))
        .join("\n") || "";
    const content = node.content || "";

    let tagContent = content;
    if (childrenCode) {
      tagContent = `\n${childrenCode}\n${spaces}`;
    }

    return `${spaces}<${node.type} className="${node.className}">${tagContent}</${node.type}>`;
  };

  const code = useMemo(() => {
    return `import React from 'react';

export default function Hero() {
  return (
${generateCode(tree, 2)}
  );
}`;
  }, [tree]);

  return (
    <pre className="whitespace-pre-wrap">
      {code.split("\n").map((line, i) => {
        if (line.includes("<") || line.includes("/>") || line.includes("</")) {
          return (
            <div key={i} className="text-blue-300">
              {line}
            </div>
          );
        }
        if (line.includes("className=")) {
          return (
            <div key={i} className="text-orange-300">
              {line}
            </div>
          );
        }
        return <div key={i}>{line}</div>;
      })}
    </pre>
  );
}
