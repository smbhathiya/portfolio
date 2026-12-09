import Image from "next/image";
import logoImg from "@/public/logo.png";

export default function Loading() {
  return (
    <div
      className="flex-1 min-h-[60vh] flex flex-col items-center justify-center gap-4 px-5"
      role="status"
      aria-label="Loading page"
    >
      <Image
        src={logoImg}
        alt=""
        width={44}
        height={30}
        className="h-7 w-auto invert dark:invert-0 animate-pulse"
        priority
      />
      <div className="w-24 h-[2px] rounded-full bg-border overflow-hidden">
        <div className="h-full w-1/2 bg-foreground/80 rounded-full animate-pulse" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
