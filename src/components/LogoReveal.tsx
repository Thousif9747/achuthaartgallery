import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function LogoReveal() {
  return (
    <div className="logo-reveal" aria-hidden="true">
      <div className="logo-reveal__content">
        <Image
          src={siteConfig.logoPath}
          alt=""
          width={600}
          height={400}
          priority
          className="logo-reveal__image"
        />
        <span className="logo-reveal__rule" />
        <span className="logo-reveal__name">{siteConfig.name}</span>
      </div>
    </div>
  );
}
