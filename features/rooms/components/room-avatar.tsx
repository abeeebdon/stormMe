import Image from "next/image";
import { getAvatarDataUri } from "@/lib/avatar-render";
import { roomIcons } from "../icons";
import type { Room } from "../roomType";

type RoomAvatarProps = {
  room: Room;
  size: number;
  className?: string;
  iconClassName?: string;
};

/**
 * Renders a room's dicebear avatar when one is set, otherwise falls back to
 * the room's icon + accent gradient (used by seeded rooms).
 */
export function RoomAvatar({
  room,
  size,
  className = "",
  iconClassName = "h-5 w-5",
}: RoomAvatarProps) {
  if (room.avatars) {
    return (
      <Image
        src={getAvatarDataUri({ seed: room.avatars }, size * 2)}
        alt={`${room.name} avatar`}
        width={size}
        height={size}
        className={`shrink-0 object-cover ${className}`}
      />
    );
  }

  const Icon = roomIcons[room.icon];

  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-linear-to-br ${room.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20 ${className}`}
      style={{ width: size, height: size }}
    >
      <Icon className={iconClassName} aria-hidden="true" />
    </span>
  );
}
