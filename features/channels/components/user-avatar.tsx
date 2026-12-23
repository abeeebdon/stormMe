import { getUserById } from "../data";

type UserAvatarProps = {
  userId: string;
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-[11px]",
  lg: "h-10 w-10 text-xs",
} as const;

export function UserAvatar({ userId, size = "md" }: UserAvatarProps) {
  const user = getUserById(userId);

  return (
    <span
      title={user.name}
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-linear-to-br ${user.accent} font-bold text-swatch-foreground shadow-sm ${sizeClasses[size]}`}
    >
      {user.initials}
    </span>
  );
}
