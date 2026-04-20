import { cn } from "../../lib/utils";

export default function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-amber-300 via-purple-400 to-violet-500 text-black hover:scale-[1.02]",
    secondary:
      "border border-white/15 bg-white/5 text-white hover:bg-white/10",
    ghost: "text-white/80 hover:bg-white/5 hover:text-white",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}