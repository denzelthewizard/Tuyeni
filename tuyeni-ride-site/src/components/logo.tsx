import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)} aria-label="Tuyeni home">
      <img
        src="/tuyeni-mark.png"
        alt=""
        className={cn("h-8 w-auto object-contain object-center", markClassName)}
      />
      <span className="font-display text-[1.05rem] font-semibold tracking-[0.22em] text-fg">
        TUYENI
      </span>
    </Link>
  );
}
