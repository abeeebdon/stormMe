import { useMemo } from "react";
import Image from "next/image";
import { AVATAR_SEEDS, type AvatarChoice } from "./avatar";
import { getAvatarDataUri } from "./avatar-render";

export function AvatarPicker({
  value,
  onChange,
}: {
  value?: AvatarChoice;
  onChange: (selection: AvatarChoice) => void;
}) {
  const options = useMemo(
    () =>
      AVATAR_SEEDS.map((seed) => ({
        seed,
        src: getAvatarDataUri({ seed }, 128),
      })),
    [],
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 12,
      }}
    >
      {options.map((opt) => {
        const selected = value?.seed === opt.seed;
        return (
          <button
            key={opt.seed}
            type="button"
            onClick={() => onChange({ seed: opt.seed })}
            aria-pressed={selected}
            style={{
              border: selected ? "2px solid #2563eb" : "1px solid #d1d5db",
              borderRadius: 999,
              padding: 10,
            }}
            className="flex items-center justify-center size-fit"
          >
            <Image
              src={opt.src}
              alt={`Avatar ${opt.seed}`}
              width={44}
              height={44}
            />
          </button>
        );
      })}
    </div>
  );
}
