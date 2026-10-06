import Searchbar from "@/components/composites/shared/Searchbar";
import NavbarActions from "@/components/composites/shared/NavbarActions";
import NavigationBack from "@/components/composites/shared/NavigationBack";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center gap-4 w-full max-w-5xl m-auto py-2 px-4">
      <NavigationBack />
      <Searchbar />
      <NavbarActions />
    </div>
  );
};

export default Navbar;
