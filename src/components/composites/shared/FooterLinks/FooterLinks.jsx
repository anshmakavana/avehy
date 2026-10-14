import FooterLinksGroup from "../FooterLinksGroup";
import useMediaQuery from "@/hooks/shared/useMediaQuery";
import { footerData } from "@/constants/navigations";

const FooterLinks = () => {
  const isDesktop = useMediaQuery("(min-width: 48rem)"); // matches Tailwind's md

  return (
    <nav aria-label="Footer">
      <ul className="max-w-5xl mx-auto flex flex-col justify-between p-4 md:flex-row">
        {footerData.map((column) => (
          <FooterLinksGroup
            key={column.id}
            columnData={column}
            isDesktop={isDesktop}
          />
        ))}
      </ul>
    </nav>
  );
};

export default FooterLinks;
