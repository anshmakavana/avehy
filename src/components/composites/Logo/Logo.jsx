import "./Logo.css";
import Image from "@/components/primitives/Image";
import logoDark from "@/assets/others/logos/wannatie_logo_dark.png";
import logoLight from "@/assets/others/logos/wannatie_logo_light.png";
import namedLogoDark from "@/assets/others/logos/wannatie_named_logo_dark.png";
import namedLogoLight from "@/assets/others/logos/wannatie_named_logo_light.png";

const Logo = ({ className, alt }) => (
  <div className={`logo ${className}`}>
    <Image
      src={
        alt === "logo_dark"
          ? logoDark
          : alt === "logo_light"
            ? logoLight
            : (alt === "named-logo_dark" ? namedLogoDark : namedLogoLight)
      }
      alt={alt}
    />
  </div>
);

export default Logo;
