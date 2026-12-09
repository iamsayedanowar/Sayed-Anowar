import { USER } from "@/features/portfolio/data/user";
import { cn } from "@/lib/utils";

export function Signature({
  className,
  alt = `${USER.displayName} signature`,
  ...props
}: React.ComponentProps<"img">) {
  return (
    <img
      src="/signature/sayed-anowar.svg"
      alt={alt}
      width={2143}
      height={734}
      className={cn(
        "h-auto w-36 max-w-full select-none invert dark:invert-0",
        className,
      )}
      {...props}
    />
  );
}
