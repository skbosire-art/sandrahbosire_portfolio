import { toolColors, toolIcons } from "./toolIcons";

type Tool = string | { name: string; logo?: string };

const ToolChip = ({ tool }: { tool: Tool }) => {
  const name = typeof tool === "string" ? tool : tool.name;
  const logo = typeof tool === "string" ? undefined : tool.logo;
  const Icon = toolIcons[name.trim().toLowerCase()];

  return (
    <li className="border rounded-full px-3 py-1 text-sm inline-flex items-center gap-2">
      {logo ? (
        <img src={logo} alt="" className="w-4 h-4 shrink-0 object-contain" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" style={{ color: toolColors[name.trim().toLowerCase()] }} aria-hidden="true" />
      ) : (
        <span className="w-4 h-4 shrink-0 rounded-full bg-muted text-muted-foreground text-xs flex items-center justify-center" aria-hidden="true">
          {name.trim().charAt(0).toUpperCase()}
        </span>
      )}
      {name}
    </li>
  );
};

export default ToolChip;