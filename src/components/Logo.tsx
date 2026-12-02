import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="inline-flex shrink-0 items-center"
    >
      {/* Rendered image alt stays empty because the link already has a label */}
      <Image
        src={siteConfig.logoPath}
        alt=""
        width={600}
        height={400}
        priority={priority}
        className={priority ? "h-14 w-auto sm:h-16" : "h-24 w-auto"}
      />
    </Link>
  );
}
