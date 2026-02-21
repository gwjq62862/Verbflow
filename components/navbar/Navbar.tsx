import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { UserButton } from "@neondatabase/auth/react";
import { LayoutDashboard } from "lucide-react";
import { auth } from "@/lib/auth/server";

// Server components using auth methods must be rendered dynamically
export const dynamic = 'force-dynamic';
const Navbar = async () => {
   const { data: session } = await auth.getSession();
  return (
    <nav className="h-16 border-b bg-background w-full mx-auto  max-w-7xl  px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-full max-w-(--breakpoint-xl) items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">

          {/* Todo: provide the background based on the theme state */}
          <UserButton size={'icon'}  additionalLinks={
              session?.user.role === "admin"
                ? [
                    {
                      label: "Dashboard",
                      href: "/dashboard",
                      icon: <LayoutDashboard className="size-4" />,
                    },
                  ]
                : undefined
            }
      />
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
