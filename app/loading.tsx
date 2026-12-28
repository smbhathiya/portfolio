import Image from "next/image";
import logoImg from "@/public/logo.png";

export default function Loading() {
  return (
    <div
      className="flex-1 min-h-[80vh] flex items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <Image
        src={logoImg}
        alt=""
        width={96}
        height={66}
        className="invert dark:invert-0 opacity-60 animate-pulse"
      />
    </div>
  );
}
