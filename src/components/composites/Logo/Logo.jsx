import "./Logo.css";
import Image from "@/components/primitives/Image";
import logo from "@/assets/others/logos/wannatie_v2.png";

const Logo = ({ className }) => (
  <div className="logo">
    <Image src={logo} alt="brand logo" className={className} />
  </div>
);

export default Logo;
