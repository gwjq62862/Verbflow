import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { UserButton } from "@neondatabase/auth/react";


const Navbar = () => {
  return (
    <nav className="h-16 border-b bg-background w-full mx-auto  max-w-7xl  px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-full max-w-(--breakpoint-xl) items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">

          {/* Todo: provide the background based on the theme state */}
          <UserButton size={'icon'} />
          {/* Mobile Menu */}
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
