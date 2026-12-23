export type AvatarChoice = {
  seed: string;
};

export const AVATAR_STYLE = "avataaars";

export const AVATAR_SEEDS = Array.from(
  { length: 8 },
  (_, index) => `avatar-option-${index + 1}`,
);

export const DEFAULT_AVATAR: AvatarChoice = {
  seed: AVATAR_SEEDS[0],
};
