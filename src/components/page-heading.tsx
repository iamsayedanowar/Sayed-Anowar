import { cn } from "@/lib/utils";

export function PageHeading({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading"
      className={cn("group/page-heading", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function PageHeadingTagline({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading-tagline"
      className={cn(
        "px-4 pb-2 font-heading text-sm/none font-medium tracking-wider text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeadingTitle({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-heading-title"
      className={cn(
        "screen-line-top screen-line-bottom -translate-x-px px-4",
        "font-heading text-4xl font-medium tracking-tight text-balance",
        className,
      )}
      {...props}
    />
  );
}
