import type { CSSProperties, ComponentType } from "react";
import { SiClaude } from "react-icons/si";
import FigmaLogo from "./FigmaLogo";

export const toolIcons: Record<string, ComponentType<{ className?: string; style?: CSSProperties }>> = {
  figma: FigmaLogo,
  "claude code": SiClaude,
};

export const toolColors: Record<string, string> = {
  "claude code": "#D97757",
};