import { Button } from "@/components/ui/button";
import {
  Box,
  Type,
  Image as ImageIcon,
  Columns,
  Layers,
  MousePointer,
  Square,
  LayoutTemplate,
  FormInput,
} from "lucide-react";
import { useIDE, ComponentNode } from "@/lib/ide-context";

export function InsertBar() {
  const { addNode, selectedId } = useIDE();

  const components = [
    {
      icon: Box,
      label: "Section",
      template: {
        type: "section",
        className: "py-12 px-6 bg-slate-50",
        props: {},
        children: [],
      },
    },
    {
      icon: Columns,
      label: "Container",
      template: {
        type: "div",
        className: "max-w-7xl mx-auto w-full",
        props: {},
        children: [],
      },
    },
    {
      icon: Layers,
      label: "Grid",
      template: {
        type: "div",
        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
        props: {},
        children: [],
      },
    },
    {
      icon: Square,
      label: "Box",
      template: {
        type: "div",
        className: "p-4 bg-white border rounded-lg shadow-sm",
        props: {},
        children: [],
      },
    },
    {
      icon: Type,
      label: "Text",
      template: {
        type: "p",
        className: "text-base text-slate-600",
        content: "New text element",
        props: {},
      },
    },
    {
      icon: MousePointer,
      label: "Button",
      template: {
        type: "button",
        className:
          "px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary/90",
        content: "Button",
        props: {},
      },
    },
    {
      icon: LayoutTemplate,
      label: "Card",
      template: {
        type: "div",
        className: "p-6 bg-white border rounded-xl shadow-sm space-y-2",
        props: {},
        children: [
          {
            id: "card-title",
            type: "h3",
            className: "text-lg font-bold",
            content: "Card Title",
            props: {},
          },
          {
            id: "card-desc",
            type: "p",
            className: "text-sm text-slate-500",
            content: "This is a card description.",
            props: {},
          },
        ],
      },
    },
  ];

  const handleInsert = (template: any) => {
    // If no selection, add to root
    const parentId = selectedId || "root";
    addNode(parentId, template);
  };

  return (
    <div className="h-14 border-t bg-background flex items-center px-4 gap-4 shrink-0 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-1 pr-4 border-r">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mr-2">
          Insert
        </span>
      </div>
      <div className="flex items-center gap-2">
        {components.map((item, i) => (
          <Button
            key={i}
            variant="ghost"
            size="sm"
            className="flex flex-col h-10 w-16 gap-0.5 hover:bg-muted"
            onClick={() => handleInsert(item.template)}
          >
            <item.icon className="h-3.5 w-3.5" />
            <span className="text-[9px] font-medium">{item.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
