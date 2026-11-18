import type { IconType } from "react-icons";
import { SiClaude, SiFigma } from "react-icons/si";

export const toolIcons: Record<string, IconType> = {
  figma: SiFigma,
  "claude code": SiClaude,
};

export const toolColors: Record<string, string> = {
  figma: "#F24E1E",
  "claude code": "#D97757",
};