import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export interface ComponentNode {
  id: string;
  type: string;
  props: Record<string, any>;
  className: string;
  content?: string;
  children?: ComponentNode[];
}

interface IDEContextType {
  tree: ComponentNode;
  selectedId: string | null;
  selectedNode: ComponentNode | null;
  setSelectedId: (id: string | null) => void;
  updateNode: (id: string, updates: Partial<ComponentNode>) => void;
  addNode: (parentId: string, node: Omit<ComponentNode, "id">) => void;
  deleteNode: (id: string) => void;
}

const IDEContext = createContext<IDEContextType | undefined>(undefined);

const initialTree: ComponentNode = {
  id: "root",
  type: "div",
  className:
    "w-full h-full flex flex-col items-center justify-center gap-6 p-12 text-center",
  props: {},
  children: [
    {
      id: "header-group",
      type: "div",
      className: "space-y-2",
      props: {},
      children: [
        {
          id: "h1",
          type: "h1",
          className:
            "text-6xl font-black tracking-tighter text-slate-900 outline-none",
          content: "DESIGN YOUR FUTURE.",
          props: {},
        },
        {
          id: "p1",
          type: "p",
          className: "text-xl text-slate-500 max-w-lg mx-auto outline-none",
          content:
            "The most advanced visual IDE for modern React developers. Build production-ready apps at the speed of thought.",
          props: {},
        },
      ],
    },
    {
      id: "button-group",
      type: "div",
      className: "flex gap-4",
      props: {},
      children: [
        {
          id: "btn1",
          type: "button",
          className:
            "h-12 px-8 bg-slate-900 text-white flex items-center justify-center rounded-full font-semibold cursor-pointer hover:bg-slate-800 transition-colors outline-none",
          content: "Get Started",
          props: {},
        },
        {
          id: "btn2",
          type: "button",
          className:
            "h-12 px-8 bg-white border text-slate-900 flex items-center justify-center rounded-full font-semibold cursor-pointer hover:bg-slate-50 transition-colors outline-none",
          content: "Documentation",
          props: {},
        },
      ],
    },
    {
      id: "video-placeholder",
      type: "div",
      className:
        "mt-12 w-full max-w-3xl aspect-video rounded-xl bg-slate-100 border flex items-center justify-center group cursor-pointer relative overflow-hidden",
      props: {},
      children: [
        {
          id: "overlay",
          type: "div",
          className:
            "absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
          props: {},
        },
        {
          id: "play-button",
          type: "div",
          className:
            "w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center",
          props: {},
          children: [
            {
              id: "play-icon",
              type: "div",
              className:
                "w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1",
              props: {},
            },
          ],
        },
      ],
    },
  ],
};

export const IDEProvider = ({ children }: { children: ReactNode }) => {
  const [tree, setTree] = useState<ComponentNode>(initialTree);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const findNode = (node: ComponentNode, id: string): ComponentNode | null => {
    if (node.id === id) return node;
    if (node.children) {
      for (const child of node.children) {
        const found = findNode(child, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedNode = selectedId ? findNode(tree, selectedId) : null;

  const updateNodeInTree = (
    node: ComponentNode,
    id: string,
    updates: Partial<ComponentNode>,
  ): ComponentNode => {
    if (node.id === id) {
      return { ...node, ...updates };
    }
    if (node.children) {
      return {
        ...node,
        children: node.children.map((child) =>
          updateNodeInTree(child, id, updates),
        ),
      };
    }
    return node;
  };

  const updateNode = useCallback(
    (id: string, updates: Partial<ComponentNode>) => {
      setTree((prev) => updateNodeInTree(prev, id, updates));
    },
    [],
  );

  const addNodeToTree = (
    node: ComponentNode,
    parentId: string,
    newNode: ComponentNode,
  ): ComponentNode => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
      };
    }
    if (node.children) {
      return {
        ...node,
        children: node.children.map((child) =>
          addNodeToTree(child, parentId, newNode),
        ),
      };
    }
    return node;
  };

  const addNode = useCallback(
    (parentId: string, nodeTemplate: Omit<ComponentNode, "id">) => {
      const createNodeWithIds = (tpl: any): ComponentNode => {
        const id = Math.random().toString(36).substr(2, 9);
        return {
          ...tpl,
          id,
          children: tpl.children?.map((child: any) => createNodeWithIds(child)),
        };
      };

      const newNode = createNodeWithIds(nodeTemplate);
      setTree((prev) => addNodeToTree(prev, parentId, newNode));
      setSelectedId(newNode.id);
    },
    [],
  );

  const deleteNodeFromTree = (
    node: ComponentNode,
    id: string,
  ): ComponentNode | null => {
    if (node.id === id) return null;
    if (node.children) {
      return {
        ...node,
        children: node.children
          .map((child) => deleteNodeFromTree(child, id))
          .filter((child): child is ComponentNode => child !== null),
      };
    }
    return node;
  };

  const deleteNode = useCallback(
    (id: string) => {
      setTree((prev) => {
        const newTree = deleteNodeFromTree(prev, id);
        return newTree || prev; // Root cannot be deleted for now
      });
      if (selectedId === id) setSelectedId(null);
    },
    [selectedId],
  );

  return (
    <IDEContext.Provider
      value={{
        tree,
        selectedId,
        selectedNode,
        setSelectedId,
        updateNode,
        addNode,
        deleteNode,
      }}
    >
      {children}
    </IDEContext.Provider>
  );
};

export const useIDE = () => {
  const context = useContext(IDEContext);
  if (!context) {
    throw new Error("useIDE must be used within an IDEProvider");
  }
  return context;
};
