import { Avatar, Style } from "@dicebear/core";
import definition from "@dicebear/styles/avataaars.json" with { type: "json" };
import type { AvatarChoice } from "./avatar";

const style = new Style(definition);

/** Renders a dicebear avatar for the given choice as a `data:image/svg+xml` URI. */
export function getAvatarDataUri(choice: AvatarChoice, size = 128): string {
  return new Avatar(style, { seed: choice.seed, size }).toDataUri();
}
