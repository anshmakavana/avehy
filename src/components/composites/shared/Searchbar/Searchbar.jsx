// Searchbar.jsx
import Button from "@/components/primitives/Button";
import Image from "@/components/primitives/Image";
import searchIcon from "@/assets/icons/search_icon_white.svg";
import Input from "@/components/primitives/Input";

const Searchbar = () => (
  <div className="min-w-70 flex-auto flex overflow-hidden border border-solid border-primary rounded-sm">
    <Input
      type="search"
      placeholder="Search"
      className="grow bg-secondary py-1 px-2 outline-none border-none"
    />
    <Button className="flex-none border-none bg-primary py-1 px-2">
      <Image src={searchIcon} />
    </Button>
  </div>
);

export default Searchbar;
