import { cn } from "@/lib/utils"

export function WaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 9c4-6 8-6 12 0s8 6 12 0 8-6 12 0 8 6 10 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Logo({
  className,
  size = "md",
}: {
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  const wordmark =
    size === "lg"
      ? "text-2xl"
      : size === "sm"
        ? "text-[0.7rem]"
        : "text-sm"
  return (
    <span className={cn("flex flex-col items-center leading-none", className)}>
      <WaveMark className="mb-1 h-2 w-10" />
      <span
        className={cn(
          "font-sans font-semibold uppercase tracking-[0.35em] pl-[0.35em]",
          wordmark,
        )}
      >
        Planet Wave
      </span>
    </span>
  )
}
