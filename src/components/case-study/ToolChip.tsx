import { toolColors, toolIcons } from "./toolIcons";

type Tool = string | { name: string; logo?: string };

const ToolChip = ({ tool }: { tool: Tool }) => {
  const name = typeof tool === "string" ? tool : tool.name;
  const logo = typeof tool === "string" ? undefined : tool.logo;
  const Icon = toolIcons[name.trim().toLowerCase()];

  return (
    <li className="inline-flex items-center gap-2 py-1 pr-2 text-sm">
      {logo ? (
        <img src={logo} alt="" className="w-4 h-4 shrink-0 object-contain" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" style={{ color: toolColors[name.trim().toLowerCase()] }} aria-hidden="true" />
      ) : (
        <span
          className="flex size-4 shrink-0 items-center justify-center rounded-[3px] border border-dashed border-muted-foreground/60 text-[10px] leading-none text-muted-foreground"
          aria-hidden="true"
          title="Icon placeholder"
        >
          {name.trim().charAt(0).toUpperCase()}
        </span>
      )}
      {name}
    </li>
  );
};

export default ToolChip;
