type FigmaNode = {
  type: string;
  name: string;
  children?: FigmaNode[];
};

type ParsedNode = {
  type: string;
  name: string;
  children: ParsedNode[];
};

export function parseNode(node: FigmaNode): ParsedNode {
  return {
    type: node.type,
    name: node.name,
    children: node.children
      ? node.children.map((child) => parseNode(child))
      : [],
  };
}