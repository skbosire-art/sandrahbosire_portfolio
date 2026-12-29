import type { CSSProperties, ComponentType } from "react";
import { FaAws } from "react-icons/fa";
import { SiClaude } from "react-icons/si";
import FigmaLogo from "./FigmaLogo";

export const toolIcons: Record<string, ComponentType<{ className?: string; style?: CSSProperties }>> = {
  figma: FigmaLogo,
  "figma make": FigmaLogo,
  aws: FaAws,
  claude: SiClaude,
  "claude code": SiClaude,
};

export const toolColors: Record<string, string> = {
  aws: "#FF9900",
  claude: "#D97757",
  "claude code": "#D97757",
};