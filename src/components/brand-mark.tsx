export function BrandMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 224 128"
      fill="none"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0h96v32H32v32H0V0z M64 64h32v64H0V96h64V64z M160 0h32v32h32v96h-32V96h-32v32h-32V32h32V0zm0 32h32v32h-32V32z"
      />
    </svg>
  );
}
