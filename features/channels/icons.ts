import {
  Code2,
  Hash,
  Palette,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ChannelIconName } from "./channelType";

export const channelIcons: Record<ChannelIconName, LucideIcon> = {
  hash: Hash,
  palette: Palette,
  code: Code2,
  send: Send,
  sparkles: Sparkles,
};

export function formatUnread(count: number) {
  return count > 99 ? "99+" : count.toString();
}
